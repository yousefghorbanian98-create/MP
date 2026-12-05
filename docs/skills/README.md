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
