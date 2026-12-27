"""F10-14 / WC-805 — قفل و بازکردن حساب کارکنان با لاگ ممیزی."""

from __future__ import annotations

import json

from db.base import get_session_factory
from db.models import AuditLog, User


def _user(phone: str, role: str) -> int:
    with get_session_factory()() as db:
        user = User(phone=phone, full_name=f"{role} تست", role=role)
        db.add(user)
        db.commit()
        return user.id


def test_owner_locks_and_unlocks_staff_with_audit_log(client, auth):
    coach_id = _user("09124440001", "coach")
    owner = auth("super_admin")

    locked = client.post(f"/api/v1/admin/users/{coach_id}/lock", headers=owner)
    assert locked.status_code == 200, locked.text
    body = locked.json()
    assert body["id"] == coach_id
    assert body["is_active"] is False
    assert body["changed"] is True

    with get_session_factory()() as db:
        assert db.get(User, coach_id).is_active is False
        logs = db.query(AuditLog).filter(AuditLog.action == "staff_lock").all()
        assert len(logs) == 1
        assert logs[0].entity_id == coach_id
        assert json.loads(logs[0].detail)["target_role"] == "coach"

    # قفل واقعی است: حساب قفل‌شده نمی‌تواند وارد شود و توکن بعدی رد می‌شود.
    with get_session_factory()() as db:
        coach = db.get(User, coach_id)
        from app.security.jwt import create_access_token

        token = create_access_token(coach.id, coach.role)
    blocked = client.get("/api/v1/members/me", headers={"Authorization": f"Bearer {token}"})
    assert blocked.status_code in (401, 403)

    # قفل دوباره = بدون تغییر و بدون لاگ تکراری.
    again = client.post(f"/api/v1/admin/users/{coach_id}/lock", headers=owner)
    assert again.status_code == 200 and again.json()["changed"] is False

    unlocked = client.post(f"/api/v1/admin/users/{coach_id}/unlock", headers=owner)
    assert unlocked.status_code == 200
    assert unlocked.json()["is_active"] is True
    assert unlocked.json()["changed"] is True
    with get_session_factory()() as db:
        assert db.get(User, coach_id).is_active is True
        assert db.query(AuditLog).filter(AuditLog.action == "staff_unlock").count() == 1


def test_staff_lock_is_owner_only_and_protects_special_accounts(client, auth):
    coach_id = _user("09124440002", "coach")
    member_id = _user("09124440003", "member")
    other_owner_id = _user("09124440004", "super_admin")
    owner = auth("super_admin")

    for role in ("admin", "manager", "coach", "reception", "member"):
        assert (
            client.post(f"/api/v1/admin/users/{coach_id}/lock", headers=auth(role)).status_code
            == 403
        )
        assert (
            client.post(f"/api/v1/admin/users/{coach_id}/unlock", headers=auth(role)).status_code
            == 403
        )
    assert client.post(f"/api/v1/admin/users/{coach_id}/lock").status_code in (401, 403)

    # قفل مالک دیگر و عضو عادی مجاز نیست.
    owner_locked = client.post(f"/api/v1/admin/users/{other_owner_id}/lock", headers=owner)
    assert owner_locked.status_code == 400
    assert owner_locked.json()["error"]["code"] == "owner_protected"

    member_locked = client.post(f"/api/v1/admin/users/{member_id}/lock", headers=owner)
    assert member_locked.status_code == 400
    assert member_locked.json()["error"]["code"] == "staff_only"

    # قفل حساب خود مجاز نیست.
    from app.security.jwt import create_access_token

    self_id = _user("09124440005", "super_admin")
    self_headers = {"Authorization": f"Bearer {create_access_token(self_id, 'super_admin')}"}
    self_lock = client.post(f"/api/v1/admin/users/{self_id}/lock", headers=self_headers)
    assert self_lock.status_code == 400
    assert self_lock.json()["error"]["code"] == "self_lock"

    missing = client.post("/api/v1/admin/users/999999/lock", headers=owner)
    assert missing.status_code == 404
