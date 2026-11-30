"""G48 `DEPLOYMENT_PROFILE` — پروفایل استقرار، معادلِ ماشینیِ «گوشهٔ برنامه».

# تصمیم مالک (۲۰۲۶-۱۱-۲۹)

«من یک باشگاه کوچک محلی دارم… این مسائل را همه را آپشنال قرار بده که اگر یک روزی
باشگاهم زنجیره‌ای شد، گوشهٔ برنامه باشه و بتونم فعالش کنم.»

پروفایل **هنوز وجود ندارد** — و کدِ زیاد برای چیزی که هیچ‌کس ندارد، همان اشتباه
«ساخت برای آیندهٔ نامعلوم» است. این گیت چیزی را می‌سنجد که **امروز** معنی دارد:

  ۱. `small` با شعبهٔ ۲ کار **نمی‌کند** (۴۰۳ با دلیل، نه داده در شعبهٔ اشتباه).
  ۲. پرچم `chain_mode` **اثر دارد** — از همان جدولی خوانده می‌شود که
     `PUT /admin/flags` می‌نویسد؛ پرچمی که خوانده نشود تزئین است.
  ۳. در `chain`، سه بند آپشنال **اجباری** می‌شوند و پروفایل تا انجام‌نشدنشان
     `ready=false` است (آپشنال‌ها با رشد باشگاه خودشان بیدار می‌شوند).
  ۴. شرط بازگشتِ اعلام‌شده در کد، **همان** شرطِ `RELEASE-READINESS.md` است
     (دو منبع حقیقت نباید دو جملهٔ متفاوت بگویند).
  ۵. در `small`، هیچ بندی اجباری نیست — آپشنال‌ها معوق می‌مانند، حذف نمی‌شوند.

هر پنج ادعا با یک جهشِ متناظر در `evidence/` سنجیده شده‌اند.
"""

from __future__ import annotations

import re
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.config import settings

REPO = Path(__file__).resolve().parents[4]
READINESS = REPO / "docs" / "MuscleParadise" / "RELEASE-READINESS.md"


@pytest.fixture()
def client(tmp_path, monkeypatch):
    """همان الگوی بقیهٔ تست‌های admin: DB تازه در tmp، بدون تماس بیرونی."""
    from modules.auth.router import limiter

    monkeypatch.setattr(settings, "database_url", f"sqlite:///{tmp_path}/profile.db")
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


def _admin(client: TestClient) -> dict[str, str]:
    from app.security.jwt import create_access_token
    from db.base import get_session_factory
    from db.models import User

    with get_session_factory()() as s:
        user = User(phone="09120000001", full_name="owner", role="admin")
        s.add(user)
        s.commit()
        return {"Authorization": f"Bearer {create_access_token(user.id, user.role)}"}


def _set_chain(client: TestClient, headers: dict[str, str], enabled: bool) -> None:
    response = client.put(
        "/api/v1/admin/flags",
        json={"key": "chain_mode", "enabled": enabled, "description": "زنجیره‌ای"},
        headers=headers,
    )
    assert response.status_code == 200, response.text


def test_small_profile_rejects_a_second_branch(client: TestClient):
    """۱) امروز یک شعبه است: `X-Branch-Id: 2` باید ۴۰۳ بدهد، نه داده در شعبهٔ اشتباه."""
    headers = _admin(client)

    ok = client.get("/api/v1/admin/flags", headers={**headers, "X-Branch-Id": "1"})
    assert ok.status_code == 200

    rejected = client.get("/api/v1/admin/flags", headers={**headers, "X-Branch-Id": "2"})
    assert rejected.status_code == 403, rejected.text
    detail = str(rejected.json())
    assert "chain_mode" in detail, "دلیل باید بگوید چطور مجاز می‌شود"
    assert "branch_count > 1" in detail, "شرط بازگشت باید در پیام باشد"


def test_chain_mode_flag_actually_changes_the_profile(client: TestClient):
    """۲) پرچم باید اثر کند — همان پرچمی که `PUT /admin/flags` می‌نویسد."""
    headers = _admin(client)

    before = client.get("/api/v1/admin/profile", headers=headers).json()
    assert before["profile"] == "small"
    assert before["chain_mode"] is False

    _set_chain(client, headers, True)
    after = client.get("/api/v1/admin/profile", headers=headers).json()
    assert after["profile"] == "chain", after
    assert after["chain_mode"] is True

    _set_chain(client, headers, False)
    back = client.get("/api/v1/admin/profile", headers=headers).json()
    assert back["profile"] == "small"


def test_chain_profile_turns_optional_items_into_required_ones(client: TestClient):
    """۳) در `chain`، سه بند آپشنال اجباری می‌شوند و تا انجام‌نشدنشان `ready=false`.

    این همان جملهٔ مالک است: «اگر زنجیره‌ای شد، خودش فعال شود» — نه یک یادداشت در
    سند که کسی نخواند.
    """
    headers = _admin(client)
    _set_chain(client, headers, True)

    status = client.get("/api/v1/admin/profile", headers=headers).json()
    assert set(status["required"]) == {"OPS-08", "OPS-09", "OPS-10"}, status
    assert set(status["missing"]) == {"OPS-08", "OPS-09", "OPS-10"}, status
    assert status["ready"] is False, "زنجیره‌ای بدون این سه بند نباید «آماده» گزارش شود"
    assert status["deferred"] == [], "در پروفایل زنجیره‌ای چیزی معوق نمی‌ماند"
    assert status["all_branches_allowed"] is True

    # و شعبهٔ ۲ حالا مجاز است — پروفایل واقعاً عوض شده، نه فقط در پاسخ.
    allowed = client.get("/api/v1/admin/flags", headers={**headers, "X-Branch-Id": "2"})
    assert allowed.status_code == 200, allowed.text


def test_small_profile_keeps_items_deferred_with_the_documented_condition(client: TestClient):
    """۵) در `small` هیچ بندی اجباری نیست، ولی هیچ بندی هم گم نمی‌شود."""
    status = client.get("/api/v1/admin/profile", headers=_admin(client)).json()

    assert status["profile"] == "small"
    assert status["required"] == []
    assert status["ready"] is True
    assert status["allowed_branch_ids"] == [1]

    deferred = {item["id"]: item["activated_when"] for item in status["deferred"]}
    assert set(deferred) == {"OPS-08", "OPS-09", "OPS-10", "QA-07"}, deferred
    assert deferred["OPS-08"] == "branch_count > 1 or users > 500"
    assert deferred["QA-07"] == 'flavor == "android"'


def test_activation_conditions_match_the_readiness_document():
    """۴) کد و سند نباید دو جملهٔ متفاوت بگویند — شرط از **سند** خوانده می‌شود."""
    from app import deployment

    text = READINESS.read_text(encoding="utf-8")
    chain_rows = [
        line for line in text.splitlines() if re.match(r"^\| (OPS-08|OPS-09|OPS-10) \|", line)
    ]
    assert len(chain_rows) == 3, chain_rows
    for line in chain_rows:
        assert f"DEFERRED: {deployment.CHAIN_ACTIVATED_WHEN}" in line, line

    qa07 = [line for line in text.splitlines() if line.startswith("| QA-07 |")]
    assert len(qa07) == 1
    assert f"DEFERRED: {deployment.ANDROID_ACTIVATED_WHEN}" in qa07[0], qa07[0]
