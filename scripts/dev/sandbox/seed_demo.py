"""دادهٔ نمایشی برای اسکرین‌شات — با همان مدل‌ها و همان DB اپ، نه فیکچر تست.

اجرا از ریشهٔ بک‌اند:  cd mp-app/backend && ../../.venv/bin/python ../../scripts/dev/sandbox/seed_demo.py
"""

from __future__ import annotations

import random
from datetime import UTC, datetime, timedelta

from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker

import db.models  # noqa: F401 — ثبت همهٔ مدل‌ها روی Base
from db.base import Base
from db.models import Member, Membership, Payment, User

random.seed(1403)

engine = create_engine("sqlite:///./mp.db")
Base.metadata.create_all(bind=engine)
Session = sessionmaker(bind=engine, expire_on_commit=False)
session = Session()


def ensure_user(phone: str, full_name: str, role: str) -> User:
    found = session.scalar(select(User).where(User.phone == phone))
    if found:
        return found
    user = User(phone=phone, full_name=full_name, role=role)
    session.add(user)
    session.commit()
    return user


# ── کارکنان
manager = ensure_user("09120000001", "سارا محمدی", "manager")
coach = ensure_user("09120000002", "رضا کریمی", "coach")

# ── اعضا
MEMBERS = [
    ("09121000001", "علی رضایی", "hypertrophy", 92, "male", 182),
    ("09121000002", "مریم حسینی", "fat_loss", 78, "female", 165),
    ("09121000003", "امیر تهرانی", "strength", 95, "male", 178),
    ("09121000004", "نگار موسوی", "fitness", 61, "female", 170),
    ("09121000005", "حسین صادقی", "fat_loss", 104, "male", 175),
    ("09121000006", "زهرا کاظمی", "hypertrophy", 57, "female", 162),
    ("09121000007", "محمد نوری", "strength", 88, "male", 185),
    ("09121000008", "فاطمه احمدی", "fitness", 66, "female", 168),
    ("09121000009", "سینا رستمی", "hypertrophy", 74, "male", 176),
    ("09121000010", "الهام شریفی", "fat_loss", 81, "female", 164),
    ("09121000011", "پویا اکبری", "strength", 90, "male", 181),
    ("09121000012", "نازنین قاسمی", "fitness", 59, "female", 167),
]

PLANS = [
    ("اشتراک ماهانه — برنزی", 1_200_000, 30),
    ("اشتراک سه‌ماهه — نقره‌ای", 3_100_000, 90),
    ("اشتراک شش‌ماهه — طلایی", 5_600_000, 180),
]

now = datetime.now(UTC)
created_members = []

for index, (phone, name, goal, weight, gender, height) in enumerate(MEMBERS):
    user = ensure_user(phone, name, "member")
    member = session.scalar(select(Member).where(Member.user_id == user.id))
    if member is None:
        member = Member(
            user_id=user.id,
            goal=goal,
            constraints='["knee_pain"]' if index % 5 == 3 else "[]",
            gender=gender,
            height_cm=height,
            emergency_contact="09120000000",
        )
        session.add(member)
        session.commit()
    created_members.append(member)

    has_membership = session.scalar(select(Membership).where(Membership.member_id == member.id))
    if has_membership is None:
        plan_name, price, days = PLANS[index % len(PLANS)]
        started = now - timedelta(days=random.randint(3, days + 20))
        session.add(
            Membership(
                member_id=member.id,
                plan_name=plan_name,
                started_at=started,
                expires_at=started + timedelta(days=days),
                status="active" if started + timedelta(days=days) > now else "expired",
                price_rial=price,
            )
        )
        session.commit()

    # پرداخت‌ها: بعضی نقدی، بعضی کارتی، بعضی در انتظار تأیید
    existing = session.scalar(select(Payment).where(Payment.member_id == member.id))
    if existing is None:
        for n in range(random.randint(1, 3)):
            method = random.choice(["cash", "card", "wallet"])
            status = random.choices(["paid", "pending"], weights=[8, 2])[0]
            paid_at = now - timedelta(days=random.randint(1, 55), hours=random.randint(0, 23))
            session.add(
                Payment(
                    member_id=member.id,
                    amount_rial=random.choice([1_200_000, 3_100_000, 450_000, 800_000]),
                    method=method,
                    status=status,
                    description=f"{plan_name} — {name}" if n == 0 else "تمدید عضویت",
                    paid_at=paid_at if status == "paid" else None,
                    created_by_user_id=manager.id,
                )
            )
        session.commit()

print("users:", session.query(User).count())
print("members:", session.query(Member).count())
print("memberships:", session.query(Membership).count())
print("payments:", session.query(Payment).count())
print("manager:", manager.phone, manager.full_name)
session.close()
