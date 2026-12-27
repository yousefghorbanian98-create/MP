"""Runtime gates for bearer errors and shared membership cache invalidation."""

from __future__ import annotations

import inspect
import itertools

from app.main import health
from app.security.jwt import create_access_token
from cache.keys import member_profile_key, members_list_key
from cache.store import get_cache
from db.base import get_session_factory
from db.models import Member

_phones = itertools.count(42_000)


def _member(client, staff: dict, gender: str = "male") -> dict:
    n = next(_phones)
    response = client.post(
        "/api/v1/members",
        json={"phone": f"0913{n:07d}", "full_name": f"عضو {n}", "gender": gender},
        headers=staff,
    )
    assert response.status_code == 200, response.text
    return response.json()


def _headers(member: dict) -> dict:
    return {"Authorization": f"Bearer {create_access_token(member['user_id'], 'member')}"}


def _ids(client, staff: dict, **params) -> list[int]:
    response = client.get("/api/v1/members", params=params, headers=staff)
    assert response.status_code == 200, response.text
    return [row["id"] for row in response.json()]


def test_liveness_is_async_and_preserves_its_public_contract(client) -> None:
    assert inspect.iscoroutinefunction(health)
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "Muscle Paradise", "version": "1.0.0"}


def test_missing_and_invalid_bearer_return_401_and_member_forbidden_returns_403(
    client, auth
) -> None:
    for headers in ({}, {"Authorization": "Basic wrong"}, {"Authorization": "Bearer invalid"}):
        response = client.get("/api/v1/members/me", headers=headers)
        assert response.status_code == 401
        assert set(response.json()) == {"error"}
        assert response.json()["error"]["code"] == "unauthorized"
    response = client.get("/api/v1/admin/users", headers=auth("member"))
    assert response.status_code == 403
    assert response.json()["error"]["code"] == "forbidden"
    assert client.get("/health").status_code == 200


def test_self_update_invalidates_all_gender_and_page_lists(client, auth) -> None:
    staff = auth("manager")
    member = _member(client, staff)
    assert member["id"] in _ids(client, staff, gender="male")
    assert member["id"] not in _ids(client, staff, gender="female")
    assert member["id"] in _ids(client, staff, limit=1)
    assert client.get(f"/api/v1/members/{member['id']}", headers=staff).status_code == 200
    cache = get_cache()
    assert cache.get(member_profile_key(member["id"])) is not None
    assert cache.get(members_list_key(0, 1)) is not None

    response = client.put(
        "/api/v1/members/me",
        json={"gender": "female", "goal": "new", "full_name": "نام تازه"},
        headers=_headers(member),
    )
    assert response.status_code == 200, response.text
    assert response.json()["gender"] == "female"
    assert cache.get(member_profile_key(member["id"])) is None
    assert cache.get(members_list_key(0, 1)) is None
    assert member["id"] not in _ids(client, staff, gender="male")
    assert member["id"] in _ids(client, staff, gender="female")
    assert client.get(f"/api/v1/members/{member['id']}", headers=staff).json()["goal"] == "new"


def test_first_self_profile_invalidates_staff_empty_list(client, auth) -> None:
    staff = auth("manager")
    member_headers = auth("member")
    assert _ids(client, staff) == []
    assert get_cache().get(members_list_key(0, 50)) == []
    response = client.get("/api/v1/members/me", headers=member_headers)
    assert response.status_code == 200, response.text
    member_id = response.json()["id"]
    assert get_cache().get(members_list_key(0, 50)) is None
    assert _ids(client, staff) == [member_id]


def test_stale_cached_ids_are_filtered_and_invalidated(client, auth) -> None:
    staff = auth("manager")
    member = _member(client, staff)
    assert member["id"] in _ids(client, staff)
    assert client.get(f"/api/v1/members/{member['id']}", headers=staff).status_code == 200
    with get_session_factory()() as db:
        row = db.get(Member, member["id"])
        assert row is not None
        db.delete(row)
        db.commit()

    assert _ids(client, staff) == []
    assert get_cache().get(members_list_key(0, 50)) == []
    response = client.get(f"/api/v1/members/{member['id']}", headers=staff)
    assert response.status_code == 404
    assert get_cache().get(member_profile_key(member["id"])) is None
