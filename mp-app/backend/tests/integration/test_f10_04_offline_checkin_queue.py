"""F10-04 — صف چک‌این آفلاین پذیرش: idempotency و جلوگیری از تکرار.

پذیرش در قطعی شبکه ورود را محلی نگه می‌دارد و بعد دوباره می‌فرستد. قرارداد
سرور: `client_request_id` یکتا روی `checkins`؛ ارسال دوباره همان ردیف را
برمی‌گرداند و ردیف دوم نمی‌سازد.
"""

from __future__ import annotations

import itertools

from sqlalchemy import func, select

from db.base import get_session_factory
from db.models import CheckIn

_phones = itertools.count(3101)


def _member(client, staff) -> dict:
    n = next(_phones)
    response = client.post(
        "/api/v1/members",
        json={"phone": f"0912{n:07d}", "full_name": f"عضو آفلاین {n}", "gender": "male"},
        headers=staff,
    )
    assert response.status_code == 200, response.text
    return response.json()


def _count(member_id: int) -> int:
    with get_session_factory()() as db:
        return int(
            db.scalar(
                select(func.count()).select_from(CheckIn).where(CheckIn.member_id == member_id)
            )
            or 0
        )


def test_reception_manual_checkin_is_idempotent_by_client_request_id(client, auth):
    staff = auth("reception")
    member = _member(client, staff)
    body = {
        "member_id": member["id"],
        "method": "manual",
        "client_request_id": "offline-checkin-0001",
    }

    first = client.post("/api/v1/face/checkin", json=body, headers=staff)
    second = client.post("/api/v1/face/checkin", json=body, headers=staff)

    assert first.status_code == 200, first.text
    assert second.status_code == 200, second.text
    assert first.json()["id"] == second.json()["id"], "ارسال دوباره نباید ردیف دوم بسازد"
    assert second.json()["client_request_id"] == "offline-checkin-0001"
    assert _count(member["id"]) == 1


def test_different_client_request_ids_create_separate_entries(client, auth):
    staff = auth("reception")
    member = _member(client, staff)

    first = client.post(
        "/api/v1/face/checkin",
        json={"member_id": member["id"], "method": "manual", "client_request_id": "offline-0001"},
        headers=staff,
    )
    second = client.post(
        "/api/v1/face/checkin",
        json={"member_id": member["id"], "method": "manual", "client_request_id": "offline-0002"},
        headers=staff,
    )

    assert first.status_code == 200 and second.status_code == 200
    assert first.json()["id"] != second.json()["id"]
    assert _count(member["id"]) == 2


def test_member_cannot_queue_checkin_for_another_member(client, auth):
    staff = auth("reception")
    member = _member(client, staff)
    other = _member(client, staff)
    from app.security.jwt import create_access_token
    from db.models import User

    with get_session_factory()() as db:
        user = db.get(User, member["user_id"])
        member_headers = {"Authorization": f"Bearer {create_access_token(user.id, user.role)}"}

    response = client.post(
        "/api/v1/face/checkin",
        json={
            "member_id": other["id"],
            "method": "manual",
            "client_request_id": "offline-foreign-01",
        },
        headers=member_headers,
    )
    assert response.status_code == 403
    assert _count(other["id"]) == 0


def test_client_request_id_of_another_member_is_a_rejected_duplicate(client, auth):
    staff = auth("reception")
    member = _member(client, staff)
    other = _member(client, staff)
    body = {"member_id": member["id"], "method": "manual", "client_request_id": "offline-shared-01"}

    first = client.post("/api/v1/face/checkin", json=body, headers=staff)
    assert first.status_code == 200, first.text

    reused = client.post(
        "/api/v1/face/checkin",
        json={**body, "member_id": other["id"]},
        headers=staff,
    )
    assert reused.status_code == 409, reused.text
    assert reused.json()["error"]["code"] == "duplicate_checkin"
    assert _count(other["id"]) == 0
    assert _count(member["id"]) == 1
