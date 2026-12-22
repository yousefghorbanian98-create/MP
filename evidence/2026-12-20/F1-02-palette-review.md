# F1-02 — بازبینی پالت (Review)

> **وضعیت:** انجام شد — فقط بازبینی و یافته؛ هیچ کد/توکن/صفحه تغییر نکرد.
> **منابع بازبینی:** `docs/skills/uiux/brand/references/visual-identity.md`،
> `docs/skills/uiux/brand/references/color-palette-management.md`،
> `docs/skills/uiux/design-system/SKILL.md`، `docs/skills/taste/skills/taste-skill/SKILL.md`،
> `mp-app/studio/DESIGN.md`، `mp-app/shared/design-tokens.json` (v1.2.0).
> **شاهد:** `python3 scripts/quality/contrast_audit.py` = 0 شکست از 15؛
> `python3 scripts/quality/slop_scan.py`؛ `npm test` design-tokens 17/17؛
> `rawPaletteGate` 83/83.

## ۱. خلاصه

پالت تازه (گرافیت `#070B0A` + زمرد `#10B981` + طلا `#F5C451` + متن `#F2F7F4`) از
نظر کنتراست، هم‌خوانی معنایی و هم‌راستایی با توکن‌ها **سالم** است. هیچ شکست
کنتراستی یافت نشد. بدهی‌های باقی‌مانده عمدتاً **تاریخی** (۸۳ کلاس خام
Tailwind، ۴۱ hex درون‌خطی) و **طراحی دومِ پوسته** (کاربر عادی روشن در برابر
کارکنان تیره) هستند، نه نقص پالت.

## ۲. یافته‌های مثبت (تأییدشده)

| # | یافته | شاهد |
|---|---|---|
| P-1 | همهٔ جفت‌های متن/پس‌زمینه AA را پاس می‌کنند (ink 18.27، textSecondary 7.00، inkOnPrimary 7.55). | contrast_audit 15/15 |
| P-2 | مرز کنترل (strokeStrong) 3.36–3.40 ≥ 3.0 (WCAG 1.4.11). | contrast_audit |
| P-3 | مرز تزئینی (strokeSubtle) 1.33–1.38 به‌درستی «تزئینی» علامت‌گذاری شده (بدون الزام). | contrast_audit |
| P-4 | کپی‌های دستی رنگ پس‌زمینه (index.html، manifest، electron، colors.xml، pubspec) با توکن یکی‌اند. | palette drift test 5/5 |
| P-5 | توکن‌های Flutter بازتولید شدند و `--check` سبز است. | gen_flutter_theme --check |
| P-6 | هیچ کلاس خام `emerald-*` باقی نمانده (T-27 مهاجرت کامل). | rawPaletteGate |
| P-7 | نام‌گذاری معنایی کامل است (primary/primaryDark/primaryLight/accent/danger/warning/info/success×4). | design-tokens.json |
| P-8 | `inkOnPrimary` (`#04120C`) روی primary (`#10B981`) کنتراست 7.55 دارد — متن روی اکشن اصلی خوانا. | محاسبه |
| P-9 | accent طلایی (`#F5C451`) روی پس‌زمینه 12.15 و روی سطح 11.44 — برای تأکید مناسب. | contrast_audit |

## ۳. یافته‌های باز (Findings)

### F-1 — بدهی کلاس خام Tailwind در سقف ۸۳ (G54)
- **وضعیت:** ۸۳ کلاس خام در `src/` (amber ۳۶، rose ۳۰، red ۱۰، sky ۲، green ۲، pink ۱).
- **فایل‌های بزرگ:** `pages/Analytics.tsx` (۷)، `components/VolumePanel.tsx` (۶)، `components/SegmentalPanel.tsx` (۶).
- **ریسک:** رنگ برند بی‌صدا دو‌تکه می‌شود؛ گیت G54 فقط بالا رفتن را می‌گیرد.
- **پیشنهاد:** در F1-03/F4 مهاجرت تدریجی به توکن‌های `warning`/`danger`/`info`/`success`؛ هر PR سقف را پایین بیاورد. تبدیل `amber-*` → `warning` و `rose-*`/`red-*` → `danger`.

### F-2 — ۴۱ hex درون‌خطی در ۴ فایل (slop_scan)
- **فایل‌ها:** `pages/Login.tsx` (۲۴)، `App.tsx` (۱۲)، `components/MemberSecurity.tsx` (۲)، `lib/antdShim.tsx` (۳).
- **Login.tsx:** رنگ‌های قدیمی (`#14141a`, `#67676f`, `#f5f1ff`, `#b9b2cc`, `#fff3d1`, `#fde8ef`, `#a30f3a`) — پوستهٔ روشنِ عضو.
- **App.tsx:** گرادیان آواتار `#efe9fe → #dbeafe` و متن `#7c3aed` (بنفش قدیمی) — با پالت تازه نمی‌خواند.
- **ریسک:** ظاهر member shell با پالت تازه ناهماهنگ است؛ گیت rawPaletteGate این‌ها را نمی‌سنجد (فقط کلاس‌های Tailwind).
- **پیشنهاد:** یا (الف) این رنگ‌ها به توکن‌ها/کلاس‌های semantic نگاشت شوند، یا (ب) به‌عنوان «پوستهٔ روشنِ عضو» در `DESIGN.md` §۹ مستند و از slop_scan مستثنی شوند. نیازمند تصمیم مالک (D-6 ظاهر).

### F-3 — دو پوستهٔ بصری (staff تیره vs member روشن)
- **وضعیت:** `StaffShell` از توکن‌های تیره (`#070B0A`) استفاده می‌کند؛ `.mp-app` (member) پوستهٔ روشن با overrideهای `liquid-glass.css` دارد.
- **ریسک:** توکن‌ها dark-first هستند؛ member shell به overrideهای دستی وابسته است.
- **پیشنهاد:** در F3 (پوسته و ناوبری) مستندسازی صریح: کدام توکن در کدام پوسته معتبر است. بدون تغییر بصری.

### F-4 — رنگ‌های معنایی اشباع (neon-ish)
- `danger #FF6B9D` (صورتی)، `warning #FFC857` (کهربایی)، `info #4DE8FF` (فیروزه‌ای بسیار روشن).
- Taste skill می‌گوید از neon و بنفش preset پرهیز شود. این‌ها کنتراست بالا دارند ولی ممکن است «کلاس جهانی» نباشند.
- **پیشنهاد:** فقط اگر مالک بخواهد؛ در غیر این صورت حفظ (WC-001). تغییر نیازمند تصمیم.

### F-5 — هم‌پوشانی success با primary
- `success #34D399` = `primaryLight`؛ `successDeep #10B981` = `primary`.
- **ریسک:** در UI، موفقیت و اکشن اصلی از نظر رنگ غیرقابل‌تشخیص‌اند.
- **پیشنهاد:** بررسی در F4 (صفحات) که آیا این هم‌پوشانی باعث ابهام می‌شود. اگر بله، یک سبز متمایز برای success (مثلاً `#22C55E`) پیشنهاد شود — نیازمند تصمیم.

### F-6 — ناهم‌خوانی motion.slow (۴۵۰ms) با T3 (۳۴۰ms)
- مستند در `DESIGN.md` §۵ (T-33) و `_motion_tiers`. گیت G52 سقف `DURATION.page ≤ 0.4s` را نگه می‌دارد.
- **پیشنهاد:** هم‌سان‌سازی نیازمند تغییر گیت و تصمیم جداست (قبلاً در Wave 4.4 ثبت شده). در F1 تغییر نده.

### F-7 — توکن `easeIn` در حالی که R-2 ease-in روی UI را ممنوع می‌کند
- توکن `motion.easing.easeIn` موجود است ولی قاعده R-2 می‌گوید ease-in روی UI ممنوع (فقط خروج).
- **پیشنهاد:** مستندسازی در `DESIGN.md` که `easeIn` فقط برای خروج (exit) استفاده می‌شود، نه ورود. بدون حذف توکن (Flutter/i18n نیاز دارد).

### F-8 — rawPaletteGate سقف ۸۳ بدون کاهش
- گیت فقط «بالا نرفتن» را می‌گیرد؛ کاهش داوطلبانه انجام نشده.
- **پیشنهاد:** F1-04 (Simplify) یا F4 صفحات، سقف را به ~۶۰ پایین بیاورد.

## ۴. پیشنهادهای اولویت‌بندی‌شده

| اولویت | یافته | اقدام پیشنهادی | فاز |
|---|---|---|---|
| بالا | F-2 (hex درون‌خطی Login/App) | نگاشت به توکن یا مستندسازی پوستهٔ روشن | F1-03 / F3 |
| بالا | F-1 (۸۳ کلاس خام) | مهاجرت تدریجی amber/rose/red → توکن | F1-04 / F4 |
| متوسط | F-3 (دو پوسته) | مستندسازی در DESIGN.md §۹ | F3 |
| متوسط | F-7 (easeIn) | یک خط مستند در DESIGN.md §۵ | F1-05 |
| پایین | F-4 (رنگ‌های اشباع) | فقط با تصمیم مالک | — |
| پایین | F-5 (success=primary) | بررسی در F4 | F4 |
| پایین | F-6 (motion.slow) | نیازمند تغییر گیت | — |
| پایین | F-8 (سقف ۸۳) | کاهش داوطلبانه | F1-04 |

## ۵. چه چیزی بررسی نشد

- رنگ‌های واقعی در مرورگر (اسکرین‌شات/baseline) — در این محیط Chrome/Lighthouse نیست.
- پالت در اپ Flutter (gen_flutter_theme --check سبز است ولی رندر واقعی دیده نشد).
- brand ratio (۶۰/۲۰/۵) اندازه‌گیری نشد — نیازمند audit بصری.
- rawPaletteGate فقط کلاس‌های Tailwind را می‌سنجد؛ hex درون‌خطی خارج از آن است.

## ۶. نتیجه

پالت تازه برای «کلاس جهانی» **تأیید می‌شود** (WC-001). هیچ تغییری در این
میکرو-لوپ انجام نشد. یافته‌های بالا به F1-03 (Debug & Reheal) و F1-04
(Simplify) و فازهای بعدی منتقل می‌شوند. هیچ یافته‌ای blocker نیست.
