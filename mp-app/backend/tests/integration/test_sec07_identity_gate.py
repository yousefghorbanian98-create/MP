"""G22 — `IDENTITY_FROM_SERVER` (SEC-07).

# چرا این گیت

قاعدهٔ TODO: «role/permission/scope از قرارداد احراز هویت‌شدهٔ backend بیاید؛ decode
نقش در browser فقط UX است... role ناشناخته با deny رفتار کند.»

سه راه برای دور زدن این قاعده وجود دارد و هر سه این‌جا با HTTP سنجیده می‌شوند:

1. **ادعای نقش در توکن با نقش DB اختلاف داشته باشد** (توکن قدیمی/جعل‌شده با کلید
   واقعی، یا نقشی که بعداً تنزل داده شده). سرور باید **DB** را مبنا بگیرد.
2. **هدرهای سمت کلاینت** (`X-Role`, `X-User-Role`) هیچ اثری نداشته باشند.
3. **نقش ناشناخته** در DB نباید هیچ مسیر محافظت‌شده‌ای بگیرد (fail-closed).

# دستور-اول

```bash
cd mp-app/backend && python -m pytest tests/integration/test_sec07_identity_gate.py -q
```

# چه چیزی اثبات نمی‌شود

- رفتار UI/route guard سمت مرورگر (SEC-08، گیت استودیو).
"""

from __future__ import annotations

from datetime import UTC, datetime, timedelta

import pytest
from fastapi.testclient import TestClient

from app.main import create_app
from db.base import get_session_factory, init_db, reset_engine

# مسیر staff که `coach` هم در آن مجاز **نیست** — برای سنجش «توکن manager، DB coach».
OWNER_ONLY = "/api/v1/admin/users"
STAFF_ONLY = "/api/v1/admin/members-summary"


@pytest.fixture()
def client(tmp_path, monkeypatch):
    from app.config import settings
    from cache.store import InMemoryCache, reset_cache
    from modules.auth.router import limiter

    monkeypatch.setattr(settings, "database_url", f"sqlite:///{tmp_path}/sec07.db")
    reset_engine()
    init_db()
    limiter.reset()
    reset_cache(InMemoryCache())
    with TestClient(create_app()) as c:
        yield c
    reset_engine()


def _user_with_session(role: str, *, token_role: str | None = None) -> dict:
    """کاربر با نقش DB؛ اختیاری توکنی با **ادعای نقش متفاوت**."""
    from app.security.jwt import create_access_token, hash_token
    from db.models import RefreshToken, User

    raw = f"refresh-{role}-{token_role or role}"
    session_hash = hash_token(raw)
    with get_session_factory()() as s:
        user = User(phone=f"09{abs(hash(raw)) % 10**9:09d}", full_name=raw, role=role)
        s.add(user)
        s.commit()
        s.add(
            RefreshToken(
                user_id=user.id,
                token_hash=session_hash,
                expires_at=datetime.now(UTC) + timedelta(hours=2),
                device_info="sec07",
            )
        )
        s.commit()
        token = create_access_token(
            user.id, token_role or role, session_id=session_hash, auth_version=user.auth_version
        )
        return {"headers": {"Authorization": f"Bearer {token}"}, "user_id": user.id}


def test_token_role_claim_cannot_exceed_database_role(client):
    """توکن با ادعای `admin` روی حساب `member` ⇒ مسیر staff همچنان ۴۰۳."""
    actor = _user_with_session("member", token_role="admin")
    response = client.get(STAFF_ONLY, headers=actor["headers"])
    assert response.status_code == 403, (
        f"ادعای نقش توکن پذیرفته شد: {response.status_code} — {response.text[:150]}"
    )


def test_downgraded_user_loses_access_immediately(client):
    """کاربری که نقشش در DB تنزل یافته، با همان توکن قدیمی دسترسی ندارد."""
    from db.models import User

    actor = _user_with_session("coach", token_role="manager")
    # DB می‌گوید coach (تنزل‌یافته)؛ توکن هنوز manager ادعا می‌کند.
    with get_session_factory()() as s:
        assert s.get(User, actor["user_id"]).role == "coach"
    response = client.get(OWNER_ONLY, headers=actor["headers"])
    assert response.status_code == 403, response.text[:150]


def test_client_role_headers_are_ignored(client):
    """هدرهای کلاینتی نقش هیچ اثری ندارند."""
    actor = _user_with_session("member")
    for header in ("X-Role", "X-User-Role", "X-MP-Role"):
        headers = {**actor["headers"], header: "super_admin"}
        response = client.get(STAFF_ONLY, headers=headers)
        assert response.status_code == 403, f"{header} اثر کرد: {response.status_code}"


def test_unknown_role_is_denied_everywhere(client):
    """نقش ناشناخته ⇒ deny، نه allow (fail-closed)."""
    actor = _user_with_session("wizard")
    for path in (STAFF_ONLY, "/api/v1/members", "/api/v1/members/me"):
        response = client.get(path, headers=actor["headers"])
        assert response.status_code == 403, f"{path} برای نقش ناشناخته: {response.status_code}"


def test_me_reports_role_from_database(client):
    """`/members/me` نقش را از DB می‌دهد، نه از ادعای توکن."""
    from db.models import User

    actor = _user_with_session("member", token_role="super_admin")
    response = client.get("/api/v1/members/me", headers=actor["headers"])
    assert response.status_code == 200, response.text[:150]
    with get_session_factory()() as s:
        db_role = s.get(User, actor["user_id"]).role
    assert response.json()["role"] == db_role == "member", response.text[:200]
