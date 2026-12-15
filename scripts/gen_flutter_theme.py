#!/usr/bin/env python3
"""تولید ثابت‌های Dart از `mp-app/shared/design-tokens.json` (تصمیم D-3).

# چرا

رنگ‌ها دو جا زندگی می‌کردند: یک بار در JSON توکن‌ها (که Studio مصرف می‌کند) و یک
بار دستی در `mp-app/client/lib/core/theme.dart`. هر تغییر پالت یعنی دو ویرایش، و
اگر یکی جا بیفتد هیچ گیتی نمی‌بیند — کلاینت فلاتر رنگ کهنه نشان می‌دهد و تست‌ها
سبزند. این اسکریپت همان JSON را به یک فایل Dart **تولیدشده** تبدیل می‌کند:

    python3 scripts/gen_flutter_theme.py           # نوشتن فایل
    python3 scripts/gen_flutter_theme.py --check    # فقط سنجش کهنگی (CI)

# قاعده‌ها

- فایل تولیدشده **دست‌نخورده** می‌ماند؛ هر تغییر در توکن‌ها بعد از اجرای این
  اسکریپت ظاهر می‌شود. `--check` اگر یکی فرق کند غیرصفر برمی‌گرداند.
- نام کلاس‌ها همان چیزی است که کد فلاتر از قبل استفاده می‌کند (`MpColors`)، تا
  این تغییر، ۲۷۴ نقطهٔ مصرف را لمس نکند.
- فقط **داده** تولید می‌شود، نه `ThemeData`: سیم‌کشی Material در `theme.dart`
  دستی می‌ماند، چون کد است نه توکن.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TOKENS = ROOT / "mp-app" / "shared" / "design-tokens.json"
OUTPUT = ROOT / "mp-app" / "client" / "lib" / "core" / "design_tokens.g.dart"

HEX_RE = re.compile(r"^#([0-9a-fA-F]{6})$")
RGBA_RE = re.compile(r"^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)$")


def to_dart_color(value: str) -> str:
    """`#RRGGBB` یا `rgba(r,g,b,a)` ⇒ `Color(0xAARRGGBB)`."""
    hex_match = HEX_RE.match(value.strip())
    if hex_match:
        return f"Color(0xFF{hex_match.group(1).upper()})"
    rgba_match = RGBA_RE.match(value.strip())
    if rgba_match:
        red, green, blue = (int(rgba_match.group(i)) for i in (1, 2, 3))
        alpha_raw = rgba_match.group(4)
        alpha = 255 if alpha_raw is None else round(float(alpha_raw) * 255)
        return f"Color(0X{alpha:02X}{red:02X}{green:02X}{blue:02X})".replace("0X", "0x")
    raise ValueError(f"رنگ ناشناخته: {value!r}")


def camel(name: str) -> str:
    return name


def build(tokens: dict) -> str:
    colors = tokens["color"]
    spacing = tokens["spacing"]
    radius = tokens["radius"]
    motion = tokens["motion"]
    typography = tokens["typography"]

    lines = [
        "// GENERATED FILE — DO NOT EDIT.",
        "// Source: mp-app/shared/design-tokens.json",
        "// Regenerate: python3 scripts/gen_flutter_theme.py",
        "// Check: python3 scripts/gen_flutter_theme.py --check",
        "//",
        "// چرا تولیدشده: رنگ‌ها پیش از این یک بار در JSON و یک بار دستی در theme.dart",
        "// بودند؛ تغییر پالت یعنی دو ویرایش و یک جا همیشه عقب می‌ماند (D-3).",
        "library;",
        "",
        "import 'package:flutter/material.dart';",
        "",
        "/// رنگ‌های برند — از توکن‌های مشترک.",
        "abstract final class MpColors {",
    ]
    for key, value in colors.items():
        lines.append(f"  static const {camel(key)} = {to_dart_color(value)};")
    lines.append("}")
    lines.append("")

    lines.append("/// فاصله‌گذاری — از توکن‌های مشترک.")
    lines.append("abstract final class MpSpace {")
    for key, value in spacing.items():
        lines.append(f"  static const {camel(key)} = {float(value)};")
    lines.append("}")
    lines.append("")

    lines.append("/// شعاع گوشه‌ها — از توکن‌های مشترک.")
    lines.append("abstract final class MpRadius {")
    for key, value in radius.items():
        lines.append(f"  static const {camel(key)} = {float(value)};")
    lines.append("}")
    lines.append("")

    lines.append("/// مدت حرکت — از توکن‌های مشترک (همان عددهای وب).")
    lines.append("///")
    lines.append("/// نام عمداً `MpDurations` است و نه `MpMotion`: کلاسِ `MpMotion` در")
    lines.append("/// `lib/core/motion.dart` رفتارِ «کاهش حرکت» را نگه می‌دارد")
    lines.append("/// (`reduced`/`dur`/`target`). اولین نسخهٔ این فایل همان نام را می‌ساخت و")
    lines.append("/// نتیجه‌اش دو تعریفِ هم‌نام بود: تست‌های کلاینت با «ambiguous import»")
    lines.append("/// می‌افتادند — دقیقاً چیزی که CI گرفت و محیط بدون SDK نمی‌گرفت.")
    lines.append("abstract final class MpDurations {")
    for key in ("fast", "base", "slow"):
        if key in motion:
            lines.append(f"  static const {camel(key)} = Duration(milliseconds: {int(motion[key])});")
    lines.append("}")
    lines.append("")

    tiers = motion.get("tiers") or {}
    missing_tiers = [name for name in ("T1", "T2", "T3") if name not in tiers]
    if missing_tiers:
        raise ValueError("توکن ردهٔ حرکت ناقص است: " + ", ".join(missing_tiers))
    lines.append("/// رده‌های معنایی حرکت — هم‌نام و هم‌مقدار با `MOTION_TIERS` وب (T-36).")
    lines.append("/// `motion.dart` این مدت‌ها را می‌خواند و در reduced-motion صفر می‌کند.")
    lines.append("abstract final class MpMotionTiers {")
    for key in ("T1", "T2", "T3"):
        lines.append(
            f"  static const {key.lower()} = Duration(milliseconds: {int(tiers[key])});"
        )
    lines.append("}")
    lines.append("")

    first_family = str(typography.get("fontFamily", "")).split(",")[0].strip()
    lines.append("/// تایپوگرافی — اندازه‌ها از توکن‌ها، خانوادهٔ فونت از همان رشته (اولین نام).")
    lines.append("abstract final class MpType {")
    lines.append(f"  static const fontFamily = '{first_family}';")
    for key in ("display", "title", "heading", "body", "caption"):
        if key in typography:
            lines.append(f"  static const {camel(key)} = {float(typography[key])};")
    lines.append("}")
    lines.append("")
    return "\n".join(lines)


def colliding_class_names(generated_lines: list[str]) -> list[str]:
    """نامِ کلاس‌هایی که تولید می‌کنیم نباید جای دیگری در `lib` تعریف شده باشد.

    چرا: یک نامِ تکراری هیچ خطای «تولید» نمی‌دهد؛ فقط وقتی بسته کامپایل شود
    («ambiguous import») می‌شکند — و آن لحظه، دیر است.
    """
    emitted = [
        line.split("class ", 1)[1].split()[0]
        for line in generated_lines
        if line.startswith("abstract final class ")
    ]
    package = OUTPUT.parents[2]  # mp-app/client/lib
    clashes: list[str] = []
    for name in emitted:
        for dart in package.rglob("*.dart"):
            if dart == OUTPUT:
                continue
            source = dart.read_text(encoding="utf-8", errors="ignore")
            if f"class {name} " in source or f"class {name}{{" in source:
                clashes.append(f"{name} ({dart.relative_to(package)})")
                break
    return clashes


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="تولید ثابت‌های Dart از توکن‌های طراحی")
    parser.add_argument("--check", action="store_true", help="فقط سنجش کهنگی؛ چیزی نمی‌نویسد")
    args = parser.parse_args(argv)

    tokens = json.loads(TOKENS.read_text(encoding="utf-8"))
    generated = build(tokens)

    collisions = colliding_class_names(generated.splitlines())
    if collisions:
        print(
            "❌ نام کلاسِ تولیدشده در جای دیگری از lib تعریف شده: " + ", ".join(collisions),
            file=sys.stderr,
        )
        return 2
    current = OUTPUT.read_text(encoding="utf-8") if OUTPUT.is_file() else ""

    if args.check:
        if current != generated:
            print(
                "❌ design_tokens.g.dart کهنه است — "
                "`python3 scripts/gen_flutter_theme.py` را اجرا و نتیجه را commit کنید.",
                file=sys.stderr,
            )
            return 1
        print(f"Flutter tokens are current: {OUTPUT.relative_to(ROOT)}")
        return 0

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(generated, encoding="utf-8")
    print(f"WROTE {OUTPUT.relative_to(ROOT)} ({len(generated.splitlines())} خط)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
