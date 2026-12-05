# بازبینی سه مخزن مهارت بیرونی و تصمیم نصب — ۲۰۲۶-۱۱-۲۷

> وضعیت: **اجراشده و push‌شده** (نصب متنی). چیزی در محصول، CI یا وابستگی‌ها تغییر نکرد. `RELEASE` همچنان **NO-GO**.
> اعداد این صفحه با `bash scripts/dev/sandbox/skills_inventory.sh` بازتولید می‌شوند؛ خروجی خام در [evidence/2026-11-27-SKILLS](../../evidence/2026-11-27-SKILLS/INVENTORY-OUTPUT.txt).

## ۰) معیار انتخاب (قبل از دیدن نتیجه)

| معیار | چرا |
|---|---|
| مجوز | باید MIT/Apache/BSD باشد و attribution در [NOTICE](../../NOTICE-THIRD-PARTY.md) بنشیند |
| اجراپذیری در همین sandbox | مهارتی که GPU/وزن مدل/کلید ابری می‌خواهد، برای MP «کد مرده» است |
| سازگاری با AGENTS.md | ECC و runtime پلاگین حذف شده‌اند؛ هیچ `.claude/` نباید برگردد |
| ارزش واقعی برای MP | باید به یکی از دغدغه‌های زندهٔ ما بخورد: انیمیشن/CLS، a11y، توکن، اندازهٔ باندل |
| هزینهٔ نگهداری | حجم در مخزن، تعداد اسکریپت، وابستگی transitive |

## ۱) `emilkowalski/skills` — **نصب شد** ✅

| | |
|---|---|
| ستاره/مجوز/حجم | 62,826 · MIT · ۱٬۰۵۷٬۶۸۲ بایت در ۴۳ blob (پوشهٔ `skills/`: ۳۳ فایل، ۳۹۸٬۰۸۲ بایت) |
| commit | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` |
| ساختار | `.claude-plugin/{plugin.json,marketplace.json}` + `skills/<name>/SKILL.md` (۲۱ مهارت) |

**محتوا، نه شعار.** نمونه از `skills/animate/SKILL.md`: «دو حالت شکست، و اولی بدتر است: ۱) انیمیت‌کردن چیزی که نباید انیمیت شود… ۲) انیمیت‌کردن درست با مواد اشتباه — `ease-in` روی ورود، `scale(0)`، keyframe روی توست». بعد قانون سخت می‌گذارد: «هیچ مقدار تقریبی؛ هر منحنی/مدت از توکن‌های خودِ کدبیس یا جدول‌های همین مهارت»، «reduced-motion و hover gating همراه خودِ انیمیشن تحویل می‌شوند، نه بعداً». این دقیقاً همان نظمی است که در `mp-app/studio/src/lib/motion.ts` داریم و در بازبینی‌ها گم می‌شد.

**نصب‌شده:** ۱۹ مهارت (کل `skills/`). **حذف‌شده:** `write-swift` (Swift/iOS؛ موبایل ما Flutter است)، `animate-expo` (React Native)، و فایل ناخواستهٔ `fix-layout-shift/Untitled` (۴۶ بایت).

**تنها اسکریپت:** `fix-layout-shift/scripts/shifts.cjs` — محلی و بدون شبکه.

## ۲) `nextlevelbuilder/ui-ux-pro-max-skill` — **نصب گزینشی** ⚠️→✅

| | |
|---|---|
| ستاره/مجوز/حجم | 158,879 · MIT · **۷۸۴ فایل · ۲۳٬۶۱۸٬۲۶۸ بایت** (بزرگ‌ترین سطح از سه مخزن) |
| commit | `81926e821c58e2fd2072db285ff21ae68c19d01f` |
| ساختار | ۷ مهارت زیر `.claude/skills/` + دو `marketplace.json` + ۶۷ اسکریپت `.cjs`/`.py` در کل درخت + CSV داده |

بزرگ‌ترین فایل‌ها: `phosphor-icons-upstream.json` (۸۲۴KB)، `google-fonts.csv` (۷۴۷KB)، `google-font-licenses.json` (۴۳۳KB) — یعنی حجم مخزن، **دادهٔ فونت و آیکون** است نه دانش طراحی.

**ریسک واقعی که پیدا شد:** مهارت `design` (۳۰۷KB) اسکریپت‌هایی دارد که به APIهای تصویری ابری وصل می‌شوند و کلید می‌خواهند:

```
GEMINI_API_KEY, ATLASCLOUD_API_KEY, MUAPI_API_KEY, UBERLLM_API_KEY
https://api.atlascloud.ai/api/v1 · https://api.uberllm.dev/v1 · https://api.muapi.ai/api/v1
```

نصب این‌ها یعنی یک «مهارت» می‌تواند کد/تصویر پروژه را به سرویس پولی بفرستد — مستقیم خلاف AGENTS.md. همچنین `design-system/scripts/fetch-background.py` تصویر را از Pexels scrape می‌کند (شبکه + مجوز نامشخص تصویر).

**نصب‌شده:** فقط `design-system` (معماری توکن سه‌لایه + سه اسکریپت محلی) و `brand` (قاعده + چهار اسکریپت محلی). صحت نحوی هر هفت `.cjs` با `node --check` تأیید شد.
**حذف‌شده:** `design`، `ui-styling` (۵.۷MB)، `ui-ux-pro-max` (۳.۸MB)، `banner-design`، `slides`، پنج اسکریپت اسلاید/پس‌زمینه، و کل `.claude*`/`.agents/`.

## ۳) `Flame-Code-VLM/Flame-Code-VLM` — **نصب نشد** ❌

| | |
|---|---|
| ستاره/مجوز/حجم | 563 · Apache-2.0 · ۲۷۷ فایل · ۱۱٬۱۶۰٬۹۳۷ بایت · Python/conda |
| commit | `02af2b33e5e1ace916a52899c5e6cce482fbab4b` (آخرین push: ۲۰۲۶-۰۲-۱۱) |
| ماهیت | چارچوب **پژوهشی** آموزش VLM: خط تولید داده با DeepSeek API، آموزش Siglip+Deepseek-Coder، ارزیاب pass@k روی مدل ۶.۷B |

سه دلیل مستقل برای رد: کلید ابری (کد فرانت پروژه به DeepSeek می‌رود)، GPU/وزن مدل (و `model_lock` هیچ وزنی را نمی‌پذیرد)، و ناسازگاری معماری (خروجی React عمومی؛ Studio ما antd+Tailwind+RTL و کلاینت Flutter). جزئیات در [NOT-INSTALLED](../skills/flame/NOT-INSTALLED.md).

## ۴) چرا `docs/skills/` و نه `.claude/skills/`

روش استاندارد این مخازن، کپی در `.claude/skills/` و نصب پلاگین است. سه دلیل که این کار را **نکردم**:

1. `AGENTS.md` و `NOTICE-THIRD-PARTY.md` می‌گویند ECC و runtime پلاگین از مخزن حذف شده و برنمی‌گردد. ساختن `.claude/` عملاً همان runtime را برمی‌گرداند.
2. `marketplace.json` مخازن، مهارت‌ها را به یک runtime بیرونی گره می‌زند؛ در این محیط runtime وجود ندارد و نصب نمی‌شود — نتیجه فقط یک پوشهٔ مرده و یک ادعای نادرست می‌ماند.
3. `docs/skills/` Git-tracked، قابل‌بازبینی، قابل‌لینک و بی‌خطر است؛ متن با `git diff` مرور می‌شود و هیچ اجرایی در CI ندارد.

## ۵) اثر بر مخزن

| قلم | مقدار |
|---|---|
| فایل‌های افزوده در `docs/skills/` | ۷۷ فایل · ۵۶۲٬۹۲۲ بایت |
| وابستگی جدید در `package.json` | **هیچ** |
| تغییر در CI | **هیچ** |
| ردیف تازه در NOTICE | ۲ (emil، uiux) + ۱ توضیح «بازبینی شد، نصب نشد» (Flame) |
| اسکریپت بازتولید | `scripts/dev/sandbox/skills_inventory.sh` |

## ۶) ریسک‌های باقی‌مانده

- **R-1:** محتوای مهارت‌ها می‌تواند با گذشت زمان از upstream جدا شود؛ SHA در جدول `docs/skills/README.md` قفل است، پس «مهاجرت خاموش» ممکن نیست — اما به‌روزرسانی دستی است.
- **R-2:** `ask-sonner` و `pick-ui-library` دربارهٔ کتابخانه‌های دیگرند (sonner = toast)؛ در MP می‌توانند پیشنهاد ناسازگار با `G3 UI_LIBRARY_BUDGET` بدهند. در README نوشته شد: گیت، نه مهارت، حاکم است.
- **R-3:** هیچ‌کدام از اسکریپت‌ها در CI نیست؛ اگر مالک خواست گیت شود، شمارهٔ گیت باید از طرف او بیاید (طرح `T-08` در [TODO](TODO-HANDOFF-DELTA-2026-11-27.md)).
