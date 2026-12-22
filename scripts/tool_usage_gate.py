#!/usr/bin/env python3
"""tool_usage_gate — تضمین اینکه هیچ ابزار نصب‌شده‌ای از ماتریس جا نمی‌افتد.

قاعدهٔ L8 (۲۰۲۶-۱۲-۲۱): «همهٔ ابزارهای نصب‌شده باید تک‌به‌تک استفاده شوند».
متن مهارت‌ها runtime نیست (AGENTS.md)، پس تضمین مکانیکی این است که:

  ۱. هر پوشهٔ نصب‌شده در `docs/skills/` یک ردیف در
     `docs/MuscleParadise/TOOLING-MATRIX.md` داشته باشد (حتی اگر نامرتبط است،
     دلیلش نوشته شود).
  ۲. هر اسکریپت ابزار در `scripts/*.py` و `scripts/quality/*.py` و
     `scripts/dev/sandbox/*.sh` در همان ماتریس ردیف داشته باشد.
  ۳. ماتریس بخش «ابزارهای اجرایی» و «بسته‌های مهارت» و قاعدهٔ L8 را داشته باشد.

اجرا:
    python3 scripts/tool_usage_gate.py
خروج ۱ اگر چیزی پوشش داده نشده باشد.
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MATRIX = ROOT / "docs/MuscleParadise/TOOLING-MATRIX.md"
SKILLS = ROOT / "docs/skills"


def skill_packages() -> list[str]:
    if not SKILLS.is_dir():
        return []
    return sorted(p.name for p in SKILLS.iterdir() if p.is_dir())


def script_tools() -> list[str]:
    paths: list[str] = []
    for pattern in ("scripts/*.py", "scripts/quality/*.py", "scripts/dev/sandbox/*.sh"):
        for path in sorted(ROOT.glob(pattern)):
            paths.append(path.relative_to(ROOT).as_posix())
    return paths


def main() -> int:
    problems: list[str] = []
    if not MATRIX.is_file():
        print(f"❌ ماتریس ابزار پیدا نشد: {MATRIX.relative_to(ROOT)}", file=sys.stderr)
        return 1
    text = MATRIX.read_text(encoding="utf-8")

    for marker in ("## ۱. ابزارهای اجرایی", "## ۲. بسته‌های مهارت", "tool_sweep.py", "L8"):
        if marker not in text:
            problems.append(f"بخش/نشانگر لازم در ماتریس نیست: «{marker}»")

    packages = skill_packages()
    for name in packages:
        token = f"docs/skills/{name}/"
        if token not in text:
            problems.append(f"بستهٔ نصب‌شده در ماتریس ردیف ندارد: {token}")

    tools = script_tools()
    for rel in tools:
        if f"`{rel}`" not in text:
            problems.append(f"اسکریپت ابزار در ماتریس ردیف ندارد: `{rel}`")

    if problems:
        print(f"❌ tool_usage_gate FAILED ({len(problems)} مشکل):")
        for problem in problems:
            print(f"  - {problem}")
        return 1

    print(
        f"tool_usage_gate passed: {len(packages)} بستهٔ docs/skills · "
        f"{len(tools)} اسکریپت ابزار — همه در TOOLING-MATRIX ردیف دارند."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
