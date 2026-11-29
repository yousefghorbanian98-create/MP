"""سازندهٔ کاربر/هدر برای تست‌های یکپارچه — تک‌منبع، تا هر فایل کپی خودش را نسازد.

فاز ۵ (QF-03): مجوز شخصی (`grants`) بخشی از هویت actor است؛ تستی که پول جابه‌جا
می‌کند باید صریحاً همان مجوز را بدهد، نه این‌که با نقش `manager` فرض کند باز است.
"""

from __future__ import annotations

import itertools

_counter = itertools.count(10_000)


def create_actor(role: str = "manager", grants: list[str] | None = None) -> dict:
    """کاربر تازه با نقش دلخواه + هدر `Authorization`؛ `grants` مجوزهای فعال او."""
    from app.security.jwt import create_access_token
    from db.base import get_session_factory
    from db.models import AdminPermission, User

    n = next(_counter)
    with get_session_factory()() as s:
        u = User(phone=f"09{n:09d}", full_name=f"{role}-{n}", role=role)
        s.add(u)
        s.commit()
        for permission in grants or []:
            s.add(AdminPermission(user_id=u.id, permission=permission, note="test fixture"))
        if grants:
            s.commit()
        token = create_access_token(u.id, u.role)
    return {"Authorization": f"Bearer {token}"}


def create_session_actor(
    role: str = "manager",
    grants: list[str] | None = None,
    *,
    grant_expires_at=None,
    grant_revoked: bool = False,
) -> dict:
    """بازیگر با **نشست واقعی** (نه توکن لخت).

    دور ۱۰ نشان داد توکن بدون `sid` در مسیرهای نشست‌محور ۴۰۱ می‌گیرد؛ SEC-02…07
    همه دربارهٔ نشست و مجوزند، پس همان مکانیزم `otp/verify` را می‌سازیم: ردیف
    `RefreshToken` که هشش `sid` توکن است.

    خروجی: `{"headers", "user_id", "phone", "session_hash", "refresh_token"}`.
    `grants` ردیف‌های `admin_permissions` می‌شوند؛ با `grant_expires_at`/`grant_revoked`
    می‌توان «مجوز منقضی/ابطال‌شده» ساخت تا fail-closed سنجیده شود.
    """
    import secrets
    from datetime import UTC, datetime, timedelta

    from app.security.jwt import create_access_token, hash_token
    from db.base import get_session_factory
    from db.models import AdminPermission, RefreshToken, User

    n = next(_counter)
    phone = f"09{n:09d}"
    raw_refresh = secrets.token_urlsafe(32)
    session_hash = hash_token(raw_refresh)
    with get_session_factory()() as s:
        user = User(phone=phone, full_name=f"{role}-{n}", role=role)
        s.add(user)
        s.flush()
        for permission in grants or []:
            s.add(
                AdminPermission(
                    user_id=user.id,
                    permission=permission,
                    note="session actor",
                    expires_at=grant_expires_at,
                    revoked_at=datetime.now(UTC) if grant_revoked else None,
                )
            )
        s.add(
            RefreshToken(
                user_id=user.id,
                token_hash=session_hash,
                expires_at=datetime.now(UTC) + timedelta(hours=2),
                device_info="actor-fixture",
            )
        )
        s.commit()
        token = create_access_token(
            user.id, user.role, session_id=session_hash, auth_version=user.auth_version
        )
        return {
            "headers": {"Authorization": f"Bearer {token}"},
            "user_id": user.id,
            "phone": phone,
            # `session_hash` شناسهٔ نشست در توکن است؛ `refresh_token` مقدار خامی است
            # که `POST /auth/logout` انتظار دارد (سرور خودش هش می‌کند).
            "session_hash": session_hash,
            "refresh_token": raw_refresh,
        }
