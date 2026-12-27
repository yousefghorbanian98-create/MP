"""F10-09 — تشخیص و ادغام عضو تکراری با لاگ ممیزی."""

from __future__ import annotations

import json
from datetime import UTC, datetime, timedelta

from db.base import get_session_factory
from db.models import (
    AuditLog,
    CheckIn,
    ClassBooking,
    GymClass,
    Member,
    Membership,
    Notification,
    Payment,
    RefreshToken,
    User,
)


def _seed():
    now = datetime.now(UTC)
    with get_session_factory()() as db:
        primary_user = User(phone="09120001111", full_name="علی رضایی", role="member")
        dup_user = User(phone="09120002222", full_name="علي رضايي", role="member")
        other_user = User(phone="09120003333", full_name="مریم احمدی", role="member")
        db.add_all([primary_user, dup_user, other_user])
        db.commit()

        # عضو اصلی دادهٔ ناقص دارد؛ عضو تکراری پروفایل کامل‌تر و سابقهٔ بیشتر.
        primary = Member(
            user_id=primary_user.id, goal="", gender="male", height_cm=None, constraints="[]"
        )
        duplicate = Member(
            user_id=dup_user.id,
            goal="weight_loss",
            gender="male",
            height_cm=180,
            constraints='["knee_pain"]',
        )
        other = Member(user_id=other_user.id, goal="hypertrophy", gender="female")
        db.add_all([primary, duplicate, other])
        db.commit()

        class_conflict = GymClass(name="کلاس مشترک", capacity=10, branch_id=1)
        class_only_dup = GymClass(name="کلاس فقط تکراری", capacity=10, branch_id=1)
        db.add_all([class_conflict, class_only_dup])
        db.commit()

        db.add_all(
            [
                CheckIn(member_id=duplicate.id, method="manual", result="ok"),
                Membership(
                    member_id=duplicate.id,
                    plan_name="ماهانه",
                    started_at=now,
                    expires_at=now + timedelta(days=30),
                    status="active",
                    price_rial=1_000_000,
                ),
                Payment(member_id=duplicate.id, amount_rial=900_000, method="cash", status="paid"),
                Notification(member_id=duplicate.id, title="یادآوری تمدید"),
                RefreshToken(
                    user_id=dup_user.id,
                    token_hash="hash-dup-refresh",
                    device_info="test-device",
                    expires_at=now + timedelta(days=7),
                ),
                ClassBooking(class_id=class_conflict.id, member_id=primary.id, status="confirmed"),
                ClassBooking(class_id=class_conflict.id, member_id=duplicate.id, status="confirmed"),
                ClassBooking(class_id=class_only_dup.id, member_id=duplicate.id, status="confirmed"),
            ]
        )
        db.commit()
        return {
            "primary_user_id": primary_user.id,
            "dup_user_id": dup_user.id,
            "primary_id": primary.id,
            "dup_id": duplicate.id,
            "other_id": other.id,
            "conflict_class_id": class_conflict.id,
            "only_dup_class_id": class_only_dup.id,
        }


def test_duplicates_detects_normalized_names_and_filters(client, auth):
    seed = _seed()

    response = client.get("/api/v1/members/duplicates", headers=auth("coach"))
    assert response.status_code == 200, response.text
    body = response.json()
    assert body["rule_version"] == "member-dedupe-1.0"
    assert body["scanned_members"] == 3
    assert body["group_count"] == 1
    group = body["groups"][0]
    assert group["normalized_name"] == "علی رضایی"
    assert group["gender"] == "male"
    ids = {m["member_id"] for m in group["members"]}
    assert ids == {seed["primary_id"], seed["dup_id"]}
    assert seed["other_id"] not in ids
    # پیشنهاد بر اساس بیشترین سابقه (پرداخت/حضور/اشتراک) است.
    assert group["suggested_primary_member_id"] == seed["dup_id"]
    by_id = {m["member_id"]: m for m in group["members"]}
    assert by_id[seed["dup_id"]]["payments"] == 1
    assert by_id[seed["dup_id"]]["checkins"] == 1
    assert by_id[seed["dup_id"]]["memberships"] == 1
    assert by_id[seed["primary_id"]]["payments"] == 0

    filtered = client.get(
        "/api/v1/members/duplicates?q=" + "رضایی", headers=auth("reception")
    )
    assert filtered.status_code == 200
    assert filtered.json()["group_count"] == 1

    none = client.get("/api/v1/members/duplicates?q=" + "ناموجود", headers=auth("reception"))
    assert none.json()["group_count"] == 0


def test_duplicates_is_hidden_from_member_role(client, auth):
    _seed()
    assert client.get("/api/v1/members/duplicates", headers=auth("member")).status_code == 403
    assert client.get("/api/v1/members/duplicates").status_code in (401, 403)


def test_merge_moves_records_and_writes_audit_log(client, auth):
    seed = _seed()
    headers = auth("manager")

    response = client.post(
        "/api/v1/members/merge",
        headers=headers,
        json={
            "primary_member_id": seed["primary_id"],
            "duplicate_member_id": seed["dup_id"],
            "reason": "ثبت دوباره با شمارهٔ جدید",
        },
    )

    assert response.status_code == 200, response.text
    body = response.json()
    assert body["primary_member_id"] == seed["primary_id"]
    assert body["merged_member_id"] == seed["dup_id"]
    assert body["moved"]["checkins"] == 1
    assert body["moved"]["memberships"] == 1
    assert body["moved"]["payments"] == 1
    assert body["moved"]["notifications"] == 1
    assert body["moved"]["class_bookings"] == 1
    # رزرو همان کلاس از قبل برای عضو اصلی بود ← رزرو تکراری حذف شد.
    assert body["dropped"]["class_bookings"] == 1
    assert body["dropped"]["refresh_tokens"] == 1
    assert {"goal", "height_cm", "constraints"} <= set(body["filled_fields"])
    assert body["audit_log_id"]

    with get_session_factory()() as db:
        primary = db.get(Member, seed["primary_id"])
        assert primary is not None
        assert primary.goal == "weight_loss"
        assert primary.height_cm == 180
        assert primary.constraints == '["knee_pain"]'
        # عضو و کاربر تکراری حذف شدند؛ کاربر اصلی (با شمارهٔ خودش) مانده است.
        assert db.get(Member, seed["dup_id"]) is None
        assert db.get(User, seed["dup_user_id"]) is None
        assert db.get(User, seed["primary_user_id"]) is not None

        assert db.query(CheckIn).filter(CheckIn.member_id == seed["primary_id"]).count() == 1
        assert db.query(Payment).filter(Payment.member_id == seed["primary_id"]).count() == 1
        assert db.query(Membership).filter(Membership.member_id == seed["primary_id"]).count() == 1
        assert (
            db.query(Notification).filter(Notification.member_id == seed["primary_id"]).count() == 1
        )
        bookings = db.query(ClassBooking).all()
        assert {(b.class_id, b.member_id) for b in bookings} == {
            (seed["conflict_class_id"], seed["primary_id"]),
            (seed["only_dup_class_id"], seed["primary_id"]),
        }
        assert (
            db.query(RefreshToken).filter(RefreshToken.user_id == seed["dup_user_id"]).count() == 0
        )

        logs = db.query(AuditLog).filter(AuditLog.action == "member_merge").all()
        assert len(logs) == 1
        log = logs[0]
        assert log.entity_type == "member"
        assert log.entity_id == seed["primary_id"]
        detail = json.loads(log.detail)
        assert detail["duplicate_member_id"] == seed["dup_id"]
        assert detail["duplicate_user_id"] == seed["dup_user_id"]
        assert detail["reason"] == "ثبت دوباره با شمارهٔ جدید"
        assert detail["moved"]["payments"] == 1

    # پس از ادغام، گروه تکراری باقی نمی‌ماند.
    after = client.get("/api/v1/members/duplicates", headers=headers)
    assert after.status_code == 200
    assert after.json()["group_count"] == 0


def test_merge_is_limited_to_managers(client, auth):
    seed = _seed()
    payload = {
        "primary_member_id": seed["primary_id"],
        "duplicate_member_id": seed["dup_id"],
        "reason": "تلاش بدون مجوز",
    }
    for role in ("coach", "reception", "member"):
        assert client.post("/api/v1/members/merge", headers=auth(role), json=payload).status_code == 403
    assert client.post("/api/v1/members/merge", json=payload).status_code in (401, 403)

    # هیچ تغییری نباید ثبت شده باشد.
    with get_session_factory()() as db:
        assert db.get(Member, seed["dup_id"]) is not None
        assert db.query(AuditLog).filter(AuditLog.action == "member_merge").count() == 0


def test_merge_validations(client, auth):
    seed = _seed()
    headers = auth("super_admin")

    same = client.post(
        "/api/v1/members/merge",
        headers=headers,
        json={
            "primary_member_id": seed["primary_id"],
            "duplicate_member_id": seed["primary_id"],
            "reason": "شناسهٔ یکسان",
        },
    )
    assert same.status_code == 400
    assert same.json()["error"]["code"] == "same_member"

    short_reason = client.post(
        "/api/v1/members/merge",
        headers=headers,
        json={
            "primary_member_id": seed["primary_id"],
            "duplicate_member_id": seed["dup_id"],
            "reason": "x",
        },
    )
    assert short_reason.status_code == 422

    missing = client.post(
        "/api/v1/members/merge",
        headers=headers,
        json={
            "primary_member_id": seed["primary_id"],
            "duplicate_member_id": 999_999,
            "reason": "عضو ناموجود",
        },
    )
    assert missing.status_code == 404

    # حساب کارکنان (حتی اگر ردیف Member داشته باشد) ادغام نمی‌شود.
    with get_session_factory()() as db:
        staff_user = User(phone="09120004444", full_name="مربی تست", role="coach")
        db.add(staff_user)
        db.commit()
        staff_member = Member(user_id=staff_user.id, goal="", gender="male", constraints="[]")
        db.add(staff_member)
        db.commit()
        staff_member_id = staff_member.id

    staff = client.post(
        "/api/v1/members/merge",
        headers=headers,
        json={
            "primary_member_id": seed["primary_id"],
            "duplicate_member_id": staff_member_id,
            "reason": "حساب کارمند",
        },
    )
    assert staff.status_code == 400
    assert staff.json()["error"]["code"] == "not_member_account"
