#!/usr/bin/env python3
"""prove_mutations — اثبات اینکه تست‌های تازه واقعاً می‌توانند قرمز شوند.

قاعدهٔ پروژه: «هر تست تازه باید یک بار با تغییر عمدی در کد قرمز شود، وگرنه
معلوم نیست چیزی را قفل می‌کند یا همیشه سبز است.»

این اسکریپت برای هر مورد:
  ۱. فایل را در حافظه نگه می‌دارد و مطمئن می‌شود متن تغییر کرده (`after != before`)
  ۲. تست مربوط را اجرا می‌کند و **انتظار شکست** دارد
  ۳. فایل را برمی‌گرداند و دوباره اجرا می‌کند و **انتظار سبزی** دارد

هیچ میوتیشن رسمی (`M###`) اینجا ثبت نمی‌شود؛ شمارهٔ میوتیشن فقط با نام مالک
داده می‌شود. خروجی در evidence ذخیره می‌شود.
"""

from __future__ import annotations

import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path

STUDIO = Path(__file__).resolve().parents[2] / "mp-app" / "studio"


@dataclass
class Case:
    key: str
    title: str
    relative: str
    before: str
    after: str
    test: str


CASES = [
    Case(
        "EB-1",
        "مرز خطا: getDerivedStateFromError خالی شود ⇒ UI جایگزین هرگز نمی‌آید",
        "src/components/ErrorBoundary.tsx",
        "return { error };",
        "return { error: null };",
        "tests/errorBoundary.test.tsx",
    ),
    Case(
        "M114",
        "G50 CSP: مبدأ بیگانه به script-src اضافه شود ⇒ دروازهٔ امنیت محتوا قرمز شود",
        "nginx.conf",
        "script-src 'self';",
        "script-src 'self' https://evil.example;",
        "tests/contentSecurityGate.test.ts",
    ),
    Case(
        "M115",
        "G51 ratchet دسترس‌پذیری: یک ردیف دروغ به baseline ⇒ دروازه قرمز شود",
        "tests/a11yAxeBaseline.json",
        '"rules": {}',
        '"rules": { "image-alt": 1 }',
        "tests/a11yRatchetGate.test.tsx",
    ),
    Case(
        "ST-1",
        "ScheduleTimeline: نگهبان Array.isArray حذف شود ⇒ تست قرارداد قرمز شود",
        "src/components/ScheduleTimeline.tsx",
        'if (!Array.isArray(payload)) throw new Error("پاسخ کلاس‌ها قالب درست ندارد");',
        "",
        "tests/scheduleTimelineContract.test.tsx",
    ),
    Case(
        "Q11-1",
        "Q11: یک <select> واقعی به src اضافه شود ⇒ بودجه رد شود",
        "src/components/KpiCard.tsx",
        "export function KpiCard(",
        "const __mutation = <select aria-label=\"x\" />;\nexport function KpiCard(",
        "tests/uiLibraryGate.test.ts",
    ),
    Case(
        "M116",
        "G52 کاهش حرکت: فایل تازه framer-motion را بدون پریست import کند ⇒ دروازه قرمز شود",
        "src/components/__motion_mutation.tsx",
        "",  # فایل تازه
        'import { motion } from "framer-motion";\nexport const M = () => <motion.div />;\n',
        "tests/motionRespectGate.test.ts",
    ),
    Case(
        "M117",
        "G53 baseline بصری: عرض دسکتاپ در اسکریپت عکس‌گیری عوض شود ⇒ دروازه قرمز شود",
        "../../scripts/dev/sandbox/shoot_screens.py",
        '"width": 1440, "height": 900, "dpr": 2, "mobile": False',
        '"width": 1280, "height": 900, "dpr": 2, "mobile": False',
        "tests/visualBaselineGate.test.ts",
    ),
    Case(
        "M118",
        "هم‌رنگی پالت: theme-color در index.html از توکن جدا شود ⇒ دروازهٔ رانش پالت قرمز شود",
        "index.html",
        'content="#070B0A"',
        'content="#0B0F14"',
        "tests/design-tokens.test.ts",
    ),
    Case(
        "M119",
        "سقف رنگ خام: یک کلاس emerald به بنر برگردد ⇒ دروازهٔ G54 قرمز شود",
        "src/components/UpdateBanner.tsx",
        "border border-primary/30",
        "border border-emerald-500/30",
        "tests/rawPaletteGate.test.ts",
    ),
    Case(
        "M120",
        "سرریز موبایل: flex-wrap از نوار اعضا برداشته شود ⇒ G53 قرمز شود",
        "src/App.tsx",
        'className="mp-scrollbar-none -mx-1 flex flex-nowrap gap-1 overflow-x-auto lg:mx-0 lg:flex-wrap lg:overflow-visible"',
        'className="mp-scrollbar-none -mx-1 flex flex-nowrap gap-1 overflow-x-auto lg:mx-0 lg:overflow-visible"',
        "tests/visualBaselineGate.test.ts",
    ),
    Case(
        "M121",
        "G55 نقشهٔ دانش: یک عدد در سند دست‌کاری شود ⇒ دروازهٔ کهنگی قرمز شود",
        "../../docs/MuscleParadise/KNOWLEDGE-MAP.fa.md",
        "**۱۸ صفحهٔ استودیو**",
        "**۱۹ صفحهٔ استودیو**",
        "tests/knowledgeMapGate.test.ts",
    ),
]


def run_test(test: str) -> tuple[int, str]:
    proc = subprocess.run(
        ["npx", "vitest", "run", test],
        cwd=STUDIO,
        capture_output=True,
        text=True,
        timeout=600,
    )
    tail = "\n".join((proc.stdout + proc.stderr).strip().splitlines()[-4:])
    return proc.returncode, tail


def main() -> int:
    failures: list[str] = []
    print(f"prove_mutations · {len(CASES)} مورد · {STUDIO}")
    for case in CASES:
        target = STUDIO / case.relative
        created = not target.exists()
        original = "" if created else target.read_text(encoding="utf-8")

        if created:
            mutated = case.after
        else:
            if case.before not in original:
                print(f"❌ {case.key}: متن مرجع پیدا نشد — {case.before[:50]!r}")
                failures.append(case.key)
                continue
            mutated = original.replace(case.before, case.after, 1)

        if mutated == original:
            print(f"❌ {case.key}: میوتیشن متن را تغییر نداد")
            failures.append(case.key)
            continue

        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(mutated, encoding="utf-8")
        red_code, red_tail = run_test(case.test)

        if created:
            target.unlink()
        else:
            target.write_text(original, encoding="utf-8")
        green_code, green_tail = run_test(case.test)

        ok = red_code != 0 and green_code == 0
        mark = "✅" if ok else "❌"
        print(f"\n{mark} {case.key} — {case.title}")
        print(f"   با میوتیشن: exit={red_code}  |  پس از بازگردانی: exit={green_code}")
        print(f"   آخرین خط: {red_tail.splitlines()[-1] if red_tail else '—'}")
        if not ok:
            failures.append(case.key)
            print(f"   green-tail: {green_tail.splitlines()[-1] if green_tail else '—'}")

    print("\n" + ("همهٔ میوتیشن‌ها رفتار مورد انتظار را نشان دادند." if not failures else f"شکست: {failures}"))
    return 0 if not failures else 1


if __name__ == "__main__":
    raise SystemExit(main())
