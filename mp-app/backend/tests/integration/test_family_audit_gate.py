"""G39 `FAMILY_AUDIT_COMPLETE` — MEM/STAFF/INV هم باید شاهدِ روی دیسک داشته باشند.

# چرا این گیت

`BUILD-SATURATED` در دور ۱۹ با «۹۲ تیک باز و خانواده‌های حسابرسی‌نشده» رد شد. حسابرسی
دستی هم اگر بدون گیت بماند، همان بدهی با یک فایل تازه برمی‌گردد. این گیت
`scripts/verify_family_audit.py` را روی خودِ مخزن اجرا می‌کند و ماتریس‌های سنتتیکِ خراب
را می‌سنجد:

۱. شاهدِ غیرموجود (مسیر حذف‌شده) ⇒ قرمز — «شاهد» نباید یک آرزو باشد.
۲. `G##` ناموجود ⇒ قرمز.
۳. `DONE` با پیش‌نیاز باز، یا `PARTIAL` بدون `PARTIAL_SINCE`/«باقی‌مانده» ⇒ قرمز.
۴. حذف یک شناسهٔ TODO از حسابرسی ⇒ قرمز.

# آنچه ادعا نمی‌کند

این‌که فایلِ شاهد همان آزمون درست را نشان می‌دهد؛ بازبینی محتوا کار انسان است.
"""

from __future__ import annotations

import importlib.util
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[4]
SCRIPT = REPO / "scripts" / "verify_family_audit.py"
AUDIT = REPO / "evidence" / "2026-11-27" / "BATCH-E" / "mem-staff-inv-audit.md"

HEADER = """| شناسه | وضعیت | شاهد (مسیر موجود/گیت) | پیش‌نیاز |
|---|---|---|---|
"""


def _validator():
    spec = importlib.util.spec_from_file_location("verify_family_audit", SCRIPT)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


VA = _validator()


def _write(
    tmp_path: Path,
    body: str,
    counts: str = "DONE=1 PARTIAL=0 BLOCKED=0 DEVICE_REQUIRED=0 STAGING_REQUIRED=0 OWNER_DECISION=0",
) -> Path:
    path = tmp_path / "audit.md"
    path.write_text(f"AUDIT_ROUND: 20\nAUDIT_COUNTS: {counts}\n" + HEADER + body, encoding="utf-8")
    return path


def test_the_repo_audit_is_complete_and_grounded():
    assert VA.check(AUDIT, VA.DEFAULT_TODO, VA.DEFAULT_GATES, VA.ROUTES) == []


@pytest.mark.parametrize(
    ("body", "needle"),
    [
        ("| MEM-01 | DONE | evidence/2026-11-27/MEM-99/current-run.md | — |\n", "وجود ندارد"),
        ("| MEM-01 | DONE | G999 | — |\n", "گیت ناموجود"),
        (
            "| MEM-01 | DONE | evidence/2026-11-27/MEM-01/current-run.md | مرورگر |\n",
            "باید PARTIAL باشد",
        ),
        (
            "| MEM-01 | PARTIAL | evidence/2026-11-27/MEM-01/current-run.md | مرورگر |\n",
            "PARTIAL_SINCE",
        ),
        ("| MEM-01 | DONE | هیچ شاهدی نیست | — |\n", "هیچ مسیر یا گیتی"),
        ("| MEM-01 | FINISHED | evidence/2026-11-27/MEM-01/current-run.md | — |\n", "وضعیت ناشناس"),
    ],
)
def test_broken_audit_rows_are_rejected(tmp_path: Path, body: str, needle: str):
    problems = VA.check(_write(tmp_path, body), VA.DEFAULT_TODO, VA.DEFAULT_GATES, VA.ROUTES)
    assert any(needle in problem for problem in problems), problems


def test_dropping_a_todo_id_is_rejected(tmp_path: Path):
    """حذف یک شناسه از حسابرسی نسبت به فهرست مرجع باید قرمز شود.

    سند TODO قدیمی در ادغام مستندات حذف شد؛ پس فهرست مرجع را از IDهای
    واقعی همین حسابرسی در یک فایل موقت می‌سازیم تا خودِ قاعدهٔ دوطرفه سنجیده شود.
    """
    text = AUDIT.read_text(encoding="utf-8")
    rows = [line for line in text.splitlines() if line.startswith("| ") and "STAFF-08" not in line]
    body = "\n".join(rows[1:]) + "\n"
    counts = " ".join(f"{status}=0" for status in VA.STATUSES)
    path = tmp_path / "audit.md"
    path.write_text(f"AUDIT_ROUND: 20\nAUDIT_COUNTS: {counts}\n" + body, encoding="utf-8")
    todo = tmp_path / "todo.md"
    todo.write_text(
        "\n".join(f"- **{row['id']}**" for row in VA._rows(text)) + "\n",
        encoding="utf-8",
    )
    problems = VA.check(path, todo, VA.DEFAULT_GATES, VA.ROUTES)
    assert any(
        "در TODO هست و در حسابرسی نیست" in problem and "STAFF-08" in problem for problem in problems
    ), problems


def test_wrong_counts_are_rejected(tmp_path: Path):
    body = "| MEM-01 | DONE | evidence/2026-11-27/MEM-01/current-run.md | — |\n"
    problems = VA.check(
        _write(
            tmp_path,
            body,
            counts="DONE=5 PARTIAL=0 BLOCKED=0 DEVICE_REQUIRED=0 STAGING_REQUIRED=0 OWNER_DECISION=0",
        ),
        VA.DEFAULT_TODO,
        VA.DEFAULT_GATES,
        VA.ROUTES,
    )
    assert any("AUDIT_COUNTS" in problem for problem in problems), problems


def test_sync_cannot_bypass_the_gate(tmp_path: Path):
    """`--sync` گیت را خاموش نمی‌کند — همان درِ عقبی که در `verify_status_matrix` بسته شد.

    سناریو: یک ردیف `DONE` به وضعیت ناشناس تغییر می‌کند. `--sync` باید خط شمارش
    را بنویسد و بعد **همان** مسیر اعتبارسنجی را طی کند ⇒ خروج ۱.
    """
    broken = AUDIT.read_text(encoding="utf-8").replace("| DONE |", "| FINISHED |", 1)
    path = tmp_path / "audit.md"
    path.write_text(broken, encoding="utf-8")

    assert VA.main(["--audit", str(path), "--sync"]) == 1

    synced_rows = VA._rows(path.read_text(encoding="utf-8"))
    expected = " ".join(
        f"{status}={sum(1 for r in synced_rows if r['status'] == status)}" for status in VA.STATUSES
    )
    assert VA._header(path.read_text(encoding="utf-8"), "AUDIT_COUNTS") == expected
