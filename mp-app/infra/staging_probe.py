"""Muscle Paradise — بررسی‌های staging که در یAML جای نمی‌شدند.

چرا فایل جدا؟
    محتوای پایتون داخل `run: |` باید حداقل هم‌ترازِ بلوک باشد؛ اگر یک خط به
    ستون ۰ برود، بلوک YAML تمام می‌شود و فایل نامعتبر می‌شود. این فایل همان
    تله را حذف می‌کند: یAML فقط `python3 staging_probe.py <subcommand>` دارد.

اجرا (داخل کانتینر backend):
    python3 staging_probe.py rules /tmp/rules.json
    python3 staging_probe.py restore /data/mp.db /tmp/restored.db
"""

from __future__ import annotations

import json
import re
import sqlite3
import sys
from pathlib import Path

MIN_RULES = 11


def check_rules(path: Path) -> int:
    """Prometheus واقعاً همان فایل alerts.yml را بار کرده؟"""
    data = json.loads(path.read_text(encoding="utf-8"))
    groups = data.get("data", {}).get("groups", [])
    rules = [rule for group in groups for rule in group.get("rules", [])]
    names = sorted(rule.get("name", "?") for rule in rules)
    print(f"rules loaded: {len(rules)}")
    for name in names:
        print(f"  • {name}")
    if len(rules) < MIN_RULES:
        print(
            f"::error::انتظار ≥{MIN_RULES} rule از alerts.yml، فقط {len(rules)} بار شد",
            file=sys.stderr,
        )
        return 1
    # هر rule باید کوئری داشته باشد. توجه: API v1 پروتکل Prometheus فیلد را
    # `query` برمی‌گرداند (نه `expr` که در فایل YAML است) — دور ۲۲ همین را
    # ثابت کرد: با `expr` هر ۱۱ rule «بدون expr» گزارش می‌شدند.
    empty = [
        rule.get("name")
        for rule in rules
        if not (rule.get("expr") or rule.get("query"))
    ]
    if empty:
        print(f"::error::rule بدون expr: {empty}", file=sys.stderr)
        return 1
    return 0


_IDENT = re.compile(r"^[A-Za-z_][A-Za-z0-9_]*$")


def _quote_ident(name: str) -> str:
    """شناسهٔ جدول را نقل‌قول می‌کند و اگر شکلِ شناسهٔ معتبر نبود، می‌ترکد.

    نام‌ها از `sqlite_master` می‌آیند (کاربر نمی‌تواند تزریق کند) اما semgrep پروژه
    هر SQL ساخته‌شده با f-string را مسدود می‌کند — و درست هم می‌کند. برای شناسه
    نمی‌توان پارامتر bind کرد، پس: **اعتبارسنجی + نقل‌قول + الحاق** به‌جای f-string.
    """
    if not _IDENT.match(name):
        raise ValueError(f"نام جدول غیرمنتظره: {name!r}")
    return '"' + name + '"'


def _tables(conn: sqlite3.Connection) -> list[str]:
    query = "SELECT name FROM sqlite_master WHERE type = ? AND name NOT LIKE ?"
    return sorted(row[0] for row in conn.execute(query, ("table", "sqlite_%")))


def check_restore(live_path: Path, restored_path: Path) -> int:
    """بکاپ/بازیابی واقعاً همان داده را برمی‌گرداند؟"""
    live = sqlite3.connect(live_path)
    restored = sqlite3.connect(restored_path)
    live_tables = _tables(live)
    restored_tables = _tables(restored)

    if live_tables != restored_tables:
        missing = set(live_tables) - set(restored_tables)
        extra = set(restored_tables) - set(live_tables)
        print(
            f"::error::جدول‌ها نمی‌خوانند — کم: {missing} زیاده: {extra}", file=sys.stderr
        )
        return 1

    drift: list[str] = []
    for table in live_tables:
        # noqa: S608 — شناسه از sqlite_master می‌آید و `_quote_ident` آن را
        # اعتبارسنجی و نقل‌قول می‌کند؛ برای شناسه پارامتر bind وجود ندارد.
        count_query = "SELECT count(*) FROM " + _quote_ident(table)  # noqa: S608
        before = live.execute(count_query).fetchone()[0]
        after = restored.execute(count_query).fetchone()[0]
        if before != after:
            drift.append(f"{table}: {before} ≠ {after}")

    if drift:
        print(f"::error::شمارش ردیف‌ها نمی‌خواند: {drift}", file=sys.stderr)
        return 1

    print(f"restore OK — {len(live_tables)} جدول، شمارش‌ها برابر")
    return 0


def main(argv: list[str]) -> int:
    if len(argv) >= 2 and argv[0] == "rules":
        return check_rules(Path(argv[1]))
    if len(argv) >= 3 and argv[0] == "restore":
        return check_restore(Path(argv[1]), Path(argv[2]))
    print(
        "usage: staging_probe.py rules <rules.json> | restore <live.db> <restored.db>",
        file=sys.stderr,
    )
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
