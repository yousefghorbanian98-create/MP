#!/usr/bin/env python3
"""دروازهٔ سبک بودجهٔ کارایی برای PR — از یک گزارش Lighthouse.

چرا این فایل هست:

`tools/audit/run_audit.py` کامل است ولی روی main (یا دستی) اجرا می‌شود و از
۶ ساعت بودجه استفاده می‌کند. یعنی افت کارایی ممکن است یک ماه بعد دیده شود.
این اسکریپت فقط همان اندازه‌گیری‌ای را که واقعاً برای کاربر مهم است
(performance، LCP، CLS، TBT) از یک گزارش Lighthouse می‌خواند و با آستانه
قضاوت می‌کند؛ کاملاً بدون وابستگی خارجی.

مهم: ورودی باید صفحهٔ احراز‌شدهٔ `/member` باشد، نه `/login`. صفحهٔ ورود هیچ
درخواست API نمی‌زند و عددش صفحهٔ واقعی اپ را نمی‌سنجد (همین اشتباه یک‌بار
performance=۹۳ ثبت کرده بود).

اجرا:
    python3 tools/audit/perf_budget.py --lighthouse lighthouse.json
    python3 tools/audit/perf_budget.py --lighthouse lh.json --min-performance 0.85

کد خروج: 0 = همهٔ بودجه‌ها رعایت شد؛ 1 = نقض؛ 2 = ورودی نامعتبر.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path


def _metric(audits: dict, key: str) -> float | None:
    value = (audits.get(key) or {}).get("numericValue")
    return float(value) if value is not None else None


def main() -> int:
    ap = argparse.ArgumentParser(description="بودجهٔ کارایی از گزارش Lighthouse")
    ap.add_argument("--lighthouse", required=True, help="مسیر lighthouse JSON")
    ap.add_argument("--min-performance", type=float, default=0.90)
    ap.add_argument("--max-cls", type=float, default=0.10)
    ap.add_argument("--max-lcp-ms", type=float, default=2500.0)
    ap.add_argument("--max-tbt-ms", type=float, default=200.0)
    ap.add_argument("--expect-url-substring", default="/member",
                    help="مسیر اندازه‌گیری‌شده باید این رشته را داشته باشد")
    args = ap.parse_args()

    path = Path(args.lighthouse)
    if not path.is_file():
        print(f"ERROR: گزارش پیدا نشد: {path}", file=sys.stderr)
        return 2
    data = json.loads(path.read_text(encoding="utf-8"))
    audits = data.get("audits") or {}
    final_url = str((data.get("finalDisplayedUrl") or data.get("finalUrl") or ""))
    perf = ((data.get("categories") or {}).get("performance") or {}).get("score")
    if perf is None:
        print("ERROR: گزارش بخش performance ندارد (با --only-categories=performance اجرا کن)",
              file=sys.stderr)
        return 2

    lcp = _metric(audits, "largest-contentful-paint")
    cls = _metric(audits, "cumulative-layout-shift")
    tbt = _metric(audits, "total-blocking-time")

    rows = [
        ("performance", round(float(perf), 3), f">= {args.min_performance}",
         float(perf) >= args.min_performance),
        ("LCP (ms)", round(lcp, 0) if lcp is not None else None, f"<= {args.max_lcp_ms}",
         lcp is not None and lcp <= args.max_lcp_ms),
        ("CLS", round(cls, 3) if cls is not None else None, f"<= {args.max_cls}",
         cls is not None and cls <= args.max_cls),
        ("TBT (ms)", round(tbt, 0) if tbt is not None else None, f"<= {args.max_tbt_ms}",
         tbt is not None and tbt <= args.max_tbt_ms),
    ]
    failed = []
    print(f"URL: {final_url or '(نامشخص)'}")
    if args.expect_url_substring and args.expect_url_substring not in final_url:
        failed.append(
            f"URL اندازه‌گیری‌شده «{final_url}» رشتهٔ «{args.expect_url_substring}» را ندارد؛ "
            "یعنی صفحهٔ احراز‌شده اندازه‌گیری نشده است."
        )
    for name, value, target, ok in rows:
        print(f"  {'PASS' if ok else 'FAIL'}  {name}={value}  (بودجه {target})")
        if not ok:
            failed.append(f"{name}={value} از بودجهٔ {target} بدتر است")

    if failed:
        print("\nبودجهٔ کارایی رعایت نشد:", file=sys.stderr)
        for line in failed:
            print(f"  - {line}", file=sys.stderr)
        return 1
    print("\nهمهٔ بودجه‌های کارایی رعایت شد.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
