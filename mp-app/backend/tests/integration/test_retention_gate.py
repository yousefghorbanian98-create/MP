"""RETENTION_POLICY_HONOURED — G13 (دور ۱۰/۹، PRIV) — **ACTIVE از دور ۲۵**.

# وضعیت: هیچ skip باقی نمانده · ADR-008 `Accepted` (تصمیم مالک ۲۰۲۶-۱۱-۲۹)

تا دور ۲۴ این گیت یک تست `SKIPPED (OWNER_DECISION)` داشت، چون `ADR-008` هنوز
**Proposed** بود و قاعدهٔ پروژه این است: تا تصویب، policy واقعی ساخته نمی‌شود.
مالک در ۲۰۲۶-۱۱-۲۹ گزینهٔ B را با پنجرهٔ ۳۰ روز پذیرفت ⇒ policy اضافه شد،
redaction پیاده شد و آن skip **برداشته شد** (تست اسکیپ‌شده = گیت خاموش).

این گیت سه جهت را می‌بندد:

1. **هم‌خوانی ADR↔کد (اجرا می‌شود):** وضعیت ADR خوانده می‌شود.
   - `Proposed` ⇒ جدول `phone_change_challenges` نباید در `POLICIES` باشد.
   - `Accepted`/`Implemented` ⇒ باید باشد (و تست قرارداد زیر باید از skip دربیاید).
2. **سیاست موجود واقعاً اجرا می‌شود (اجرا می‌شود):** برای QF-28 یک ردیف کهنه و یک
   ردیف تازه در `audit_logs` ساخته می‌شود؛ `retention.run` باید کهنه را حذف و
   تازه را نگه دارد. یعنی `RETENTION_POLICY_HONOURED` امروز برای policyهای
   *موجود* شاهد دارد.
3. **قرارداد ADR-008 (اجرا می‌شود):** ردیف کهنه redact، ردیف تازه دست‌نخورده،
   اجرای دوم idempotent، و audit یک ردیف `retention_run` با شمارش می‌نویسد —
   بدون شماره و بدون هش.

# جهش‌هایی که این گیت را قرمز می‌کنند (شاهد: evidence/2026-11-27/BATCH-H/)

- `days=9999` ⇒ پنجره به گذشته می‌رود، ردیف کهنه redact **نمی‌شود** ⇒ تست ۲ قرمز.
- `days=0`  ⇒ پنجره صفر می‌شود، ردیف تازه هم redact می‌شود ⇒ تست ۳ قرمز.
"""

from __future__ import annotations

import json
import re
from datetime import UTC, datetime, timedelta
from pathlib import Path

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


# پنجرهٔ پذیرفته‌شده در ADR-008 (تصمیم مالک): ۳۰ روز. عمداً **عدد ثابت** است، نه
# مشتق از POLICIES: اگر تست، فیکسچر را از همان سیاستی بسازد که می‌سنجد، جهشِ
# «پنجره را ۹۹۹۹ روز کن» هم سبز می‌ماند (سن ردیف با پنجره جابه‌جا می‌شود) — همان
# تست مُرده‌ای که دور ۲۴ در G42 گرفتیم. تغییر این عدد = تغییر ADR، نه تغییر تست.
ADR_WINDOW_DAYS = 30
OLD_ROW_ENDED_DAYS_AGO = 120  # هر پنجرهٔ معقولی (≤۹۰) باید این را بگیرد
FRESH_ROW_ENDED_DAYS_AGO = 2  # و هر پنجرهٔ >۲ باید این را نگه دارد


def _challenge(session, *, challenge_id: str, ended_days_ago: int, now: datetime):
    """یک ردیف challenge با «زمان پایان» مشخص می‌سازد (پایان = completed_at)."""
    from db.models import PhoneChangeChallenge

    ended = now - timedelta(days=ended_days_ago)
    row = PhoneChangeChallenge(
        challenge_id=challenge_id,
        user_id=1,
        old_phone="09120000001",
        new_phone="09120000002",
        old_code_hash="salt$hash",
        new_code_hash="salt$hash",
        expires_at=ended,
        completed_at=ended,
        created_at=ended - timedelta(minutes=5),
    )
    session.add(row)
    session.commit()
    return row


def test_phone_change_challenge_old_row_is_redacted(session):
    """ADR-008 Accepted: ردیف قدیمی‌تر از پنجره redact می‌شود — ردیف می‌ماند، داده می‌رود."""
    from db.models import PhoneChangeChallenge
    from modules.privacy import retention

    assert _PHONE_CHALLENGE_POLICY in retention.POLICIES, "سیاست ADR-008 اضافه نشده"
    assert retention.POLICIES[_PHONE_CHALLENGE_POLICY]["days"] == ADR_WINDOW_DAYS, (
        "پنجرهٔ نگهداری از ADR-008 (۳۰ روز) جدا شد — تغییرش تصمیم مالک است، نه کد"
    )
    now = datetime.now(UTC)
    old = _challenge(session, challenge_id="old-1", ended_days_ago=OLD_ROW_ENDED_DAYS_AGO, now=now)

    result = retention.run(session, now=now, commit=True)
    session.expire_all()

    assert result["redacted"][_PHONE_CHALLENGE_POLICY] == 1, f"redact نشد: {result['redacted']}"
    row = session.get(PhoneChangeChallenge, old.challenge_id)
    assert row is not None, "ردیف حذف شد؛ ADR-008 می‌گوید اسکلت ردیف باید بماند (ممیزی)"
    assert row.old_phone == retention.REDACTED and row.new_phone == retention.REDACTED
    assert row.old_code_hash == retention.REDACTED and row.new_code_hash is None
    # هیچ شماره‌ای در ردیف نمانده (نه فقط فیلدهای شناخته‌شده: کل ردیف)
    dump = " ".join(str(value) for value in vars(row).values() if isinstance(value, str))
    assert "0912000000" not in dump, f"شماره در ردیف ماند: {dump}"


def test_phone_change_challenge_fresh_row_is_untouched(session):
    """مهم‌ترین تست: ردیف تازه (و ردیف در جریان) هرگز لمس نمی‌شود."""
    from modules.privacy import retention

    now = datetime.now(UTC)
    fresh = _challenge(
        session, challenge_id="fresh-1", ended_days_ago=FRESH_ROW_ENDED_DAYS_AGO, now=now
    )

    retention.run(session, now=now, commit=True)
    session.expire_all()

    row = session.get(type(fresh), fresh.challenge_id)
    assert row.old_phone == "09120000001" and row.new_phone == "09120000002", (
        "ردیف تازه دست‌کاری شد — پنجرهٔ نگهداری بیش از حد کوتاه است"
    )
    assert row.old_code_hash == "salt$hash"


def test_challenge_retention_is_idempotent(session):
    """اجرای دوم هیچ ردیفی را تغییر نمی‌دهد و صفر گزارش می‌کند."""
    from modules.privacy import retention

    now = datetime.now(UTC)
    _challenge(session, challenge_id="old-2", ended_days_ago=OLD_ROW_ENDED_DAYS_AGO, now=now)

    first = retention.run(session, now=now, commit=True)
    second = retention.run(session, now=now, commit=True)

    assert first["redacted"][_PHONE_CHALLENGE_POLICY] == 1
    assert second["redacted"][_PHONE_CHALLENGE_POLICY] == 0, f"اجرای دوم باز redact کرد: {second}"
    assert second["policies"][_PHONE_CHALLENGE_POLICY]["expired"] == 0


def test_retention_run_is_audited_with_counts(session):
    """هر اجرا یک ردیف ممیزی با شمارش دارد — بدون شماره و بدون هش."""
    from db.models import AuditLog
    from modules.privacy import retention

    now = datetime.now(UTC)
    _challenge(session, challenge_id="old-3", ended_days_ago=OLD_ROW_ENDED_DAYS_AGO, now=now)

    retention.run(session, now=now, commit=True)

    rows = (
        session.query(AuditLog)
        .filter(AuditLog.action == "retention_run")
        .order_by(AuditLog.id.desc())
        .all()
    )
    assert rows, "هیچ ردیف ممیزی برای اجرای retention نوشته نشد"
    detail = json.loads(rows[0].detail)
    assert "redacted" in detail and detail["redacted"][_PHONE_CHALLENGE_POLICY] == 1, detail
    assert "deleted" in detail, detail
    assert "0912000000" not in str(detail), f"شمارهٔ شخصی در ممیزی: {detail}"
    assert "salt$hash" not in str(detail), f"هش در ممیزی: {detail}"


def test_preview_changes_nothing_for_challenges(session):
    """پیش‌نمایش فقط می‌شمارد؛ هیچ ردیفی redact نمی‌شود."""
    from modules.privacy import retention

    now = datetime.now(UTC)
    row = _challenge(session, challenge_id="old-4", ended_days_ago=OLD_ROW_ENDED_DAYS_AGO, now=now)

    snapshot = retention.preview(session, now=now)
    session.expire_all()

    assert snapshot["policies"][_PHONE_CHALLENGE_POLICY]["expired"] == 1
    assert session.get(type(row), row.challenge_id).old_phone == "09120000001"
