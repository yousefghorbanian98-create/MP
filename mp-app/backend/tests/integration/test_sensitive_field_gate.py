"""G15 — `SENSITIVE_FIELD_SCOPING`: نشت **محتوا** در پاسخ ۲۰۰ (نه فقط کد وضعیت).

# چرا این گیت

`SEC-09` و `G14` فقط کد وضعیت و تصمیم سیاست را می‌سنجند: یک پاسخ ۲۰۰ می‌تواند
`password_hash`، `otp_code` یا شمارهٔ تلفن عضو دیگر را برگرداند و هر دو گیت سبز
بمانند. این فایل همان شکاف را می‌بندد و سه چیز را می‌سنجد:

1. **کلیدهای ممنوع** (`FORBIDDEN_KEYS`): در هیچ پاسخ JSONِ هیچ مسیر GETِ هیچ نقشی
   نباید باشد — رمز، هش، OTP، توکن نشست، شمارهٔ کارت.
2. **قلمرو PII** (`PII_KEYS`): شمارهٔ تلفن/تماس اضطراری/تاریخ تولد/کد ملی فقط در
   مسیرهای «خودم» (`SELF_PATHS`) مجاز است؛ در فهرست/جزئیات عضو برای کارکنان نه.
3. **مالکیت افقی**: عضو A نباید رکورد عضو B را بخواند (۴۰۳/۴۰۴)، هرچند سیاست
   نقش به `member` اجازهٔ `GET /members/{id}` می‌دهد.

# متریک جدا از `SEC_GATED`

`SEC_GATED` = سلولی که **یک پاسخ HTTP واقعی** گرفت (۹۷۸ در `SEC-09`).
`CONTENT_SCANNED` = پاسخی که **بدنهٔ آن** بازرسی شد (۳۴۰ در همین فایل).
این دو یکی نیستند و در گزارش‌ها باید جدا بیایند؛ جمع‌زدنشان «۹۷۸ سلول محتوا سنجیده شد»
می‌سازد که دروغ است: بدنهٔ مسیرهای POST/PATCH و مسیرهای ۴۰۱/۴۰۳ هرگز خوانده نمی‌شود.

# دستور-اول

```bash
cd mp-app/backend && python -m pytest tests/integration/test_sensitive_field_gate.py -q
```

# چه چیزی اثبات نمی‌شود

- مسیرهای غیر-GET (بدنهٔ POST/PATCH) — پوشش آن‌ها در `SEC-09` و G14 است.
- شکاف‌های PII در ماژول‌هایی که دادهٔ عضو را در پاسخ نمی‌گذارند ولی در log می‌نویسند
  (PRIV-02).
"""

from __future__ import annotations

import json
from datetime import UTC, datetime, timedelta
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.config import settings
from app.main import create_app as _create_app
from db.base import get_session_factory, init_db, reset_engine

_BACKEND = Path(__file__).resolve().parents[2]
_ARTIFACT = _BACKEND / "api" / "routes.json"

ROLES: tuple[str, ...] = ("member", "coach", "reception", "manager", "admin", "super_admin")

# متریک مستقل: تعداد پاسخ‌هایی که بدنه‌شان اسکن می‌شود = operationهای GET × نقش مجاز.
# با `SEC_GATED` جمع نمی‌شود (نگاه کنید به docstring).
#
# این عدد یک **تلهٔ بازبینی** است، نه ادعا: هر تغییر در سطح GETها آن را می‌شکند تا
# کسی مجبور شود نگاه کند (همان کاری که دور ۲۶ کرد). مقدار فعلی از ردیف‌های واقعی
# `api/routes.json` خوانده شده، نه از حافظه — `GET /admin/profile` (دور ۲۶) سه
# سلول اضافه کرد: admin, manager, super_admin.
CONTENT_SCANNED = (
    371  # +۵ سلول `GET /history` (WC-407) + ۲۳ سلول پنج GET تازهٔ F10:
    # /admin/attention (5)، /admin/setup-checklist (5)، /classes/{class_id}/roster (5)،
    # /members/duplicates (5)، /payments/finance/anomalies (3)
)

# کلیدهایی که در **هیچ** پاسخ JSON نباید دیده شوند. عمداً «token» خالی نیست:
# مسیر `/face/qr-token` عمداً یک نشانهٔ کوتاه‌عمر برای خودِ عضو می‌دهد؛ آن کلید
# `qr_token` است و در `ALLOWED_KEY_RATCHET` با دلیل ثبت می‌شود.
FORBIDDEN_KEYS: frozenset[str] = frozenset(
    {
        "password",
        "password_hash",
        "password_salt",
        "hashed_password",
        "otp",
        "otp_code",
        "otp_hash",
        "refresh_token",
        "token_hash",
        "session_id",
        "secret",
        "api_key",
        "card_number",
        "cvv",
    }
)

# داده‌های شخصی که «فقط خودم» می‌بیند.
PII_KEYS: frozenset[str] = frozenset(
    {"phone", "emergency_contact", "birth_date", "national_id", "id_number"}
)

# قلمرو مجاز PII به‌ازای مسیر — **اعلام‌شده**، نه حدس. هر مسیر تازه یا هر کلید
# تازه در همین جدول باید با دلیل بیاید، وگرنه گیت قرمز می‌شود.
PII_SCOPE: dict[str, frozenset[str]] = {
    # پاسخ خودِ کاربر: تلفن، تماس اضطراری، تاریخ تولد، کد ملی خودش
    "/api/v1/members/me": PII_KEYS,
    "/api/v1/auth/me": PII_KEYS,
    # جدول اعضای استودیو (STAFF-02): فقط تلفن، برای تماس/جست‌وجو. تصمیم مالک
    # دربارهٔ دامنهٔ نقش‌ها (به‌ویژه مربی) در STATE به‌عنوان OWNER_DECISION ثبت است؛
    # تا آن زمان رفتار امروز قفل می‌شود، نه رفتار حدسی.
    "/api/v1/admin/members-summary": frozenset({"phone"}),
    # مدیریت کاربران (فقط super_admin): تلفن برای شناسایی حساب، طبق SEC-03.
    "/api/v1/admin/users": frozenset({"phone"}),
    # گزارش محرمانه (فقط دارندهٔ reports.confidential + نقش مجاز): بخش «هویت»
    # عمداً شماره و تاریخ تولد دارد؛ پیش از این هم DENY برای member/manager دارد.
    "/api/v1/reports/confidential/{member_id}": frozenset({"phone", "birth_date"}),
}

# استثناهای ثبت‌شده: (کلید) → دلیل. هر ردیف تازه باید دلیل داشته باشد.
ALLOWED_KEY_RATCHET: dict[str, str] = {
    "qr_token": "نشانهٔ QR خودِ عضو، کوتاه‌عمر و فقط برای check-in خودش (MEM-10)",
    "token": "پاسخ `POST /face/checkin-qr` — نشانهٔ یک‌بارمصرفِ همان عضو؛ غیر-GET است و این گیت آن را نمی‌سنجد",
}


def _operations() -> list[dict]:
    return json.loads(_ARTIFACT.read_text(encoding="utf-8"))["operations"]


def _get_ops() -> list[dict]:
    return [
        op
        for op in _operations()
        if op["method"] == "GET" and op["anonymous"] == "never" and op["roles"]
    ]


def _keys(node, prefix: str = "") -> list[tuple[str, str]]:
    """همهٔ (مسیر کلید، کلید) در یک درخت JSON."""
    found: list[tuple[str, str]] = []
    if isinstance(node, dict):
        for key, value in node.items():
            found.append((f"{prefix}.{key}" if prefix else key, key))
            found.extend(_keys(value, f"{prefix}.{key}" if prefix else key))
    elif isinstance(node, list):
        for index, item in enumerate(node):
            found.extend(_keys(item, f"{prefix}[{index}]"))
    return found


@pytest.fixture(scope="module")
def g15_client(tmp_path_factory):
    from cache.store import InMemoryCache, reset_cache
    from modules.auth.router import limiter

    original = settings.database_url
    settings.database_url = f"sqlite:///{tmp_path_factory.mktemp('g15')}/g15.db"
    reset_engine()
    init_db()
    limiter.reset()
    reset_cache(InMemoryCache())
    try:
        with TestClient(_create_app()) as client:
            yield client
    finally:
        settings.database_url = original
        reset_engine()


@pytest.fixture(scope="module")
def actors(g15_client):
    """یک نشست واقعی برای هر نقش + دو عضو (A و B) برای آزمون مالکیت افقی."""
    from app.security.jwt import create_access_token
    from db.models import Member, RefreshToken, User

    headers: dict[str, dict[str, str]] = {}
    with get_session_factory()() as s:
        for index, role in enumerate(ROLES, start=1):
            user = User(phone=f"0998{index:07d}", full_name=f"g15-{role}", role=role)
            s.add(user)
            s.flush()
            session_hash = f"g15-{role}-{index}"
            s.add(
                RefreshToken(
                    user_id=user.id,
                    token_hash=session_hash,
                    expires_at=datetime.now(UTC) + timedelta(hours=2),
                    device_info="g15",
                )
            )
            s.commit()
            token = create_access_token(
                user.id, user.role, session_id=session_hash, auth_version=user.auth_version
            )
            headers[role] = {"Authorization": f"Bearer {token}"}
            if role == "member":
                member_a = Member(
                    user_id=user.id,
                    branch_id=1,
                    goal="lose",
                    gender="male",
                    height_cm=180,
                    constraints="[]",
                    emergency_contact="09980000099",
                )
                s.add(member_a)
                s.commit()
                member_a_id = member_a.id
        other = User(phone="09987777777", full_name="g15-other", role="member")
        s.add(other)
        s.flush()
        member_b = Member(
            user_id=other.id,
            branch_id=1,
            goal="gain",
            gender="female",
            height_cm=165,
            constraints="[]",
        )
        s.add(member_b)
        s.commit()
        member_b_id = member_b.id
    return {"headers": headers, "member_a": member_a_id, "member_b": member_b_id}


def _url(path: str, actors: dict) -> str:
    """`{param}`ها را با شناسهٔ واقعی پر می‌کند؛ شناسهٔ ناموجود هم پاسخ معتبر می‌دهد."""
    replacements = {
        "{member_id}": str(actors["member_a"]),
        "{membership_id}": "1",
        "{payment_id}": "1",
        "{session_id}": "1",
        "{program_id}": "1",
        "{request_id}": "1",
        "{product_id}": "1",
        "{order_id}": "1",
        "{class_id}": "1",
        "{exercise_id}": "1",
        "{assessment_id}": "1",
        "{receipt_id}": "1",
        "{notification_id}": "1",
        "{checkin_id}": "1",
        "{gateway_id}": "1",
        "{user_id}": "1",
        "{plan_id}": "1",
    }
    for key, value in replacements.items():
        path = path.replace(key, value)
    return path


def test_forbidden_keys_never_appear(g15_client, actors):
    """هیچ پاسخ JSONی در هیچ نقش/مسیری نباید کلید ممنوع داشته باشد."""
    leaks: list[str] = []
    scanned = 0
    non_empty = 0
    for op in _get_ops():
        url = _url(op["path"], actors)
        for role in op["roles"]:
            response = g15_client.get(url, headers=actors["headers"][role])
            scanned += 1
            if response.status_code != 200 or not response.content:
                continue
            try:
                payload = response.json()
            except ValueError:
                continue
            if payload:
                non_empty += 1
            for key_path, key in _keys(payload):
                if key in FORBIDDEN_KEYS:
                    leaks.append(f"{op['method']} {op['path']} [{role}] → {key_path}")
    assert scanned == CONTENT_SCANNED, (
        f"CONTENT_SCANNED={scanned}، انتظار {CONTENT_SCANNED} — گسترهٔ گیت عوض شده"
    )
    assert non_empty >= 50, f"فقط {non_empty} پاسخ غیرخالی — گیت داده‌ای ندید"
    assert not leaks, f"{len(leaks)} کلید ممنوع در پاسخ‌ها:\n  " + "\n  ".join(leaks[:20])


def test_pii_stays_in_self_scope(g15_client, actors):
    """PII فقط در پاسخ «خودم»؛ در فهرست/جزئیات عضو برای کارکنان نه."""
    leaks: list[str] = []
    for op in _get_ops():
        allowed = PII_SCOPE.get(op["path"], frozenset())
        url = _url(op["path"], actors)
        for role in op["roles"]:
            response = g15_client.get(url, headers=actors["headers"][role])
            if response.status_code != 200 or not response.content:
                continue
            try:
                payload = response.json()
            except ValueError:
                continue
            for key_path, key in _keys(payload):
                if key in PII_KEYS and key not in allowed:
                    leaks.append(f"{op['method']} {op['path']} [{role}] → {key_path}")
    assert not leaks, (
        f"{len(leaks)} نشت PII خارج از قلمرو اعلام‌شده (PII_SCOPE):\n  "
        + "\n  ".join(leaks[:20])
        + "\nاگر داده لازم است، مسیر/کلید را با دلیل در PII_SCOPE ثبت کن."
    )


def test_member_cannot_read_another_member(g15_client, actors):
    """مالکیت افقی: عضو A رکورد عضو B را نباید بخواند، هرچند سیاست نقش اجازه می‌دهد."""
    headers = actors["headers"]["member"]
    for path, name in (
        (f"/api/v1/members/{actors['member_b']}", "member detail"),
        (f"/api/v1/members/{actors['member_b']}/memberships", "member memberships"),
    ):
        response = g15_client.get(path, headers=headers)
        assert response.status_code in (403, 404), (
            f"{name}: عضو A پاسخ {response.status_code} گرفت برای رکورد عضو B — "
            f"{response.text[:150]}"
        )


def test_own_record_is_still_reachable(g15_client, actors):
    """گیت نباید با بستن همه‌چیز سبز شود: عضو باید رکورد خودش و PII خودش را ببیند."""
    headers = actors["headers"]["member"]
    own = g15_client.get(f"/api/v1/members/{actors['member_a']}", headers=headers)
    assert own.status_code == 200, f"عضو رکورد خودش را نگرفت: {own.status_code}"
    me = g15_client.get("/api/v1/members/me", headers=headers)
    assert me.status_code == 200
    assert me.json().get("phone") == "09980000001", "شمارهٔ خودِ عضو باید در /members/me باشد"
