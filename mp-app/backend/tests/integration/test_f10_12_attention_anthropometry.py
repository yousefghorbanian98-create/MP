"""F10-12 — کارت‌های «نیازمند توجه» + ثبت پیکرسنجی JP7."""

from __future__ import annotations

from datetime import UTC, datetime, timedelta

from db.base import get_session_factory
from db.models import Member, Membership, Payment, PaymentReceipt, User

SKINFOLDS = {
    "chest": 10,
    "triceps": 8,
    "subscapular": 10,
    "suprailiac": 9,
    "abdomen": 15,
    "thigh": 12,
    "calf": 7,
}


def _seed():
    now = datetime.now(UTC)
    with get_session_factory()() as db:
        users = [
            User(phone="09122220001", full_name="سارا محمدی", role="member"),
            User(phone="09122220002", full_name="امیر کریمی", role="member"),
            User(phone="09122220003", full_name="نگار مرادی", role="member"),
        ]
        db.add_all(users)
        db.commit()
        m_expiring = Member(user_id=users[0].id, goal="weight_loss", gender="female")
        m_no_membership = Member(user_id=users[1].id, goal="hypertrophy", gender="male")
        m_active = Member(user_id=users[2].id, goal="strength", gender="female")
        db.add_all([m_expiring, m_no_membership, m_active])
        db.commit()

        db.add_all(
            [
                Membership(
                    member_id=m_expiring.id,
                    plan_name="ماهانه",
                    started_at=now - timedelta(days=27),
                    expires_at=now + timedelta(days=3),
                    status="active",
                    price_rial=1_000_000,
                ),
                Membership(
                    member_id=m_active.id,
                    plan_name="سه‌ماهه",
                    started_at=now - timedelta(days=10),
                    expires_at=now + timedelta(days=80),
                    status="active",
                    price_rial=2_500_000,
                ),
            ]
        )
        db.commit()

        pending = Payment(
            member_id=m_expiring.id, amount_rial=500_000, method="cash", status="pending"
        )
        in_review = Payment(
            member_id=m_no_membership.id, amount_rial=750_000, method="card", status="in_review"
        )
        db.add_all([pending, in_review])
        db.commit()
        db.add(
            PaymentReceipt(
                payment_id=in_review.id,
                review_id="rev-f10-12",
                stored_path="private/receipt.png",
                mime="image/png",
                size_bytes=128,
                sha256="a" * 64,
                status="in_review",
                expires_at=now + timedelta(hours=24),
            )
        )
        db.commit()
        return {
            "expiring_id": m_expiring.id,
            "no_membership_id": m_no_membership.id,
            "active_id": m_active.id,
        }


def test_attention_cards_come_from_real_records(client, auth):
    seed = _seed()
    for role in ("coach", "reception", "manager", "admin", "super_admin"):
        response = client.get("/api/v1/admin/attention", headers=auth(role))
        assert response.status_code == 200, response.text

    body = client.get("/api/v1/admin/attention", headers=auth("coach")).json()
    assert body["rule_version"] == "admin-attention-1.0"
    assert body["expiring_days"] == 7
    cards = {card["key"]: card for card in body["cards"]}
    assert list(cards) == [
        "expiring_memberships",
        "pending_receipts",
        "pending_payments",
        "members_without_membership",
    ]
    assert cards["expiring_memberships"]["count"] == 1
    expiring = cards["expiring_memberships"]["items"][0]
    assert expiring["member_id"] == seed["expiring_id"]
    assert expiring["title"] == "سارا محمدی"
    assert expiring["days_left"] == 3
    assert cards["pending_receipts"]["count"] == 1
    assert cards["pending_payments"]["count"] == 1
    assert cards["members_without_membership"]["count"] == 1
    assert cards["members_without_membership"]["items"][0]["member_id"] == seed["no_membership_id"]
    # عضو با اشتراک فعالِ دور (۸۰ روز) در فهرست انقضا نیست.
    assert all(i["member_id"] != seed["active_id"] for i in cards["expiring_memberships"]["items"])
    assert body["total_items"] == 4


def test_attention_is_empty_without_records_and_hidden_from_member(client, auth):
    body = client.get("/api/v1/admin/attention", headers=auth("manager")).json()
    assert all(card["count"] == 0 for card in body["cards"])
    assert body["total_items"] == 0

    assert client.get("/api/v1/admin/attention", headers=auth("member")).status_code == 403
    assert client.get("/api/v1/admin/attention").status_code in (401, 403)


def test_jp7_entry_is_staff_only_and_feeds_the_trend(client, auth):
    with get_session_factory()() as db:
        user = User(phone="09122220009", full_name="عضو JP7", role="member")
        db.add(user)
        db.commit()
        member = Member(user_id=user.id, goal="hypertrophy", gender="male", height_cm=180)
        db.add(member)
        db.commit()
        mid = member.id

    payload = {
        "member_id": mid,
        "age": 30,
        "gender": "male",
        "skinfolds_mm": SKINFOLDS,
    }
    # عضو دادهٔ پیکرسنجی ثبت نمی‌کند (WC-60 / M18) — سرور ۴۰۳ می‌دهد.
    assert (
        client.post("/api/v1/assessments/jp7", json=payload, headers=auth("member")).status_code
        == 403
    )
    # نقش پذیرش هم مسیر ورود داده ندارد.
    assert (
        client.post("/api/v1/assessments/jp7", json=payload, headers=auth("reception")).status_code
        == 403
    )

    coach = auth("coach")
    first = client.post("/api/v1/assessments/jp7", json=payload, headers=coach)
    assert first.status_code == 200, first.text
    assert first.json()["body_fat_pct"] is None  # معادله قفل است (D-012)
    second = client.post("/api/v1/assessments/jp7", json=payload, headers=coach)
    assert second.status_code == 200

    trend = client.get(f"/api/v1/assessments/jp7/member/{mid}/trend", headers=coach)
    assert trend.status_code == 200
    body = trend.json()
    assert len(body["measurements"]) == 2
    assert body["trend"] is not None
    assert body["data_state"] == "trend_available"
