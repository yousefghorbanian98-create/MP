"""F10-10 — چک‌لیست راه‌اندازی اولیهٔ باشگاه (کلاس، عضو، تعرفه).

سه قدم حداقلی برای اینکه باشگاه قابل استفاده باشد: یک کلاس تعریف‌شده، یک
عضو ثبت‌شده، و یک تعرفهٔ فعال در دفتر قیمت. خروجی فقط شمارش واقعی DB است؛
هیچ قدمی «انجام‌شده» بدون رکورد واقعی علامت نمی‌خورد.
"""

from __future__ import annotations

from datetime import UTC, datetime

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from db.models import GymClass, Member, PriceBook

SETUP_RULE_VERSION = "setup-checklist-1.0"


def _count(db: Session, model, *where) -> int:
    stmt = select(func.count()).select_from(model)
    for condition in where:
        stmt = stmt.where(condition)
    return int(db.execute(stmt).scalar() or 0)


def setup_checklist(db: Session) -> dict:
    classes = _count(db, GymClass)
    members = _count(db, Member)
    tariffs = _count(db, PriceBook, PriceBook.is_active.is_(True))

    steps = [
        {
            "key": "classes",
            "label": "تعریف اولین کلاس",
            "done": classes > 0,
            "count": classes,
            "page": "classes",
        },
        {
            "key": "members",
            "label": "ثبت اولین عضو",
            "done": members > 0,
            "count": members,
            "page": "members",
        },
        {
            "key": "tariffs",
            "label": "ثبت تعرفه (اشتراک/خدمات)",
            "done": tariffs > 0,
            "count": tariffs,
            "page": "shop",
        },
    ]
    done_count = sum(1 for step in steps if step["done"])
    next_step = next((step["key"] for step in steps if not step["done"]), None)
    return {
        "rule_version": SETUP_RULE_VERSION,
        "steps": steps,
        "done_count": done_count,
        "total": len(steps),
        "completed": done_count == len(steps),
        "next_step": next_step,
        "generated_at": datetime.now(UTC).isoformat(),
    }
