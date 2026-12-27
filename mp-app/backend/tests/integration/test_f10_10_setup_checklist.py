"""F10-10 — چک‌لیست راه‌اندازی اولیهٔ باشگاه (کلاس، عضو، تعرفه)."""

from __future__ import annotations

from db.base import get_session_factory
from db.models import GymClass, Member, PriceBook, User


def test_checklist_empty_club_reports_no_done_steps(client, auth):
    response = client.get("/api/v1/admin/setup-checklist", headers=auth("manager"))
    assert response.status_code == 200, response.text
    body = response.json()
    assert body["completed"] is False
    assert body["done_count"] == 0
    assert body["total"] == 3
    assert [step["key"] for step in body["steps"]] == ["classes", "members", "tariffs"]
    assert all(step["done"] is False for step in body["steps"])
    assert body["next_step"] == "classes"


def test_checklist_marks_real_records_done(client, auth):
    with get_session_factory()() as db:
        user = User(phone="09120009999", full_name="عضو چک‌لیست", role="member")
        db.add(user)
        db.commit()
        db.add(Member(user_id=user.id, goal="hypertrophy", constraints="[]"))
        db.add(GymClass(name="کلاس تست", capacity=10, branch_id=1))
        db.add(
            PriceBook(
                category="membership",
                code="monthly",
                title="اشتراک ماهانه",
                price_rial=1_000_000,
                is_active=True,
            )
        )
        db.commit()

    body = client.get("/api/v1/admin/setup-checklist", headers=auth("reception")).json()
    assert body["completed"] is True
    assert body["done_count"] == 3
    assert body["next_step"] is None
    assert all(step["done"] is True for step in body["steps"])
    assert all(step["count"] >= 1 for step in body["steps"])


def test_checklist_requires_staff_session(client):
    assert client.get("/api/v1/admin/setup-checklist").status_code in (401, 403)
    assert client.get(
        "/api/v1/admin/setup-checklist", headers={"Authorization": "Bearer bad"}
    ).status_code in (401, 403)
