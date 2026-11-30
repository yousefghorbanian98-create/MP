#!/usr/bin/env python3
"""دور ۲۰ — اعتبارسنج حسابرسی MEM/STAFF/INV (`evidence/<date>/BATCH-E/mem-staff-inv-audit.md`).

# چرا جدا از ماتریس بستهٔ E

ماتریس بستهٔ E فقط WEB/QA/OPS/PRIV را می‌شمارد. `BUILD-SATURATED` بدون حسابرسی سه
خانوادهٔ دیگر (MEMBER، STAFF، INVARIANT) یک ادعای بی‌پشتوانه است: «۹۲ تیک باز» در TODO
می‌ماند و هیچ‌کس نمی‌داند کدام‌شان واقعاً کار دارند.

# چه چیزی می‌سنجد

۱. واژه‌نامهٔ بسته (همان چهار دستهٔ AUTOPILOT §③٫۵ + `PARTIAL` با قاعدهٔ دور).
۲. `DONE` بدون پیش‌نیاز، و هر برچسب غیر-DONE با پیش‌نیازِ نام‌دار.
۳. شاهد باید **روی دیسک باشد**: هر مسیرِ یادشده باید موجود باشد (فایل یا پوشه)، و هر
   `G##` باید در `GATES-INDEX.md` ثبت شده باشد.
۴. هر `/api/...` یادشده باید در `mp-app/backend/api/routes.json` باشد.
۵. دو-طرفه با TODO: هر `MEM-xx`/`STAFF-xx`/`INV-xx` در TODO باید در حسابرسی باشد و برعکس.
۶. `AUDIT_COUNTS` اعلامی باید با شمارش واقعی بخواند.

# چه چیزی را نمی‌سنجد

درستیِ محتوای شاهد (کسی می‌تواند به فایل درست اشاره کند که آزمونِ دیگری را نشان می‌دهد)؛
پس هر شاهد باید فایلِ همان آیتم باشد و در بازبینی بعدی هم دوباره بررسی می‌شود.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_AUDIT = ROOT / "evidence" / "2026-11-27" / "BATCH-E" / "mem-staff-inv-audit.md"
DEFAULT_TODO = ROOT / "docs" / "MuscleParadise" / "TODO-PWA-RELEASE-2026-11-23.fa.md"
DEFAULT_GATES = ROOT / "docs" / "MuscleParadise" / "GATES-INDEX.md"
ROUTES = ROOT / "mp-app" / "backend" / "api" / "routes.json"

STATUSES = (
    "DONE",
    "PARTIAL",
    "BLOCKED",
    "DEVICE_REQUIRED",
    "STAGING_REQUIRED",
    "OWNER_DECISION",
)
PREFIXES = ("MEM", "STAFF", "INV")
DASH = {"—", "-", "–", ""}
PATH_RE = re.compile(r"(?:evidence|docs|scripts|mp-app)/[A-Za-z0-9_./\-]+")
GATE_RE = re.compile(r"\bG\d+\b")
API_RE = re.compile(r"/api/v1/[A-Za-z0-9_{}\-/]+")


def _rows(text: str) -> list[dict[str, str]]:
    rows: list[dict[str, str]] = []
    for line in text.splitlines():
        if not line.startswith("|"):
            continue
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        if len(cells) != 4:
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


def _header(text: str, key: str) -> str:
    match = re.search(rf"^{key}:\s*(.+)$", text, re.MULTILINE)
    return match.group(1).strip() if match else ""


def check(
    audit: Path = DEFAULT_AUDIT,
    todo: Path = DEFAULT_TODO,
    gates: Path = DEFAULT_GATES,
    routes: Path = ROUTES,
) -> list[str]:
    problems: list[str] = []
    if not audit.is_file():
        return [f"حسابرسی نیست: {audit}"]
    text = audit.read_text(encoding="utf-8")
    rows = _rows(text)
    if not rows:
        return ["حسابرسی هیچ ردیفی ندارد"]

    audit_round = _header(text, "AUDIT_ROUND")
    if not audit_round:
        problems.append("خط AUDIT_ROUND وجود ندارد")

    indexed = set()
    if gates.is_file():
        indexed = set(
            re.findall(
                r"^\| (G\d+) \|", gates.read_text(encoding="utf-8"), re.MULTILINE
            )
        )
    else:  # pragma: no cover - گیت‌ها همیشه هستند
        problems.append(f"فهرست گیت‌ها نیست: {gates}")

    route_paths: set[str] = set()
    if routes.is_file():
        route_paths = set(
            json.loads(routes.read_text(encoding="utf-8")).get("paths", {})
        )

    seen: set[str] = set()
    for row in rows:
        ident, status = row["id"], row["status"]
        if ident in seen:
            problems.append(f"{ident}: ردیف تکراری")
        seen.add(ident)
        if status not in STATUSES:
            problems.append(f"{ident}: وضعیت ناشناس «{status}»")
            continue
        cells = f"{row['evidence']} {row['prereq']}"
        if status != "DONE" and row["prereq"] in DASH:
            problems.append(f"{ident}: {status} بدون پیش‌نیاز نام‌دار")
        if status == "DONE" and row["prereq"] not in DASH:
            problems.append(
                f"{ident}: DONE است ولی پیش‌نیاز باز دارد — باید PARTIAL باشد"
            )
        if status == "PARTIAL":
            since = re.search(r"PARTIAL_SINCE=(\d+)", cells)
            if not since:
                problems.append(f"{ident}: PARTIAL بدون PARTIAL_SINCE")
            elif audit_round and since.group(1) != audit_round:
                problems.append(
                    f"{ident}: PARTIAL از دور {since.group(1)} مانده (دور {audit_round})"
                )
            if not re.search(r"باقی‌مانده:\s*\S{5,}", cells):
                problems.append(f"{ident}: PARTIAL بدون «باقی‌مانده: …»")

        # شاهد باید روی دیسک باشد (یا گیتِ ثبت‌شده)
        paths = PATH_RE.findall(row["evidence"])
        gate_refs = GATE_RE.findall(row["evidence"])
        if not paths and not gate_refs:
            problems.append(f"{ident}: هیچ مسیر یا گیتی در شاهد نیست")
        for path in paths:
            if not (ROOT / path.rstrip(".,;)")).exists():
                problems.append(f"{ident}: مسیر شاهد وجود ندارد ({path})")
        for gate in gate_refs:
            if indexed and gate not in indexed:
                problems.append(f"{ident}: ارجاع به گیت ناموجود {gate}")

        for api in API_RE.findall(row["evidence"]):
            candidate = api.rstrip(".,") + " "
            if route_paths and not any(
                api.startswith(path.split("{")[0]) for path in route_paths
            ):
                problems.append(
                    f"{ident}: مسیر API در routes.json نیست ({candidate.strip()})"
                )

    declared = _header(text, "AUDIT_COUNTS")
    if not declared:
        problems.append("خط AUDIT_COUNTS وجود ندارد")
    else:
        computed = {status: 0 for status in STATUSES}
        for row in rows:
            if row["status"] in computed:
                computed[row["status"]] += 1
        expected = " ".join(f"{status}={computed[status]}" for status in STATUSES)
        if declared != expected:
            problems.append(
                f"AUDIT_COUNTS اعلامی «{declared}» با واقعیت «{expected}» نمی‌خواند"
            )

    if todo.is_file():
        todo_text = todo.read_text(encoding="utf-8")
        todo_ids = set(
            re.findall(rf"\*\*((?:{'|'.join(PREFIXES)})-\d{{2}})", todo_text)
        )
        missing = sorted(todo_ids - seen)
        extra = sorted(seen - todo_ids)
        if missing:
            problems.append("در TODO هست و در حسابرسی نیست: " + ", ".join(missing))
        if extra:
            problems.append("در حسابرسی هست و در TODO نیست: " + ", ".join(extra))

    return problems


def _sync_counts(path: Path) -> None:
    """`AUDIT_COUNTS` را از ردیف‌ها می‌نویسد — عدد دستی ممنوع."""
    text = path.read_text(encoding="utf-8")
    computed = dict.fromkeys(STATUSES, 0)
    for row in _rows(text):
        if row["status"] in computed:
            computed[row["status"]] += 1
    line = "AUDIT_COUNTS: " + " ".join(f"{k}={v}" for k, v in computed.items())
    text = re.sub(r"^AUDIT_COUNTS: .+$", line, text, count=1, flags=re.MULTILINE)
    path.write_text(text, encoding="utf-8")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="حسابرسی MEM/STAFF/INV")
    parser.add_argument("--audit", type=Path, default=DEFAULT_AUDIT)
    parser.add_argument("--todo", type=Path, default=DEFAULT_TODO)
    parser.add_argument("--gates", type=Path, default=DEFAULT_GATES)
    parser.add_argument("--routes", type=Path, default=ROUTES)
    parser.add_argument(
        "--sync", action="store_true", help="AUDIT_COUNTS را از ردیف‌ها بنویس"
    )
    args = parser.parse_args(argv)

    if args.sync:
        _sync_counts(args.audit)
        print(f"AUDIT_COUNTS همگام شد: {args.audit}")
        # سپس همان مسیر عادی — `--sync` فقط شمارش را می‌نویسد، گیت را خاموش نمی‌کند.

    problems = check(args.audit, args.todo, args.gates, args.routes)
    if problems:
        print(f"FAMILY AUDIT FAILED ({len(problems)} مشکل):")
        for problem in problems:
            print(f"  - {problem}")
        return 1
    rows = _rows(args.audit.read_text(encoding="utf-8"))
    print(
        f"FAMILY AUDIT OK: {len(rows)} ردیف MEM/STAFF/INV، شاهدها موجود و واژه‌نامه بسته."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
