"""G19 — `FINANCE_GRANT_MATRIX` (SEC-02) + `OWNER_ONLY_ROLES` (SEC-03).

# چرا این گیت

`G14` فقط تصمیم **نقش** را می‌سنجد و `SEC-09` هم کد وضعیت نقش را. لایهٔ **مجوز شخصی**
(`app.security.grants`) جدا است و سه قاعدهٔ TODO را کسی قفل نکرده بود:

- **SEC-02:** «مجوزهای read/write/approve/export از هم جدا باشند و دسترسی مالی
  admin/manager پیش‌فرض باز نباشد.» یعنی `manager` بدون ردیف `finance.write`
  نباید هیچ نوشتن پولی بگیرد؛ با ردیف منقضی/ابطال‌شده هم نه؛ و `finance.read`
  نباید نوشتن بدهد (جدایی کلیدها).
- **SEC-03:** «ایجاد/لغو نقش و grant فقط `super_admin`؛ admin نتواند خودش یا
  دیگری را ارتقا دهد.» و ساخت `super_admin` از API عادی ممنوع.

# دستور-اول

```bash
cd mp-app/backend && python -m pytest tests/integration/test_sec02_grants_gate.py -q
```

# چه چیزی اثبات نمی‌شود

- درستی مبلغ/دفتر مالی (لایهٔ محاسبه، نه دسترسی).
- مسیرهای export طولانی (`jobs`) — در SEC-09 پوشش کد وضعیت دارند.
"""

from __future__ import annotations

import json
from datetime import UTC, datetime, timedelta
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.main import create_app
from db.base import get_session_factory, init_db, reset_engine
from tests.integration._actors import create_session_actor

# بازاستفاده از سازندهٔ بدنهٔ معتبرِ SEC-09: بدون بدنهٔ درست، FastAPI اول ۴۲۲
# می‌دهد و guard مجوز هرگز صدا زده نمی‌شود (همان یافتهٔ ترتیبی دور ۱۰).
from tests.integration.test_sec09_role_matrix_gate import _url, _valid_body

_BACKEND = Path(__file__).resolve().parents[2]
_ARTIFACT = _BACKEND / "api" / "routes.json"

# مسیرهای نوشتن پولی که با `require_grant("finance.write")` بسته شده‌اند.
# (بدنه لازم نیست: guard مجوز پیش از اعتبارسنجی صدا زده می‌شود، ولی برای سلول
# «مجاز» بدنهٔ ساده می‌دهیم تا ۴۲۲ با ۴۰۳ اشتباه نشود.)
MONEY_WRITES: tuple[tuple[str, str], ...] = (
    ("POST", "/api/v1/payments/finance/commission"),
    ("POST", "/api/v1/payments/wallet/charge"),
    ("POST", "/api/v1/payments/{payment_id}/verify"),
    ("POST", "/api/v1/expenses"),
)

# مسیرهایی که artifact آن‌ها را `super_admin_only` می‌داند (SEC-03).
SUPER_ADMIN_ONLY: tuple[tuple[str, str], ...] = (
    ("GET", "/api/v1/admin/users"),
    ("POST", "/api/v1/shop/products"),
    ("POST", "/api/v1/shop/prices"),
)


@pytest.fixture()
def client(tmp_path, monkeypatch):
    from app.config import settings
    from cache.store import InMemoryCache, reset_cache
    from modules.auth.router import limiter

    monkeypatch.setattr(settings, "database_url", f"sqlite:///{tmp_path}/sec02.db")
    reset_engine()
    init_db()
    limiter.reset()
    reset_cache(InMemoryCache())
    with TestClient(create_app()) as c:
        yield c
    reset_engine()


def _send(client: TestClient, method: str, path: str, headers: dict, body: dict | None = None):
    """درخواست با بدنهٔ **معتبر** تا guard مجوز (نه اعتبارسنجی) تصمیم بگیرد."""
    if body is not None:
        body = _valid_body(client, method, path)
    return client.request(method, _url(path), headers=headers, json=body)


@pytest.mark.parametrize(("method", "path"), MONEY_WRITES)
def test_manager_without_grant_is_denied(client, method, path):
    """بدون ردیف `finance.write` ⇒ ۴۰۳ با کد `permission_required`، نه ۴۰۱."""
    actor = create_session_actor("manager")
    response = _send(client, method, path, actor["headers"], {})
    assert response.status_code == 403, (
        f"{method} {path}: manager بدون مجوز {response.status_code} گرفت — {response.text[:150]}"
    )
    assert response.json()["error"]["code"] == "permission_required", response.text[:200]


@pytest.mark.parametrize(("method", "path"), MONEY_WRITES)
def test_manager_with_grant_is_not_blocked_by_this_layer(client, method, path):
    """با ردیف فعال، این لایه نباید ببندد (۴۰۱/۴۰۳ ممنوع؛ ۴۰۰/۴۰۴/۴۲۲ مجاز است)."""
    actor = create_session_actor("manager", ["finance.write"])
    response = _send(client, method, path, actor["headers"], {})
    assert response.status_code not in (401, 403), (
        f"{method} {path}: با مجوز فعال {response.status_code} گرفت — {response.text[:150]}"
    )


def test_expired_and_revoked_grants_are_fail_closed(client):
    """مجوز منقضی یا ابطال‌شده اثر ندارد — و ردیف حذف نمی‌شود (ممیزی)."""
    expired = create_session_actor(
        "manager", ["finance.write"], grant_expires_at=datetime.now(UTC) - timedelta(minutes=1)
    )
    revoked = create_session_actor("manager", ["finance.write"], grant_revoked=True)
    for actor, label in ((expired, "منقضی"), (revoked, "ابطال‌شده")):
        response = _send(
            client, "POST", "/api/v1/payments/finance/commission", actor["headers"], {}
        )
        assert response.status_code == 403, (
            f"مجوز {label}: {response.status_code} — {response.text[:150]}"
        )
        assert response.json()["error"]["code"] == "permission_required"


def test_read_grant_does_not_open_writes(client):
    """جدایی کلیدها: `finance.read` مجوز نوشتن پولی نیست."""
    actor = create_session_actor("manager", ["finance.read"])
    response = _send(client, "POST", "/api/v1/payments/finance/commission", actor["headers"], {})
    assert response.status_code == 403, response.text[:200]
    assert response.json()["error"]["code"] == "permission_required"


def test_reception_is_not_restricted_by_grant_layer(client):
    """پذیرش برای گرفتن پول مجاز است؛ این لایه فقط admin/manager را محدود می‌کند.

    توجه: `/payments/finance/*` برای پذیرش با **سیاست نقش** بسته است (G14)، نه با
    این لایه — پس سنجه این‌جا یک مسیر پولیِ غیرگزارشی است.
    """
    actor = create_session_actor("reception")
    response = _send(client, "POST", "/api/v1/payments/{payment_id}/verify", actor["headers"], {})
    assert response.status_code not in (401, 403), response.text[:200]


def test_reception_cannot_see_finance_reports(client):
    """گزارش مالی برای پذیرش بسته است — لایهٔ نقش، مستقل از مجوز شخصی."""
    actor = create_session_actor("reception", ["finance.read"])
    response = client.get("/api/v1/payments/finance/summary", headers=actor["headers"])
    assert response.status_code == 403, response.text[:200]


READS: tuple[str, ...] = (
    "/api/v1/payments/finance/summary",
    "/api/v1/payments/finance/export.csv",
)


@pytest.mark.parametrize("path", READS)
def test_manager_without_read_grant_cannot_see_finance(client, path):
    """SEC-02: خواندن گزارش مالی هم مجوز می‌خواهد؛ نقش `manager` به‌تنهایی کافی نیست.

    (این تست را جهش M38 ساخت: حذف guard از summary هیچ تستی را قرمز نمی‌کرد.)
    """
    actor = create_session_actor("manager")
    response = client.get(path, headers=actor["headers"])
    assert response.status_code == 403, f"{path}: {response.status_code} — {response.text[:150]}"
    assert response.json()["error"]["code"] == "permission_required"


@pytest.mark.parametrize("path", READS)
def test_manager_with_read_grant_sees_finance(client, path):
    """با `finance.read` همان مسیر باز می‌شود — گیت با بستن همه‌چیز سبز نمی‌شود."""
    actor = create_session_actor("manager", ["finance.read"])
    response = client.get(path, headers=actor["headers"])
    assert response.status_code == 200, f"{path}: {response.status_code} — {response.text[:150]}"


@pytest.mark.parametrize(("method", "path"), SUPER_ADMIN_ONLY)
def test_admin_cannot_reach_owner_only_routes(client, method, path):
    """SEC-03: مسیرهای `super_admin_only` برای admin بسته‌اند."""
    admin = create_session_actor("admin", ["roles.manage", "finance.write"])
    response = _send(client, method, path, admin["headers"], {} if method != "GET" else None)
    assert response.status_code == 403, (
        f"{method} {path}: admin پاسخ {response.status_code} — {response.text[:150]}"
    )


def test_admin_cannot_promote_itself(client):
    """admin با هر مجوزی نمی‌تواند نقش خودش را عوض کند."""
    admin = create_session_actor("admin", ["roles.manage"])
    response = _send(
        client,
        "POST",
        f"/api/v1/admin/users/{admin['user_id']}/role",
        admin["headers"],
        {"role": "super_admin"},
    )
    assert response.status_code == 403, response.text[:200]

    with get_session_factory()() as s:
        from db.models import User

        assert s.get(User, admin["user_id"]).role == "admin"


def test_super_admin_cannot_mint_another_super_admin(client):
    """ساخت super_admin از API عادی ممنوع است مگر ADR تازه (SEC-03)."""
    owner = create_session_actor("super_admin")
    victim = create_session_actor("member")
    response = _send(
        client,
        "POST",
        f"/api/v1/admin/users/{victim['user_id']}/role",
        owner["headers"],
        {"role": "super_admin"},
    )
    assert response.status_code in (400, 403, 422), (
        f"ساخت super_admin پذیرفته شد: {response.status_code} — {response.text[:200]}"
    )
    with get_session_factory()() as s:
        from db.models import User

        assert s.get(User, victim["user_id"]).role == "member"


def test_owner_only_set_matches_artifact():
    """مجموعهٔ `super_admin_only` در artifact و در گیت هم‌خوان باشد (۱۴ operation)."""
    ops = json.loads(_ARTIFACT.read_text(encoding="utf-8"))["operations"]
    owner_only = {
        f"{op['method']} {op['path']}" for op in ops if "super_admin_only" in op["scopes"]
    }
    assert len(owner_only) == 15, f"{len(owner_only)} operation"
    for method, path in SUPER_ADMIN_ONLY:
        assert f"{method} {path}" in owner_only, f"{method} {path} دیگر super_admin_only نیست"
