"""G34 `PARTIAL_HONESTY` — «PARTIAL» وضعیت نیست، بدهی است.

# چرا این گیت

بستهٔ D با ۱۰ ردیف `PARTIAL` بسته شد و هر کدام می‌توانست یک فصل زنده بماند:
`PARTIAL` هم صدای «انجام شد» دارد هم «نشد»، و هیچ‌کس نمی‌فهمد کدام بند ساختنی است و
کدام منتظر دستگاه. این گیت سه چیز را می‌سنجد:

۱. هر `PARTIAL` باید `PARTIAL_SINCE=<دور>` داشته باشد و آن دور **همان** `MATRIX_ROUND` باشد
   — یعنی `PARTIAL` فقط در دوری که ساخته می‌شود مجاز است و در دور بعد بسته می‌شود.
۲. هر `PARTIAL` باید «باقی‌مانده: …» نام‌دار داشته باشد (چه چیزی ساختنی است).
۳. ماتریس امروز باید `PARTIAL=0` باشد و شمارش اعلامی با واقعیت بخواند.

# چرا «PARTIAL=0» هم تست شده

چون هدف این دور همین بود: ۹ ردیف `PARTIAL` یا `DONE` یا `DEVICE_REQUIRED` شدند. اگر
روزی کسی یک `PARTIAL` تازه بگذارد، تست ۱/۲ او را می‌گیرد؛ اگر ماتریس را دستی ویرایش
کند تا «صفر» شود، شمارش و دو-طرفه‌بودن با TODO می‌گیرد.
"""

from __future__ import annotations

import importlib.util
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[4]
SCRIPT = REPO / "scripts" / "verify_status_matrix.py"
MATRIX = REPO / "evidence" / "2026-11-27" / "BATCH-E" / "status-matrix.md"

HEADER = """| شناسه | وضعیت | شاهد (فایل/فرمان) | پیش‌نیاز |
|---|---|---|---|
"""


def _validator():
    spec = importlib.util.spec_from_file_location("verify_status_matrix", SCRIPT)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


VS = _validator()


def _write(
    tmp_path: Path,
    body: str,
    *,
    round_no: int = 19,
    counts: str = "DONE=1 PARTIAL=0 BLOCKED=0 DEVICE_REQUIRED=0 STAGING_REQUIRED=0 OWNER_DECISION=0",
) -> Path:
    path = tmp_path / "matrix.md"
    path.write_text(
        f"MATRIX_ROUND: {round_no}\nMATRIX_COUNTS: {counts}\n" + HEADER + body,
        encoding="utf-8",
    )
    return path


def test_real_matrix_has_no_partial_left():
    text = MATRIX.read_text(encoding="utf-8")
    rows = [line for line in text.splitlines() if line.startswith("| QA-")]
    assert rows, "ماتریس خالی است"
    assert "PARTIAL=0" in text, "ماتریس هنوز PARTIAL دارد"
    problems = VS.check(MATRIX, VS.DEFAULT_TODO, VS.DEFAULT_GATES)
    assert problems == [], problems


@pytest.mark.parametrize(
    ("body", "needle"),
    [
        ("| WEB-04 | PARTIAL | G10؛ باقی‌مانده: screen reader | مرورگر |\n", "بدون PARTIAL_SINCE"),
        ("| WEB-04 | PARTIAL | PARTIAL_SINCE=19؛ G10 | مرورگر |\n", "باقی‌مانده"),
        ("| WEB-04 | PARTIAL | PARTIAL_SINCE=18؛ باقی‌مانده: screen reader | مرورگر |\n", "مانده"),
    ],
)
def test_dishonest_partial_is_rejected(tmp_path: Path, body: str, needle: str):
    problems = VS.check(_write(tmp_path, body), VS.DEFAULT_TODO, VS.DEFAULT_GATES)
    assert any(needle in problem for problem in problems), problems


def test_partial_created_this_round_is_allowed(tmp_path: Path):
    body = (
        "| WEB-04 | PARTIAL | PARTIAL_SINCE=19؛ باقی‌مانده: درک screen reader هدف | مرورگر هدف |\n"
    )
    problems = VS.check(
        _write(
            tmp_path,
            body,
            counts="DONE=0 PARTIAL=1 BLOCKED=0 DEVICE_REQUIRED=0 STAGING_REQUIRED=0 OWNER_DECISION=0",
        ),
        VS.DEFAULT_TODO,
        VS.DEFAULT_GATES,
    )
    partial_problems = [
        problem for problem in problems if "PARTIAL_SINCE" in problem or "باقی‌مانده" in problem
    ]
    assert partial_problems == [], problems


def test_missing_round_header_is_rejected(tmp_path: Path):
    path = tmp_path / "matrix.md"
    path.write_text(HEADER + "| WEB-04 | DONE | G10 | — |\n", encoding="utf-8")
    problems = VS.check(path, VS.DEFAULT_TODO, VS.DEFAULT_GATES)
    assert any("MATRIX_ROUND" in problem for problem in problems), problems


def test_counts_must_match_the_rows(tmp_path: Path):
    body = "| WEB-04 | DONE | G10 | — |\n"
    problems = VS.check(
        _write(
            tmp_path,
            body,
            counts="DONE=3 PARTIAL=0 BLOCKED=0 DEVICE_REQUIRED=0 STAGING_REQUIRED=0 OWNER_DECISION=0",
        ),
        VS.DEFAULT_TODO,
        VS.DEFAULT_GATES,
    )
    assert any("MATRIX_COUNTS" in problem for problem in problems), problems
