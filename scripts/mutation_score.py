#!/usr/bin/env python3
"""نمرهٔ جهش را از `.mutmut-cache` می‌خواند — نه از خروجی متنی `mutmut results`.

# چرا این فایل وجود دارد

در دور ۲۶-ج، mutmut روی چهار فایل اجرا شد (۴۱۰ جهش). اولین قرائت عدد **غلط** بود:
«۰ کشته از ۳۲۰»، در حالی که واقعیت ۲۰۵ کشته از ۴۱۰ بود. علت: عدد از خروجی متنی
`mutmut results` خوانده شد، که بین اجراها/نسخه‌ها قابل‌اعتماد نیست و پارس‌کردنش
شکننده است. خواندن مستقیم SQLite هم ارزان است هم بی‌ابهام.

# چرا `untested` در مخرج نمی‌آید

جهشی که هرگز اجرا نشده نه کشته است نه زنده؛ اگر در مخرج بیاید، نمره با هر
timeout یا اجرای نصفه مصنوعی پایین می‌آید و عدد بی‌معنی می‌شود. نمره =
کشته ÷ (کشته + زنده).

# چرا timeout/suspicious ساکت حذف نمی‌شوند

mutmut علاوه بر killed/survived، وضعیت‌های `bad_timeout` و `ok_suspicious` و
`skipped` هم می‌نویسد (تأیید شده در سورس mutmut 2.5.1). این‌ها «کشته» نیستند و در
نمره نمی‌آیند، اما **پنهان** هم نمی‌شوند: جدا چاپ می‌شوند تا جهشی که فقط کند است
با جهشی که تست واقعاً کشته، اشتباه گرفته نشود.

# چرا آستانه ۶۰٪ و نه ۱۰۰٪

۱۰۰٪ غیرواقعی است: هر `return None` یا مقایسهٔ هم‌ارز، جهشِ معادل دارد. هدف ۶۰٪
جلوی **افت** را می‌گیرد بدون اینکه تیم را به تقلب (حذف جهش‌ها) وادار کند.
آستانه عمداً سخاوتمندانه است؛ این گیت «سقف کیفیت» نیست، «کفِ سقوط» است.

# استفاده

    python3 scripts/mutation_score.py                      # cache پیش‌فرض
    python3 scripts/mutation_score.py --cache PATH --floor 40
    python3 scripts/mutation_score.py --json               # برای artifact شبانه

خروجی `exit 1` وقتی زیر آستانه باشد؛ نبودِ cache هم خطای صریح است (نه صفرِ بی‌صدا).
"""

from __future__ import annotations

import argparse
import json
import sqlite3
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_CACHE = ROOT / "mp-app" / "backend" / ".mutmut-cache"
FLOOR_PERCENT = 60
COUNT_BY_STATUS = "SELECT status, COUNT(*) FROM Mutant GROUP BY status"


def score(cache: Path) -> tuple[int, int, int]:
    """(killed, survived, percent) — `untested` شمرده نمی‌شود."""
    cache = Path(cache)
    if not cache.is_file():
        raise SystemExit(
            f"mutmut cache نیست: {cache} — اول `mutmut run` را اجرا کنید "
            "(نبودِ cache یعنی «نمره نامعلوم»، نه «نمره صفر»)."
        )
    try:
        con = sqlite3.connect(f"file:{cache}?mode=ro", uri=True)
    except sqlite3.Error as exc:  # pragma: no cover - فقط فایل خراب
        raise SystemExit(f"cache باز نشد: {cache} ({exc})") from exc
    try:
        rows = con.execute(COUNT_BY_STATUS)
        counts = {str(status): int(count) for status, count in rows}
    except sqlite3.Error as exc:
        raise SystemExit(
            f"خواندن جدول Mutant از cache نشد ({exc}) — schema mutmut متفاوت است؟"
        ) from exc
    finally:
        con.close()

    killed = counts.get("ok_killed", 0)
    survived = counts.get("bad_survived", 0)
    tested = killed + survived
    if tested == 0:
        raise SystemExit(
            "هیچ جهشِ سنجیده‌شده‌ای در cache نیست "
            f"(untested={counts.get('untested', 0)}) — اجرا نیمه‌کاره مانده است"
        )
    return killed, survived, (100 * killed) // tested


def breakdown(cache: Path) -> dict[str, int]:
    """بقیهٔ وضعیت‌ها (timeout/suspicious/skipped/untested) — برای شفافیت، نه نمره."""
    con = sqlite3.connect(f"file:{Path(cache)}?mode=ro", uri=True)
    try:
        rows = con.execute(COUNT_BY_STATUS).fetchall()
    finally:
        con.close()
    counts = {str(status): int(count) for status, count in rows}
    for used in ("ok_killed", "bad_survived"):
        counts.pop(used, None)
    return counts


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="نمرهٔ جهش از .mutmut-cache")
    parser.add_argument("--cache", type=Path, default=DEFAULT_CACHE)
    parser.add_argument("--floor", type=int, default=FLOOR_PERCENT)
    parser.add_argument("--json", action="store_true", help="خروجی JSON برای artifact")
    args = parser.parse_args(argv)

    killed, survived, percent = score(args.cache)
    others = breakdown(args.cache)
    if args.json:
        print(
            json.dumps(
                {
                    "cache": str(args.cache),
                    "killed": killed,
                    "survived": survived,
                    "score_percent": percent,
                    "other_statuses": others,
                    "floor_percent": args.floor,
                    "passed": percent >= args.floor,
                },
                ensure_ascii=False,
            )
        )
    else:
        print(
            f"killed={killed} survived={survived} "
            f"score={percent}% (floor={args.floor}%)"
        )
        if others:
            detail = " ".join(f"{k}={v}" for k, v in sorted(others.items()))
            print(f"  خارج از نمره (کشته نیستند): {detail}")

    if percent < args.floor:
        print(f"::error::mutation score {percent}% زیر آستانهٔ {args.floor}%")
        return 1
    print("PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
