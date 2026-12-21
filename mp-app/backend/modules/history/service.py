"""تاریخچهٔ یکپارچهٔ پرداخت و حضور (WC-407 / G-04).

دامنه، بازه‌های مجاز هر نقش و قرارداد endpoint در
`docs/MuscleParadise/SPEC-HISTORY-WC-407-2026-12-21.md` ثبت شده است.

قاعده: گیت صفحه در casbin است، اما محدودیت بازه/رویداد/روش بر پایهٔ نقش
داخل همین سرویس اعمال می‌شود؛ چون casbin سطح-مسیر است و این محدودیت‌ها
به پارامترهای درخواست و نقش بستگی دارند.
"""

from __future__ import annotations

from datetime import UTC, date, datetime, time, timedelta
from zoneinfo import ZoneInfo

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.errors import ApiError, ForbiddenError
from db.models import CheckIn, Member, Payment, User

TEHRAN = ZoneInfo("Asia/Tehran")
RULE_VERSION = "history-1.0"

PAYMENT_METHODS: tuple[str, ...] = ("cash", "card", "card_to_card", "wallet")
CHECKIN_METHODS: tuple[str, ...] = ("qr", "face", "manual")
ALL_METHODS: tuple[str, ...] = PAYMENT_METHODS + CHECKIN_METHODS
ALL_EVENTS: tuple[str, ...] = ("payment", "checkin")


class RolePolicy:
    __slots__ = ("max_range_days", "events", "methods")

    def __init__(
        self,
        *,
        max_range_days: int | None,
        events: tuple[str, ...],
        methods: tuple[str, ...],
    ) -> None:
        self.max_range_days = max_range_days
        self.events = events
        self.methods = methods


ROLE_POLICY: dict[str, RolePolicy] = {
    "super_admin": RolePolicy(max_range_days=None, events=ALL_EVENTS, methods=ALL_METHODS),
    "admin": RolePolicy(max_range_days=None, events=ALL_EVENTS, methods=ALL_METHODS),
    "manager": RolePolicy(max_range_days=90, events=ALL_EVENTS, methods=ALL_METHODS),
    "reception": RolePolicy(max_range_days=30, events=ALL_EVENTS, methods=ALL_METHODS),
    "coach": RolePolicy(max_range_days=7, events=("checkin",), methods=CHECKIN_METHODS),
}


def policy_for(role: str) -> RolePolicy:
    policy = ROLE_POLICY.get(role)
    if policy is None:
        raise ForbiddenError("نقش شما برای تاریخچه مجاز نیست", code="role_forbidden")
    return policy


def resolve_range(
    policy: RolePolicy, from_day: date | None, to_day: date | None, today: date
) -> tuple[date, date]:
    end = to_day or today
    start = from_day or (end - timedelta(days=6))
    if end > today:
        raise ApiError("تاریخ پایان نمی‌تواند بعد از امروز باشد", code="invalid_period")
    if start > end:
        raise ApiError("بازهٔ تاریخ نامعتبر است (from بعد از to)", code="invalid_period")
    days = (end - start).days + 1
    if policy.max_range_days is not None and days > policy.max_range_days:
        raise ForbiddenError(
            f"بازهٔ تاریخ برای این نقش حداکثر {policy.max_range_days} روز است",
            code="range_forbidden",
        )
    return start, end


def resolve_filters(
    policy: RolePolicy, event_type: str | None, method: str | None
) -> tuple[tuple[str, ...], str | None]:
    if event_type is not None and event_type not in policy.events:
        raise ForbiddenError("این نوع رویداد برای نقش شما مجاز نیست", code="event_forbidden")
    events = (event_type,) if event_type else policy.events
    if method is None:
        return events, None
    if method not in policy.methods:
        raise ForbiddenError("این روش برای نقش شما مجاز نیست", code="method_forbidden")
    kind = "payment" if method in PAYMENT_METHODS else "checkin"
    if kind not in events:
        raise ApiError("روش انتخاب‌شده با نوع رویداد هم‌خوان نیست", code="invalid_method")
    return events, method


def _iso_utc(value: datetime | None) -> str | None:
    if value is None:
        return None
    if value.tzinfo is None:
        value = value.replace(tzinfo=UTC)
    return value.astimezone(UTC).isoformat()


def _day_bounds(start: date, end: date) -> tuple[datetime, datetime]:
    """مرزهای UTC بازهٔ تهران: [شروع روز اول، شروع روز بعد از پایان)."""
    start_local = datetime.combine(start, time(0, 0), tzinfo=TEHRAN)
    end_local = datetime.combine(end + timedelta(days=1), time(0, 0), tzinfo=TEHRAN)
    return start_local.astimezone(UTC), end_local.astimezone(UTC)


def _event_row(
    *,
    event_type: str,
    event_id: int,
    member_id: int,
    member_name: str | None,
    occurred_at: datetime | None,
    method: str,
    **extra,
) -> dict:
    """یک شکل پاسخ برای هر دو نوع رویداد؛ کلیدهای غایب صریحاً خالی/None می‌مانند."""
    row = {
        "event_type": event_type,
        "id": event_id,
        "member_id": member_id,
        "member_name": member_name or "",
        "occurred_at": _iso_utc(occurred_at) or "",
        "method": method,
        "amount_rial": None,
        "status": None,
        "reference_id": "",
        "description": "",
        "result": None,
        "denial_reason": "",
        "checked_out_at": None,
    }
    row.update(extra)
    return row


def _scoped(stmt, *, model, occurred, start_utc, end_utc, member_id, method, limit):
    """فیلتر مشترک هر دو نوع رویداد: بازهٔ تهران، عضو، روش و سقف ردیف."""
    stmt = (
        stmt.where(occurred >= start_utc, occurred < end_utc)
        .order_by(occurred.desc(), model.id.desc())
        .limit(limit)
    )
    if member_id is not None:
        stmt = stmt.where(model.member_id == member_id)
    if method is not None:
        stmt = stmt.where(model.method == method)
    return stmt


def _payment_events(
    db: Session,
    start_utc: datetime,
    end_utc: datetime,
    *,
    member_id: int | None,
    method: str | None,
    limit: int,
) -> list[dict]:
    occurred = func.coalesce(Payment.paid_at, Payment.created_at)
    stmt = _scoped(
        select(
            Payment.id,
            Payment.member_id,
            User.full_name,
            occurred.label("occurred_at"),
            Payment.amount_rial,
            Payment.method,
            Payment.status,
            Payment.reference_id,
            Payment.description,
        )
        .join(Member, Member.id == Payment.member_id)
        .join(User, User.id == Member.user_id),
        model=Payment,
        occurred=occurred,
        start_utc=start_utc,
        end_utc=end_utc,
        member_id=member_id,
        method=method,
        limit=limit,
    )
    return [
        _event_row(
            event_type="payment",
            event_id=pid,
            member_id=mid,
            member_name=name,
            occurred_at=at,
            method=pay_method,
            amount_rial=amount,
            status=status,
            reference_id=reference or "",
            description=description or "",
        )
        for pid, mid, name, at, amount, pay_method, status, reference, description in db.execute(
            stmt
        ).all()
    ]


def _checkin_events(
    db: Session,
    start_utc: datetime,
    end_utc: datetime,
    *,
    member_id: int | None,
    method: str | None,
    limit: int,
) -> list[dict]:
    stmt = _scoped(
        select(
            CheckIn.id,
            CheckIn.member_id,
            User.full_name,
            CheckIn.created_at,
            CheckIn.method,
            CheckIn.result,
            CheckIn.denial_reason,
            CheckIn.checked_out_at,
        )
        .join(Member, Member.id == CheckIn.member_id)
        .join(User, User.id == Member.user_id),
        model=CheckIn,
        occurred=CheckIn.created_at,
        start_utc=start_utc,
        end_utc=end_utc,
        member_id=member_id,
        method=method,
        limit=limit,
    )
    return [
        _event_row(
            event_type="checkin",
            event_id=cid,
            member_id=mid,
            member_name=name,
            occurred_at=created,
            method=ck_method,
            result=result,
            denial_reason=reason or "",
            checked_out_at=_iso_utc(checkout),
        )
        for cid, mid, name, created, ck_method, result, reason, checkout in db.execute(
            stmt
        ).all()
    ]


def list_history(
    db: Session,
    *,
    user,
    from_day: date | None = None,
    to_day: date | None = None,
    member_id: int | None = None,
    event_type: str | None = None,
    method: str | None = None,
    limit: int = 100,
    now: datetime | None = None,
) -> dict:
    policy = policy_for(user.role)
    now = now or datetime.now(UTC)
    if now.tzinfo is None:
        now = now.replace(tzinfo=UTC)
    today = now.astimezone(TEHRAN).date()
    start_day, end_day = resolve_range(policy, from_day, to_day, today)
    events, effective_method = resolve_filters(policy, event_type, method)
    start_utc, end_utc = _day_bounds(start_day, end_day)

    items: list[dict] = []
    if "payment" in events and (effective_method is None or effective_method in PAYMENT_METHODS):
        items.extend(
            _payment_events(
                db,
                start_utc,
                end_utc,
                member_id=member_id,
                method=effective_method,
                limit=limit,
            )
        )
    if "checkin" in events and (effective_method is None or effective_method in CHECKIN_METHODS):
        items.extend(
            _checkin_events(
                db,
                start_utc,
                end_utc,
                member_id=member_id,
                method=effective_method,
                limit=limit,
            )
        )
    items.sort(key=lambda item: (item["occurred_at"], item["event_type"], item["id"]), reverse=True)
    items = items[:limit]
    return {
        "items": items,
        "count": len(items),
        "from_date": start_day.isoformat(),
        "to_date": end_day.isoformat(),
        "event_type": event_type or "all",
        "method": effective_method,
        "member_id": member_id,
        "limits": {
            "max_range_days": policy.max_range_days,
            "events": list(policy.events),
            "methods": list(policy.methods),
        },
        "rule_version": RULE_VERSION,
        "generated_at": now.isoformat(),
    }
