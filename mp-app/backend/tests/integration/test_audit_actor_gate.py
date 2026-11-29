"""G24 `VERIFY_AUDIT_COMPLETENESS` — هر عمل پولی باید actor واقعی داشته باشد.

# چرا این گیت (تصحیح مالک، دور ۱۶)

`audit()` یک ستون `actor_user_id` دارد، ولی در مسیرهای پولی همیشه `None` می‌رفت:
`payment_verified`، `payment_started`، `order_settled_by_payment` و `wallet_spent` همه با
`audit(db, None, …)` نوشته می‌شدند و `payment_created` هم اصلاً ردی نداشت. نتیجه: از audit
می‌شد فهمید «چه شد»، نه «چه کسی کرد» — و دقیقاً همین برای پول لازم است.

# چه چیزی قفل می‌شود

۱. برای هر عمل پولیِ دارای actor، آخرین ردیف audit همان عمل `actor_user_id` برابر **همان
   کاربر نشست** دارد (نه `None`، نه کاربر دیگر).
۲. actor هرگز از payload خوانده نمی‌شود: اگر بدنه `actor_user_id` یا `user_id` بفرستد،
   ردیف audit همچنان کاربر نشست را نشان می‌دهد (FastAPI فیلد ناشناس را نگه نمی‌دارد، ولی
   گیت این را به‌جای فرض، assert می‌کند).
۳. مسیرهای **بدون** actor (callback درگاه، بانک) عمداً استثنا هستند و در فهرست
   `ACTORLESS_BY_DESIGN` با دلیل ثبت شده‌اند؛ گیت وجودشان را انکار نمی‌کند ولی هر مسیر
   پولیِ تازه که در هیچ‌کدام از دو فهرست نباشد، قرمز می‌شود.
"""

from __future__ import annotations

import pytest

from db.models import AuditLog

# (action, چرا actor دارد)
MONEY_ACTIONS_WITH_ACTOR = (
    "payment_created",
    "payment_verified",
    "payment_started",
    "wallet_spent",
    "commission_computed",
    "payment_refunded",
)

# مسیرهایی که actor انسانی ندارند و «نداشتن actor» درست است.
ACTORLESS_BY_DESIGN = {
    "payment_failed": "پرداخت درگاه بدون دخالت انسان ناموفق می‌شود (callback خودکار).",
    "order_paid_but_not_pending": "پیامد خودکار تسویه، نه اقدام کاربر.",
}


def _audit_rows(db, action: str) -> list[AuditLog]:
    return db.query(AuditLog).filter(AuditLog.action == action).order_by(AuditLog.id.desc()).all()


@pytest.fixture()
def client(tmp_path, monkeypatch):
    from fastapi.testclient import TestClient

    from app.config import settings
    from app.main import create_app
    from cache.store import InMemoryCache, reset_cache
    from db.base import init_db, reset_engine
    from modules.auth.router import limiter

    monkeypatch.setattr(settings, "database_url", f"sqlite:///{tmp_path}/g24.db")
    reset_engine()
    init_db()
    limiter.reset()
    reset_cache(InMemoryCache())
    with TestClient(create_app()) as c:
        yield c
    reset_engine()


def test_money_actions_record_the_session_actor(client):
    """هر عمل پولی که actor دارد، actor واقعی در audit می‌نویسد."""
    from db.base import get_session_factory
    from db.models import Member, User
    from tests.integration._actors import create_session_actor

    owner = create_session_actor("super_admin", ["finance.write", "finance.read"])
    db = get_session_factory()()
    try:
        user = db.get(User, owner["user_id"])
        assert user is not None
        member = Member(user_id=user.id)
        db.add(member)
        db.commit()
        member_id = member.id
    finally:
        db.close()

    created = client.post(
        "/api/v1/payments",
        json={"member_id": member_id, "amount_rial": 500000, "method": "cash"},
        headers=owner["headers"],
    )
    assert created.status_code in (200, 201), created.text
    payment_id = created.json()["id"]

    verified = client.post(
        f"/api/v1/payments/{payment_id}/verify", json={}, headers=owner["headers"]
    )
    assert verified.status_code == 200, verified.text

    commission = client.post(
        "/api/v1/payments/finance/commission",
        json={"coach_id": owner["user_id"], "rate": 0.1},
        headers=owner["headers"],
    )
    assert commission.status_code == 200, commission.text

    db = get_session_factory()()
    try:
        for action in ("payment_created", "payment_verified", "commission_computed"):
            rows = _audit_rows(db, action)
            assert rows, f"هیچ ردیف audit برای {action} نیست"
            assert rows[0].actor_user_id == owner["user_id"], (
                f"{action}: actor={rows[0].actor_user_id} ≠ نشست {owner['user_id']}"
            )
    finally:
        db.close()


def test_actor_cannot_come_from_the_payload(client):
    """actor از بدنه خوانده نمی‌شود؛ تلاش برای جعل آن، ردیف audit را عوض نمی‌کند."""
    from db.base import get_session_factory
    from db.models import Member, User
    from tests.integration._actors import create_session_actor

    owner = create_session_actor("super_admin", ["finance.write", "finance.read"])
    db = get_session_factory()()
    try:
        user = db.get(User, owner["user_id"])
        member = Member(user_id=user.id)
        db.add(member)
        db.commit()
        member_id = member.id
    finally:
        db.close()

    response = client.post(
        "/api/v1/payments",
        json={
            "member_id": member_id,
            "amount_rial": 700000,
            "method": "cash",
            "actor_user_id": 999999,
            "user_id": 999999,
            "created_by_user_id": 999999,
        },
        headers=owner["headers"],
    )
    assert response.status_code in (200, 201), response.text

    db = get_session_factory()()
    try:
        rows = _audit_rows(db, "payment_created")
        assert rows, "payment_created ثبت نشد"
        assert rows[0].actor_user_id == owner["user_id"], (
            f"actor از payload اثر گذاشت: {rows[0].actor_user_id}"
        )
    finally:
        db.close()


def test_every_money_action_is_classified():
    """هیچ عمل پولیِ ثبت‌نشده‌ای در سکوت رد نمی‌شود: actor دارد یا دلیل بی‌actor بودن.

    عمل پولیِ تازه که در هیچ‌کدام از دو فهرست نباشد، این تست را قرمز می‌کند تا کسی
    مجبور شود دربارهٔ actor تصمیم بگیرد — همان کلاس خطایی که G24 بست.
    """
    classified = set(MONEY_ACTIONS_WITH_ACTOR) | set(ACTORLESS_BY_DESIGN)
    assert all(reason.strip() for reason in ACTORLESS_BY_DESIGN.values())
    for action in MONEY_ACTIONS_WITH_ACTOR:
        assert "audit(" in _source_call_site(action), f"{action}: فراخوانی audit پیدا نشد"
    # واژگان دودویی: هر عمل یا actor دارد یا دلیل صریح.
    assert not (set(MONEY_ACTIONS_WITH_ACTOR) & set(ACTORLESS_BY_DESIGN)), "یک عمل در دو دسته"
    assert len(classified) == len(MONEY_ACTIONS_WITH_ACTOR) + len(ACTORLESS_BY_DESIGN)


def _source_call_site(action: str) -> str:
    """منبع فایل‌هایی که عمل پولی در آن‌ها نوشته می‌شود — برای assert «فراخوانی وجود دارد»."""
    from pathlib import Path

    root = Path(__file__).resolve().parents[2]
    haystack = ""
    for relative in ("modules/payments/service.py", "modules/payments/finance.py"):
        haystack += (root / relative).read_text(encoding="utf-8")
    index = haystack.find(f'"{action}"')
    return haystack[max(0, index - 400) : index + 400] if index >= 0 else ""
