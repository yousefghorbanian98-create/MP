#!/usr/bin/env python3
"""screens_diff — مقایسهٔ بصری دو مجموعه اسکرین‌شات (baseline ↔ جاری).

چرا ابزار خودمان، نه BackstopJS: در این مخزن همین حالا `scripts/dev/sandbox/shoot_screens.py`
با CDP عکس می‌گیرد و ۱۹ تصویر baseline در `evidence/2026-11-30/screens/` دارد.
افزودن BackstopJS یک وابستگی سنگین (Chromium دوم + کانفیگ) برای کاری بود که اینجا
با ۸۰ خط پایتون انجام می‌شود. تصمیم در `docs/MuscleParadise/TODO-HANDOFF-DELTA-2026-11-27.md`
(بند D-4) ثبت شده است.

استفاده:
    python3 scripts/quality/screens_diff.py --baseline evidence/2026-11-30/screens \
        --current /tmp/새-shots [--max-changed 0.0] [--tolerance 8] [--json]
    python3 scripts/quality/screens_diff.py --self-test   # اثبات کارکرد ابزار

خروجی: برای هر تصویر درصد پیکسل‌های تغییرکرده؛ کد خروج ۱ اگر از سقف بگذرد.

# پروفایل پین‌شده (D-4) — چرا مقایسهٔ کورکورانه غلط است

دو اجرا فقط وقتی «همان چیز» هستند که پروفایلشان یکی باشد: عرض پنجره، DPR و
`mobile` روی چیدمان و رندر فونت اثر می‌گذارند. بدون این قید، اجرای دور قبل ۱۸
«رگرسیون» داد که تقریباً همه‌اش تغییرِ ابزار بود، نه تغییرِ محصول:

- صفحه‌های عضو `size-mismatch` شدند چون baseline با عرض/DPR دیگری گرفته شده بود؛
- دو عکس `06b`/`07b` «غایب» شدند چون اسکریپت تازه آن‌ها را نمی‌گرفت.

پس `shoot_screens.py` کنار عکس‌ها `profile.json` می‌نویسد و این ابزار **دو پروفایل
متفاوت را مقایسه نمی‌کند**: کد خروج ۲ و پیام روشن. `--allow-unpinned` فقط برای
بازرسی دستیِ یک baseline تاریخی است (و در گزارش هم علامت می‌خورد).
"""

from __future__ import annotations

import argparse
import json
import sys
import tempfile
from pathlib import Path

try:
    from PIL import Image, ImageChops
except ImportError:  # pragma: no cover - فقط اگر Pillow نبود
    print("❌ Pillow نصب نیست: .venv/bin/pip install pillow", file=sys.stderr)
    raise SystemExit(2)


def load_profile(directory: Path) -> dict | None:
    """پروفایل پین‌شدهٔ یک مجموعه عکس؛ `None` یعنی baseline قدیمی/بدون‌پروفایل."""
    path = directory / "profile.json"
    if not path.is_file():
        return None
    try:
        return json.loads(path.read_text(encoding="utf-8")).get("profile")
    except (OSError, json.JSONDecodeError):
        return None


def profile_status(baseline_dir: Path, current_dir: Path) -> dict[str, object]:
    base = load_profile(baseline_dir)
    cur = load_profile(current_dir)
    if base is None or cur is None:
        return {
            "status": "unpinned",
            "baseline": base,
            "current": cur,
            "detail": "دست‌کم یکی از دو مجموعه profile.json ندارد (baseline تاریخی)",
        }
    if base != cur:
        differing = sorted(k for k in set(base) | set(cur) if base.get(k) != cur.get(k))
        return {
            "status": "mismatch",
            "baseline": base,
            "current": cur,
            "detail": f"پروفایل‌ها یکی نیستند: {differing}",
        }
    return {"status": "pinned", "baseline": base, "current": cur, "detail": base.get("name")}


def compare_pair(baseline: Path, current: Path, tolerance: int) -> dict[str, object]:
    with Image.open(baseline) as a, Image.open(current) as b:
        if a.size != b.size:
            return {
                "name": baseline.name,
                "status": "size-mismatch",
                "baseline_size": list(a.size),
                "current_size": list(b.size),
            }
        diff = ImageChops.difference(a.convert("RGB"), b.convert("RGB"))
        # ماسک: پیکسل‌هایی که اختلاف هر کانالشان از تلورانس بیشتر است
        mask = diff.point(lambda v: 255 if v > tolerance else 0).convert("L")
        pixels = getattr(mask, "get_flattened_data", mask.getdata)()
        changed = sum(1 for value in pixels if value)
        total = a.size[0] * a.size[1]
        bbox = diff.getbbox()
    return {
        "name": baseline.name,
        "status": "identical" if changed == 0 else "changed",
        "changed_pixels": changed,
        "changed_percent": round(100 * changed / total, 4),
        "size": list(a.size),
        "diff_bbox": list(bbox) if bbox else None,
    }


def run(baseline_dir: Path, current_dir: Path, tolerance: int) -> dict[str, object]:
    baseline = {p.name: p for p in sorted(baseline_dir.glob("*.png"))}
    current = {p.name: p for p in sorted(current_dir.glob("*.png"))}
    rows = []
    for name, path in baseline.items():
        if name not in current:
            rows.append({"name": name, "status": "missing"})
            continue
        rows.append(compare_pair(path, current[name], tolerance))
    for name in current:
        if name not in baseline:
            rows.append({"name": name, "status": "new"})
    return {
        "baseline": str(baseline_dir),
        "current": str(current_dir),
        "profile": profile_status(baseline_dir, current_dir),
        "rows": rows,
    }


def self_test() -> int:
    """اثبات کارکرد: تصویر یکسان ⇒ ۰٪، یک پیکسل تغییر ⇒ >۰."""
    from PIL import ImageDraw

    with tempfile.TemporaryDirectory() as tmp:
        base = Path(tmp) / "base"
        cur = Path(tmp) / "cur"
        base.mkdir()
        cur.mkdir()

        def draw(path: Path, offset: int) -> None:
            img = Image.new("RGB", (64, 64), (11, 15, 20))
            ImageDraw.Draw(img).rectangle([4 + offset, 4, 24 + offset, 24], fill=(0, 184, 106))
            img.save(path)

        draw(base / "a.png", 0)
        draw(cur / "a.png", 0)   # یکسان
        draw(base / "b.png", 0)
        draw(cur / "b.png", 1)   # یک پیکسل جابه‌جا
        (base / "c.png").write_bytes((base / "a.png").read_bytes())  # در current نیست

        report = run(base, cur, tolerance=0)
        by_name = {row["name"]: row for row in report["rows"]}

        checks = [
            ("a.png برابر است", by_name["a.png"]["status"] == "identical"),
            ("b.png تغییر دیده شد", by_name["b.png"]["status"] == "changed"),
            ("b.png درصد > 0", float(by_name["b.png"]["changed_percent"]) > 0),  # type: ignore[arg-type]
            ("c.png غایب گزارش شد", by_name["c.png"]["status"] == "missing"),
        ]
        ok = True
        for title, passed in checks:
            print(f"  {'✅' if passed else '❌'} {title}")
            ok = ok and passed
        # پروفایل: یکسان ⇒ pinned · متفاوت ⇒ mismatch · بدون فایل ⇒ unpinned
        def write_profile(directory: Path, payload: dict | None) -> None:
            if payload is not None:
                (directory / "profile.json").write_text(json.dumps({"profile": payload}), encoding="utf-8")

        pinned = {"schema": 1, "name": "p", "desktop": {"width": 1440, "height": 900, "dpr": 2, "mobile": False}}
        write_profile(base, pinned)
        write_profile(cur, pinned)
        prof_checks = [
            ("پروفایل یکسان ⇒ pinned", profile_status(base, cur)["status"] == "pinned"),
        ]
        write_profile(cur, {**pinned, "desktop": {"width": 390, "height": 844, "dpr": 2, "mobile": True}})
        prof_checks.append(("پروفایل متفاوت ⇒ mismatch", profile_status(base, cur)["status"] == "mismatch"))
        (cur / "profile.json").unlink()
        prof_checks.append(("بدون profile.json ⇒ unpinned", profile_status(base, cur)["status"] == "unpinned"))
        for title, passed in prof_checks:
            print(f"  {'✅' if passed else '❌'} {title}")
            ok = ok and passed
        print("self-test:", "OK" if ok else "FAILED")
        return 0 if ok else 1


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="مقایسهٔ بصری baseline و اسکرین‌شات جاری")
    parser.add_argument("--baseline", type=Path)
    parser.add_argument("--current", type=Path)
    parser.add_argument("--tolerance", type=int, default=8, help="تلورانس هر کانال ۰–۲۵۵")
    parser.add_argument("--max-changed", type=float, default=0.0, help="سقف درصد تغییر مجاز")
    parser.add_argument("--json", action="store_true")
    parser.add_argument("--self-test", action="store_true")
    parser.add_argument("--allow-unpinned", action="store_true",
                        help="مقایسهٔ baseline بدون profile.json را مجاز کن (فقط بازرسی دستی)")
    args = parser.parse_args(argv)

    if args.self_test:
        return self_test()
    if not args.baseline or not args.current:
        parser.error("--baseline و --current لازم است (یا --self-test)")

    report = run(args.baseline, args.current, args.tolerance)
    profile = report["profile"]
    blocked = profile["status"] in {"mismatch", "unpinned"} and not args.allow_unpinned
    if blocked:
        print(
            f"❌ مقایسه انجام نشد — {profile['status']}: {profile['detail']}\n"
            "   baseline و جاری باید با یک پروفایل پین‌شده گرفته شوند "
            "(scripts/dev/sandbox/shoot_screens.py → profile.json).\n"
            "   برای بازرسی دستیِ یک baseline تاریخی: --allow-unpinned",
            file=sys.stderr,
        )
        return 2
    if profile["status"] != "pinned":
        print(f"⚠ پروفایل پین‌شده نیست ({profile['status']}: {profile['detail']}) — نتیجهٔ زیر فقط بازرسی است.")
    regressions = [
        row
        for row in report["rows"]
        if row["status"] in {"changed", "missing", "size-mismatch"}
        and float(row.get("changed_percent", 100)) > args.max_changed
    ]
    if args.json:
        print(json.dumps({**report, "regressions": len(regressions)}, ensure_ascii=False, indent=2))
    else:
        print(f"screens_diff · {report['baseline']} ↔ {report['current']}")
        for row in report["rows"]:
            mark = "✅" if row["status"] == "identical" else "⚠"
            extra = f"{row['changed_percent']}%" if "changed_percent" in row else ""
            print(f"  {mark} {row['name']:<34} {row['status']:<14} {extra}")
        print(f"\nرگرسیون: {len(regressions)} (سقف {args.max_changed}%)")
    return 0 if not regressions else 1


if __name__ == "__main__":
    raise SystemExit(main())
