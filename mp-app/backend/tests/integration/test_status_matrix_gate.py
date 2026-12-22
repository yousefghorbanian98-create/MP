"""G33 `STATUS_MATRIX_HONEST` — بستهٔ E: گزارش پایانی از حافظه نوشته نمی‌شود.

# چرا این گیت

گزارشِ پایان پروژه سه خطای همیشگی دارد: بندی که در TODO هست و در جدول نیست، وضعیت
خارج از واژه‌نامه («تقریباً انجام شد»)، و `DONE` بدون شاهد. `scripts/verify_status_matrix.py`
این‌ها را می‌گیرد؛ این گیت مطمئن می‌شود که آن ابزار **واقعاً** می‌گیرد (با ماتریس
سنتتیکِ خراب) و ماتریس واقعی امروز سالم است.

و یک قید مهم: `DONE` با پیش‌نیاز باز ⇒ قرمز. اگر کار تمام است، پیش‌نیاز ندارد؛ اگر
دارد، `PARTIAL` است.

# آنچه ادعا نمی‌کند

درستیِ نفسِ شاهد؛ ستون شاهد باید مسیر فایل/فرمان باشد، نه صفت — همین را هم می‌سنجد.
"""

from __future__ import annotations

import importlib.util
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[4]
SCRIPT = REPO / "scripts" / "verify_status_matrix.py"
MATRIX = REPO / "evidence" / "2026-11-27" / "BATCH-E" / "status-matrix.md"


def _validator():
    spec = importlib.util.spec_from_file_location("verify_status_matrix", SCRIPT)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


VS = _validator()

HEADER = """# ماتریس

| شناسه | وضعیت | شاهد (فایل/فرمان) | پیش‌نیاز |
|---|---|---|---|
"""


def _matrix(
    tmp_path: Path,
    body: str,
    counts: str = "DONE=1 PARTIAL=0 BLOCKED=0 DEVICE_REQUIRED=0 STAGING_REQUIRED=0 OWNER_DECISION=0",
) -> Path:
    path = tmp_path / "matrix.md"
    path.write_text(HEADER + body + f"\nMATRIX_COUNTS: {counts}\n", encoding="utf-8")
    return path


def test_the_real_matrix_is_honest():
    assert VS.check(MATRIX, VS.DEFAULT_TODO, VS.DEFAULT_GATES) == []


@pytest.mark.parametrize(
    ("body", "needle"),
    [
        ("| WEB-01 | FINISHED | G26 | — |\n", "وضعیت ناشناس"),
        ("| WEB-01 | DONE | — | — |\n", "بدون شاهد"),
        ("| WEB-01 | DEVICE_REQUIRED | فایل | — |\n", "بدون پیش‌نیاز"),
        ("| WEB-01 | DONE | G26 | مرورگر هدف |\n", "باید PARTIAL باشد"),
        ("| WEB-01 | DONE | G99 | — |\n", "گیت ناموجود"),
    ],
)
def test_broken_matrix_is_rejected(tmp_path: Path, body: str, needle: str):
    problems = VS.check(_matrix(tmp_path, body), VS.DEFAULT_TODO, VS.DEFAULT_GATES)
    assert any(needle in problem for problem in problems), problems


def test_handwritten_counts_are_rejected(tmp_path: Path):
    """عدد دستی در گزارش = قرمز؛ شمارش باید از ردیف‌ها بیاید."""
    path = _matrix(
        tmp_path,
        "| WEB-01 | DONE | G26 | — |\n",
        counts="DONE=7 PARTIAL=0 BLOCKED=0 DEVICE_REQUIRED=0 STAGING_REQUIRED=0 OWNER_DECISION=0",
    )
    problems = VS.check(path, VS.DEFAULT_TODO, VS.DEFAULT_GATES)
    assert any("MATRIX_COUNTS" in problem for problem in problems), problems


def test_dropping_a_todo_item_is_rejected(tmp_path: Path):
    """حذف یک بند از جدول (بی‌صدا) باید قرمز شود.

    سند TODO قدیمی در ادغام مستندات حذف شد؛ پس فهرست مرجع را از IDهای
    واقعی همین ماتریس در یک فایل موقت می‌سازیم تا قاعدهٔ دوطرفه بی‌آزمون نماند.
    """
    matrix_text = MATRIX.read_text(encoding="utf-8")
    rows = [
        line
        for line in matrix_text.splitlines()
        if line.startswith("| ") and "OPS-11" not in line
    ]
    body = "\n".join(rows[1:]) + "\n"
    counts = ""
    for status in VS.STATUSES:
        counts += f"{status}=0 "
    path = tmp_path / "matrix.md"
    path.write_text(HEADER + body + f"\nMATRIX_COUNTS: {counts.strip()}\n", encoding="utf-8")
    todo = tmp_path / "todo.md"
    todo.write_text(
        "\n".join(f"- **{row['id']}**" for row in VS._rows(matrix_text)) + "\n",
        encoding="utf-8",
    )
    problems = VS.check(path, todo, VS.DEFAULT_GATES)
    assert any(
        "در TODO هست و در ماتریس نیست" in problem and "OPS-11" in problem for problem in problems
    ), problems


def test_sync_cannot_bypass_the_gate(tmp_path: Path):
    """`--sync` فقط شمارش را می‌نویسد؛ گیت را خاموش نمی‌کند.

    دور ۲۳ `--sync` را اضافه کرد ولی پیش از `check()` بی‌قید `return 0` می‌داد:
    یک دستور «بی‌خطر» (عدد را همگام کن) گیت را دور می‌زد. دور ۲۴ آن درِ عقب بسته
    شد. این تست همان سناریوی مالک را قفل می‌کند — `DONE` بدون پیش‌نیاز که
    `PARTIAL` شده است — و می‌سنجد که `--sync` هم **قرمز** می‌دهد، در حالی که
    کار خودش (بازنویسی خط شمارش) را انجام داده است.
    """
    broken = MATRIX.read_text(encoding="utf-8").replace("| DONE |", "| PARTIAL |", 1)
    path = tmp_path / "matrix.md"
    path.write_text(broken, encoding="utf-8")

    assert VS.main(["--matrix", str(path), "--sync"]) == 1

    synced = path.read_text(encoding="utf-8")
    rows = VS._rows(synced)
    expected = " ".join(
        f"{status}={sum(1 for r in rows if r['status'] == status)}" for status in VS.STATUSES
    )
    assert VS._counts_line(synced) == expected, "--sync باید خط شمارش را بازنویسی کند"
