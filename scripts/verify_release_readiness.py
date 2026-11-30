#!/usr/bin/env python3
"""G40 `RELEASE_READINESS_HONEST` — هر بند بیرونی باید «چه، چقدر، کی» داشته باشد.

# چرا

برچسب‌های `DEVICE_REQUIRED`/`STAGING_REQUIRED`/`OWNER_DECISION` برنامه نیستند. ماتریس
بستهٔ E ۲۲ بند بیرونی داشت و حسابرسی خانواده‌ها یک بند دیگر (`MEM-16`)؛ هیچ‌کدام نمی‌گفت
«چه چیزی لازم است، چند ساعت، و چه کسی». نتیجه: هر دور می‌شد «۳ بند بسته شد» بدون این‌که
کسی بداند فاصله تا انتشار چقدر است.

این اسکریپت `docs/MuscleParadise/RELEASE-READINESS.md` را می‌خواند و می‌سنجد:

۱. هر بندِ غیر-DONE از ماتریس و حسابرسی در فایل باشد و برعکس (دو-طرفه) — با یک بند گم‌شده
   فاصلهٔ انتشار کمتر از واقع به‌نظر می‌رسد.
۲. ستون‌های «لازم است / هزینه / مالک» پر باشند و «هزینه» از واژگان بسته باشد.
۳. `گروه ۱` (یک دستور) یا **بسته شده** (با شاهد موجود روی دیسک) یا **دلیل بسته‌نشدن** داشته باشد.
   این همان تلهٔ «همه را در گروه ۳ بریز و راحت شو» را می‌بندد: گروه از خودِ ردیف خوانده
   می‌شود، ولی ردیفِ گروه ۱ بدون بستن/دلیل قرمز است.
۴. `READINESS_COUNTS` اعلامی با شمارش واقعی بخواند.

# واژهٔ `DEFERRED` (دور ۲۶)

مالک (۲۰۲۶-۱۱-۲۹) گفت چهار بندِ وابسته به «زنجیره‌ای شدن» **آپشنال** باشند. سه گزینه
بود: حذف از خط انتشار (بدترین: بند گم می‌شود)، `DEFERRED` با شرط بازگشت، یا
`DEFERRED` + گیت. گزینهٔ دوم انتخاب شد: ردیف می‌ماند، ولی با
`DEFERRED: <شرط بازگشت>` در همان ستون «وضعیت».

چرا در همان ستون و نه ستون هفتم: ۲۳ ردیف باید بازنویسی می‌شد و پارسر شش‌ستونی
می‌شکست. یک واژه، صفر تغییر ساختاری.

`open_required` = بندهایی که **واقعاً** برای انتشار لازم‌اند (نه بسته، نه DEFERRED).
این عدد صادق است؛ «۱۵ بند باز» در برابر «۱۱ بند لازم» فرق دارد و تصمیم مالک همین
تفاوت را می‌خواست.

# چه چیزی را ادعا نمی‌کند

این‌که تخمین هزینه درست است؛ هزینه تخمین انسانی است. آنچه ماشینی سنجیده می‌شود حضور
بند، پر بودن سه ستون، و قاعدهٔ گروه ۱ است.
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
READINESS = ROOT / "docs" / "MuscleParadise" / "RELEASE-READINESS.md"
STATUS_MATRIX = ROOT / "evidence" / "2026-11-27" / "BATCH-E" / "status-matrix.md"
FAMILY_AUDIT = ROOT / "evidence" / "2026-11-27" / "BATCH-E" / "mem-staff-inv-audit.md"
GROUPS = {"۱", "۲", "۳"}
COST_WORDS = ("دقیقه", "ساعت", "روز", "نامعلوم")
PATH_RE = re.compile(r"(?:evidence|docs|scripts|mp-app)/[A-Za-z0-9_./\-]+")
ID_RE = re.compile(r"^(?:MEM|STAFF|INV|WEB|QA|OPS|PRIV)-\d{2}$")


def _cells(line: str) -> list[str]:
    return [c.strip() for c in line.strip().strip("|").split("|")]


def _matrix_external() -> set[str]:
    ids: set[str] = set()
    for line in STATUS_MATRIX.read_text(encoding="utf-8").splitlines():
        if not line.startswith("|"):
            continue
        cells = _cells(line)
        if len(cells) < 4 or not ID_RE.match(cells[0]):
            continue
        if cells[1] != "DONE":
            ids.add(cells[0])
    return ids


def _audit_external() -> set[str]:
    ids: set[str] = set()
    for line in FAMILY_AUDIT.read_text(encoding="utf-8").splitlines():
        if not line.startswith("|"):
            continue
        cells = _cells(line)
        if len(cells) < 4 or not ID_RE.match(cells[0]):
            continue
        if cells[1] != "DONE":
            ids.add(cells[0])
    return ids


def _rows(text: str) -> list[dict[str, str]]:
    rows: list[dict[str, str]] = []
    for line in text.splitlines():
        if not line.startswith("|"):
            continue
        cells = _cells(line)
        if len(cells) != 6 or not ID_RE.match(cells[0]):
            continue
        rows.append(
            {
                "id": cells[0],
                "status": cells[1],
                "group": cells[2],
                "need": cells[3],
                "cost": cells[4],
                "owner": cells[5],
            }
        )
    return rows


DEFERRED_PREFIX = "DEFERRED:"
DEFERRED_MIN_CONDITION = 10


def _is_closed(row: dict[str, str]) -> bool:
    return "بسته شد" in row["status"]


def _is_deferred(row: dict[str, str]) -> bool:
    return row["status"].strip().startswith(DEFERRED_PREFIX)


def _deferred_condition(row: dict[str, str]) -> str:
    return row["status"].split(DEFERRED_PREFIX, 1)[1].strip() if _is_deferred(row) else ""


def _counts(rows: list[dict[str, str]]) -> dict[str, int]:
    """یک منبع برای `check` و `--sync` — دو پیاده‌سازی، دو حقیقت."""
    return {
        "total": len(rows),
        "group1": sum(1 for r in rows if r["group"] == "۱"),
        "group2": sum(1 for r in rows if r["group"] == "۲"),
        "group3": sum(1 for r in rows if r["group"] == "۳"),
        "closed": sum(1 for r in rows if _is_closed(r)),
        "deferred": sum(1 for r in rows if _is_deferred(r)),
        # بندِ لازم = نه بسته، نه معوق. تفاوت این عدد با «باز» همان چیزی است که
        # دور ۲۶ صادق کرد.
        "open_required": sum(1 for r in rows if not _is_closed(r) and not _is_deferred(r)),
        "open_required_group3": sum(
            1 for r in rows if r["group"] == "۳" and not _is_closed(r) and not _is_deferred(r)
        ),
        # گروه ۱ فقط وقتی «خالی» است که هیچ ردیف بازی در آن نماند؛ عدد بسته‌ها
        # به‌تنهایی گمراه‌کننده است (سه بند بسته ≠ گروه خالی).
        "group1_open": sum(1 for r in rows if r["group"] == "۱" and not _is_closed(r)),
    }


def check(readiness: Path = READINESS) -> list[str]:
    problems: list[str] = []
    if not readiness.is_file():
        return [f"فایل آمادگی انتشار نیست: {readiness}"]
    text = readiness.read_text(encoding="utf-8")
    rows = _rows(text)
    if not rows:
        return ["فایل آمادگی هیچ ردیفی ندارد"]

    # ۱. دو-طرفه با منابع
    expected = _matrix_external() | _audit_external()
    seen = {row["id"] for row in rows}
    if len(seen) != len(rows):
        problems.append("ردیف تکراری در فایل آمادگی")
    for missing in sorted(expected - seen):
        problems.append(f"{missing}: در ماتریس/حسابرسی بیرونی است ولی در RELEASE-READINESS نیست")
    for extra in sorted(seen - expected):
        # ردیفِ بسته‌شده تاریخی است: بند از ماتریس بیرون رفته چون DONE شده، ولی سند
        # باید نشان دهد **چطور** بسته شد. فقط ردیفِ بازِ اضافی خطاست.
        row = next(r for r in rows if r["id"] == extra)
        if not _is_closed(row) and not _is_deferred(row):
            problems.append(f"{extra}: در RELEASE-READINESS هست ولی در ماتریس/حسابرسی بیرونی نیست")

    # ۲. وضعیت: واژگان بسته + شرط بازگشت اجباری
    for row in rows:
        if _is_deferred(row):
            condition = _deferred_condition(row)
            if len(condition) < DEFERRED_MIN_CONDITION:
                problems.append(
                    f"{row['id']}: DEFERRED بدون شرط بازگشت — «DEFERRED: <شرط>» لازم است، "
                    "وگرنه بند برای همیشه گم می‌شود"
                )
            if _is_closed(row):
                problems.append(f"{row['id']}: هم «بسته شد» هم «DEFERRED» — یکی را انتخاب کن")

    # ۳. ستون‌ها
    for row in rows:
        if row["group"] not in GROUPS:
            problems.append(f"{row['id']}: گروه «{row['group']}» از واژگان نیست")
        if len(row["need"]) < 15:
            problems.append(f"{row['id']}: ستون «لازم است» کوتاه‌تر از ۱۵ نویسه است")
        if not any(word in row["cost"] for word in COST_WORDS):
            problems.append(f"{row['id']}: «هزینه» واحد ندارد ({row['cost']})")
        if len(row["owner"]) < 3:
            problems.append(f"{row['id']}: «مالک» خالی است")

        # ۳. قاعدهٔ گروه ۱
        if row["group"] == "۱":
            closed = _is_closed(row)
            reason = "دلیل:" in row["status"] and len(row["status"].split("دلیل:", 1)[1]) >= 10
            if not (closed or reason):
                problems.append(
                    f"{row['id']}: گروه ۱ بدون «بسته شد» یا «دلیل:» — یا ببند یا دلیل بنویس"
                )
            if closed:
                paths = [p for p in PATH_RE.findall(row["need"]) if (ROOT / p).exists()]
                if not paths:
                    problems.append(f"{row['id']}: «بسته شد» بدون شاهد موجود روی دیسک")

    # ۴. شمارش
    declared = re.search(r"^READINESS_COUNTS:\s*(.+)$", text, re.MULTILINE)
    if not declared:
        problems.append("خط READINESS_COUNTS وجود ندارد")
    else:
        computed = _counts(rows)
        expected_line = " ".join(f"{key}={value}" for key, value in computed.items())
        if declared.group(1).strip() != expected_line:
            problems.append(
                f"READINESS_COUNTS «{declared.group(1).strip()}» با واقعیت «{expected_line}» نمی‌خواند"
            )

    return problems


def _sync_counts(path: Path | None = None) -> None:
    """`READINESS_COUNTS` را از ردیف‌ها می‌نویسد — عدد دستی ممنوع."""
    path = path or READINESS
    text = path.read_text(encoding="utf-8")
    rows = _rows(text)
    computed = _counts(rows)
    line = "READINESS_COUNTS: " + " ".join(f"{k}={v}" for k, v in computed.items())
    text = re.sub(r"^READINESS_COUNTS: .+$", line, text, count=1, flags=re.MULTILINE)
    path.write_text(text, encoding="utf-8")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="G40 release readiness")
    parser.add_argument("--readiness", type=Path, default=READINESS)
    parser.add_argument("--sync", action="store_true", help="READINESS_COUNTS را از ردیف‌ها بنویس")
    args = parser.parse_args(argv)
    if args.sync:
        _sync_counts(args.readiness)
        print(f"READINESS_COUNTS همگام شد: {args.readiness}")
        # سپس همان مسیر عادی — `--sync` فقط شمارش را می‌نویسد، گیت را خاموش نمی‌کند.

    problems = check(args.readiness)
    if problems:
        print(f"READINESS FAILED ({len(problems)} مشکل):")
        for problem in problems:
            print(f"  - {problem}")
        return 1
    rows = _rows(args.readiness.read_text(encoding="utf-8"))
    groups = {g: sum(1 for r in rows if r["group"] == g) for g in GROUPS}
    counts = _counts(rows)
    print(
        "READINESS OK: "
        f"{counts['total']} بند بیرونی · گروه۱={groups['۱']} گروه۲={groups['۲']} "
        f"گروه۳={groups['۳']} · بسته={counts['closed']} · DEFERRED={counts['deferred']} · "
        f"لازم={counts['open_required']} (گروه۳: {counts['open_required_group3']})"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
