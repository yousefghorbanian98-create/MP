"""لایهٔ ارسال پیامک (M28) — الگوی Adapter با ارائه‌دهندگان ایرانی.

قابلیت دلتا/بدون حذف‌نصب: ارائه‌دهنده با تنظیم `sms_provider` تعویض می‌شود؛
حالت توسعه (`dev`) کد را در پاسخ API برمی‌گرداند (مثل قبل — سازگاری عقب‌رو).
"""

from __future__ import annotations

import http.client
import json
import logging
import re
import urllib.error
import urllib.request
from typing import Protocol, runtime_checkable

from app.config import api_ir_sms_base_url, settings

log = logging.getLogger("mp.sms")


def _log_provider_failure(message: str, *args: object, exc: BaseException) -> None:
    """ثبت خطای فراهم‌کننده با traceback بدون متن استثنا (F-29 + AD-6).

    `log.exception` متن استثنا را در traceback می‌گذارد، و متن `URLError`/`HTTPError`
    می‌تواند URL یا کلید API را داشته باشد (تست test_sms::credentials این نشت را گرفت).
    پس نوع استثنا و قاب‌های traceback ثبت می‌شوند، متن آن پنهان می‌شود.
    """
    redacted = RuntimeError("پیام استثنا پنهان شد (ممکن است کلید یا URL در آن باشد)")
    log.error(message, *args, exc_info=(type(exc), redacted, exc.__traceback__))


class SmsProvider(Protocol):
    name: str

    def send(self, phone: str, text: str) -> bool: ...


@runtime_checkable
class OtpSmsProvider(Protocol):
    def send_otp(self, phone: str, code: str) -> bool: ...


def send_otp(provider: SmsProvider, phone: str, code: str, text: str) -> bool:
    """Use a dedicated OTP service when available; preserve generic provider behavior."""
    if isinstance(provider, OtpSmsProvider):
        return provider.send_otp(phone, code)
    return provider.send(phone, text)


class DevSmsProvider:
    """توسعه — پیامک واقعی نمی‌فرستد؛ کد در پاسخ API برمی‌گردد."""

    name = "dev"

    def send(self, phone: str, text: str) -> bool:
        log.info("[SMS-DEV] %s ← %s", phone, text)
        return True


class WebMagfaProvider:
    """درگاه وب‌مغفا (ایران) — مستندات API: ارسال با GET/POST به sms_api_url."""

    name = "webmagfa"

    def send(self, phone: str, text: str) -> bool:
        import json
        import urllib.error
        import urllib.request

        payload = json.dumps(
            {
                "uname": settings.sms_username,
                "pass": settings.sms_password,
                "from": settings.sms_originator,
                "to": [phone],
                "text": text,
            }
        ).encode()
        req = urllib.request.Request(  # noqa: S310 — F-29: https در خط بعد اجبار می‌شود
            settings.sms_api_url,
            data=payload,
            headers={"Content-Type": "application/json"},
        )
        if not settings.sms_api_url.startswith("https://"):
            log.error("[SMS] sms_api_url must be https")
            return False
        try:
            with urllib.request.urlopen(  # nosec B310,nosemgrep  # noqa: S310 — F-29: URL از تنظیمات اپراتور + https اجباری
                req, timeout=10
            ) as resp:
                return 200 <= resp.status < 300
        except urllib.error.HTTPError as exc:
            _log_provider_failure("[SMS-MAGFA] provider returned HTTP %s", exc.code, exc=exc)
            return False
        except urllib.error.URLError as exc:
            _log_provider_failure(
                "[SMS-MAGFA] network request failed (%s)", type(exc.reason).__name__, exc=exc
            )
            return False
        except TimeoutError as exc:
            _log_provider_failure("[SMS-MAGFA] request timed out", exc=exc)
            return False


class KavenegarProvider:
    """کاوه‌نگار — پرکاربردترین درگاه ایرانی."""

    name = "kavenegar"

    def send(self, phone: str, text: str) -> bool:
        import urllib.error
        import urllib.parse
        import urllib.request

        url = f"{settings.sms_api_url.rstrip('/')}/{settings.sms_api_key}/send.json"
        data = urllib.parse.urlencode(
            {"receptor": phone, "message": text, "sender": settings.sms_originator}
        ).encode()
        if not settings.sms_api_url.startswith("https://"):
            log.error("[SMS] sms_api_url must be https")
            return False
        try:
            with urllib.request.urlopen(  # nosec B310,nosemgrep  # noqa: S310 — F-29: URL از تنظیمات اپراتور + https اجباری
                url, data=data, timeout=10
            ) as resp:
                return 200 <= resp.status < 300
        except urllib.error.HTTPError as exc:
            _log_provider_failure("[SMS-KAVENEGAR] provider returned HTTP %s", exc.code, exc=exc)
            return False
        except urllib.error.URLError as exc:
            _log_provider_failure(
                "[SMS-KAVENEGAR] network request failed (%s)", type(exc.reason).__name__, exc=exc
            )
            return False
        except TimeoutError as exc:
            _log_provider_failure("[SMS-KAVENEGAR] request timed out", exc=exc)
            return False


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        # Never forward the bearer token to a redirect target.
        return None


def _api_ir_open(request: urllib.request.Request, *, timeout: int):
    return urllib.request.build_opener(_NoRedirect()).open(request, timeout=timeout)


class ApiIrProvider:
    """api.ir: dedicated OTP plus generic service SMS for Iranian mobiles."""

    name = "api_ir"

    @staticmethod
    def _mobile(phone: str) -> str | None:
        digits = str.maketrans("۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩", "01234567890123456789")
        normalized = phone.translate(digits)
        if normalized.startswith("+98"):
            normalized = "0" + normalized[3:]
        elif normalized.startswith("0098"):
            normalized = "0" + normalized[4:]
        return normalized if re.fullmatch(r"09[0-9]{9}", normalized) else None

    @staticmethod
    def _post(endpoint: str, payload: dict[str, object]) -> object | None:
        base = api_ir_sms_base_url(settings.sms_api_url)
        if base is None:
            log.error("[SMS-API.IR] API origin is not allowed")
            return None
        token = settings.sms_api_key.strip()
        if not token or any(not 0x21 <= ord(char) <= 0x7E for char in token):
            log.error("[SMS-API.IR] API key is missing or invalid")
            return None
        request = urllib.request.Request(  # noqa: S310 — HTTPS origin is allowlisted above  # nosec B310
            f"{base}/api/sw1/{endpoint}",
            data=json.dumps(payload, ensure_ascii=False).encode("utf-8"),
            headers={
                "Accept": "application/json",
                "Authorization": f"Bearer {token}",
                "Content-Type": "application/json",
            },
            method="POST",
        )
        try:
            with _api_ir_open(request, timeout=10) as response:
                if not 200 <= response.status < 300:
                    log.error("[SMS-API.IR] provider returned HTTP %s", response.status)
                    return None
                raw = response.read(65_537)
                if len(raw) > 65_536:
                    log.error("[SMS-API.IR] provider response is too large")
                    return None
                envelope = json.loads(raw)
        except urllib.error.HTTPError as exc:
            _log_provider_failure("[SMS-API.IR] provider returned HTTP %s", exc.code, exc=exc)
            return None
        except urllib.error.URLError as exc:
            _log_provider_failure(
                "[SMS-API.IR] network request failed (%s)", type(exc.reason).__name__, exc=exc
            )
            return None
        except TimeoutError as exc:
            _log_provider_failure("[SMS-API.IR] request timed out", exc=exc)
            return None
        except (http.client.HTTPException, OSError) as exc:
            _log_provider_failure(
                "[SMS-API.IR] network request failed (%s)", type(exc).__name__, exc=exc
            )
            return None
        except (ValueError, RecursionError) as exc:
            _log_provider_failure("[SMS-API.IR] invalid provider response", exc=exc)
            return None
        if not isinstance(envelope, dict) or envelope.get("success") is not True:
            log.error("[SMS-API.IR] provider rejected request")
            return None
        return envelope.get("data")

    def send_otp(self, phone: str, code: str) -> bool:
        mobile = self._mobile(phone)
        if mobile is None or not re.fullmatch(r"[0-9]{6}", code):
            log.error("[SMS-API.IR] invalid Iranian mobile or OTP")
            return False
        # Official template 2 is the verification-code template; it does not need a sender line.
        return self._post("SmsOTP", {"code": code, "mobile": mobile, "template": 2}) is True

    def send(self, phone: str, text: str) -> bool:
        mobile = self._mobile(phone)
        if mobile is None or not text.strip():
            log.error("[SMS-API.IR] invalid Iranian mobile or empty message")
            return False
        data = self._post("SendSms", {"message": text, "mobiles": [mobile]})
        if data is True:
            return True
        if type(data) is int:
            return data > 0
        return (
            isinstance(data, str)
            and data.isascii()
            and data.isdigit()
            and any(digit != "0" for digit in data)
        )


_PROVIDERS: dict[str, type] = {
    "dev": DevSmsProvider,
    "webmagfa": WebMagfaProvider,
    "kavenegar": KavenegarProvider,
    "api_ir": ApiIrProvider,
    "api.ir": ApiIrProvider,
}


class SmsProviderConfigurationError(RuntimeError):
    """Provider selection must never silently downgrade to development SMS."""


def get_sms_provider() -> SmsProvider:
    cls = _PROVIDERS.get(settings.sms_provider)
    if cls is None:
        raise SmsProviderConfigurationError(
            f"SMS provider is not supported: {settings.sms_provider!r}"
        )
    if cls is DevSmsProvider and settings.environment == "production":
        raise SmsProviderConfigurationError(
            "The development SMS provider is disabled in production"
        )
    return cls()
