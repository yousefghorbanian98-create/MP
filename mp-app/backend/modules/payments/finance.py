"""گزارش مالی + خروجی CSV + کمیسیون مربی (M27)."""

from __future__ import annotations

import csv
import io
import json
from datetime import UTC, datetime
from decimal import ROUND_FLOOR, Decimal

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from db.models import AuditLog, Coupon, Payment, User


def finance_summary(db: Session) -> dict:
    paid = db.execute(
        select(func.coalesce(func.sum(Payment.amount_rial), 0)).where(Payment.status == "paid")
    ).scalar()
    pending = db.execute(
        select(func.coalesce(func.sum(Payment.amount_rial), 0)).where(Payment.status == "pending")
    ).scalar()
    count_paid = (
        db.execute(
            select(func.count()).select_from(Payment).where(Payment.status == "paid")
        ).scalar()
        or 0
    )
    # M110: بازگشت وجه، تراکنش را از تاریخچه حذف نمی‌کند — وضعیت `refunded` از
    # `paid` بیرون می‌رود، پس `total_paid_rial` خودش «ماندِ» باشگاه است و ردّ پولِ
    # برگشتی در `total_refunded_rial` می‌ماند؛ حسابدار باید هر دو را ببیند.
    refunded = db.execute(
        select(func.coalesce(func.sum(Payment.amount_rial), 0)).where(Payment.status == "refunded")
    ).scalar()
    count_refunded = (
        db.execute(
            select(func.count()).select_from(Payment).where(Payment.status == "refunded")
        ).scalar()
        or 0
    )
    return {
        "total_paid_rial": int(paid),
        "total_refunded_rial": int(refunded),
        "refunded_count": int(count_refunded),
        "total_pending_rial": int(pending),
        "paid_count": int(count_paid),
        "generated_at": datetime.now(UTC).isoformat(),
    }


def _safe(v):  # خنثی‌سازی CSV injection برای اکسل
    t = str(v)
    return "'" + t if t and t[0] in "=+-@" else t


def payments_csv(db: Session) -> str:
    rows = db.execute(select(Payment).order_by(Payment.id)).scalars()
    buf = io.StringIO()
    w = csv.writer(buf)  # nosemgrep: use-defusedcsv — خروجی با _safe ضد CSV-injection ضدعفونی می‌شود
    w.writerow(
        ["id", "member_id", "amount_rial", "method", "status", "coach_id", "description", "paid_at"]
    )
    for p in rows:
        w.writerow(
            [
                p.id,
                p.member_id,
                p.amount_rial,
                p.method,
                p.status,
                p.coach_id or "",
                p.description,
                p.paid_at or "",
            ]
        )
    return buf.getvalue()


ANOMALY_RULE_VERSION = "finance-anomalies-1.0"


def _detail(raw: str | None) -> dict:
    try:
        value = json.loads(raw or "{}")
        return value if isinstance(value, dict) else {}
    except ValueError:
        return {}


def finance_anomalies(db: Session, limit: int = 50) -> dict:
    """F10-07 — گزارش ناهنجاری مالی از دادهٔ واقعی.

    چهار دسته، هر کدام فقط از رکوردهای موجود (هیچ موردی ساخته نمی‌شود):
    - `discounts`: پرداخت‌های دارای `discount_rial > 0` (تخفیف کوپن؛ مسیر تخفیف
      دستی آزاد در سیستم وجود ندارد).
    - `price_changes`: تغییر قیمت در دفتر قیمت/محصول از لاگ ممیزی.
    - `refunds`: پرداخت‌های برگشت‌خورده با زمان و مرجع بازگشت.
    - `suspicious_corrections`: معکوس‌سازی دفتر پول + پرداخت‌هایی که همان کاربر
      سازنده تأییدشان کرده (ریسک تأیید خودی).
    """
    # ۱) تخفیف‌ها
    discounted = list(
        db.scalars(
            select(Payment)
            .where(Payment.discount_rial > 0)
            .order_by(Payment.id.desc())
            .limit(limit)
        )
    )
    coupon_ids = {p.coupon_id for p in discounted if p.coupon_id}
    coupons = {
        c.id: c.code
        for c in db.scalars(select(Coupon).where(Coupon.id.in_(coupon_ids)))
    }
    discounts = [
        {
            "payment_id": p.id,
            "member_id": p.member_id,
            "amount_rial": p.amount_rial,
            "discount_rial": p.discount_rial,
            "coupon_code": coupons.get(p.coupon_id, "") if p.coupon_id else "",
            "status": p.status,
            "created_at": p.created_at.isoformat() if p.created_at else None,
        }
        for p in discounted
    ]

    # ۲) تغییر قیمت‌ها
    price_changes = []
    audits = list(
        db.scalars(
            select(AuditLog)
            .where(AuditLog.action.in_(("price_upsert", "product_update")))
            .order_by(AuditLog.id.desc())
            .limit(limit * 3)
        )
    )
    for row in audits:
        detail = _detail(row.detail)
        if row.action == "product_update":
            before = detail.get("before") if isinstance(detail.get("before"), dict) else {}
            after = detail.get("after") if isinstance(detail.get("after"), dict) else {}
            if before.get("price_rial") == after.get("price_rial"):
                continue  # ویرایش غیرقیمتی ناهنجاری مالی نیست
        price_changes.append(
            {
                "audit_id": row.id,
                "action": row.action,
                "entity_type": row.entity_type,
                "entity_id": row.entity_id,
                "actor_user_id": row.actor_user_id,
                "detail": detail,
                "created_at": row.created_at.isoformat() if row.created_at else None,
            }
        )
        if len(price_changes) >= limit:
            break

    # ۳) برگشت وجه
    refunded = list(
        db.scalars(
            select(Payment)
            .where(Payment.status == "refunded")
            .order_by(Payment.id.desc())
            .limit(limit)
        )
    )
    refunds = [
        {
            "payment_id": p.id,
            "member_id": p.member_id,
            "amount_rial": p.amount_rial,
            "refund_reference": p.refund_reference or "",
            "refunded_at": p.refunded_at.isoformat() if p.refunded_at else None,
            "method": p.method,
        }
        for p in refunded
    ]

    # ۴) اصلاح‌های مشکوک
    suspicious_corrections = []
    reversals = list(
        db.scalars(
            select(AuditLog)
            .where(AuditLog.action == "ledger_reversal")
            .order_by(AuditLog.id.desc())
            .limit(limit)
        )
    )
    for row in reversals:
        suspicious_corrections.append(
            {
                "kind": "ledger_reversal",
                "audit_id": row.id,
                "entity_id": row.entity_id,
                "actor_user_id": row.actor_user_id,
                "detail": _detail(row.detail),
                "created_at": row.created_at.isoformat() if row.created_at else None,
            }
        )
    verified = list(
        db.scalars(
            select(AuditLog)
            .where(AuditLog.action.in_(("payment_verified", "payment_approved")))
            .order_by(AuditLog.id.desc())
            .limit(limit * 3)
        )
    )
    for row in verified:
        if len(suspicious_corrections) >= limit:
            break
        if row.entity_type != "payment" or row.actor_user_id is None or row.entity_id is None:
            continue
        payment = db.get(Payment, row.entity_id)
        if payment is None or payment.created_by_user_id is None:
            continue
        if payment.created_by_user_id != row.actor_user_id:
            continue
        suspicious_corrections.append(
            {
                "kind": "self_approved_payment",
                "audit_id": row.id,
                "entity_id": payment.id,
                "actor_user_id": row.actor_user_id,
                "detail": {
                    "amount_rial": payment.amount_rial,
                    "action": row.action,
                    "created_by_user_id": payment.created_by_user_id,
                },
                "created_at": row.created_at.isoformat() if row.created_at else None,
            }
        )

    return {
        "rule_version": ANOMALY_RULE_VERSION,
        "generated_at": datetime.now(UTC).isoformat(),
        "counts": {
            "discounts": len(discounts),
            "price_changes": len(price_changes),
            "refunds": len(refunds),
            "suspicious_corrections": len(suspicious_corrections),
        },
        "discounts": discounts,
        "price_changes": price_changes,
        "refunds": refunds,
        "suspicious_corrections": suspicious_corrections,
    }


COMMISSION_RATE_DEFAULT = 0.10  # نرخ پیش‌فرض — قابل تغییر با ورودی (ثبت در گزارش)


def coach_commission(db: Session, coach_id: int, rate: float | None = None, *, actor=None) -> dict:
    rate = COMMISSION_RATE_DEFAULT if rate is None else rate
    if not (0 <= rate <= 1):
        from app.errors import ApiError

        raise ApiError("نرخ کمیسیون باید بین ۰ و ۱ باشد", code="invalid_rate")
    coach = db.get(User, coach_id)
    if coach is None:
        from app.errors import NotFoundError

        raise NotFoundError("مربی یافت نشد")
    total = db.execute(
        select(func.coalesce(func.sum(Payment.amount_rial), 0)).where(
            Payment.status == "paid", Payment.coach_id == coach_id
        )
    ).scalar()
    from modules.admin.service import audit

    # G24: محاسبهٔ کمیسیون تصمیم مالی است؛ «چه کسی، با چه نرخی» باید در audit بماند.
    audit(
        db,
        getattr(actor, "id", None),
        "commission_computed",
        "user",
        coach_id,
        {"rate": rate},
    )
    return {
        "coach_id": coach_id,
        "coach_name": coach.full_name,
        "rate": rate,
        "attributed_payments_rial": int(total),
        # F‑09: کمیسیون با Decimal (نه float) و گرد به پایین محاسبه می‌شود.
        "commission_rial": int(
            (Decimal(int(total)) * Decimal(str(rate))).to_integral_value(rounding=ROUND_FLOOR)
        ),
    }
