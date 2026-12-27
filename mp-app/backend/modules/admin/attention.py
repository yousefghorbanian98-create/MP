"""F10-12 — کارت‌های «نیازمند توجه» داشبورد کارکنان.

هر کارت فقط از رکوردهای واقعی DB ساخته می‌شود. اگر موردی نباشد، `count` صفر
است — هیچ موردی ساخته نمی‌شود و هیچ عددی حدس زده نمی‌شود.

چهار کارت:
- `expiring_memberships`: اشتراک فعالی که تا ۷ روز آینده تمام می‌شود.
- `pending_receipts`: فیش کارت‌به‌کارت در صف بازبینی (`in_review`).
- `pending_payments`: پرداخت با وضعیت `pending` (منتظر پرداخت/تأیید).
- `members_without_membership`: عضو بدون هیچ رکورد اشتراک (وضعیت نامعلوم).
"""

from __future__ import annotations

import math
from datetime import UTC, datetime, timedelta

from sqlalchemy import select
from sqlalchemy.orm import Session

from db.models import Member, Membership, Payment, PaymentReceipt, User

ATTENTION_RULE_VERSION = "admin-attention-1.0"
EXPIRING_DAYS = 7
MAX_ITEMS = 5


def attention_cards(db: Session) -> dict:
    now = datetime.now(UTC)
    horizon = now + timedelta(days=EXPIRING_DAYS)

    members = {m.id: m for m in db.scalars(select(Member))}
    names: dict[int, str] = {}
    if members:
        names = dict(
            db.execute(
                select(User.id, User.full_name).where(
                    User.id.in_([m.user_id for m in members.values()])
                )
            ).all()
        )

    def member_name(mid: int) -> str:
        m = members.get(mid)
        name = names.get(m.user_id, "") if m else ""
        return name or f"عضو {mid}"

    # ۱) اشتراک‌های نزدیک انقضا — آخرین اشتراک هر عضو ملاک است.
    latest: dict[int, Membership] = {}
    for ms in db.scalars(
        select(Membership).order_by(Membership.member_id, Membership.expires_at.desc())
    ):
        latest.setdefault(ms.member_id, ms)

    expiring: list[dict] = []
    for mid, ms in latest.items():
        expires = ms.expires_at if ms.expires_at.tzinfo else ms.expires_at.replace(tzinfo=UTC)
        if ms.status == "active" and now <= expires <= horizon:
            days_left = math.ceil((expires - now).total_seconds() / 86400)
            expiring.append(
                {
                    "member_id": mid,
                    "title": member_name(mid),
                    "detail": f"{days_left} روز باقی‌مانده · {ms.plan_name or 'اشتراک'}",
                    "days_left": days_left,
                }
            )
    expiring.sort(key=lambda item: item["days_left"])

    # ۲) فیش‌های در صف بازبینی.
    receipt_rows = db.execute(
        select(PaymentReceipt.payment_id, Payment.member_id, Payment.amount_rial)
        .join(Payment, Payment.id == PaymentReceipt.payment_id)
        .where(PaymentReceipt.status == "in_review")
        .order_by(PaymentReceipt.id.desc())
    ).all()
    receipt_items = [
        {
            "member_id": mid,
            "title": member_name(mid),
            "detail": f"پرداخت #{payment_id} · {int(amount):,} ریال در انتظار بازبینی",
        }
        for payment_id, mid, amount in receipt_rows
    ]

    # ۳) پرداخت‌های باز با وضعیت pending.
    pending_rows = db.execute(
        select(Payment.id, Payment.member_id, Payment.amount_rial)
        .where(Payment.status == "pending")
        .order_by(Payment.id.desc())
    ).all()
    pending_items = [
        {
            "member_id": mid,
            "title": member_name(mid),
            "detail": f"پرداخت #{payment_id} · {int(amount):,} ریال",
        }
        for payment_id, mid, amount in pending_rows
    ]

    # ۴) اعضای بدون هیچ اشتراک (وضعیت نامعلوم، نه منقضی).
    no_membership = sorted(mid for mid in members if mid not in latest)
    no_membership_items = [
        {
            "member_id": mid,
            "title": member_name(mid),
            "detail": "هیچ اشتراکی ثبت نشده است",
        }
        for mid in no_membership
    ]

    cards = [
        {
            "key": "expiring_memberships",
            "title": "اشتراک‌های نزدیک انقضا",
            "hint": f"اشتراک فعالی که تا {EXPIRING_DAYS} روز آینده تمام می‌شود",
            "severity": "warning",
            "count": len(expiring),
            "page": "members",
            "items": expiring[:MAX_ITEMS],
        },
        {
            "key": "pending_receipts",
            "title": "فیش‌های در انتظار بازبینی",
            "hint": "فیش کارت‌به‌کارت که هنوز تأیید یا رد نشده است",
            "severity": "warning",
            "count": len(receipt_items),
            "page": "finance",
            "items": receipt_items[:MAX_ITEMS],
        },
        {
            "key": "pending_payments",
            "title": "پرداخت‌های در انتظار",
            "hint": "پرداخت با وضعیت pending",
            "severity": "info",
            "count": len(pending_items),
            "page": "finance",
            "items": pending_items[:MAX_ITEMS],
        },
        {
            "key": "members_without_membership",
            "title": "اعضای بدون اشتراک",
            "hint": "عضو ثبت‌شده که هیچ رکورد اشتراکی ندارد",
            "severity": "info",
            "count": len(no_membership_items),
            "page": "members",
            "items": no_membership_items[:MAX_ITEMS],
        },
    ]
    return {
        "rule_version": ATTENTION_RULE_VERSION,
        "expiring_days": EXPIRING_DAYS,
        "cards": cards,
        "total_items": sum(card["count"] for card in cards),
        "generated_at": datetime.now(UTC).isoformat(),
    }
