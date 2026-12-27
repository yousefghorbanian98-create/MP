"""رزرو کلاس با ظرفیت/لیست انتظار (M27)."""

from __future__ import annotations

from datetime import UTC, datetime
from typing import TYPE_CHECKING

from sqlalchemy import func, select

from app.errors import ApiError, NotFoundError
from db.models import ClassBooking, GymClass, Member, User

if TYPE_CHECKING:
    from sqlalchemy.orm import Session


def member_display_name(db: Session, member_id: int) -> str | None:
    """نام نمایشی را از رابطهٔ معتبر Member→User می‌خواند، نه از payload کلاینت."""
    name = db.execute(
        select(User.full_name).join(Member, Member.user_id == User.id).where(Member.id == member_id)
    ).scalar_one_or_none()
    if not isinstance(name, str):
        return None
    return name.strip() or None


def create_class(
    db: Session, *, name: str, capacity: int, schedule_text: str = "", coach_id: int | None = None
) -> GymClass:
    if capacity < 1:
        raise ApiError("ظرفیت باید ≥ 1 باشد", code="invalid_capacity")
    c = GymClass(
        name=name, capacity=capacity, schedule_text=schedule_text, coach_id=coach_id, branch_id=1
    )
    db.add(c)
    db.commit()
    db.refresh(c)
    return c


def _lock_class(db: Session, class_id: int) -> GymClass | None:
    """Serialize seat-count decisions for a class across concurrent requests.

    Row-locking databases use ``SELECT FOR UPDATE``. SQLite is the production
    Compose database and ignores that clause, so acquire its writer reservation
    before reading booking counts. The app's Python 3.11/pysqlite legacy mode
    leaves authentication SELECTs outside a physical transaction; if a caller
    has already opened one, a no-op write still acquires SQLite's writer lock.
    """
    connection = db.connection()
    if connection.dialect.name == "sqlite":
        raw_connection = connection.connection.driver_connection
        if not raw_connection.in_transaction:
            connection.exec_driver_sql("BEGIN IMMEDIATE")
        else:
            # A caller may have read before this service. Force the SQLite write
            # reservation before the capacity query; this does not alter class data.
            connection.exec_driver_sql(
                "UPDATE gym_classes SET capacity = capacity WHERE id = ?", (class_id,)
            )

    statement = select(GymClass).where(GymClass.id == class_id).with_for_update()
    return db.execute(statement).scalar_one_or_none()


def book(db: Session, *, class_id: int, member_id: int, user=None) -> ClassBooking:
    from app.security.ownership import ensure_member_scope

    ensure_member_scope(db, user, member_id)
    # Lock before checking the count: count-then-insert without a per-class
    # serialization point lets parallel bookings claim the same final seat.
    cls = _lock_class(db, class_id)
    if cls is None:
        raise NotFoundError("کلاس یافت نشد")
    if db.get(Member, member_id) is None:
        raise NotFoundError("عضو یافت نشد")
    existing = (
        db.execute(
            select(ClassBooking).where(
                ClassBooking.class_id == class_id, ClassBooking.member_id == member_id
            )
        )
        .scalars()
        .first()
    )
    if existing and existing.status != "cancelled":
        raise ApiError("عضو قبلاً رزرو کرده است", code="already_booked")
    confirmed = (
        db.execute(
            select(func.count())
            .select_from(ClassBooking)
            .where(ClassBooking.class_id == class_id, ClassBooking.status == "confirmed")
        ).scalar()
        or 0
    )
    status = "confirmed" if confirmed < cls.capacity else "waitlisted"
    if existing is not None:
        # یک ردیف یکتا برای زوج کلاس/عضو داریم؛ پس رزرو لغوشده را دوباره فعال
        # می‌کنیم و زمان آغاز عضویت فعلی در صف را تازه می‌سازیم.
        b = existing
        b.status = status
        b.created_at = datetime.now(UTC)
    else:
        b = ClassBooking(class_id=class_id, member_id=member_id, status=status, branch_id=1)
        db.add(b)
    db.commit()
    db.refresh(b)
    return b


def cancel(db: Session, *, class_id: int, member_id: int, user=None) -> ClassBooking:
    from app.security.ownership import ensure_member_scope

    ensure_member_scope(db, user, member_id)
    # Cancellation and wait-list promotion participate in the same serialization
    # protocol as booking, so one freed seat cannot be claimed/promoted twice.
    if _lock_class(db, class_id) is None:
        raise NotFoundError("رزروی یافت نشد")
    b = (
        db.execute(
            select(ClassBooking).where(
                ClassBooking.class_id == class_id, ClassBooking.member_id == member_id
            )
        )
        .scalars()
        .first()
    )
    if b is None or b.status == "cancelled":
        raise NotFoundError("رزروی یافت نشد")
    freed_confirmed_seat = b.status == "confirmed"
    b.status = "cancelled"
    # Only a confirmed booking frees a seat. Recheck capacity before promotion so
    # legacy over-capacity data cannot be made worse by a cancellation.
    if freed_confirmed_seat:
        db.flush()
        cls = db.get(GymClass, class_id)
        confirmed = (
            db.execute(
                select(func.count())
                .select_from(ClassBooking)
                .where(ClassBooking.class_id == class_id, ClassBooking.status == "confirmed")
            ).scalar()
            or 0
        )
        if cls is not None and confirmed < cls.capacity:
            next_waiting = (
                db.execute(
                    select(ClassBooking)
                    .where(
                        ClassBooking.class_id == class_id,
                        ClassBooking.status == "waitlisted",
                    )
                    .order_by(ClassBooking.created_at.asc(), ClassBooking.id.asc())
                )
                .scalars()
                .first()
            )
            if next_waiting is not None:
                next_waiting.status = "confirmed"
    db.commit()
    db.refresh(b)
    return b


ROSTER_VERSION = "class-roster-1.0"


def class_roster(db: Session, *, class_id: int) -> dict:
    """F10-13 — فهرست نام‌دار رزروهای یک کلاس: تأییدشده‌ها و لیست انتظار به ترتیب زمان.

    فقط رزروهای فعال (confirmed/waitlisted) برمی‌گردند؛ لغوشده‌ها پنهان نمی‌شوند
    بلکه جزو فهرست نیستند. شمارش‌ها از همین ردیف‌ها می‌آید، نه محاسبهٔ کلاینتی.
    """
    cls = db.get(GymClass, class_id)
    if cls is None:
        raise NotFoundError("کلاس یافت نشد")
    rows = db.execute(
        select(ClassBooking, Member.id, User.full_name)
        .join(Member, Member.id == ClassBooking.member_id)
        .join(User, User.id == Member.user_id)
        .where(
            ClassBooking.class_id == class_id,
            ClassBooking.status.in_(("confirmed", "waitlisted")),
        )
        .order_by(ClassBooking.created_at.asc(), ClassBooking.id.asc())
    ).all()
    confirmed: list[dict] = []
    waitlisted: list[dict] = []
    for booking, member_id, full_name in rows:
        item = {
            "booking_id": booking.id,
            "member_id": member_id,
            "full_name": full_name or "",
            "status": booking.status,
            "booked_at": booking.created_at.isoformat() if booking.created_at else None,
        }
        (confirmed if booking.status == "confirmed" else waitlisted).append(item)
    return {
        "class_id": cls.id,
        "name": cls.name,
        "capacity": cls.capacity,
        "confirmed_count": len(confirmed),
        "waitlisted_count": len(waitlisted),
        "seats_left": max(cls.capacity - len(confirmed), 0),
        "confirmed": confirmed,
        "waitlisted": waitlisted,
        "rule_version": ROSTER_VERSION,
    }


def list_classes(db: Session, *, member_id: int | None = None) -> list[dict]:
    member_bookings: dict[int, str] = {}
    member_name = member_display_name(db, member_id) if member_id is not None else None
    if member_id is not None:
        rows = db.scalars(
            select(ClassBooking)
            .where(
                ClassBooking.member_id == member_id,
                ClassBooking.status.in_(("confirmed", "waitlisted")),
            )
            .order_by(ClassBooking.id.desc())
        )
        for booking in rows:
            member_bookings.setdefault(booking.class_id, booking.status)

    # شمارش همهٔ کلاس‌ها با یک GROUP BY — پیش‌تر دو کوئری `count(*)` به ازای هر
    # کلاس زده می‌شد (۲۲ کوئری برای ۱۱ کلاس) و همان الگو در هر بار بازخوانی
    # فهرست تکرار می‌شد.
    seat_counts = {
        (class_id, status): total
        for class_id, status, total in db.execute(
            select(ClassBooking.class_id, ClassBooking.status, func.count())
            .where(ClassBooking.status.in_(("confirmed", "waitlisted")))
            .group_by(ClassBooking.class_id, ClassBooking.status)
        )
    }

    out = []
    for c in db.execute(select(GymClass).order_by(GymClass.id)).scalars():
        confirmed = seat_counts.get((c.id, "confirmed"), 0)
        waiting = seat_counts.get((c.id, "waitlisted"), 0)
        item = {
            "id": c.id,
            "name": c.name,
            "capacity": c.capacity,
            "schedule_text": c.schedule_text,
            "coach_id": c.coach_id,
            "confirmed": confirmed,
            "waitlisted": waiting,
            "seats_left": max(c.capacity - confirmed, 0),
        }
        if member_id is not None:
            item["member_booking_status"] = member_bookings.get(c.id)
            item["member_booking_name"] = member_name if c.id in member_bookings else None
        out.append(item)
    return out
