"""G40 `RELEASE_READINESS_HONEST` — آمادگی انتشار باید بگوید «چه، چقدر، کی».

# چرا این گیت

ماتریس بستهٔ E ۲۲ بند بیرونی داشت و حسابرسی خانواده‌ها یک بند دیگر؛ همه با برچسب.
برچسب برنامه نیست: `DEVICE_REQUIRED` نمی‌گوید یک ساعت کار است یا یک هفته. این گیت
`docs/MuscleParadise/RELEASE-READINESS.md` را می‌سنجد و تلهٔ «همه را گروه ۳ کن» را
می‌بندد: بندِ گروه ۱ یا باید **بسته** شده باشد (با شاهد موجود) یا **دلیل** بسته‌نشدن.

# آنچه ادعا نمی‌کند

درستی تخمین هزینه؛ آن عدد انسانی است.
"""

from __future__ import annotations

import importlib.util
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[4]
SCRIPT = REPO / "scripts" / "verify_release_readiness.py"
READINESS = REPO / "docs" / "MuscleParadise" / "RELEASE-READINESS.md"

HEADER = """| بند | وضعیت | گروه | لازم است | هزینه | مالک |
|---|---|---|---|---|---|
"""


def _validator():
    spec = importlib.util.spec_from_file_location("verify_release_readiness", SCRIPT)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


VR = _validator()


def _write(
    tmp_path: Path,
    body: str,
    counts: str = (
        "total=1 group1=0 group2=1 group3=0 closed=0 deferred=0 "
        "open_required=1 open_required_group3=0 group1_open=0"
    ),
) -> Path:
    path = tmp_path / "readiness.md"
    path.write_text(
        f"READINESS_ROUND: 21\nREADINESS_COUNTS: {counts}\n" + HEADER + body, encoding="utf-8"
    )
    return path


def test_the_repo_readiness_document_is_honest():
    assert VR.check(READINESS) == []


def test_every_external_row_is_covered_two_ways():
    """هر بندِ **باز** باید در سند باشد و هر ردیف اضافیِ سند باید بسته‌شده باشد.

    دور ۲۲: چهار بند گروه ۱ در همین دور بسته شدند، پس دیگر «بیرونی» نیستند؛
    سند آن‌ها را به‌عنوان تاریخچه نگه می‌دارد. حذفشان یعنی پنهان‌کردن شاهدِ بسته‌شدن.
    """
    expected = VR._matrix_external() | VR._audit_external()
    rows = VR._rows(READINESS.read_text(encoding="utf-8"))
    ids = {row["id"] for row in rows}
    assert expected <= ids, f"بند بیرونی گم‌شده: {sorted(expected - ids)}"
    extra = ids - expected
    assert extra, "دور ۲۲ باید حداقل یک ردیف بسته‌شده (تاریخی) داشته باشد"
    for row in rows:
        if row["id"] in extra:
            assert "بسته شد" in row["status"], f"{row['id']}: ردیف اضافیِ باز ممنوع"


@pytest.mark.parametrize(
    ("body", "needle"),
    [
        (
            "| OPS-01 | باز | ۴ | تصمیم مکتوب دربارهٔ host و TLS تولید | ۳۰ دقیقه | مالک |\n",
            "از واژگان نیست",
        ),
        ("| OPS-01 | باز | ۲ | کوتاه | ۳۰ دقیقه | مالک |\n", "کوتاه‌تر از ۱۵"),
        (
            "| OPS-01 | باز | ۲ | تصمیم مکتوب دربارهٔ host و TLS تولید | خیلی زود | مالک |\n",
            "واحد ندارد",
        ),
        (
            "| OPS-01 | باز | ۲ | تصمیم مکتوب دربارهٔ host و TLS تولید | ۳۰ دقیقه |  |\n",
            "«مالک» خالی",
        ),
        (
            "| OPS-01 | باز | ۲ | تصمیم مکتوب دربارهٔ host و TLS تولید | ۳۰ دقیقه | مالک |\n| OPS-01 | باز | ۲ | تکرار همان ردیف تصمیم تولید | ۳۰ دقیقه | مالک |\n",
            "تکراری",
        ),
    ],
)
def test_broken_rows_are_rejected(tmp_path: Path, body: str, needle: str):
    counts = (
        "total=2 group1=0 group2=2 group3=0 closed=0"
        if body.count("| OPS-01 |") == 2
        else "total=1 group1=0 group2=1 group3=0 closed=0"
    )
    problems = VR.check(_write(tmp_path, body, counts))
    assert any(needle in problem for problem in problems), problems


def test_group_one_without_closure_or_reason_is_rejected(tmp_path: Path):
    body = "| QA-06 | باز | ۱ | اجرای E2E روی staging با docker compose | ۲ ساعت | محیط CI |\n"
    problems = VR.check(
        _write(tmp_path, body, "total=1 group1=1 group2=0 group3=0 closed=0 group1_open=1")
    )
    assert any("گروه ۱ بدون" in problem for problem in problems), problems


def test_group_one_closure_needs_an_existing_evidence_file(tmp_path: Path):
    body = "| QA-06 | بسته شد | ۱ | اجرای E2E روی staging با docker compose + evidence/2026-11-27/BATCH-F/ghost.txt | ۲ ساعت | محیط CI |\n"
    problems = VR.check(
        _write(tmp_path, body, "total=1 group1=1 group2=0 group3=0 closed=1 group1_open=0")
    )
    assert any("شاهد موجود" in problem for problem in problems), problems


def test_wrong_counts_are_rejected(tmp_path: Path):
    body = "| OPS-01 | باز | ۲ | تصمیم مکتوب دربارهٔ host و TLS تولید | ۳۰ دقیقه | مالک |\n"
    problems = VR.check(
        _write(
            tmp_path,
            body,
            "total=9 group1=0 group2=9 group3=0 closed=9 deferred=0 "
            "open_required=0 open_required_group3=0 group1_open=0",
        )
    )
    assert any("READINESS_COUNTS" in problem for problem in problems), problems


def test_a_row_missing_from_the_document_is_rejected(tmp_path: Path):
    text = READINESS.read_text(encoding="utf-8")
    rows = [line for line in text.splitlines() if line.startswith("| ") and "| QA-07 |" not in line]
    body = "\n".join(line for line in rows if line.startswith("| ")) + "\n"
    path = tmp_path / "readiness.md"
    path.write_text(
        "READINESS_ROUND: 21\nREADINESS_COUNTS: total=22 group1=3 group2=6 group3=13 closed=1\n"
        + body,
        encoding="utf-8",
    )
    problems = VR.check(path)
    assert any("QA-07" in problem and "نیست" in problem for problem in problems), problems


def test_sync_cannot_bypass_the_gate(tmp_path: Path):
    """`--sync` خط شمارش را می‌نویسد و بعد همان اعتبارسنجی را طی می‌کند.

    دور ۲۴: پیش از این، `--sync` پیش از `check()` بی‌قید `return 0` می‌داد؛ یعنی
    هر کسی که فقط عدد را همگام می‌کرد، گیت را بی‌آنکه بداند خاموش می‌کرد.
    """
    broken = READINESS.read_text(encoding="utf-8").replace("| بسته شد |", "| تقریباً انجام شد |", 1)
    path = tmp_path / "readiness.md"
    path.write_text(broken, encoding="utf-8")

    assert VR.main(["--readiness", str(path), "--sync"]) == 1


def _row(body: str, counts: str) -> list[str]:
    return VR.check(_write(Path("/tmp"), body, counts))


def test_deferred_row_without_a_return_condition_is_rejected(tmp_path: Path):
    """`DEFERRED` بی‌شرط = حذفِ بند با ظاهر نگه‌داشتنش (همان تلهٔ درس ۸)."""
    body = "| OPS-09 | DEFERRED: | ۳ | زمان واقعی restore برای تصویب RPO/RTO | ۴ ساعت | مالک |\n"
    path = _write(
        tmp_path,
        body,
        "total=1 group1=0 group2=0 group3=1 closed=0 deferred=1 "
        "open_required=0 open_required_group3=0 group1_open=0",
    )
    problems = VR.check(path)
    assert any("DEFERRED بدون شرط بازگشت" in problem for problem in problems), problems


def test_deferred_row_with_a_condition_is_counted_not_required():
    """`DEFERRED` بند را **لازم** نمی‌کند، ولی از سند هم حذف نمی‌کند."""
    rows = VR._rows(READINESS.read_text(encoding="utf-8"))
    counts = VR._counts(rows)
    assert counts["deferred"] >= 4, counts
    assert counts["open_required"] == counts["total"] - counts["closed"] - counts["deferred"]
    # بندهای معوقِ همین دور، دقیقاً همان چهار بندی هستند که مالک آپشنال کرد.
    deferred = {row["id"] for row in rows if VR._is_deferred(row)}
    assert {"OPS-08", "OPS-09", "OPS-10", "QA-07"} <= deferred, deferred
    for row in rows:
        if VR._is_deferred(row):
            assert len(VR._deferred_condition(row)) >= 10, row


def test_a_deferred_row_cannot_be_counted_as_closed(tmp_path: Path):
    body = "| OPS-09 | DEFERRED: branch_count > 1 · بسته شد | ۳ | زمان واقعی restore | ۴ ساعت | مالک |\n"
    path = _write(
        tmp_path,
        body,
        "total=1 group1=0 group2=0 group3=1 closed=1 deferred=1 "
        "open_required=0 open_required_group3=0 group1_open=0",
    )
    problems = VR.check(path)
    assert any("هم «بسته شد» هم «DEFERRED»" in problem for problem in problems), problems
