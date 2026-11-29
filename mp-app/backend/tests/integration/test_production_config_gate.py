"""G30 `PRODUCTION_CONFIG_VALIDATOR` — OPS-03: تنظیمات production باید خودش را رد کند.

# چرا این گیت

`Settings.validate_production_configuration` هفت خانوادهٔ پیکربندی را می‌سنجد (secret،
biometric، SMS، trusted proxy، Valkey، CORS، پرداخت). تا امروز فقط یک تست
golden وجود داشت که متن پیام‌ها را قفل می‌کرد؛ اگر کسی **یک خانوادهٔ کامل** را از فهرست
حذف می‌کرد، هیچ‌چیز دربارهٔ «آن پیکربندی دیگر رد نمی‌شود» قرمز نمی‌شد.

این گیت برای هر خانواده یک پیکربندی **بد** مصنوعی می‌سازد (بدون هیچ مقدار واقعی) و
می‌خواهد ساخت Settings(environment="production") شکست بخورد؛ و یک پیکربندی **خوب**
می‌سازد که باید قبول شود — تا گیت با «همه را رد کن» سبز نشود.

# چه چیزی اثبات نمی‌شود

این‌که مقدارهای production واقعی درست‌اند (`OWNER_DECISION` + `DEVICE_REQUIRED`):
هیچ secret واقعی در تست نیست، فقط رشته‌های ساختگی با طول/شکل معتبر.
"""

from __future__ import annotations

import base64
import secrets

import pytest
from pydantic import ValidationError

from app.config import Settings

GOOD = {
    "environment": "production",
    "secret_key": secrets.token_urlsafe(48),
    "biometric_key": base64.b64encode(b"b" * 32).decode(),
    "sms_provider": "kavenegar",
    "sms_api_url": "https://sms.invalid/api",
    "sms_api_key": "synthetic-key-not-real",
    "sms_originator": "1000",
    "trusted_proxies": "10.0.0.0/24",
    "valkey_url": "redis://valkey.internal:6379/0",
    "cors_origins": "https://studio.invalid",
    "payment_gateway": "manual",
    "payment_sandbox": False,
}


def _settings(**overrides) -> Settings:
    payload = {**GOOD, **overrides}
    return Settings(**payload)


def test_a_well_formed_production_config_is_accepted():
    """گیت باید با «رد کردن همه‌چیز» سبز نشود."""
    assert _settings().environment == "production"


FAMILIES = [
    ("secret", {"secret_key": "short"}),
    ("secret_fixture", {"secret_key": "dev-secret-change-in-production-x"}),
    ("biometric", {"biometric_key": ""}),
    ("biometric_shape", {"biometric_key": base64.b64encode(b"x" * 16).decode()}),
    ("sms_provider", {"sms_provider": "dev"}),
    ("sms_missing", {"sms_api_key": ""}),
    ("proxy", {"trusted_proxies": ""}),
    ("proxy_shape", {"trusted_proxies": "not-an-ip"}),
    ("valkey", {"valkey_url": "redis://localhost:6379/0"}),
    ("cors", {"cors_origins": "*"}),
    ("cors_scheme", {"cors_origins": "http://studio.invalid"}),
    ("payment_gateway", {"payment_gateway": "mock"}),
    ("payment_sandbox", {"payment_gateway": "manual", "payment_sandbox": True}),
]


@pytest.mark.parametrize(("family", "override"), FAMILIES, ids=[f[0] for f in FAMILIES])
def test_each_config_family_is_rejected(family: str, override: dict):
    with pytest.raises(ValidationError) as failure:
        _settings(**override)
    assert "production" in str(failure.value), family


def test_every_family_check_is_still_wired_in():
    """حذف یک خانواده از فهرست `validate_production_configuration` باید قرمز شود."""
    import inspect

    source = inspect.getsource(Settings.validate_production_configuration)
    for name in (
        "_secret_problems",
        "_biometric_problems",
        "_sms_problems",
        "_proxy_problems",
        "_valkey_problems",
        "_cors_problems",
        "_payment_problems",
    ):
        assert name in source, f"{name} از زنجیرهٔ اعتبارسنجی حذف شده است"
    # و هر خانواده واقعاً یک متد است، نه نام تزئینی.
    for name in ("_secret_problems", "_cors_problems", "_payment_problems"):
        assert callable(getattr(Settings, name))


def test_development_defaults_are_not_blocked():
    """اعتبارسنجی production نباید توسعه را قفل کند (وگرنه محلی هیچ‌چیز اجرا نمی‌شود)."""
    dev = Settings(environment="development")
    assert dev.environment == "development"
