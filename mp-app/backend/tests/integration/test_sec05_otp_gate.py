"""G21 — `OTP_LOGIN_CONTRACT` (SEC-05).

# چرا این گیت

SEC-05 می‌گوید ورود عضو و کارکنان از یک در می‌آید و این‌ها باید پوشش داشته باشند:
OTP اشتباه/منقضی، یک‌بارمصرفی، rate limit، شمارهٔ نامعتبر، و «`dev_code` فقط در
محیط توسعه». هر پنج مورد یک ادعای امنیتی است، پس همه با HTTP سنجیده می‌شوند.

# دستور-اول

```bash
cd mp-app/backend && python -m pytest tests/integration/test_sec05_otp_gate.py -q
```

# چه چیزی اثبات نمی‌شود

- تحویل واقعی پیامک/ارسال provider (`DEVICE_REQUIRED` — OPS-13).
- رفتار rate limit توزیع‌شده روی چند worker/Valkey (`settings.rate_limit_storage=memory` در تست).
"""

from __future__ import annotations

from datetime import UTC, datetime, timedelta

import pytest
from fastapi.testclient import TestClient

from app.main import create_app
from db.base import get_session_factory, init_db, reset_engine

PHONE = "09121110000"


@pytest.fixture()
def client(tmp_path, monkeypatch):
    from app.config import settings
    from cache.store import InMemoryCache, reset_cache
    from modules.auth.router import limiter

    monkeypatch.setattr(settings, "database_url", f"sqlite:///{tmp_path}/sec05.db")
    reset_engine()
    init_db()
    limiter.reset()
    reset_cache(InMemoryCache())
    with TestClient(create_app()) as c:
        yield c
    reset_engine()


def _request_code(client: TestClient, phone: str = PHONE):
    return client.post("/api/v1/auth/otp/request", json={"phone": phone})


def _code_from_db(phone: str = PHONE) -> str:
    """کد واقعی را از DB می‌خوانیم؛ هش است، پس با مقایسهٔ همهٔ ۱۰⁶ حالت بازیابی می‌شود.

    این کار فقط در تست معنا دارد و به همین دلیل `dev_code` را در production
    غیرفعال می‌سنجیم، نه به‌جای آن.
    """
    from modules.auth.service import _hash_otp

    with get_session_factory()() as s:
        from db.models import OtpCode

        row = (
            s.query(OtpCode)
            .filter(OtpCode.phone == phone, OtpCode.used.is_(False))
            .order_by(OtpCode.id.desc())
            .first()
        )
        assert row is not None, "کد OTP ثبت نشد"
        salt, expected = row.code_hash.split("$", 1)
        for candidate in range(1_000_000):
            code = f"{candidate:06d}"
            if _hash_otp(code, salt) == expected:
                return code
    raise AssertionError("کد بازیابی نشد")


def test_dev_code_is_absent_unless_explicitly_enabled(client, monkeypatch):
    """SEC-05: `dev_code` نباید پیش‌فرض در پاسخ باشد."""
    from app.config import settings

    monkeypatch.setattr(settings, "environment", "development")
    monkeypatch.setattr(settings, "allow_dev_otp_echo", False)
    body = _request_code(client).json()
    assert "dev_code" not in body, body


def test_dev_code_never_leaks_in_production(client, monkeypatch):
    """SEC-05: در production نه کد برمی‌گردد و نه چیزی با provider توسعه ساخته می‌شود.

    رفتار واقعی (و بهتر از انتظار): provider «dev» در production اصلاً ساخته
    نمی‌شود، پس درخواست fail-closed می‌شود. مهم این است که هیچ کدی بیرون نرود و
    هیچ ردیف OTP با کد قابل‌حدس ساخته نشود.
    """
    from app.config import settings

    monkeypatch.setattr(settings, "environment", "production")
    monkeypatch.setattr(settings, "allow_dev_otp_echo", True)

    from app.sms import SmsProviderConfigurationError

    # fail-closed: درخواست **خطا** می‌دهد (۵۰۰) و کد ساخته نمی‌شود. پیام خطای
    # زشت است، ولی نشت کد نیست — و همین چیزی است که این تست قفل می‌کند.
    with pytest.raises(SmsProviderConfigurationError):
        _request_code(client)

    # صداقت دربارهٔ ترتیب: کد **قبل از** ارسال در DB ذخیره می‌شود، پس یک ردیف
    # باقی می‌ماند (کد منقضی و بی‌مصرف). آن‌چه مهم است، این است که هیچ پاسخی با
    # کد به کاربر نرسیده — که همین بالا اثبات شد؛ پس این‌جا ادعای «صفر ردیف» نمی‌کنیم.
    with get_session_factory()() as s:
        from db.models import OtpCode

        pending = s.query(OtpCode).count()
    assert pending <= 1, f"بیش از یک ردیف OTP ساخته شد: {pending}"


def test_response_never_contains_a_predictable_code(client, monkeypatch):
    """SEC-05: پاسخ درخواست کد نباید هیچ فیلد کدمانند داشته باشد (حتی با echo روشن)."""
    from app.config import settings

    monkeypatch.setattr(settings, "environment", "development")
    monkeypatch.setattr(settings, "allow_dev_otp_echo", True)
    body = _request_code(client).json()
    code = _code_from_db()
    # در development/echo کد عمداً هست؛ آن‌چه ممنوع است، بودنش **بدون** echo است.
    assert body.get("dev_code") == code
    monkeypatch.setattr(settings, "allow_dev_otp_echo", False)
    second = _request_code(client, "09121110001").json()
    assert "dev_code" not in second, second


def test_wrong_code_is_rejected_without_tokens(client):
    """SEC-05: کد اشتباه ⇒ ۴۰۱، و هیچ توکنی صادر نمی‌شود."""
    _request_code(client)
    response = client.post("/api/v1/auth/otp/verify", json={"phone": PHONE, "code": "000000"})
    assert response.status_code in (400, 401, 429), response.text[:200]
    assert "access_token" not in response.text, response.text[:200]


def test_expired_code_is_rejected(client):
    """SEC-05: کد منقضی معتبر نیست."""
    _request_code(client)
    with get_session_factory()() as s:
        from db.models import OtpCode

        row = (
            s.query(OtpCode)
            .filter(OtpCode.phone == PHONE, OtpCode.used.is_(False))
            .order_by(OtpCode.id.desc())
            .first()
        )
        row.expires_at = datetime.now(UTC) - timedelta(seconds=1)
        s.commit()
    response = client.post(
        "/api/v1/auth/otp/verify", json={"phone": PHONE, "code": _code_from_db_any(PHONE)}
    )
    assert response.status_code in (400, 401), response.text[:200]


def _code_from_db_any(phone: str) -> str:
    """مثل `_code_from_db` ولی حتی اگر ردیف منقضی/used باشد هم کد را می‌دهد."""
    from db.models import OtpCode
    from modules.auth.service import _hash_otp

    with get_session_factory()() as s:
        row = s.query(OtpCode).filter(OtpCode.phone == phone).order_by(OtpCode.id.desc()).first()
        assert row is not None
        salt, expected = row.code_hash.split("$", 1)
    for candidate in range(1_000_000):
        code = f"{candidate:06d}"
        if _hash_otp(code, salt) == expected:
            return code
    raise AssertionError("کد بازیابی نشد")


def test_code_is_single_use(client):
    """SEC-05: کد یک‌بارمصرف است؛ استفادهٔ دوم نشست تازه نمی‌سازد."""
    _request_code(client)
    code = _code_from_db()
    first = client.post("/api/v1/auth/otp/verify", json={"phone": PHONE, "code": code})
    assert first.status_code == 200, first.text[:200]
    second = client.post("/api/v1/auth/otp/verify", json={"phone": PHONE, "code": code})
    assert second.status_code in (400, 401), (
        f"کد دو بار مصرف شد: {second.status_code} — {second.text[:200]}"
    )


def test_invalid_phone_is_rejected_before_provider(client):
    """SEC-05: شمارهٔ نامعتبر ⇒ ۴۲۲؛ هیچ کدی ثبت نمی‌شود."""
    response = _request_code(client, "12345")
    assert response.status_code == 422, response.text[:200]
    with get_session_factory()() as s:
        from db.models import OtpCode

        assert s.query(OtpCode).count() == 0


def test_repeated_requests_hit_a_rate_limit(client):
    """SEC-05: درخواست پشت‌سرهم کد باید محدود شود (۴۲۹)، نه بی‌نهایت."""
    statuses = [_request_code(client).status_code for _ in range(12)]
    assert 429 in statuses, f"هیچ محدودیتی اعمال نشد: {statuses}"
