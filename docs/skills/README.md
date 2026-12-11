# مهارت‌های بیرونی نصب‌شده (docs/skills)

این پوشه مهارت‌های متنیِ دو مخزن بیرونی است که در ۲۰۲۶-۱۱-۲۷ بازبینی و به‌صورت **قفل‌شده روی commit** درون مخزن کپی شدند. این‌ها **متنِ راهنما** هستند، نه runtime:

- هیچ `.claude/`، هیچ plugin، هیچ `marketplace.json` و هیچ subagent نصب نشده است (قانون حذف ECC در [AGENTS.md](../../AGENTS.md) و [NOTICE](../../NOTICE-THIRD-PARTY.md)).
- هیچ اسکریپتی در CI یا در اجرای محصول استفاده نمی‌شود.
- مهارت‌ها جای `AGENTS.md` و گیت‌های `G1…G49` را نمی‌گیرند؛ منبع حقیقت همان است.

## چه چیزی نصب شده

| # | منبع | commit | نسخهٔ محلی | فایل | مجوز |
|---|---|---|---|---|---|
| 1 | [emilkowalski/skills](https://github.com/emilkowalski/skills) | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | `docs/skills/emil/skills/` (۱۹ مهارت) | [UPSTREAM](emil/UPSTREAM.md) | MIT |
| 2 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | `81926e821c58e2fd2072db285ff21ae68c19d01f` | `docs/skills/uiux/` (۲ مهارت) | [UPSTREAM](uiux/UPSTREAM.md) | MIT |
| — | [Flame-Code-VLM/Flame-Code-VLM](https://github.com/Flame-Code-VLM/Flame-Code-VLM) | `02af2b33e5e1ace916a52899c5e6cce482fbab4b` | نصب **نشد** | [چرا](flame/NOT-INSTALLED.md) | Apache-2.0 |

بازبینی کامل و معیار انتخاب: [THIRD-PARTY-SKILLS-REVIEW-2026-11-27](../MuscleParadise/THIRD-PARTY-SKILLS-REVIEW-2026-11-27.md).

پیشنهاد ۲۰۲۶-۱۲-۱۱ (superpowers، rea، ecc) بازبینی شد و **نصب نشد**؛ دلیل هر
کدام در [REVIEW-2026-12-11](REVIEW-2026-12-11.md) است. ECC طبق AGENTS.md حذف‌شده
می‌ماند و مهارت تازه‌ای به این پوشه اضافه نشد.

## کدام مهارت برای کدام کار در MP

| کار | مهارت | چرا برای MP |
|---|---|---|
| افزودن/اصلاح انیمیشن در Studio (framer-motion) | `emil/skills/animate` | قاعدهٔ «اول بپرس آیا باید انیمیت شود»، توکن‌های easing، احترام به reduced-motion |
| نقد انیمیشن موجود در یک PR | `emil/skills/review-animations` | چک‌لیست کوتاه، خروجی قابل‌ثبت در evidence |
| جاروی کل کد برای انیمیشن‌های بد | `emil/skills/improve-animations` | مناسب برای آیتم T-08 در TODO |
| پرش چیدمان (CLS) | `emil/skills/fix-layout-shift` + `scripts/shifts.cjs` | اسکریپت محلی و بدون شبکه؛ هم‌راستا با گیت سرعت PWA |
| انتخاب کتابخانهٔ UI | `emil/skills/pick-ui-library` | نگهبان انسانیِ `G3 UI_LIBRARY_BUDGET` |
| دسترسی‌پذیری و لمس | `emil/skills/apple-design`، `gestures`، `mobile-native` | برای کلاینت Flutter و PWA |
| توکن سه‌لایه (primitive→semantic→component) | `uiux/design-system` | مرجع آیتم T-12 (style-dictionary → `theme.dart`) |
| انتقال برند به توکن | `uiux/brand` | اسکریپت‌های `.cjs` محلی برای sync برند→توکن |

## چطور استفاده شود (و چطور نشود)

درست:

```bash
# فقط خواندن — مهارت را مثل یک چک‌لیست باز کن و طبق آن کد بزن
sed -n '1,80p' docs/skills/emil/skills/review-animations/SKILL.md
```

نادرست:

- نصب اسکریپت‌های این پوشه در CI یا در `package.json` (هیچ‌کدام dependency محصول نیستند).
- فعال‌کردن plugin/marketplace یا ساختن `.claude/` — این مخزن runtime مهارت ندارد.
- اجرای هر اسکریپتی که کلید ابری می‌خواهد؛ عمداً حذف شده‌اند (پایین).

## آنچه عمداً حذف شد

| قلم | دلیل حذف |
|---|---|
| `emil/skills/write-swift` | Swift/iOS — موبایل MP با Flutter است |
| `emil/skills/animate-expo` | React Native — همان دلیل |
| `emil/skills/fix-layout-shift/Untitled` | فایل ناخواستهٔ ۴۶ بایتی در upstream، بدون محتوا |
| `uiux/design` | اسکریپت‌هایش (`logo/icon/cip`) به APIهای ابری Gemini/Atlas/MuAPI/UberLLM وصل می‌شوند و کلید می‌خواهند — خلاف قانون AGENTS.md |
| `uiux/ui-styling` (۵.۷MB)، `uiux/ui-ux-pro-max` (۳.۸MB) | دادهٔ جست‌وجوی سنگین (CSV/JSON فونت و آیکون)؛ ارزش آن از طریق CLI خودشان است، نه کپی در مخزن |
| `uiux/banner-design`، `uiux/slides` | خروجی بازاریابی/اسلاید؛ خارج از دامنهٔ MP |
| `.claude-plugin/`، `.claude/`، `.agents/`، `README*.md` چندزبانه | زیرساخت runtime و تبلیغات upstream، نه محتوا |

## به‌روزرسانی

```bash
# ۱) SHA جدید upstream را بگیر، ۲) فقط پوشه‌های فهرست‌شده را کپی کن، ۳) جدول بالا را با SHA تازه به‌روز کن
gh api repos/emilkowalski/skills/commits?per_page=1 -q '.[0].sha'
```

هر بار که این پوشه عوض می‌شود، `bash scripts/dev/sandbox/skills_inventory.sh` باید بدون خطا اجرا شود و شمارش‌های [evidence](../../evidence/2026-11-27-SKILLS/INVENTORY-OUTPUT.txt) باید بازتولید شوند.

## قواعد سلیقه — R-0…R-18 (از بستهٔ handoff، تأییدشده با کد این شاخه)

بستهٔ v1 یک فایل `SK-1/DESIGN.md` دارد که ۱۹ قاعدهٔ سلیقهٔ مالک را از حرف‌های خودش
استخراج کرده. قاعده‌ها طبق قانون پروژه بی‌نام نمی‌مانند؛ این جدول نشان می‌دهد کدام‌شان
**امروز در کد اجرا می‌شود** و کدام فقط توصیه است.

| ID | قاعده (خلاصه) | وضعیت در این شاخه |
|---|---|---|
| R-0 | کلاس جهانی، نه کلیشه | توصیه |
| R-1 | انیمیشن بدون علت حذف می‌شود | توصیه + بازبینی `review-animations` |
| R-2 | `ease-in` روی UI ممنوع | **اجرا**: `EASE` در `src/lib/motion.ts` و تست `motionRespect` |
| R-3 | مدت زیر ۳۰۰ms جز استثنای مستند | **اجرا**: `DURATION` در همان فایل (تست بازه را می‌سنجد) |
| R-4 | hover روی لمسی گیت می‌شود | توصیه (`gestures`) |
| R-5 | reduced-motion یعنی ملایم‌تر، نه صفر | **اجرا**: `buildPreset(true)` + تست |
| R-6 | هرگز از `scale(0)` شروع نکن | **اجرا**: پریست `press` فقط `0.97` |
| R-7 | فشردن دکمه بازخورد دارد | **اجرا**: `motionPreset.press` |
| R-8 | ویژگی ساخته‌شده ولی نصب‌نشده = وجود ندارد | **قانون دور** (بند ۸-الف MASTER-HANDOFF) |
| R-9 | `??` جای پنهان‌شدن باگ است | توصیه |
| R-10 | فهرست دست‌ساز از منبع حقیقت جدا نمی‌ماند | **اجرا**: `uiControlBudget.json` + تست ratchet |
| R-11 | لندینگ مستقل از خانه | توصیه |
| R-12 | Tailwind: `tsc`/`jsdom` کلاس نامعتبر را نمی‌گیرند | **اجرا**: تله ۱ در MASTER-HANDOFF §۸-الف |
| R-13 | `jsdom` انیمیشن را اجرا نمی‌کند | **اجرا**: تست‌ها روی پریست، نه روی حرکت واقعی |
| R-14 | اسکرین‌شات به‌تنهایی اثبات نیست | **اجرا**: baseline + `screens_diff.py` |
| R-15 | آیکون SVG، نه ایموجی | **اجرا**: `scripts/quality/slop_scan.py` (امروز شمارش = ۰) |
| R-16 | گیت را وقتی بشکن که حق با تو باشد | قانون دور |
| R-17 | سؤال را از مالک بپرس، نه از خودت | قانون دور (`OWNER-DECISIONS`) |
| R-18 | مخالفت، بعد سازش — نه سکوت | قانون دور |
