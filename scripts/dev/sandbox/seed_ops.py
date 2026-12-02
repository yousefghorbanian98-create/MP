"""کلاس‌ها، رزروها و چک‌این‌ها — تا صفحهٔ کلاس‌ها و حضور واقعی و پر باشند."""
from __future__ import annotations

import os
import random
from datetime import UTC, datetime, timedelta

from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker

import db.models  # noqa
from db.base import Base
from db.models import CheckIn, ClassBooking, GymClass, Member, User
from db.models.membership import Membership

FORCE = os.environ.get("MP_SEED_FORCE") == "1"
random.seed(26)
engine = create_engine("sqlite:///./mp.db")
Base.metadata.create_all(bind=engine)
s = sessionmaker(bind=engine, expire_on_commit=False)()

coach = s.scalar(select(User).where(User.phone == "09120000002"))
classes = [
    ("کراس‌فیت پیشرفته", 14, "شنبه/دوشنبه/چهارشنبه — ۱۸:۳۰"),
    ("بدنسازی بانوان", 12, "یکشنبه/سه‌شنبه — ۱۰:۰۰"),
    ("TRX و اصلاحی", 10, "دوشنبه/پنجشنبه — ۱۹:۴۵"),
    ("هیت و چربی‌سوزی", 16, "هر روز — ۰۷:۰۰"),
    ("تخصصی قدرت (پاورلیفتینگ)", 8, "سه‌شنبه/جمعه — ۲۰:۰۰"),
]
created = []
for name, cap, schedule in classes:
    found = s.scalar(select(GymClass).where(GymClass.name == name))
    if found is None:
        found = GymClass(name=name, coach_id=coach.id if coach else None, capacity=cap,
                         schedule_text=schedule)
        s.add(found)
        s.commit()
    created.append(found)

members = list(s.scalars(select(Member)))
now = datetime.now(UTC)
bookings = 0
for gym_class in [] if (s.query(ClassBooking).count() and not FORCE) else created:
    for member in random.sample(members, k=min(len(members), random.randint(4, 9))):
        exists = s.scalar(select(ClassBooking).where(
            ClassBooking.class_id == gym_class.id, ClassBooking.member_id == member.id))
        if exists is None:
            s.add(ClassBooking(class_id=gym_class.id, member_id=member.id,
                               status=random.choices(["confirmed", "waitlisted"], [9, 1])[0]))
            bookings += 1
s.commit()

checkins = 0
for member in [] if (s.query(CheckIn).count() and not FORCE) else members:
    active = s.scalar(select(Membership).where(Membership.member_id == member.id,
                                               Membership.status == "active"))
    if not active:
        continue
    for day in random.sample(range(1, 8), k=random.randint(1, 4)):
        when = now - timedelta(days=day, hours=random.randint(0, 6))
        s.add(CheckIn(member_id=member.id, method=random.choice(["qr", "face", "manual"]),
                      result="ok", created_at=when,
                      checked_out_at=when + timedelta(minutes=random.randint(45, 95))))
        checkins += 1
s.commit()
print("classes:", len(created), "bookings:", bookings, "checkins:", checkins)
print("totals → classes:", s.query(GymClass).count(), "bookings:", s.query(ClassBooking).count(),
      "checkins:", s.query(CheckIn).count())
s.close()
