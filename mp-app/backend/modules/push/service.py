"""قرارداد پوش وب (VAPID) — OPS-13، تصمیم مالک ۲۰۲۶-۱۱-۲۹.

# قاعده‌ها

- **کلید از env، نه از کد.** `MP_VAPID_PUBLIC_KEY` / `MP_VAPID_PRIVATE_KEY`
  base64url. تنظیم‌نشده یا نامعتبر ⇒ `push_disabled` (۵۰۳) و هیچ crash.
  همان الگوی `MP_METRICS_TOKEN` که سال‌ها کار کرده است.
- **کلید خصوصی هرگز از این ماژول بیرون نمی‌رود.** تنها تابعی که به آن دسترسی
  دارد `_private_key()` است و هیچ مسیری آن را برنمی‌گرداند (گیت G41 این را با
  جهش قرمز می‌سنجد).
- **`member_id` از نشست.** بدنهٔ درخواست اجازه ندارد بگوید اشتراک برای چه کسی است
  (همان یافتهٔ G24: actor از payload ممنوع).

# چه چیزی این‌جا *نیست*

ارسال واقعی (`webpush`/`pywebpush`) عمداً ساخته نشده است: بدون دستگاه واقعی و
کلید تولید، «ارسال شد» ادعای بی‌شاهد می‌شود. آن بخش در `RELEASE-READINESS.md`
با برچسب `DEVICE_REQUIRED` می‌ماند. این‌جا فقط **قرارداد** ساخته می‌شود: ثبت،
ابطال، و مرز کلید.
"""

from __future__ import annotations

import base64
import binascii
from datetime import UTC, datetime

from fastapi import status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.config import settings
from app.errors import ApiError, ForbiddenError, NotFoundError
from db.models import Member, PushSubscription

# VAPID/P-256: کلید عمومی یک نقطهٔ فشرده‌نشدهٔ ۶۵ بایتی است (۰x04 + X + Y)
# که در base64url دقیقاً ۸۷ کاراکتر می‌شود؛ ۸۸ کاراکتر هم پذیرفته می‌شود چون
# برخی کتابخانه‌ها padding می‌گذارند. کلید خصوصی ساده ۳۲ بایت است.
PUBLIC_KEY_BYTES = 65
PUBLIC_KEY_UNCOMPRESSED_PREFIX = b"\x04"
PRIVATE_KEY_BYTES = 32
MIN_PUBLIC_KEY_CHARS = 87
MAX_PUBLIC_KEY_CHARS = 88
MAX_ENDPOINT_CHARS = 512


def push_disabled_error() -> ApiError:
    """۵۰۳ با دلیل صریح — نه ۵۰۰، نه crash."""
    return ApiError(
        "پوش وب روی این سرور فعال نیست (کلید VAPID تنظیم نشده است)",
        status.HTTP_503_SERVICE_UNAVAILABLE,
        "push_disabled",
    )


def _decode_base64url(value: str) -> bytes | None:
    if not value:
        return None
    try:
        return base64.urlsafe_b64decode(value + "=" * (-len(value) % 4))
    except (binascii.Error, ValueError):
        return None


def public_key_problems(public_key: str | None = None) -> list[str]:
    """شکل کلید عمومی: ۸۷–۸۸ کاراکتر base64url و ۶۵ بایت با پیشوند 0x04."""
    key = settings.vapid_public_key if public_key is None else public_key
    if not key:
        return ["MP_VAPID_PUBLIC_KEY تنظیم نشده است"]
    problems: list[str] = []
    if not MIN_PUBLIC_KEY_CHARS <= len(key) <= MAX_PUBLIC_KEY_CHARS:
        problems.append(
            f"طول کلید عمومی {len(key)} کاراکتر است؛ باید "
            f"{MIN_PUBLIC_KEY_CHARS}–{MAX_PUBLIC_KEY_CHARS} باشد"
        )
    if any(ch in key for ch in "+/="):
        problems.append("کلید عمومی باید base64url باشد (بدون +، /، =)")
    raw = _decode_base64url(key)
    if raw is None:
        problems.append("کلید عمومی base64url معتبر نیست")
    elif len(raw) != PUBLIC_KEY_BYTES:
        problems.append(f"کلید عمومی پس از decode {len(raw)} بایت است؛ باید ۶۵ باشد")
    elif not raw.startswith(PUBLIC_KEY_UNCOMPRESSED_PREFIX):
        problems.append("کلید عمومی نقطهٔ فشرده‌نشده (پیشوند 0x04) نیست")
    return problems


def private_key_problems(private_key: str | None = None) -> list[str]:
    key = settings.vapid_private_key if private_key is None else private_key
    if not key:
        return ["MP_VAPID_PRIVATE_KEY تنظیم نشده است"]
    raw = _decode_base64url(key)
    if raw is None:
        return ["کلید خصوصی base64url معتبر نیست"]
    if len(raw) != PRIVATE_KEY_BYTES:
        return [f"کلید خصوصی پس از decode {len(raw)} بایت است؛ باید ۳۲ باشد"]
    return []


def config_problems() -> list[str]:
    """همهٔ مشکلات پیکربندی — برای گزارش و گیت؛ هیچ‌کدام باعث crash نمی‌شود."""
    return public_key_problems() + private_key_problems()


def push_enabled() -> bool:
    """فعال فقط وقتی **هر دو** کلید سالم باشند؛ هر نقصی ⇒ خاموشی (fail-closed)."""
    return not config_problems()


def public_key() -> str:
    if not push_enabled():
        raise push_disabled_error()
    return settings.vapid_public_key


def _member_of(db: Session, user_id: int) -> Member:
    member = db.scalar(select(Member).where(Member.user_id == user_id))
    if member is None:
        raise ForbiddenError("این حساب پروفایل عضو ندارد", code="member_profile_required")
    return member


def _clean(value: str, field: str, *, max_chars: int) -> str:
    text = (value or "").strip()
    if not text:
        raise ApiError(
            f"{field} خالی است", status.HTTP_422_UNPROCESSABLE_ENTITY, "invalid_push_key"
        )
    if len(text) > max_chars:
        raise ApiError(
            f"{field} بلندتر از {max_chars} کاراکتر است",
            status.HTTP_422_UNPROCESSABLE_ENTITY,
            "invalid_push_key",
        )
    return text


def subscribe(
    db: Session,
    *,
    user_id: int,
    endpoint: str,
    p256dh: str,
    auth: str,
) -> PushSubscription:
    """ثبت/تازه‌سازی اشتراک برای **عضو نشست** — `member_id` پارامتر نیست، عمداً."""
    if not push_enabled():
        raise push_disabled_error()
    member = _member_of(db, user_id)
    endpoint = _clean(endpoint, "endpoint", max_chars=MAX_ENDPOINT_CHARS)
    if not endpoint.lower().startswith("https://"):
        # مرورگر همیشه HTTPS می‌دهد؛ HTTP یعنی ورودیِ دست‌ساز.
        raise ApiError(
            "endpoint باید با https:// شروع شود",
            status.HTTP_422_UNPROCESSABLE_ENTITY,
            "invalid_push_endpoint",
        )
    p256dh = _clean(p256dh, "p256dh", max_chars=160)
    auth = _clean(auth, "auth", max_chars=80)

    now = datetime.now(UTC)
    existing = db.scalar(select(PushSubscription).where(PushSubscription.endpoint == endpoint))
    if existing is not None:
        if existing.member_id != member.id:
            # همان دستگاه، حساب دیگر: مالکیت اشتراک جابه‌جا نمی‌شود؛ ردیف قبلی
            # باید ابطال شود و ردیف تازه مال عضو تازه است.
            existing.revoked_at = now
            existing.endpoint = f"{endpoint}#revoked-{existing.id}"
        else:
            existing.p256dh = p256dh
            existing.auth = auth
            existing.revoked_at = None
            existing.last_seen_at = now
            db.commit()
            db.refresh(existing)
            return existing

    subscription = PushSubscription(
        member_id=member.id,
        endpoint=endpoint,
        p256dh=p256dh,
        auth=auth,
        last_seen_at=now,
    )
    db.add(subscription)
    db.commit()
    db.refresh(subscription)
    return subscription


def unsubscribe(db: Session, *, user_id: int, endpoint: str) -> PushSubscription:
    """ابطال اشتراک خودِ عضو؛ اشتراک عضو دیگر = ۴۰۴ (نه ۲۰۰، نه ۴۰۳)."""
    if not push_enabled():
        raise push_disabled_error()
    member = _member_of(db, user_id)
    endpoint = _clean(endpoint, "endpoint", max_chars=MAX_ENDPOINT_CHARS)
    subscription = db.scalar(
        select(PushSubscription).where(
            PushSubscription.endpoint == endpoint,
            PushSubscription.member_id == member.id,
            PushSubscription.revoked_at.is_(None),
        )
    )
    if subscription is None:
        raise NotFoundError("اشتراک پوش فعالی با این endpoint برای شما نیست")
    subscription.revoked_at = datetime.now(UTC)
    db.commit()
    db.refresh(subscription)
    return subscription
