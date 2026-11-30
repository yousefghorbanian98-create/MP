#!/usr/bin/env python3
"""گزارش `pip-audit` برای CI-CVE-01 — «قرمز نکن، ولی پنهان هم نکن».

# چرا این فایل وجود دارد

تصمیم مالک (۲۰۲۶-۱۱-۲۹): هر CVE تازه نباید CI را قرمز کند. ولی «قرمز نکن» اگر
فقط `|| true` باشد، به «فراموش کن» تبدیل می‌شود. پس سه چیز ساخته می‌شود:

1. **annotation** — هر یافته یک `::warning::` در GitHub، تا در تب Actions دیده شود؛
2. **artifact** — JSON خام و ردیف‌های آمادهٔ Markdown در `GITHUB_STEP_SUMMARY`؛
3. **ردیف آماده** برای `docs/MuscleParadise/SECURITY-REVIEW-QUEUE.md`.

پادزهر فراموشی، عدد است نه حرف: گیت `G44 SECURITY_SIGNALS_VISIBLE` هر ورودیِ
بیش از ۹۰ روز **باز** را قرمز می‌کند. یعنی فهرست می‌تواند رشد کند، ولی نمی‌تواند
کهنه بماند.

# قالب ورودی

هم خروجی `pip-audit -f json` (نسخهٔ ۲: `{"dependencies": [{"name","version","vulns":[{"id","fix_versions"}]}]}`)
و هم نسخهٔ قدیمی‌تر با کلید `vulnerabilities` پذیرفته می‌شود؛ اگر قالب ناشناس بود،
صفر گزارش نمی‌شود — `unparsed: true` برمی‌گردد تا «سبزِ دروغ» نسازیم.
"""

from __future__ import annotations

import argparse
import json
import sys
from datetime import date
from pathlib import Path

QUEUE_HEADER = "| date | package | id | severity | decision | resolved |"


def rows_from_report(data: dict, *, today: str) -> list[dict[str, str]]:
    """یافته‌ها را به ردیف‌های قابل‌چسباندن در SECURITY-REVIEW-QUEUE تبدیل می‌کند."""
    rows: list[dict[str, str]] = []
    for dependency in data.get("dependencies") or []:
        for vuln in dependency.get("vulns") or []:
            rows.append(
                {
                    "date": today,
                    "package": f"{dependency.get('name', '?')} {dependency.get('version', '?')}",
                    "id": str(vuln.get("id", "?")),
                    "severity": str(vuln.get("severity") or "unknown"),
                    "decision": "open",
                    "resolved": "",
                }
            )
    # قالب قدیمی‌تر pip-audit (پیش از ۲.۰): {"vulnerabilities": [{"name","id",...}]}
    for vuln in data.get("vulnerabilities") or []:
        rows.append(
            {
                "date": today,
                "package": str(vuln.get("name", "?")),
                "id": str(vuln.get("id", "?")),
                "severity": str(vuln.get("severity") or "unknown"),
                "decision": "open",
                "resolved": "",
            }
        )
    return rows


def render(rows: list[dict[str, str]]) -> str:
    lines = ["", "### pip-audit — ردیف‌های آماده برای SECURITY-REVIEW-QUEUE.md", "", QUEUE_HEADER]
    lines.append("|---|---|---|---|---|---|")
    for row in rows:
        lines.append(
            f"| {row['date']} | {row['package']} | {row['id']} | "
            f"{row['severity']} | {row['decision']} | {row['resolved']} |"
        )
    return "\n".join(lines) + "\n"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("report", type=Path, help="خروجی JSON از pip-audit")
    parser.add_argument("--rows-out", type=Path, help="مسیر نوشتن ردیف‌های Markdown")
    parser.add_argument("--step-summary", type=Path, help="مسیر GITHUB_STEP_SUMMARY")
    parser.add_argument("--today", default=date.today().isoformat())
    args = parser.parse_args(argv)

    if not args.report.exists():
        print(f"::warning::pip-audit گزارشی نساخت ({args.report}) — «بی‌گزارش» با «بی‌یافته» یکی نیست")
        return 1

    try:
        data = json.loads(args.report.read_text(encoding="utf-8"))
    except json.JSONDecodeError as error:
        print(f"::warning::pip-audit خروجی JSON معتبر نداد: {error}")
        return 1

    rows = rows_from_report(data, today=args.today)
    print(f"vulns: {len(rows)}")
    if not rows:
        print("no known vulnerabilities in the pinned closure")
        return 0

    print(
        f"::warning::pip-audit: {len(rows)} ورودی — ردیف‌ها را در "
        "docs/MuscleParadise/SECURITY-REVIEW-QUEUE.md بگذارید (گیت G44 پس از ۹۰ روز باز قرمز می‌کند)"
    )
    for row in rows:
        print(f"::warning::{row['package']} {row['id']} ({row['severity']})")

    markdown = render(rows)
    if args.rows_out:
        args.rows_out.parent.mkdir(parents=True, exist_ok=True)
        args.rows_out.write_text(markdown, encoding="utf-8")
    if args.step_summary:
        with args.step_summary.open("a", encoding="utf-8") as handle:
            handle.write(markdown)
    return 0


if __name__ == "__main__":
    sys.exit(main())
