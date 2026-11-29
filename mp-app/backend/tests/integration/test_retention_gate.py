"""RETENTION_POLICY_HONOURED — G13 (دور ۱۰/۹، PRIV).

# وضعیت: اجرا برای QF-28 · **SKIPPED (OWNER_DECISION)** برای ADR-008

`ADR-008` (نگهداری دادهٔ challenge تغییر شماره) هنوز **Proposed** است. قاعدهٔ
پروژه: تا `Proposed` است policy واقعی ساخته **نمی‌شود**. اما سکوت هم مجاز نیست:
اگر فردا (الف) policy اضافه شود در حالی که ADR هنوز Proposed است، یا (ب) ADR
به Accepted برود و policy نباشد، هیچ‌کس نمی‌فهمد. این گیت هر دو جهت را می‌بندد:

1. **هم‌خوانی ADR↔کد (اجرا می‌شود):** وضعیت ADR خوانده می‌شود.
   - `Proposed` ⇒ جدول `phone_change_challenges` نباید در `POLICIES` باشد.
   - `Accepted`/`Implemented` ⇒ باید باشد (و تست قرارداد زیر باید از skip دربیاید).
2. **سیاست موجود واقعاً اجرا می‌شود (اجرا می‌شود):** برای QF-28 یک ردیف کهنه و یک
   ردیف تازه در `audit_logs` ساخته می‌شود؛ `retention.run` باید کهنه را حذف و
   تازه را نگه دارد. یعنی `RETENTION_POLICY_HONOURED` امروز برای policyهای
   *موجود* شاهد دارد.
3. **قرارداد آیندهٔ ADR-008 (SKIP):** بدنهٔ کاملِ تست نوشته شده ولی skip است؛
   وقتی مالک تصمیم گرفت: سیاست اضافه شود، این skip برداشته شود و همین بدنه
   اثبات می‌کند ردیف کهنه redact و ردیف تازه دست‌نخورده می‌ماند.
"""

from __future__ import annotations

import re
from datetime import UTC, datetime, timedelta
from pathlib import Path

import pytest

_BACKEND = Path(__file__).resolve().parents[2]
_REPO = _BACKEND.parents[1]
_ADR = _REPO / "docs" / "MuscleParadise" / "adr" / "008-phone-change-challenge-retention.md"
_PHONE_CHALLENGE_POLICY = "phone_change_challenges"


def _adr_status() -> str:
    text = _ADR.read_text(encoding="utf-8")
    match = re.search(r"وضعیت:\s*\*\*([^*]+)\*\*", text)
    assert match, "وضعیت ADR-008 در سند پیدا نشد — قالب ADR عوض شده است"
    return match.group(1).strip()


def test_adr_status_matches_retention_code():
    """ADR Proposed ⇒ سیاستی برای جدول challenge نباشد؛ Accepted ⇒ باشد."""
    from modules.privacy.retention import POLICIES

    status = _adr_status()
    implemented = _PHONE_CHALLENGE_POLICY in POLICIES
    if status.lower() == "proposed":
        assert not implemented, (
            "ADR-008 هنوز Proposed است ولی سیاست نگهداری جدول challenge اضافه شده "
            "— تصمیم مالک پیش از پیاده‌سازی لازم است (PRIV/retention)."
        )
    else:
        assert implemented, (
            f"ADR-008 وضعیت «{status}» دارد ولی سیاست نگهداری جدول challenge در "
            "modules/privacy/retention.py نیست — تصمیم بی‌اجرا مانده است."
        )


def test_existing_retention_policy_is_honoured(session):
    """QF-28: ردیف منقضی حذف، ردیف تازه دست‌نخورده — سیاست واقعاً اجرا می‌شود."""
    from db.models import AuditLog
    from modules.privacy.retention import POLICIES, run

    days = POLICIES["audit_logs"]["days"]
    now = datetime.now(UTC)
    old = AuditLog(
        actor_user_id=None,
        action="retention-old",
        entity_type="test",
        detail="{}",
        created_at=now - timedelta(days=days + 5),
    )
    fresh = AuditLog(
        actor_user_id=None,
        action="retention-fresh",
        entity_type="test",
        detail="{}",
        created_at=now - timedelta(days=1),
    )
    session.add_all([old, fresh])
    session.commit()

    result = run(session, now=now, commit=True)

    assert result["deleted"]["audit_logs"] >= 1, f"هیچ ردیف کهنه‌ای حذف نشد: {result}"
    remaining = {row.action for row in session.query(AuditLog).all()}
    assert "retention-old" not in remaining, "ردیف منقضیِ ممیزی حذف نشد"
    assert "retention-fresh" in remaining, "ردیف تازه اشتباهاً حذف شد"


@pytest.mark.skip(reason="OWNER_DECISION — ADR-008 Proposed؛ سیاست جدول challenge تعریف نشده")
def test_phone_change_challenge_retention_contract(session):
    """قرارداد آیندهٔ ADR-008 — وقتی مالک تصویب کرد، این skip برداشته می‌شود.

    انتظار قرارداد: `retention.run(..., days_override=…)` یا سیاست تازه در
    `POLICIES["phone_change_challenges"]`، ردیف‌های قدیمی‌تر از پنجره را **redact**
    کند (نه حذف کامل: ممیزی می‌ماند) و ردیف‌های تازه را دست نزند.
    """
    from db.models import PhoneChangeChallenge
    from modules.privacy import retention

    assert _PHONE_CHALLENGE_POLICY in retention.POLICIES, "سیاست ADR-008 اضافه نشده"
    days = retention.POLICIES[_PHONE_CHALLENGE_POLICY]["days"]
    now = datetime.now(UTC)
    old = PhoneChangeChallenge(
        user_id=1,
        old_phone="09120000001",
        new_phone="09120000002",
        old_code_hash="salt$hash",
        new_code_hash="salt$hash",
        expires_at=now,
        created_at=now - timedelta(days=days + 1),
    )
    fresh = PhoneChangeChallenge(
        user_id=1,
        old_phone="09120000003",
        new_phone="09120000004",
        old_code_hash="salt$hash",
        new_code_hash="salt$hash",
        expires_at=now,
        created_at=now,
    )
    session.add_all([old, fresh])
    session.commit()

    retention.run(session, now=now, commit=True)
    session.expire_all()

    assert old.old_phone == "" and old.new_phone == "", "ردیف کهنه redact نشد"
    assert fresh.old_phone == "09120000003", "ردیف تازه دست‌کاری شد"
