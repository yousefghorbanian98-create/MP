# UPSTREAM — nextlevelbuilder/ui-ux-pro-max-skill

| | |
|---|---|
| مخزن | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill |
| commit قفل‌شده | `81926e821c58e2fd2072db285ff21ae68c19d01f` (2026-12-05) |
| مجوز | MIT — متن کامل در [LICENSE](LICENSE) |
| دارایی کپی‌شده | فقط `design-system/` و `brand/` از `.claude/skills/` |
| حذف‌شده | `design/`، `ui-styling/`، `ui-ux-pro-max/`، `banner-design/`، `slides/` و کل زیرساخت `.claude-plugin/`/`.agents/` |
| تاریخ نصب | ۲۰۲۶-۱۱-۲۷ |

## چرا فقط دو مهارت

| پوشه در upstream | حجم | حکم | دلیل |
|---|---|---|---|
| `design-system` | ۱۸۶KB | ✅ نصب شد | معماری توکن سه‌لایه + اسکریپت‌های **محلی** `.cjs` برای تولید/اعتبارسنجی توکن |
| `brand` | ۱۰۹KB | ✅ نصب شد | قاعدهٔ برند + اسکریپت محلی sync برند→توکن |
| `design` | ۳۰۷KB | ❌ حذف | اسکریپت‌های `logo/icon/cip` به APIهای ابری (Gemini، Atlas Cloud، MuAPI، UberLLM) وصل می‌شوند و `*_API_KEY` می‌خواهند — خلاف AGENTS.md |
| `ui-styling` | ۵.۷MB | ❌ حذف | دادهٔ فونت/آیکون/استایل سنگین؛ ارزشش از CLI upstream می‌آید نه از کپی در مخزن |
| `ui-ux-pro-max` | ۳.۸MB | ❌ حذف | همان دلیل (۱.۵MB فقط JSON آیکون و CSV فونت) |
| `banner-design`، `slides` | ۳۲KB | ❌ حذف | خروجی بازاریابی/ارائه، خارج از دامنهٔ MP |

## اسکریپت‌های باقی‌مانده (همه محلی، بدون شبکه)

```
design-system/scripts/embed-tokens.cjs        design-system/scripts/generate-tokens.cjs
design-system/scripts/validate-tokens.cjs     design-system/scripts/html-token-validator.py
brand/scripts/extract-colors.cjs              brand/scripts/inject-brand-context.cjs
brand/scripts/sync-brand-to-tokens.cjs        brand/scripts/validate-asset.cjs
```

سه اسکریپت اسلاید/پس‌زمینهٔ upstream (`generate-slide.py`، `search-slides.py`، `slide-token-validator.py`، `slide_search_core.py`، `fetch-background.py`) حذف شدند؛ `fetch-background.py` تصویر را از Pexels **scrape** می‌کند (شبکه + مجوز نامشخص تصویر) و بقیه مخصوص اسلاید بودند.

## نه چیزی نصب شد، نه چیزی اجرا

این اسکریپت‌ها در `package.json`، CI یا کد محصول **نیستند**. صحت نحوی‌شان با `node --check` تأیید شده است، نه بیشتر. اگر مالک خواست از `generate-tokens.cjs` برای تولید توکن استفاده شود، تصمیم `D-3` در [TODO-HANDOFF-DELTA](../../MuscleParadise/TODO-HANDOFF-DELTA-2026-11-27.md) است.
