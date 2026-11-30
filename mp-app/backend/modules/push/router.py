"""روتر پوش وب (OPS-13) — سه endpoint با مرز روشن.

| endpoint | احراز هویت | چرا |
|---|---|---|
| `GET /push/public-key` | عمومی | مرورگر پیش از ساخت اشتراک فقط کلید عمومی را می‌خواهد |
| `POST /push/subscribe` | نشست عضو (casbin) | `member_id` از نشست، هرگز از بدنه |
| `POST /push/unsubscribe` | نشست عضو (casbin) | ابطال فقط برای اشتراک خودِ عضو |

دو روتر جدا است (نه یک روتر با گارد اختیاری): `public-key` عمداً بدون گارد است و
باید در `route_guard_gate.PUBLIC` با دلیل ثبت شود؛ بقیه گارد سطح‌روتر دارند —
همان الگویی که بقیهٔ ماژول‌ها دارند.

بدون کلید VAPID هر سه ۵۰۳ می‌دهند (fail-closed) — نه ۵۰۰ و نه crash.
"""

from __future__ import annotations

from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field

from app.deps import CurrentUser, DbSession, require_permission
from modules.push import service

public_router = APIRouter(prefix="/push", tags=["push"])
protected_router = APIRouter(
    prefix="/push", tags=["push"], dependencies=[Depends(require_permission())]
)


class PublicKeyResponse(BaseModel):
    public_key: str
    # فقط algo — هیچ فیلد دیگری (خصوصاً کلید خصوصی) در این پاسخ نیست.
    algorithm: str = "vapid-p256"


class SubscribeRequest(BaseModel):
    endpoint: str = Field(..., max_length=service.MAX_ENDPOINT_CHARS)
    p256dh: str = Field(..., max_length=160)
    auth: str = Field(..., max_length=80)


class EndpointRequest(BaseModel):
    endpoint: str = Field(..., max_length=service.MAX_ENDPOINT_CHARS)


class SubscriptionResponse(BaseModel):
    endpoint: str
    revoked: bool
    created_at: str


@public_router.get("/public-key", summary="کلید عمومی VAPID (بدون احراز هویت)")
def public_key() -> PublicKeyResponse:
    """کلید عمومی برای `pushManager.subscribe`؛ تنظیم‌نشده ⇒ ۵۰۳."""
    return PublicKeyResponse(public_key=service.public_key())


@protected_router.post("/subscribe", summary="ثبت اشتراک پوش برای عضو نشست")
def subscribe(
    payload: SubscribeRequest,
    db: DbSession,
    user: CurrentUser,
) -> SubscriptionResponse:
    subscription = service.subscribe(
        db,
        user_id=user.id,
        endpoint=payload.endpoint,
        p256dh=payload.p256dh,
        auth=payload.auth,
    )
    return SubscriptionResponse(
        endpoint=subscription.endpoint,
        revoked=subscription.revoked_at is not None,
        created_at=subscription.created_at.isoformat(),
    )


@protected_router.post("/unsubscribe", summary="ابطال اشتراک پوش خودِ عضو")
def unsubscribe(
    payload: EndpointRequest,
    db: DbSession,
    user: CurrentUser,
) -> SubscriptionResponse:
    subscription = service.unsubscribe(db, user_id=user.id, endpoint=payload.endpoint)
    return SubscriptionResponse(
        endpoint=subscription.endpoint,
        revoked=subscription.revoked_at is not None,
        created_at=subscription.created_at.isoformat(),
    )
