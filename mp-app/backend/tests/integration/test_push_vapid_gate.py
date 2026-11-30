"""G41 `PUSH_VAPID_BINDING` — پوش وب باید کلید را از env بگیرد و کلید خصوصی را لو ندهد.

# چرا این گیت

`OPS-13` تا دور ۲۳ یک `OWNER_DECISION` بود و تصمیم مالک (۲۰۲۶-۱۱-۲۹) گفت: «وب‌پوش
استاندارد (VAPID)، کلید خصوصی خودمان، بدون FCM/Firebase». تصمیم بدون قرارداد،
ادعاست. این گیت همان قرارداد را می‌بندد و سه دام را که در جای دیگر خورده‌ایم:

1. **کلید در کد** — کلید باید از env بیاید، و نبودنش باید **۵۰۳** بدهد نه crash
   (همان الگوی `MP_METRICS_TOKEN`). تست ۵ این را در هر سه مسیر می‌سنجد.
2. **actor از payload** (همان یافتهٔ G24) — `subscribe` نباید هیچ راهی داشته باشد
   که `member_id` را از بدنه بگیرد. تست ۳ با یک `member_id` جعلی در بدنه ثابت
   می‌کند اشتراک برای **عضو نشست** ثبت می‌شود.
3. **افشای کلید خصوصی در پاسخ** — تست ۲ پاسخ هر سه endpoint (و `/openapi.json`)
   را می‌گردد؛ جهش M83 همین تست را با برگرداندن کلید خصوصی قرمز می‌کند.

# آنچه ادعا نمی‌کند

- ارسال واقعی روی مرورگر/دستگاه (`DEVICE_REQUIRED` در `RELEASE-READINESS.md`):
  این‌جا فقط ثبت/ابطال و مرز کلید سنجیده می‌شود، نه تحویل نوتیفیکیشن.
- امنیت کلید خصوصی در host: چرخش و نگهداری کلید کار مالک است (`OPS-13`).
"""

from __future__ import annotations

import base64

import pytest
from fastapi.testclient import TestClient

from app.main import create_app
from db.base import get_session_factory, init_db, reset_engine
from db.models import Member, PushSubscription
from tests.integration._actors import create_session_actor

# کلیدهای آزمون: شکل درست (۶۵ بایت با پیشوند ۰x04 / ۳۲ بایت) و مقدار ساختگی.
TEST_PUBLIC_KEY = base64.urlsafe_b64encode(b"\x04" + b"\x11" * 64).decode().rstrip("=")
TEST_PRIVATE_KEY = base64.urlsafe_b64encode(b"\x22" * 32).decode().rstrip("=")
OTHER_ENDPOINT = "https://push.example.invalid/send/other-device"


@pytest.fixture()
def client(tmp_path, monkeypatch):
    from app.config import settings
    from cache.store import InMemoryCache, reset_cache
    from modules.auth.router import limiter

    monkeypatch.setattr(settings, "database_url", f"sqlite:///{tmp_path}/push.db")
    monkeypatch.setattr(settings, "vapid_public_key", TEST_PUBLIC_KEY)
    monkeypatch.setattr(settings, "vapid_private_key", TEST_PRIVATE_KEY)
    reset_engine()
    init_db()
    limiter.reset()
    reset_cache(InMemoryCache())
    with TestClient(create_app()) as c:
        yield c
    reset_engine()


def _member_actor(phone_suffix: int = 1) -> dict:
    """عضو واقعی (User + Member) با نشست سرور — `member_id` از همین‌جا می‌آید."""
    actor = create_session_actor("member")
    with get_session_factory()() as s:
        member = Member(user_id=actor["user_id"], goal="hypertrophy", constraints="[]")
        s.add(member)
        s.commit()
        actor["member_id"] = member.id
    return actor


def _endpoint(name: str) -> str:
    return f"https://push.example.invalid/send/{name}"


def _subscribe(client: TestClient, actor: dict, endpoint: str, **extra) -> object:
    body = {
        "endpoint": endpoint,
        "p256dh": "BOr0" + "x" * 40,
        "auth": "a1b2c3d4",
        **extra,
    }
    return client.post("/api/v1/push/subscribe", headers=actor["headers"], json=body)


def test_public_key_is_a_valid_vapid_key(client):
    """۱. کلید عمومی ۸۷–۸۸ کاراکتر base64url با ساختار نقطهٔ P-256 است."""
    response = client.get("/api/v1/push/public-key")
    assert response.status_code == 200, response.text[:200]
    key = response.json()["public_key"]
    assert 87 <= len(key) <= 88, len(key)
    assert not set("+/=") & set(key), "کلید عمومی باید base64url خالص باشد"
    raw = base64.urlsafe_b64decode(key + "=" * (-len(key) % 4))
    assert raw[:1] == b"\x04" and len(raw) == 65


def test_private_key_never_appears_in_any_response(client):
    """۲. کلید خصوصی در هیچ پاسخ HTTP نیست — نه در پاسخ‌ها، نه در OpenAPI."""
    actor = _member_actor()
    endpoint = _endpoint("no-leak")
    responses = [
        client.get("/api/v1/push/public-key"),
        _subscribe(client, actor, endpoint),
        client.post(
            "/api/v1/push/unsubscribe",
            headers=actor["headers"],
            json={"endpoint": endpoint},
        ),
        client.get("/openapi.json"),
    ]
    for response in responses:
        assert TEST_PRIVATE_KEY not in response.text
        assert "vapid_private_key" not in response.text
        assert "private_key" not in response.text


def test_subscribe_binds_to_the_session_member_not_the_body(client):
    """۳. `member_id` جعلی در بدنه نادیده گرفته می‌شود؛ مالک، عضو نشست است."""
    actor = _member_actor()
    victim = _member_actor()
    endpoint = _endpoint("session-binding")

    response = _subscribe(client, actor, endpoint, member_id=victim["member_id"])
    assert response.status_code == 200, response.text[:300]

    with get_session_factory()() as s:
        row = s.query(PushSubscription).filter_by(endpoint=endpoint).one()
        assert row.member_id == actor["member_id"], "اشتراک به عضو بدنه چسبیده است"
        assert row.member_id != victim["member_id"]
        assert row.revoked_at is None


def test_unsubscribe_of_another_member_is_404(client):
    """۴. ابطال اشتراک عضو دیگر ۴۰۴ است — نه ۲۰۰ (و نه ۴۰۳ که وجود را لو می‌دهد)."""
    owner = _member_actor()
    attacker = _member_actor()
    endpoint = _endpoint("someone-else")
    assert _subscribe(client, owner, endpoint).status_code == 200

    response = client.post(
        "/api/v1/push/unsubscribe",
        headers=attacker["headers"],
        json={"endpoint": endpoint},
    )
    assert response.status_code == 404, response.text[:300]

    with get_session_factory()() as s:
        row = s.query(PushSubscription).filter_by(endpoint=endpoint).one()
        assert row.revoked_at is None, "ابطال غیرمجاز انجام شد"

    # و خودِ صاحب اشتراک می‌تواند ابطال کند (وگرنه ۴۰۴ برای همه معنا ندارد).
    own = client.post(
        "/api/v1/push/unsubscribe",
        headers=owner["headers"],
        json={"endpoint": endpoint},
    )
    assert own.status_code == 200, own.text[:300]
    assert own.json()["revoked"] is True


def test_without_env_every_push_route_is_503(client, monkeypatch):
    """۵. بدون کلید VAPID: هر سه مسیر ۵۰۳ می‌دهند — نه ۵۰۰، نه crash."""
    from app.config import settings

    monkeypatch.setattr(settings, "vapid_public_key", "")
    monkeypatch.setattr(settings, "vapid_private_key", "")
    actor = _member_actor()

    responses = {
        "public-key": client.get("/api/v1/push/public-key"),
        "subscribe": _subscribe(client, actor, _endpoint("disabled")),
        "unsubscribe": client.post(
            "/api/v1/push/unsubscribe",
            headers=actor["headers"],
            json={"endpoint": _endpoint("disabled")},
        ),
    }
    for name, response in responses.items():
        assert response.status_code == 503, f"{name}: {response.status_code} {response.text[:200]}"
        assert response.json()["error"]["code"] == "push_disabled"

    # و هیچ اشتراکی در این حالت ثبت نشده است (fail-closed یعنی هیچ نوشتنی).
    with get_session_factory()() as s:
        assert s.query(PushSubscription).count() == 0


def test_disabled_mode_ignores_the_other_endpoint_too(client, monkeypatch):
    """۵ب. یک کلید ناقص کافی است تا همه‌چیز خاموش بماند (نه «نیمه‌فعال»)."""
    from app.config import settings

    monkeypatch.setattr(settings, "vapid_private_key", "")
    response = client.get("/api/v1/push/public-key")
    assert response.status_code == 503
