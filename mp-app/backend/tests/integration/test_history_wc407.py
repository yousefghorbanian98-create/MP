"""گیت WC-407 / G-04 — تاریخچهٔ یکپارچهٔ پرداخت و حضور.

دامنه و محدودیت نقش‌ها: `docs/MuscleParadise/SPEC-HISTORY-WC-407-2026-12-21.md`.
"""

from __future__ import annotations

import itertools
from datetime import UTC, datetime, time, timedelta
from zoneinfo import ZoneInfo

import pytest
from fastapi.testclient import TestClient

from app.config import settings

TEHRAN = ZoneInfo("Asia/Tehran")
_counter = itertools.count(960001)


@pytest.fixture()
def client(tmp_path, monkeypatch):
    from modules.auth.router import limiter

    monkeypatch.setattr(settings, "database_url", f"sqlite:///{tmp_path}/history.db")
    from db.base import init_db, reset_engine

    reset_engine()
    init_db()
    limiter.reset()
    from cache.store import InMemoryCache, reset_cache

    reset_cache(InMemoryCache())
    app = __import__("app.main", fromlist=["create_app"]).create_app()
    with TestClient(app) as c:
        yield c
    reset_engine()


def _headers(role: str) -> dict:
    from app.security.jwt import create_access_token
    from db.base import get_session_factory
    from db.models import User

    n = next(_counter)
    with get_session_factory()() as s:
        u = User(phone=f"09{n:09d}", full_name=f"{role}-{n}", role=role)
        s.add(u)
        s.commit()
        return {"Authorization": f"Bearer {create_access_token(u.id, u.role)}"}


def _seed_member(name: str = "عضو تاریخچه") -> int:
    from db.base import get_session_factory
    from db.models import Member, User

    n = next(_counter)
    with get_session_factory()() as s:
        u = User(phone=f"09{n:09d}", full_name=name, role="member")
        s.add(u)
        s.commit()
        m = Member(user_id=u.id, goal="hypertrophy", constraints="[]", gender="male")
        s.add(m)
        s.commit()
        return m.id


def _seed_payment(
    member_id: int,
    *,
    amount: int,
    method: str = "cash",
    status: str = "paid",
    when: datetime,
    description: str = "",
) -> int:
    from db.base import get_session_factory
    from db.models import Payment

    with get_session_factory()() as s:
        p = Payment(
            member_id=member_id,
            amount_rial=amount,
            method=method,
            status=status,
            description=description,
            created_at=when,
            paid_at=when if status == "paid" else None,
        )
        s.add(p)
        s.commit()
        return p.id


def _seed_checkin(
    member_id: int,
    *,
    method: str = "qr",
    result: str = "ok",
    reason: str = "",
    when: datetime,
) -> int:
    from db.base import get_session_factory
    from db.models import CheckIn

    with get_session_factory()() as s:
        c = CheckIn(
            member_id=member_id,
            method=method,
            result=result,
            denial_reason=reason,
            created_at=when,
        )
        s.add(c)
        s.commit()
        return c.id


def test_history_requires_auth_and_denies_member(client: TestClient) -> None:
    assert client.get("/api/v1/history").status_code in (401, 403)
    assert client.get("/api/v1/history", headers=_headers("member")).status_code == 403


def test_history_role_range_limits(client: TestClient) -> None:
    today_day = datetime.now(UTC).astimezone(TEHRAN).date()
    today = today_day.isoformat()
    old_7 = (today_day - timedelta(days=7)).isoformat()
    old_6 = (today_day - timedelta(days=6)).isoformat()
    old_30 = (today_day - timedelta(days=30)).isoformat()
    old_29 = (today_day - timedelta(days=29)).isoformat()
    old_90 = (today_day - timedelta(days=90)).isoformat()
    old_89 = (today_day - timedelta(days=89)).isoformat()
    year_ago = (today_day - timedelta(days=365)).isoformat()

    coach = _headers("coach")
    # ۸ روز شمول = ۷ فاصله؛ ۷ روز مجاز است، ۸ روز ممنوع.
    assert client.get(f"/api/v1/history?from={old_7}&to={today}", headers=coach).status_code == 403
    assert client.get(f"/api/v1/history?from={old_6}&to={today}", headers=coach).status_code == 200

    reception = _headers("reception")
    assert (
        client.get(f"/api/v1/history?from={old_30}&to={today}", headers=reception).status_code
        == 403
    )
    assert (
        client.get(f"/api/v1/history?from={old_29}&to={today}", headers=reception).status_code
        == 200
    )

    manager = _headers("manager")
    assert (
        client.get(f"/api/v1/history?from={old_90}&to={today}", headers=manager).status_code == 403
    )
    assert (
        client.get(f"/api/v1/history?from={old_89}&to={today}", headers=manager).status_code == 200
    )

    owner = _headers("super_admin")
    assert (
        client.get(f"/api/v1/history?from={year_ago}&to={today}", headers=owner).status_code == 200
    )
    assert (
        client.get(
            f"/api/v1/history?from={year_ago}&to={today}", headers=_headers("admin")
        ).status_code
        == 200
    )


def test_history_coach_sees_only_checkins_and_checkin_methods(client: TestClient) -> None:
    member_id = _seed_member()
    now = datetime.now(UTC)
    _seed_payment(member_id, amount=100_000, method="cash", when=now)
    _seed_checkin(member_id, method="qr", when=now)
    coach = _headers("coach")

    res = client.get("/api/v1/history", headers=coach)
    assert res.status_code == 200
    body = res.json()
    assert [item["event_type"] for item in body["items"]] == ["checkin"]
    assert body["limits"]["max_range_days"] == 7
    assert body["limits"]["events"] == ["checkin"]

    assert client.get("/api/v1/history?event_type=payment", headers=coach).status_code == 403
    assert client.get("/api/v1/history?method=card", headers=coach).status_code == 403
    assert client.get("/api/v1/history?method=qr", headers=coach).status_code == 200


def test_history_invalid_ranges_and_params(client: TestClient) -> None:
    h = _headers("admin")
    now = datetime.now(UTC)
    today = now.date()
    assert (
        client.get(
            f"/api/v1/history?from={today.isoformat()}&to={(today - timedelta(days=1)).isoformat()}",
            headers=h,
        ).status_code
        == 400
    )
    assert (
        client.get(
            f"/api/v1/history?to={(today + timedelta(days=1)).isoformat()}", headers=h
        ).status_code
        == 400
    )
    assert client.get("/api/v1/history?from=2026-13-40", headers=h).status_code == 400
    assert client.get("/api/v1/history?event_type=order", headers=h).status_code == 422
    assert client.get("/api/v1/history?method=cheque", headers=h).status_code == 422
    # روش پرداخت با نوع ورود هم‌خوان نیست ⇒ ۴۰۰
    assert (
        client.get("/api/v1/history?event_type=checkin&method=card", headers=h).status_code == 400
    )


def test_history_filters_merge_and_keeps_reversed_rows(client: TestClient) -> None:
    member_a = _seed_member("عضو الف")
    member_b = _seed_member("عضو ب")
    today = datetime.now(UTC).astimezone(TEHRAN).date()
    # lunch امروز تهران: قطعاً داخل بازهٔ امروز است و از مرز نیمه‌شب اثر نمی‌گیرد.
    base = datetime.combine(today, time(12, 0), tzinfo=TEHRAN).astimezone(UTC)
    _seed_payment(member_a, amount=500_000, method="card", when=base - timedelta(hours=1))
    _seed_payment(
        member_a,
        amount=700_000,
        method="card",
        status="refunded",
        when=base - timedelta(hours=2),
    )
    _seed_payment(member_b, amount=900_000, method="card", when=base - timedelta(minutes=30))
    _seed_checkin(member_a, method="qr", when=base - timedelta(minutes=45))
    _seed_checkin(
        member_a, method="manual", result="denied", reason="subscription_expired", when=base
    )

    h = _headers("admin")
    res = client.get("/api/v1/history", headers=h)
    assert res.status_code == 200
    body = res.json()
    # جدیدترین اول؛ هر دو نوع و ردیف‌های ابطال‌شده/ردشده حفظ می‌شوند.
    types = [item["event_type"] for item in body["items"]]
    assert types[0] == "checkin" and body["items"][0]["result"] == "denied"
    assert types.count("payment") == 3
    assert types.count("checkin") == 2
    assert any(item["status"] == "refunded" for item in body["items"])
    assert body["items"][0]["denial_reason"] == "subscription_expired"
    assert body["rule_version"] == "history-1.0"

    # فیلتر عضو
    res_a = client.get(f"/api/v1/history?member_id={member_a}", headers=h).json()
    assert {item["member_id"] for item in res_a["items"]} == {member_a}
    assert res_a["count"] == 4

    # فیلتر روش پرداخت: فقط پرداخت‌های کارتی
    res_card = client.get("/api/v1/history?method=card", headers=h).json()
    assert {item["event_type"] for item in res_card["items"]} == {"payment"}
    assert res_card["count"] == 3

    # فیلتر نوع رویداد
    res_ck = client.get("/api/v1/history?event_type=checkin", headers=h).json()
    assert {item["event_type"] for item in res_ck["items"]} == {"checkin"}

    # فیلتر بازه: رخداد امروز نباید در بازهٔ «فردا» یا «دیروز» بیاید.
    yesterday = (today - timedelta(days=1)).isoformat()
    res_yesterday = client.get(f"/api/v1/history?from={yesterday}&to={yesterday}", headers=h).json()
    assert res_yesterday["count"] == 0
    res_tomorrow = client.get(
        f"/api/v1/history?from={(today + timedelta(days=1)).isoformat()}", headers=h
    )
    assert res_tomorrow.status_code == 400
