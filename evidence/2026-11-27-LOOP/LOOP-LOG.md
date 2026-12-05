# LOOP LOG — اجرای بستهٔ handoff تا انتها (۲۰۲۶-۱۱-۲۷)

> این فایل گزارش **هر چیزی است که واقعاً اجرا شد**، با عدد قبل و بعد. هیچ آیتمی DONE
> نوشته نشده مگر خروجی‌اش در همین پوشه باشد. `RELEASE` همچنان **NO-GO**؛ هیچ merge‌ای
> انجام نشد؛ هیچ گیت رسمی (`G1…G49`) اضافه یا ضعیف نشد و هیچ میوتیشن رسمی (`M###`)
> نام‌گذاری نشد (شماره‌گذاری فقط با نام مالک است).

## ۱) خلاصهٔ عددی

| سنجه | قبل از این دور | بعد از این دور | فرمان |
|---|---|---|---|
| تست‌های Studio (pass) | 560 | **581** | `npx vitest run` |
| فایل تست | 89 | 92 (۴ skip) | همان |
| رنگ شش‌رقمی درون‌خطی (محصول) | 24 | **0** | `python3 scripts/quality/slop_scan.py` |
| ایموجی به‌جای آیکون | 12 | **0** | همان |
| پرش سطح عنوان | 1 (`Members h2→h4`) | **0** | همان |
| کنترل خام HTML | 22 | 22 (بدهیِ پذیرفته‌شده با سقف — TODO §۱۱-۲) | همان |
| استایل درون‌خطی | 14 | **7** (ثابت ۰ · داده‌محور ۷) | همان |
| شکست کنتراست توکن‌ها | 2 از 13 | **0 از 15** | `python3 scripts/quality/contrast_audit.py` |
| چرخهٔ import | 0 | 0 | `python3 scripts/quality/import_cycles.py` |
| هدر CSP | ندارد | nginx + Electron (یک رشته) | `tests/csp.test.ts` |
| `ErrorBoundary` در درخت | ندارد | ریشهٔ اپ | `tests/errorBoundary.test.tsx` |

باندل (سنجیده در همان بیلد): `vendor-antd 949.68 kB` (gzip 299.30) · `vendor-charts 396.63`
· `index 283.67` · `vendor-motion 115.26` · `vendor-dates 77.48` · `css 37.07`.

## ۲) کارهای انجام‌شده، یکی‌یکی

| ID | اقدام | فایل‌ها | اثبات |
|---|---|---|---|
| **T-01** | نصب `axe-core@4.14.1` و ساخت سنجهٔ ratchet | `tests/a11yAxe.inventory.test.tsx`, `tests/a11yAxeBaseline.json`, `package.json` | تست «تستِ تست» (DOM عمداً خراب ⇒ ۳ نقض پیدا شد) + baseline فعلی `total=0` |
| **T-02** | ابزار اسلپ‌اسکن (۵ کلاس، کامنت‌آگاه، نمونه‌ها خارج) | `scripts/quality/slop_scan.py` | [QUALITY-TOOLS-OUTPUT](QUALITY-TOOLS-OUTPUT.txt) |
| **T-03** | CSP واقعی: ماژول مشترک + Electron + nginx | `electron/csp.cjs`, `electron/main.cjs`, `nginx.conf`, `tests/csp.test.ts` | ۵ تست؛ برابری رشتهٔ nginx و ماژول با میوتیشن `CSP-1` اثبات شد |
| **T-04** | `ErrorBoundary` در ریشهٔ اپ | `src/components/ErrorBoundary.tsx`, `src/main.tsx`, `tests/errorBoundary.test.tsx` | ۵ تست، میوتیشن `EB-1`؛ اتصال در `main.tsx` هم تست دارد |
| **T-05** | ۱۲ ایموجی + ۳ کاراکتر آیکون ⇒ SVG | `Sidebar`, `Members`, `Finance`, `Nutrition`, `Programs`, `AdaptiveNutritionPanel`, `CheckIn`, `App` | `slop_scan` ایموجی = ۰ |
| **T-06** | رفع پرش `h2 → h4` در Members | `src/pages/Members.tsx` | `slop_scan` پرش = ۰ (و تست موجود `headings never skip a level` سبز) |
| **T-08** | گیت Q11 کامنت‌آگاه شد (بدون تغییر عدد بودجه) | `tests/uiLibraryGate.test.ts`, `tests/helpers/scanText.ts` | تست تازه + میوتیشن `Q11-1`؛ بودجه دست‌نخورده |
| **T-09** | سنجش ادعای `getJson<T>` | — | [AUDITS §۱](AUDITS.md) — ۵۲ نقطه، `as T` بدون اعتبارسنجی |
| **T-10** | سنجش ارقام فارسی | — | [AUDITS §۲](AUDITS.md) — ۳۵ نقطهٔ نمایش، ۰ نقطهٔ نرمال‌سازی ورودی |
| **T-12** | کنتراست توکن‌ها + توکن `borderStrong` | `design-tokens.json`, `tailwind.config.js`, `designTokens.ts`, `design-tokens.test.ts`, `contrast_audit.py` | ۰ شکست از ۱۵؛ مرز کنترل ۳٫۳۱ و ۳٫۲۲ روی bg/surface |
| **T-13** | همان (مرز آلفادار) | — | با T-12 ادغام شد؛ مرز تزئینی «بدون الزام» علامت خورد، مرز کنترل ≥۳:۱ |
| **T-14** | گزارش عددی کیفیت داخل `status.sh` | `scripts/dev/sandbox/status.sh` | خروجی در همان فایل شاهد |
| **T-15** | سه تلهٔ قابل‌اعمال در master doc | `docs/MuscleParadise/MASTER-HANDOFF.md` (§۸-الف) | `docs_gate` سبز |
| **T-16** | سه قانون فرایندی تازه | همان (§۸، بندهای ۷–۹) | FETCH-ALL، دو-چرخه-سند، اثبات-قرمز-شدن |
| **T-17** | جدول ۱۹ قاعدهٔ `R-0…R-18` با وضعیت اجرا | `docs/skills/README.md` | جدول با ۱۹ ردیف |
| **T-19** | سنجش چرخهٔ import | `scripts/quality/import_cycles.py` | صفر چرخه ⇒ افزودن وابستگی توجیه ندارد |
| **T-20** | ابزار مقایسهٔ بصری + self-test | `scripts/quality/screens_diff.py` | self-test: تصویر یکسان ۰٪، یک پیکسل تغییر دیده شد، غایب گزارش شد |

## ۳) باگ واقعی که در همین دور پیدا شد

`src/components/ScheduleTimeline.tsx` پاسخ `GET /classes` را بدون بررسی
`as ClassRow[]` می‌گرفت. با پاسخ غیرآرایه، `rows.length` تعریف‌نشده بود و
`undefined.toLocaleString` کل درخت React را می‌انداخت — **بدون ErrorBoundary یعنی
صفحهٔ سفید**. این همان کلاس باگی است که بستهٔ v1 با نام `CRASH-2` توصیف کرده بود.

- رفع: نگهبان `Array.isArray` + پیام فارسی (`پاسخ کلاس‌ها قالب درست ندارد`).
- قفل: `tests/scheduleTimelineContract.test.tsx` (۲ تست) با میوتیشن `ST-1`.

## ۴) اثبات اینکه تست‌ها واقعاً قرمز می‌شوند

`python3 scripts/quality/prove_mutations.py` — ۶ میوتیشن، همه با `assert after != before`:

| کلید | میوتیشن | نتیجه |
|---|---|---|
| EB-1 | `getDerivedStateFromError` ⇒ `null` | قرمز ⇐ سبز پس از بازگردانی |
| CSP-1 | رشتهٔ nginx با `https://evil.example` | قرمز ⇐ سبز |
| AXE-1 | یک ردیف جعلی در baseline | قرمز ⇐ سبز |
| ST-1 | حذف نگهبان `Array.isArray` | قرمز ⇐ سبز |
| Q11-1 | `<select>` واقعی به `src` | قرمز ⇐ سبز |
| MOTION-1 | فایل تازه با import مستقیم framer-motion | قرمز ⇐ سبز |

خروجی کامل: [MUTATION-PROOFS.txt](MUTATION-PROOFS.txt).

## ۵) آنچه انجام **نشد** و چرا (صادقانه)

| ID | دلیل | وضعیت |
|---|---|---|
| T-07 | تغییر سطح‌های `glass-card` (۳۷ فایل) ظاهر محصول را عوض می‌کند | **BLOCKED** روی `D-6` (تصمیم مالک) |
| T-11 | `rollup-plugin-visualizer` ارزش افزوده ندارد: `vite build` همین حالا اندازهٔ هر chunk را چاپ می‌کند و در همین فایل ثبت شد | **WONTFIX** با دلیل |
| T-18 | `stylelint` یک وابستگی تازه و یک گیت تازه است | **BLOCKED** روی `D-1` |
| T-21 | گیت reduced-motion به‌عنوان تست **انجام شد** (`tests/motionRespect.test.ts`، ۴ تست)؛ تبدیلش به گیت رسمی `G##` نیاز به نام مالک دارد | **DONE (تست)** / گیت رسمی BLOCKED |
| T-22 | تبدیل axe به گیت با آستانه | **BLOCKED** روی `D-1` |
| T-23 | `style-dictionary` → `theme.dart` | **BLOCKED** روی `D-3` |
| T-24 | `sloplint` (nutlope/hallmark) — ابزار شخص ثالث | **BLOCKED** روی `D-4`؛ جایگزینش `slop_scan.py` نوشته و اجرا شد |
| T-25 | `@tailwindcss/container-queries` | **DEFER** روی `D-5` |

## ۶) گیت‌ها و CI

- `G1…G49` بدون تغییر؛ هیچ گیت تازه‌ای اضافه نشد.
- `G3` در `GATES-INDEX` عدد «۵ تست» داشت و فایلش الان ۶ تست دارد ⇒ عدد از منبع اصلاح شد
  (همان قاعدهٔ «عدد دستی = باگ»). تست `gateIndexGate` این را دوطرفه می‌سنجد.
- `privacyNoSecretLoggingGate` (G28) یک بار قرمز شد چون `ErrorBoundary` از `console.error`
  استفاده می‌کرد؛ گیت **ضعیف نشد**، کد اصلاح شد (گزارش فقط از راه `onError`).
- `python3 scripts/docs_gate.py`: سبز (۴۶ فایل، ۶۶۶ لینک).

## ۷) اتفاقِ CI: گیتلکس تستِ من را گرفت (و درست می‌گفت)

در اولین push این دور، jobهای `secret-scan` و `staging` قرمز شدند. علت (از annotation
check-run، چون لاگ در این محیط قابل‌دانلود نیست):

```text
mp-app/studio/tests/scheduleTimelineContract.test.tsx:26
Potential secret match (generic-api-key); value withheld; commit 0b41b47.
```

خط ۲۶ یک رشتهٔ شبه‌توکن در `localStorage.setItem` بود. **گیت ضعیف نشد و به
`.gitleaksignore` هم اضافه نشد**؛ خودِ رشته حذف شد چون این تست به توکن نیازی ندارد
(قرارداد پاسخ مستقل از احراز هویت آزموده می‌شود).

درس تازه برای [MASTER-HANDOFF](../../docs/MuscleParadise/MASTER-HANDOFF.md): تستی که
«شبیه توکن» است را گیتلکس می‌گیرد؛ راه درست، حذف رشته است نه استثنا.

## ۸) تأیید بصری (اجرای واقعی)

اسکرین‌شات تازه با استک اجراشده گرفته شد و با baseline مقایسه شد:
[SCREENS-AFTER](SCREENS-AFTER.md). صفحه‌های کادری ۰٫۴۴٪–۳٫۳۱٪ تغییر (همان تغییر عمدی
آیکون و مرز)، صفحهٔ ورود ۰٪، صفحه‌های عضو size-mismatch به‌خاطر viewport.

## ۹) `T-03` باقی‌مانده + `D-4` بسته شد (پروفایل پین‌شده)

**`/sw.js` هرگز از کش HTTP نمی‌آید.** سرویس‌ورکر تنها فایلی است که خودش را
به‌روز می‌کند؛ اگر از کش بیاید، shell کهنه تا ابد سرو می‌شود و دکمهٔ «به‌روزرسانی»
هم نمی‌آید. `location = /sw.js` با `Cache-Control: no-store` اضافه شد، و چون
`add_header` در nginx ارثی نیست، CSP همان‌جا تکرار شد — با تستی که **همهٔ**
وقوع‌ها را با رشتهٔ `electron/csp.cjs` مقایسه می‌کند (تکرار بدون تست = drift).
میوتیشن دستی: حذف `no-store` ⇒ تست قرمز، برگرداندن ⇒ ۷/۷ سبز.

**`screens_diff` از «همیشه قرمز» به «ابزار شاهد» تبدیل شد.** ریشهٔ ۱۸ رگرسیون
کاذب، پروفایل ناپین بود (عرض/DPR/`mobile`). حالا `shoot_screens.py` یک
`PROFILE` تک‌منبع دارد و کنار عکس‌ها `profile.json` می‌نویسد؛ `screens_diff`
مقایسهٔ دو پروفایل متفاوت را با کد ۲ رد می‌کند.

شاهد تکرارپذیری (دو اجرای متوالی، همان استک): **۱۳ از ۱۷ عکس بیت‌به‌بیت یکسان**،
چهار عکس ۰٫۰۰۳۸٪–۰٫۳۵۳۴٪ (نمودار/زمان زنده) ⇒ **کف نویز ≈۰٫۳۵٪**.
آستانهٔ پیشنهادی برای هر گیت آیندهٔ بصری: `--tolerance 8 --max-changed 0.5`.
جزئیات: [SCREENS-PROFILE](SCREENS-PROFILE.md) · baseline: `evidence/screens-baseline/`
(`evidence/2026-11-30/screens/` برای diff بازنشسته شد — `profile.json` ندارد).

## ۱۰) دو بدهی دور قبل، این دور تصمیم گرفتند

- **استایل درون‌خطی ۸ ⇒ ۷**: `slop_scan` حالا `static` را از `dynamic` جدا می‌کند
  (با شمارش آکولاد، نه regex؛ `--self-test` با ۶ نمونه). تنها مورد ثابت
  (`Settings` سوییچ: `right: 4|34`) با کلاس `right-1`/`right-[34px]` عوض شد ⇒
  **ثابت = ۰**، «۷ داده‌محور» اجتناب‌ناپذیر است (عرض درصدی/گرادیان از شناسه).
- **کنترل خام ۲۲**: بدهیِ پذیرفته‌شده با سقف (`tests/uiControlBudget.json`)، نه
  فراموش‌شده. هر ۲۲ ورودی بومی به‌خاطر `inputMode`/`autocomplete="one-time-code"`/
  `dir="ltr"` است؛ تبدیل به antd تغییر ظاهر محصول است و به `D-6` گره می‌خورد.
  جدول کامل در [TODO §۱۱](../../docs/MuscleParadise/TODO-HANDOFF-DELTA-2026-11-27.md).
