#!/usr/bin/env python3
"""contrast_audit — نسبت کنتراست WCAG 2.2 AA برای جفت‌های رنگِ واقعی پروژه.

منبع رنگ: `mp-app/shared/design-tokens.json` (همان فایلی که Studio و Flutter از آن
می‌خوانند). هیچ رنگی در این اسکریپت hardcode نشده؛ فقط **جفت‌های نقش‌دار** تعریف
شده‌اند (متن روی سطح، متن روی پس‌زمینه، دکمهٔ اصلی، ...).

قاعدهٔ AA: متن معمولی ≥ 4.5:1 · متن بزرگ (≥18.66px bold یا ≥24px) ≥ 3.0:1 ·
اجزای رابط و مرزهای غیرمتنی ≥ 3.0:1.

استفاده:
    python3 scripts/quality/contrast_audit.py           # جدول
    python3 scripts/quality/contrast_audit.py --json
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

AA_TEXT = 4.5
AA_LARGE = 3.0
AA_UI = 3.0


def parse_color(value: str) -> tuple[float, float, float] | None:
    value = value.strip()
    if match := re.fullmatch(r"#([0-9a-fA-F]{6})", value):
        hexa = match.group(1)
        return tuple(int(hexa[i : i + 2], 16) / 255 for i in (0, 2, 4))  # type: ignore[return-value]
    if match := re.fullmatch(r"#([0-9a-fA-F]{3})", value):
        hexa = match.group(1)
        return tuple(int(c * 2, 16) / 255 for c in hexa)  # type: ignore[return-value]
    if match := re.fullmatch(r"rgba?\(([^)]+)\)", value):
        parts = [p.strip() for p in match.group(1).split(",")]
        if len(parts) >= 3:
            return tuple(float(p) / 255 for p in parts[:3])  # type: ignore[return-value]
    return None


def alpha_of(value: str) -> float:
    if match := re.fullmatch(r"rgba\(([^)]+)\)", value.strip()):
        parts = [p.strip() for p in match.group(1).split(",")]
        if len(parts) == 4:
            return float(parts[3])
    return 1.0


def composite(fg: tuple[float, float, float], alpha: float, bg: tuple[float, float, float]) -> tuple[float, float, float]:
    """رنگ نیمه‌شفاف را روی پس‌زمینه می‌نشاند — همان کاری که مرورگر می‌کند."""
    return tuple(alpha * f + (1 - alpha) * b for f, b in zip(fg, bg))  # type: ignore[return-value]


def luminance(rgb: tuple[float, float, float]) -> float:
    def channel(c: float) -> float:
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    r, g, b = (channel(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(a: tuple[float, float, float], b: tuple[float, float, float]) -> float:
    la, lb = luminance(a), luminance(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="کنتراست WCAG برای توکن‌های پروژه")
    parser.add_argument("--json", action="store_true")
    parser.add_argument("--tokens", default=None)
    args = parser.parse_args(argv)

    root = Path(__file__).resolve().parents[2]
    tokens_path = Path(args.tokens) if args.tokens else root / "mp-app/shared/design-tokens.json"
    tokens = json.loads(tokens_path.read_text(encoding="utf-8"))
    color: dict[str, str] = tokens["color"]

    def rgb(name: str) -> tuple[float, float, float]:
        parsed = parse_color(color[name])
        if parsed is None:
            raise SystemExit(f"رنگ قابل‌خواندن نیست: {name}={color[name]}")
        return parsed

    # جفت‌های نقش‌دار: (نام، پیش‌زمینه، پس‌زمینه، حد)
    pairs: list[tuple[str, str, str, float]] = [
        ("متن اصلی روی پس‌زمینه", "textPrimary", "background", AA_TEXT),
        ("متن اصلی روی سطح", "textPrimary", "surface", AA_TEXT),
        ("متن ثانویه روی پس‌زمینه", "textSecondary", "background", AA_TEXT),
        ("متن ثانویه روی سطح", "textSecondary", "surface", AA_TEXT),
        ("برند روی پس‌زمینه", "primary", "background", AA_UI),
        ("برند تیره روی پس‌زمینه", "primaryDark", "background", AA_UI),
        ("متن روی دکمهٔ برند", "background", "primary", AA_TEXT),
        ("اکسنت روی سطح", "accent", "surface", AA_UI),
        ("خطر روی سطح", "danger", "surface", AA_TEXT),
        ("هشدار روی سطح", "warning", "surface", AA_TEXT),
        ("اطلاع روی سطح", "info", "surface", AA_TEXT),
    ]

    rows = []
    for label, fg_name, bg_name, threshold in pairs:
        fg, bg = rgb(fg_name), rgb(bg_name)
        if alpha_of(color[fg_name]) < 1.0:
            fg = composite(fg, alpha_of(color[fg_name]), bg)
        value = ratio(fg, bg)
        rows.append(
            {
                "pair": label,
                "fg": f"{fg_name}={color[fg_name]}",
                "bg": f"{bg_name}={color[bg_name]}",
                "ratio": round(value, 2),
                "min": threshold,
            "kind": "text",
                "pass": value >= threshold,
            }
        )

    # مرز نیمه‌شفاف: اولین جایی که کنتراست «نامرئی» می‌شود
    border_alpha = alpha_of(color["border"])
    border_on_bg = composite(rgb("border"), border_alpha, rgb("background"))
    border_on_surface = composite(rgb("border"), border_alpha, rgb("surface"))
    # مرزها دو نوع‌اند و حدشان یکی نیست:
    #   • تزئینی (جداکنندهٔ کارت) — WCAG 1.4.11 برایش حدی ندارد ⇒ `decorative`
    #   • کنترل (input/select/button) — باید ≥ 3:1 باشد ⇒ `control`
    border_rows = [
        ("مرز تزئینی روی پس‌زمینه", "border", border_on_bg, rgb("background"), "decorative"),
        ("مرز تزئینی روی سطح", "border", border_on_surface, rgb("surface"), "decorative"),
    ]
    if "borderStrong" in color:
        strong_alpha = alpha_of(color["borderStrong"])
        strong_on_bg = composite(rgb("borderStrong"), strong_alpha, rgb("background"))
        strong_on_surface = composite(rgb("borderStrong"), strong_alpha, rgb("surface"))
        border_rows += [
            ("مرز کنترل روی پس‌زمینه", "borderStrong", strong_on_bg, rgb("background"), "control"),
            ("مرز کنترل روی سطح", "borderStrong", strong_on_surface, rgb("surface"), "control"),
        ]
    for label, name, fg_rgb, bg_rgb, kind in border_rows:
        threshold = AA_UI if kind == "control" else 0.0
        value = ratio(fg_rgb, bg_rgb)
        rows.append(
            {
                "pair": label,
                "fg": f"{name}={color[name]}",
                "bg": "background/surface",
                "ratio": round(value, 2),
                "min": threshold,
                "kind": kind,
                "pass": value >= threshold,
            }
        )

    failures = [r for r in rows if not r["pass"]]
    if args.json:
        print(
            json.dumps(
                {"source": str(tokens_path), "rows": rows, "failures": len(failures)},
                ensure_ascii=False,
                indent=2,
            )
        )
    else:
        print(f"contrast_audit · {tokens_path}")
        print(f"{'جفت':<32}{'نسبت':>7}  {'حد':>5}  نتیجه")
        for row in rows:
            if row.get("kind") == "decorative":
                mark = "–  (تزئینی، بدون الزام)"
            else:
                mark = "✅" if row["pass"] else "❌"
            print(f"{row['pair']:<32}{row['ratio']:>7}  {row['min']:>5}  {mark}")
        print()
        print(f"شکست: {len(failures)} از {len(rows)}")
        for row in failures:
            print(f"  ❌ {row['pair']} = {row['ratio']} (حد {row['min']})  [{row['fg']} / {row['bg']}]")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
