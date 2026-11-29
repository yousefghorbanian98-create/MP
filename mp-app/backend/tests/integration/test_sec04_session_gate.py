"""G20 — `SESSION_POLICY_AND_REVOCATION` (SEC-04 + SEC-06).

# چرا این گیت

TODO دو قاعدهٔ صریح دارد و هر دو در HTTP سنجیده می‌شوند، نه در سند:

- **SEC-04:** «قبل از تصمیم نهایی، cache دادهٔ حساس API، receipt، مالی/سلامت،
  token و نوشتن حساس آفلاین را فعال نکنید.» ⇒ Service Worker نباید هیچ مسیر
  `/api/v1/**` را کش کند، و پاسخ‌های حساس به مرورگر نباید `max-age` بگیرند.
- **SEC-06:** «پس از revocation هیچ عملیات محافظت‌شده‌ای سرور را دور نزند.» ⇒
  logout، logout-all و ابطال صریح نشست باید همان توکن را روی مسیرهای محافظت‌شده
  بی‌اثر کنند، و refresh بعد از logout نباید نشست تازه بدهد.

# دستور-اول

```bash
cd mp-app/backend && python -m pytest tests/integration/test_sec04_session_gate.py -q
```

# چه چیزی اثبات نمی‌شود

- رفتار چند tab و پاسخ دیررس در مرورگر واقعی (`DEVICE_REQUIRED`؛ SEC-06 بخش مرورگر).
- کیفیت رمزنگاری توکن (`test_phase4_identity_session.py`).
"""

from __future__ import annotations

import re
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.main import create_app
from db.base import get_session_factory, init_db, reset_engine
from tests.integration._actors import create_session_actor

_BACKEND = Path(__file__).resolve().parents[2]
_STUDIO = _BACKEND.parent / "studio"
_PUBLIC = _STUDIO / "public"

# مسیرهایی که یک نشست باطل‌شده نباید به آن‌ها دسترسی داشته باشد.
PROTECTED_PROBES: tuple[str, ...] = (
    "/api/v1/members/me",
    "/api/v1/auth/sessions",
)


@pytest.fixture()
def client(tmp_path, monkeypatch):
    from app.config import settings
    from cache.store import InMemoryCache, reset_cache
    from modules.auth.router import limiter

    monkeypatch.setattr(settings, "database_url", f"sqlite:///{tmp_path}/sec04.db")
    reset_engine()
    init_db()
    limiter.reset()
    reset_cache(InMemoryCache())
    with TestClient(create_app()) as c:
        yield c
    reset_engine()


def test_logout_kills_access_token(client):
    """SEC-06: پس از logout، همان توکن روی مسیر محافظت‌شده ۴۰۱ می‌گیرد."""
    actor = create_session_actor("manager")
    logout = client.post(
        "/api/v1/auth/logout",
        headers=actor["headers"],
        json={"refresh_token": actor["refresh_token"]},
    )
    assert logout.status_code in (200, 204), logout.text[:200]
    for probe in PROTECTED_PROBES:
        response = client.get(probe, headers=actor["headers"])
        assert response.status_code == 401, f"{probe} بعد از logout: {response.status_code}"


def test_logout_all_kills_every_session_of_the_user(client):
    """SEC-06: logout-all همهٔ دستگاه‌ها را می‌بندد، نه فقط نشست جاری."""
    with get_session_factory()() as s:
        from datetime import UTC, datetime, timedelta

        from app.security.jwt import create_access_token
        from db.models import RefreshToken

        actor = create_session_actor("manager")
        second_hash = f"sid-second-{actor['user_id']}"
        s.add(
            RefreshToken(
                user_id=actor["user_id"],
                token_hash=second_hash,
                expires_at=datetime.now(UTC) + timedelta(hours=2),
                device_info="second-device",
            )
        )
        s.commit()
        second = {
            "Authorization": f"Bearer {create_access_token(actor['user_id'], 'manager', session_id=second_hash, auth_version=0)}"
        }

    assert client.get("/api/v1/members/me", headers=second).status_code == 200
    assert client.post(
        "/api/v1/auth/logout-all", headers=actor["headers"], json={}
    ).status_code in (
        200,
        204,
    )
    for headers, label in ((actor["headers"], "first"), (second, "second")):
        response = client.get("/api/v1/members/me", headers=headers)
        assert response.status_code == 401, (
            f"نشست {label} بعد از logout-all: {response.status_code}"
        )


def test_refresh_after_logout_is_rejected(client):
    """SEC-06: توکن refresh باطل‌شده نشست تازه نمی‌سازد (دور زدن revocation ممنوع)."""
    actor = create_session_actor("coach")
    client.post(
        "/api/v1/auth/logout",
        headers=actor["headers"],
        json={"refresh_token": actor["refresh_token"]},
    )
    response = client.post(
        "/api/v1/auth/refresh",
        headers=actor["headers"],
        json={"refresh_token": actor["refresh_token"]},
    )
    assert response.status_code == 401, response.text[:200]


def test_revoked_session_row_blocks_the_token(client):
    """SEC-06: ابطال صریح ردیف نشست (نه فقط logout) هم توکن را می‌کشد."""
    actor = create_session_actor("admin")
    with get_session_factory()() as s:
        from datetime import UTC, datetime

        from db.models import RefreshToken

        row = s.query(RefreshToken).filter(RefreshToken.token_hash == actor["session_hash"]).one()
        row.revoked_at = datetime.now(UTC)
        s.commit()
    response = client.get("/api/v1/members/me", headers=actor["headers"])
    assert response.status_code == 401, response.text[:200]


def test_sensitive_responses_are_not_cacheable(client):
    """SEC-04: پاسخ‌های حساس نباید به مرورگر اجازهٔ cache بدهند."""
    actor = create_session_actor("member")
    leaks: list[str] = []
    for path in ("/api/v1/members/me", "/api/v1/auth/sessions", "/api/v1/payments"):
        response = client.get(path, headers=actor["headers"])
        cache_control = response.headers.get("cache-control", "")
        if re.search(r"max-age=(\d+)", cache_control):
            leaks.append(f"{path}: {cache_control}")
        if cache_control and "no-store" not in cache_control and response.status_code == 200:
            leaks.append(f"{path}: بدون no-store — {cache_control}")
    assert not leaks, "پاسخ حساس قابل cache است:\n  " + "\n  ".join(leaks)


def test_service_worker_never_caches_api_responses():
    """SEC-04: Service Worker نباید `/api/v1/**` را کش کند (offline فقط shell)."""
    candidates = list(_PUBLIC.glob("*sw*.js")) + list(_STUDIO.glob("src/**/*service*w*.ts"))
    assert candidates, "فایل Service Worker پیدا نشد — گیت چیزی نمی‌بیند"
    offenders: list[str] = []
    for path in candidates:
        source = path.read_text(encoding="utf-8")
        for match in re.finditer(r"caches?\.(?:open|match|add|addAll)\(([^)]*)\)", source):
            if "/api/" in match.group(1):
                offenders.append(f"{path.name}: {match.group(0)[:80]}")
        if re.search(r"runtimeCaching[\s\S]{0,400}?/api/", source):
            offenders.append(f"{path.name}: runtimeCaching روی /api/")
    assert not offenders, "کش API در Service Worker:\n  " + "\n  ".join(offenders)
