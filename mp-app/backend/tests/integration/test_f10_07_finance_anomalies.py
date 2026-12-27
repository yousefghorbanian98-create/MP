"""F10-07 — گزارش ناهنجاری مالی از دادهٔ واقعی."""

from __future__ import annotations

import json
from datetime import UTC, datetime

from db.base import get_session_factory
from db.models import AuditLog, Coupon, Member, Payment, User


def _seed():
    with get_session_factory()() as db:
        user = User(phone="09120007777", full_name="عضو مالی", role="member")
        db.add(user)
        db.commit()
        member = Member(user_id=user.id, goal="hypertrophy", constraints="[]")
        db.add(member)
        db.commit()

        coupon = Coupon(code="NOWRUZ", kind="fixed", value=100_000)
        db.add(coupon)
        db.commit()
        discount_payment = Payment(
            member_id=member.id,
            amount_rial=900_000,
            method="cash",
            status="paid",
            discount_rial=100_000,
            coupon_id=coupon.id,
        )
        db.add(discount_payment)
        db.flush()
        actor = User(phone="09120007778", full_name="پذیرش مالی", role="reception")
        db.add(actor)
        db.commit()
        self_payment = Payment(
            member_id=member.id,
            amount_rial=500_000,
            method="cash",
            status="paid",
            created_by_user_id=actor.id,
        )
        db.add(self_payment)
        db.flush()
        db.add(
            Payment(
                member_id=member.id,
                amount_rial=300_000,
                method="cash",
                status="refunded",
                refund_reference="refund-1",
                refunded_at=datetime.now(UTC),
            )
        )
        db.add(
            AuditLog(
                actor_user_id=actor.id,
                action="payment_verified",
                entity_type="payment",
                entity_id=self_payment.id,
                detail=json.dumps({"amount_rial": 500_000}),
            )
        )
        db.add(
            AuditLog(
                actor_user_id=None,
                action="price_upsert",
                entity_type="price_book",
                entity_id=1,
                detail=json.dumps({"price_rial": 2_000_000}),
            )
        )
        db.add(
            AuditLog(
                actor_user_id=actor.id,
                action="ledger_reversal",
                entity_type="ledger_entry",
                entity_id=9,
                detail=json.dumps({"reason": "اصلاح دستی"}),
            )
        )
        db.commit()


def test_anomalies_report_lists_four_categories(client, auth):
    _seed()
    headers = auth("manager", ["finance.read"])

    response = client.get("/api/v1/payments/finance/anomalies", headers=headers)

    assert response.status_code == 200, response.text
    body = response.json()
    assert body["rule_version"]
    assert body["counts"]["discounts"] == 1
    assert body["discounts"][0]["discount_rial"] == 100_000
    assert body["discounts"][0]["coupon_code"] == "NOWRUZ"
    assert body["counts"]["price_changes"] == 1
    assert body["price_changes"][0]["action"] == "price_upsert"
    assert body["counts"]["refunds"] == 1
    assert body["refunds"][0]["refund_reference"] == "refund-1"
    assert body["counts"]["suspicious_corrections"] >= 2
    kinds = {item["kind"] for item in body["suspicious_corrections"]}
    assert "ledger_reversal" in kinds
    assert "self_approved_payment" in kinds


def test_anomalies_report_is_denied_for_member_and_reception(client, auth):
    assert (
        client.get("/api/v1/payments/finance/anomalies", headers=auth("member")).status_code
        == 403
    )
    assert (
        client.get(
            "/api/v1/payments/finance/anomalies", headers=auth("reception")
        ).status_code
        == 403
    )
