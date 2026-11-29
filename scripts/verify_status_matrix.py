#!/usr/bin/env python3
"""بستهٔ E — اعتبارسنج ماتریس وضعیت (`evidence/<date>/BATCH-E/status-matrix.md`).

# چرا این اسکریپت

گزارش پایانی اگر از حافظه نوشته شود، سه خطای همیشگی دارد: بندی که در TODO هست و در
جدول نیست (بی‌صدا حذف می‌شود)، وضعیتی خارج از واژه‌نامه («تقریباً انجام شد»)، و
`DONE` بدون شاهد. این ابزار همان سه را می‌گیرد و دو چیز دیگر را هم می‌سنجد:

- `MATRIX_COUNTS` اعلام‌شده باید با شمارش واقعی ردیف‌ها یکی باشد (عدد دستی = قرمز)،
- هر `G##` که در ستون شاهد آمده باید در `GATES-INDEX.md` وجود داشته باشد (ارجاع به
  گیتِ ناموجود = ادعای بی‌پشتوانه).

# `PARTIAL` بدهی است، نه وضعیت

دور ۱۹: هر ردیف `PARTIAL` باید `PARTIAL_SINCE=<n>` داشته باشد که با `MATRIX_ROUND`
یکی است، و «باقی‌مانده: …» با بندِ ساختنیِ نام‌دار. یعنی `PARTIAL` فقط در همان دوری
که ساخته می‌شود مجاز است؛ دور بعد یا `DONE` است یا به
`DEVICE_REQUIRED`/`STAGING_REQUIRED`/`OWNER_DECISION` تبدیل شده.

# چه چیزی را نمی‌سنجد

درستیِ نفسِ شاهد: اگر کسی شاهد را «سبز است» بنویسد، این ابزار نمی‌فهمد. به همین دلیل
ستون شاهد باید **مسیر فایل یا فرمان** باشد، نه صفت.
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_MATRIX = ROOT / "evidence" / "2026-11-27" / "BATCH-E" / "status-matrix.md"
DEFAULT_TODO = ROOT / "docs" / "MuscleParadise" / "TODO-PWA-RELEASE-2026-11-23.fa.md"
DEFAULT_GATES = ROOT / "docs" / "MuscleParadise" / "GATES-INDEX.md"

STATUSES = (
    "DONE",
    "PARTIAL",
    "BLOCKED",
    "DEVICE_REQUIRED",
    "STAGING_REQUIRED",
    "OWNER_DECISION",
)
PREFIXES = ("WEB", "QA", "OPS", "PRIV")
DASH = {"—", "-", "–", ""}


def _rows(text: str) -> list[dict[str, str]]:
    rows: list[dict[str, str]] = []
    for line in text.splitlines():
        if not line.startswith("|"):
            continue
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        if len(cells) != 4:
            continue
        if cells[0] in {"شناسه", "---"} or set(cells[0]) <= {"-"}:
            continue
        if not re.fullmatch(rf"(?:{'|'.join(PREFIXES)})-\d{{2}}", cells[0]):
            continue
        rows.append(
            {
                "id": cells[0],
                "status": cells[1],
                "evidence": cells[2],
                "prereq": cells[3],
            }
        )
    return rows


def _round(text: str) -> str:
    match = re.search(r"^MATRIX_ROUND:\s*(\d+)$", text, re.MULTILINE)
    return match.group(1) if match else ""


def _counts_line(text: str) -> str:
    match = re.search(r"^MATRIX_COUNTS: (.+)$", text, re.MULTILINE)
    return match.group(1).strip() if match else ""


def check(
    matrix: Path = DEFAULT_MATRIX,
    todo: Path = DEFAULT_TODO,
    gates: Path = DEFAULT_GATES,
):
    """فهرست مشکلات؛ لیست خالی = سالم."""
    problems: list[str] = []
    if not matrix.is_file():
        return [f"ماتریس نیست: {matrix}"]
    text = matrix.read_text(encoding="utf-8")
    rows = _rows(text)
    if not rows:
        return ["ماتریس هیچ ردیفی ندارد"]

    seen: set[str] = set()
    for row in rows:
        ident, status = row["id"], row["status"]
        if ident in seen:
            problems.append(f"{ident}: ردیف تکراری")
        seen.add(ident)
        if status not in STATUSES:
            problems.append(f"{ident}: وضعیت ناشناس «{status}»")
            continue
        if row["evidence"] in DASH:
            problems.append(f"{ident}: بدون شاهد (ستون شاهد خالی است)")
        if status != "DONE" and row["prereq"] in DASH:
            problems.append(f"{ident}: {status} بدون پیش‌نیاز نام‌دار")
        if status == "DONE" and row["prereq"] not in DASH:
            problems.append(
                f"{ident}: DONE است ولی پیش‌نیاز باز دارد — باید PARTIAL باشد"
            )

    # PARTIAL: فقط در همان دور، با بند ساختنیِ نام‌دار
    matrix_round = _round(text)
    if not matrix_round:
        problems.append("خط MATRIX_ROUND وجود ندارد")
    for row in rows:
        if row["status"] != "PARTIAL":
            continue
        cells = row["evidence"] + " " + row["prereq"]
        since = re.search(r"PARTIAL_SINCE=(\d+)", cells)
        if not since:
            problems.append(f"{row['id']}: PARTIAL بدون PARTIAL_SINCE")
        elif matrix_round and since.group(1) != matrix_round:
            problems.append(
                f"{row['id']}: PARTIAL از دور {since.group(1)} مانده (دور جاری {matrix_round}) — "
                "یا ببندش یا به دستهٔ چهارگانه منتقلش کن"
            )
        remaining = re.search(
            r"باقی‌مانده:\s*(\S.{5,})", row["evidence"] + " " + row["prereq"]
        )
        if not remaining:
            problems.append(f"{row['id']}: PARTIAL بدون «باقی‌مانده: …» نام‌دار")

    # شمارش اعلام‌شده
    declared = _counts_line(text)
    if not declared:
        problems.append("خط MATRIX_COUNTS وجود ندارد")
    else:
        computed = {status: 0 for status in STATUSES}
        for row in rows:
            if row["status"] in computed:
                computed[row["status"]] += 1
        expected = " ".join(f"{status}={computed[status]}" for status in STATUSES)
        if declared != expected:
            problems.append(
                f"MATRIX_COUNTS اعلامی «{declared}» با واقعیت «{expected}» نمی‌خواند"
            )

    # دو-طرفه با TODO
    if todo.is_file():
        todo_text = todo.read_text(encoding="utf-8")
        todo_ids = {
            ident
            for ident in re.findall(
                rf"\*\*((?:{'|'.join(PREFIXES)})-\d{{2}})", todo_text
            )
        }
        missing = sorted(todo_ids - seen)
        extra = sorted(seen - todo_ids)
        if missing:
            problems.append("در TODO هست و در ماتریس نیست: " + ", ".join(missing))
        if extra:
            problems.append("در ماتریس هست و در TODO نیست: " + ", ".join(extra))

    # ارجاع گیت‌ها
    if gates.is_file():
        indexed = set(
            re.findall(
                r"^\| (G\d+) \|", gates.read_text(encoding="utf-8"), re.MULTILINE
            )
        )
        for row in rows:
            for gate in set(re.findall(r"\bG\d+\b", row["evidence"])):
                if gate not in indexed:
                    problems.append(f"{row['id']}: ارجاع به گیت ناموجود {gate}")
    else:
        problems.append(f"فهرست گیت‌ها نیست: {gates}")

    return problems


def _sync_counts(path: Path) -> None:
    """خط شمارش را از ردیف‌ها می‌نویسد؛ عدد دستی در سند ممنوع.

    دلیل وجود این تابع: در ۲۳ دور، سه بار عدد دستی با واقعیت فرق کرد
    (`30/30→31/31`, `G36 ۵→۶`, `SKIPPED_LINES ۱۱→۱۴`). عددی که از منبع شمرده
    می‌شود نمی‌تواند کهنه شود.
    """
    text = path.read_text(encoding="utf-8")
    computed = dict.fromkeys(STATUSES, 0)
    for row in _rows(text):
        if row["status"] in computed:
            computed[row["status"]] += 1
    line = "MATRIX_COUNTS: " + " ".join(f"{k}={v}" for k, v in computed.items())
    text = re.sub(r"^MATRIX_COUNTS: .+$", line, text, count=1, flags=re.MULTILINE)
    path.write_text(text, encoding="utf-8")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="بستهٔ E — اعتبارسنجی ماتریس وضعیت")
    parser.add_argument("--matrix", type=Path, default=DEFAULT_MATRIX)
    parser.add_argument("--todo", type=Path, default=DEFAULT_TODO)
    parser.add_argument("--gates", type=Path, default=DEFAULT_GATES)
    parser.add_argument(
        "--sync",
        action="store_true",
        help="خط MATRIX_COUNTS را از ردیف‌های همین فایل بازنویسی کن (منبع یکی)",
    )
    args = parser.parse_args(argv)

    if args.sync:
        _sync_counts(args.matrix)
        print(f"MATRIX_COUNTS همگام شد: {args.matrix}")
        # سپس همان مسیر عادی — `--sync` فقط شمارش را می‌نویسد، گیت را خاموش نمی‌کند.

    problems = check(args.matrix, args.todo, args.gates)
    if problems:
        print(f"STATUS MATRIX FAILED ({len(problems)} مشکل):")
        for problem in problems:
            print(f"  - {problem}")
        return 1
    rows = _rows(args.matrix.read_text(encoding="utf-8"))
    print(
        f"STATUS MATRIX OK: {len(rows)} ردیف، همه با وضعیت معتبر، شاهد و پیش‌نیاز سازگار."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
