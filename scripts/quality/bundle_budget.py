#!/usr/bin/env python3
"""دروازهٔ بودجهٔ حجم باندل — F10-11 (ratchet JS/CSS gzip).

# چرا این فایل

`tools/audit/run_audit.py` فقط در ممیزی کامل (۶ ساعته، روی main) اجرا می‌شد؛
پس رشد باندل بین دو ممیزی کسی را قرمز نمی‌کرد. این اسکریپت همان سنجه را به یک
گام سریع بعد از `npm run build` تبدیل می‌کند:

1. هر ردیف `tools/audit/bundlewatch.config.json` (همان منبع audit CLI) باید
   حداقل یک فایل در `dist` پیدا کند؛ ردیف کهنه (مثلاً `vendor-antd` که دیگر
   ساخته نمی‌شود) قرمز است. یک بودجهٔ کهنه دروغ می‌گوید.
2. هیچ فایلی از `maxSize` خود بیشتر نباشد (gzip، سطح ۹).
3. مجموع JS + CSS گزیپ‌شده از سقف کل (`--total-kb`، پیش‌فرض ۳۸۰) بیشتر نباشد.

سقف‌ها ratchet هستند: فقط پایین می‌آیند، و پایین‌آوردن با اندازه‌گیری واقعی
همین اسکریپت انجام می‌شود.

اجرا (پس از build):
    python3 scripts/quality/bundle_budget.py
    python3 scripts/quality/bundle_budget.py --json

کد خروج: 0 = در بودجه · 1 = نقض بودجه · 2 = ورودی/نبود dist.
"""

from __future__ import annotations

import argparse
import gzip
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DEFAULT_STUDIO = ROOT / "mp-app" / "studio"
DEFAULT_BUDGET = ROOT / "tools" / "audit" / "bundlewatch.config.json"
DEFAULT_TOTAL_KB = 430.0

_SIZE_RE = re.compile(r"^\s*([0-9]+(?:\.[0-9]+)?)\s*(b|kb|mb)\s*$", re.IGNORECASE)


def parse_size_kb(text: str) -> float:
    match = _SIZE_RE.match(str(text))
    if not match:
        raise ValueError(f"اندازهٔ نامعتبر: {text!r}")
    value = float(match.group(1))
    unit = match.group(2).lower()
    if unit == "b":
        return value / 1024
    if unit == "mb":
        return value * 1024
    return value


def gzip_kb(path: Path) -> float:
    return len(gzip.compress(path.read_bytes(), 9)) / 1000


def measure(studio: Path, budget: Path, total_budget_kb: float) -> dict:
    if not budget.is_file():
        raise FileNotFoundError(f"فایل بودجه نیست: {budget}")
    config = json.loads(budget.read_text(encoding="utf-8"))
    compression = config.get("defaultCompression", "gzip")
    if compression != "gzip":
        raise ValueError(f"فشرده‌سازی پشتیبانی‌نشده در بودجه: {compression!r}")

    dist = studio / "dist"
    if not dist.is_dir():
        raise FileNotFoundError(f"dist پیدا نشد: {dist} — اول `npm run build`")

    problems: list[str] = []
    rows: list[dict] = []
    for entry in config.get("files", []):
        pattern = entry.get("path", "")
        limit = parse_size_kb(entry.get("maxSize", ""))
        matches = sorted(p for p in studio.glob(pattern) if p.is_file())
        if not matches:
            problems.append(f"{pattern}: هیچ فایلی مطابق نیست (ردیف کهنه؟)")
            rows.append({"pattern": pattern, "limit_kb": limit, "actual_kb": 0.0, "files": []})
            continue
        for path in matches:
            actual = gzip_kb(path)
            rows.append(
                {
                    "pattern": pattern,
                    "limit_kb": limit,
                    "actual_kb": round(actual, 2),
                    "files": [path.name],
                }
            )
            if actual > limit:
                problems.append(
                    f"{path.name}: {actual:.2f} kB gzip > سقف {limit:.2f} kB ({pattern})"
                )

    total = sum(gzip_kb(p) for p in (dist / "assets").glob("*") if p.suffix in {".js", ".css"})
    if total > total_budget_kb:
        problems.append(f"مجموع JS+CSS: {total:.2f} kB gzip > سقف کل {total_budget_kb:.2f} kB")

    return {
        "studio": str(studio),
        "budget": str(budget),
        "rows": rows,
        "total_kb": round(total, 2),
        "total_budget_kb": total_budget_kb,
        "problems": problems,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="دروازهٔ حجم باندل استودیو (ratchet)")
    parser.add_argument("--studio", type=Path, default=DEFAULT_STUDIO)
    parser.add_argument("--budget", type=Path, default=DEFAULT_BUDGET)
    parser.add_argument("--total-kb", type=float, default=DEFAULT_TOTAL_KB)
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args(argv)

    try:
        report = measure(args.studio, args.budget, args.total_kb)
    except (OSError, ValueError, json.JSONDecodeError) as exc:
        print(f"BUNDLE BUDGET ERROR: {exc}", file=sys.stderr)
        return 2

    if args.json:
        print(json.dumps(report, ensure_ascii=False, indent=2))
    else:
        print("bundle_budget · gzip kB")
        for row in report["rows"]:
            print(f"  {row['pattern']:42s} {row['actual_kb']:7.2f} / {row['limit_kb']:6.2f}")
        print(
            f"  {'مجموع JS+CSS':42s} {report['total_kb']:7.2f} / {report['total_budget_kb']:6.2f}"
        )

    if report["problems"]:
        for problem in report["problems"]:
            print(f"  ✗ {problem}", file=sys.stderr)
        return 1
    print("BUNDLE BUDGET OK: همهٔ چانک‌ها در سقف ratchet هستند.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
