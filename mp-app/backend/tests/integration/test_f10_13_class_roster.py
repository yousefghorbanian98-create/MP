"""F10-13 — فهرست نام‌دار رزروها و لیست انتظار کلاس (roster + waitlist promotion)."""

from __future__ import annotations

from db.base import get_session_factory
from db.models import GymClass, Member, User


def _member(phone: str, name: str) -> int:
    with get_session_factory()() as db:
        user = User(phone=phone, full_name=name, role="member")
        db.add(user)
        db.commit()
        member = Member(user_id=user.id, goal="hypertrophy", gender="male")
        db.add(member)
        db.commit()
        return member.id


def _class(name: str = "کلاس تست", capacity: int = 1) -> int:
    with get_session_factory()() as db:
        cls = GymClass(name=name, capacity=capacity, branch_id=1)
        db.add(cls)
        db.commit()
        return cls.id


def test_roster_lists_confirmed_and_waitlisted_in_order(client, auth):
    cls_id = _class(capacity=1)
    first = _member("09123330001", "سارا اول")
    second = _member("09123330002", "امیر دوم")
    manager = auth("manager")

    b1 = client.post(
        "/api/v1/classes/book", json={"class_id": cls_id, "member_id": first}, headers=manager
    )
    assert b1.status_code == 200 and b1.json()["status"] == "confirmed"
    b2 = client.post(
        "/api/v1/classes/book", json={"class_id": cls_id, "member_id": second}, headers=manager
    )
    assert b2.status_code == 200 and b2.json()["status"] == "waitlisted"

    for role in ("coach", "reception", "manager", "admin", "super_admin"):
        r = client.get(f"/api/v1/classes/{cls_id}/roster", headers=auth(role))
        assert r.status_code == 200, r.text

    body = client.get(f"/api/v1/classes/{cls_id}/roster", headers=auth("coach")).json()
    assert body["rule_version"] == "class-roster-1.0"
    assert body["class_id"] == cls_id
    assert body["capacity"] == 1
    assert body["confirmed_count"] == 1
    assert body["waitlisted_count"] == 1
    assert body["seats_left"] == 0
    assert [r["member_id"] for r in body["confirmed"]] == [first]
    assert body["confirmed"][0]["full_name"] == "سارا اول"
    assert [r["member_id"] for r in body["waitlisted"]] == [second]
    assert body["waitlisted"][0]["full_name"] == "امیر دوم"

    # لغو رزرو تأییدشده، نفر اول لیست انتظار را ارتقا می‌دهد و roster دوباره از DB خوانده می‌شود.
    cancel = client.post(
        "/api/v1/classes/cancel", json={"class_id": cls_id, "member_id": first}, headers=manager
    )
    assert cancel.status_code == 200
    after = client.get(f"/api/v1/classes/{cls_id}/roster", headers=auth("reception")).json()
    assert [r["member_id"] for r in after["confirmed"]] == [second]
    assert after["waitlisted"] == []
    assert after["waitlisted_count"] == 0


def test_roster_is_staff_only_and_handles_missing_class(client, auth):
    cls_id = _class()
    assert client.get(f"/api/v1/classes/{cls_id}/roster", headers=auth("member")).status_code == 403
    assert client.get(f"/api/v1/classes/{cls_id}/roster").status_code in (401, 403)
    missing = client.get("/api/v1/classes/999999/roster", headers=auth("manager"))
    assert missing.status_code == 404
