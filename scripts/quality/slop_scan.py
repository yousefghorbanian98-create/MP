#!/usr/bin/env python3
"""slop_scan — شمارش «اسلپ» در استودیو، بدون تغییر هیچ فایلی.

این اسکریپت معادلِ محلیِ گیت L6 بستهٔ handoff است (sloplint از nutlope/hallmark)
که در این مخزن نصب نشد؛ دلیلش در `docs/MuscleParadise/TODO-HANDOFF-DELTA-2026-11-27.md`
ثبت شده. تفاوت مهم: این ابزار **فقط می‌شمارد** و هیچ آستانه‌ای تعیین نمی‌کند؛
سقف باید از طرف مالک بیاید.

پنج کلاسِ شمارش‌شده:

  ۱. رنگ شش‌رقمی درون `.tsx` (`#0B0F14`) — باید توکن باشد، نه عدد جادویی
  ۲. ایموجی به‌جای آیکون — باید SVG باشد تا اندازه/رنگ/aria را کنترل کنیم
  ۳. کنترل خام HTML (`<select`، `<input`، ...) — باید از antd بیاید (Q11)
  ۴. پرش سطح عنوان در JSX (h1 → h3) — برای صفحه‌خوان خطاست
  ۵. استایل درون‌خطی `style={{...}}` در `.tsx` — باید کلاس/Tailwind باشد

استفاده:
    python3 scripts/quality/slop_scan.py                 # جدول انسانی
    python3 scripts/quality/slop_scan.py --json          # JSON برای evidence
    python3 scripts/quality/slop_scan.py --src <dir>     # مسیر دیگر
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from dataclasses import dataclass, field
from pathlib import Path

HEX_RE = re.compile(r"#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b")
# کامنت‌ها پیش از شمارش حذف می‌شوند: در کامنت، `<select` یا `⚠` یک نمونهٔ
# مستند است، نه کد اجراشده. همین ایراد در گیت Q11 هم بود (TODO T-08).
COMMENT_RE = re.compile(r"/\*.*?\*/|//[^\n]*|\{\s*/\*.*?\*/\s*\}", re.S)
EMOJI_RE = re.compile("[\U0001F300-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF]")
CONTROL_RE = re.compile(r"<(select|input|textarea)\b|type=[\"'](checkbox|radio|date)[\"']")
HEADING_RE = re.compile(r"<h([1-6])\b")
STYLE_RE = re.compile(r"style=\{\{")


@dataclass
class Findings:
    root: str
    files_scanned: int = 0
    inline_hex: dict[str, int] = field(default_factory=dict)
    emoji: dict[str, int] = field(default_factory=dict)
    raw_control: dict[str, int] = field(default_factory=dict)
    heading_jump: dict[str, str] = field(default_factory=dict)
    inline_style: dict[str, int] = field(default_factory=dict)
    # چرا تفکیک: `style={{ width: `${score}%` }}` رنگ/چیدمانِ داده‌محور است و
    # راه دیگری ندارد؛ `style={{ right: 4 }}` یک انتخاب ثابت است که باید کلاس
    # باشد. شمارشِ یکی‌شده، عدد را بی‌معنا می‌کرد (۸ «استایل درون‌خطی» که ۷ تایش
    # اصلاً قابل‌رفع نیست). این تفکیک از دور ۲۶ اضافه شد.
    inline_style_static: dict[str, int] = field(default_factory=dict)
    inline_style_dynamic: dict[str, int] = field(default_factory=dict)

    def totals(self) -> dict[str, int]:
        return {
            "inline_hex": sum(self.inline_hex.values()),
            "emoji": sum(self.emoji.values()),
            "raw_control": sum(self.raw_control.values()),
            "heading_jump": len(self.heading_jump),
            "inline_style": sum(self.inline_style.values()),
            "inline_style_static": sum(self.inline_style_static.values()),
            "inline_style_dynamic": sum(self.inline_style_dynamic.values()),
        }


def style_bodies(text: str) -> list[str]:
    """بدنهٔ هر `style={{ ... }}` با شمارش آکولاد (regex روی آکولادِ تودرتو می‌شکند)."""
    bodies: list[str] = []
    index = 0
    while (start := text.find("style={{", index)) != -1:
        pos = start + len("style={{")
        depth, body_start = 1, pos
        while pos < len(text) and depth:
            char = text[pos]
            if char == "{":
                depth += 1
            elif char == "}":
                depth -= 1
            pos += 1
        bodies.append(text[body_start : pos - 1])
        index = pos
    return bodies


def classify_style(body: str) -> str:
    """`static` (قابل تبدیل به کلاس) یا `dynamic` (مقدار در زمان اجرا).

    dynamic = درون‌یابی رشتهٔ `${...}`، `calc(`، یا فراخوانی تابع در مقدار.
    عمداً ساده و قابل‌بازبینی است: هر چیز مبهم ⇒ dynamic، تا شمارش «static» فقط
    چیزهایی را نشان دهد که واقعاً می‌شود class کرد.
    """
    if "${" in body or "calc(" in body:
        return "dynamic"
    if re.search(r":\s*[A-Za-z_$][\w$.]*\s*\(", body):  # width: pct(x)
        return "dynamic"
    return "static"


def heading_jumps(text: str) -> str | None:
    """اولین پرشِ غیرمجاز را برمی‌گرداند: h1 → h3 (پرش بیش از یک سطح)."""
    seen_max = 0
    for match in HEADING_RE.finditer(text):
        level = int(match.group(1))
        if seen_max and level > seen_max + 1:
            return f"h{seen_max} → h{level}"
        seen_max = max(seen_max, level)
    return None


def strip_comments(text: str) -> str:
    """کامنت‌های // و /* */ را با فاصله جایگزین می‌کند تا خط‌شمار نشکند."""
    return COMMENT_RE.sub(lambda m: " " * len(m.group(0)), text)


def scan(src: Path, include_samples: bool = False) -> Findings:
    out = Findings(root=str(src))
    for path in sorted(src.rglob("*.tsx")):
        if not include_samples and "visual-concepts" in path.parts:
            # نمونه‌های طراحی، محصول نیستند و عمداً «کثیف» می‌مانند؛ شمردنشان
            # عدد را گمراه می‌کند (همان قاعده‌ای که خود بستهٔ handoff هم دارد).
            continue
        text = strip_comments(path.read_text(encoding="utf-8", errors="ignore"))
        rel = path.relative_to(src).as_posix()
        out.files_scanned += 1

        if n := len(HEX_RE.findall(text)):
            out.inline_hex[rel] = n
        if n := len(EMOJI_RE.findall(text)):
            out.emoji[rel] = n
        if n := len(CONTROL_RE.findall(text)):
            out.raw_control[rel] = n
        styles = style_bodies(text)
        if styles:
            out.inline_style[rel] = len(styles)
            static = sum(1 for body in styles if classify_style(body) == "static")
            if static:
                out.inline_style_static[rel] = static
            if static < len(styles):
                out.inline_style_dynamic[rel] = len(styles) - static
        if jump := heading_jumps(text):
            out.heading_jump[rel] = jump
    return out


def render_table(f: Findings) -> str:
    lines = [f"slop_scan · {f.root} · {f.files_scanned} فایل .tsx", ""]
    labels = {
        "inline_hex": "رنگ شش‌رقمی درون‌خطی",
        "emoji": "ایموجی به‌جای آیکون",
        "raw_control": "کنترل خام HTML",
        "heading_jump": "پرش سطح عنوان",
        "inline_style": "استایل درون‌خطی",
    }
    totals = f.totals()
    for key in ("inline_hex", "emoji", "raw_control", "heading_jump", "inline_style"):
        total = totals[key]
        holders = {
            "inline_hex": f.inline_hex,
            "emoji": f.emoji,
            "raw_control": f.raw_control,
            "heading_jump": f.heading_jump,
            "inline_style": f.inline_style,
        }[key]
        lines.append(f"{labels[key]:<24} {total:>4}   ({len(holders)} فایل)")
        for name, value in sorted(holders.items(), key=lambda kv: str(kv[0]))[:8]:
            lines.append(f"    {name:<52} {value}")
        if key == "inline_style":
            lines.append(
                f"    ├ ثابت (قابل تبدیل به کلاس): {totals['inline_style_static']:>3}"
                f"   · داده‌محور (اجتناب‌ناپذیر): {totals['inline_style_dynamic']:>3}"
            )
        if len(holders) > 8:
            lines.append(f"    … و {len(holders) - 8} فایل دیگر")
        lines.append("")
    return "\n".join(lines)


def self_test() -> int:
    """اثبات تفکیک: داده‌محور ≠ ثابت. سه نمونهٔ واقعی از همین مخزن."""
    cases = [
        ("background: `linear-gradient(135deg, hsl(${hue} 60% 38%))`", "dynamic"),
        ("width: `calc(${a} - ${b})`", "dynamic"),
        ("width: pct(row.effective_sets)", "dynamic"),
        ("right: enabled ? 4 : 34", "static"),
        ("top: 8", "static"),
    ]
    ok = True
    for body, expected in cases:
        got = classify_style(body)
        passed = got == expected
        print(f"  {'✅' if passed else '❌'} {got:<8} {body[:48]}")
        ok = ok and passed
    sample = "const a = 1;\n<div style={{ width: `${x}%` }} />\n<span style={{ top: 4 }} />\n"
    parsed = [classify_style(body) for body in style_bodies(sample)]
    counts_ok = parsed == ["dynamic", "static"]
    print(f"  {'✅' if counts_ok else '❌'} شمارش در متن: {parsed}")
    ok = ok and counts_ok
    print("self-test:", "OK" if ok else "FAILED")
    return 0 if ok else 1


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="شمارش اسلپ در استودیو (فقط گزارش)")
    parser.add_argument("--src", default=None, help="پوشهٔ src (پیش‌فرض: mp-app/studio/src)")
    parser.add_argument("--json", action="store_true", help="خروجی JSON")
    parser.add_argument("--self-test", action="store_true", help="اثبات تفکیک static/dynamic")
    parser.add_argument(
        "--include-samples",
        action="store_true",
        help="نمونه‌های طراحی (visual-concepts/) را هم بشمار",
    )
    args = parser.parse_args(argv)

    if args.self_test:
        return self_test()

    root = Path(__file__).resolve().parents[2]
    src = Path(args.src) if args.src else root / "mp-app/studio/src"
    if not src.is_dir():
        print(f"❌ پوشهٔ src پیدا نشد: {src}", file=sys.stderr)
        return 2

    findings = scan(src, include_samples=args.include_samples)
    if args.json:
        payload = {
            "root": findings.root,
            "files_scanned": findings.files_scanned,
            "totals": findings.totals(),
            "inline_hex": findings.inline_hex,
            "emoji": findings.emoji,
            "raw_control": findings.raw_control,
            "heading_jump": findings.heading_jump,
            "inline_style": findings.inline_style,
        }
        print(json.dumps(payload, ensure_ascii=False, indent=2, sort_keys=True))
    else:
        print(render_table(findings))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
