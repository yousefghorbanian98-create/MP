# SCREENS AFTER — اثر بصری تغییرات ۲۰۲۶-۱۱-۲۷

> اجرای واقعی: بک‌اند روی ۸۰۰۰ + استودیو روی ۵۱۷۴، اسکرین‌شات با CDP، مقایسه با
> baseline در `evidence/2026-11-30/screens/`.

```bash
bash scripts/dev/sandbox/run_ui.sh &
MP_STUDIO_URL=http://127.0.0.1:5174 MP_SCREENS_OUT=/tmp/shots-new \
  .venv/bin/python scripts/dev/sandbox/shoot_screens.py
.venv/bin/python scripts/quality/screens_diff.py \
  --baseline evidence/2026-11-30/screens --current /tmp/shots-new --tolerance 8
```

## نتیجه (خروجی خام)

```text
screens_diff · evidence/2026-11-30/screens ↔ /tmp/shots-new
  ✅ 01-login.png                       identical      0.0%
  ⚠ 02-dashboard.png                   changed        3.3081%
  ⚠ 03-members.png                     changed        0.7921%
  ⚠ 04-classes.png                     changed        1.1073%
  ⚠ 05-checkin.png                     changed        0.8422%
  ⚠ 06-finance.png                     changed        0.5101%
  ⚠ 06b-finance-owner.png              missing        
  ⚠ 07-analytics.png                   changed        0.6414%
  ⚠ 07b-analytics-owner.png            missing        
  ⚠ 08-programs.png                    changed        0.6203%
  ⚠ 09-nutrition.png                   changed        0.4419%
  ⚠ 10-settings.png                    changed        0.4415%
  ⚠ 11-shop.png                        changed        0.483%
  ⚠ 12a-member-home.png                size-mismatch  
  ⚠ 12b-member-today.png               size-mismatch  
  ⚠ 13-member-wallet.png               size-mismatch  
  ⚠ 14-member-classes.png              size-mismatch  
  ⚠ 15-member-payments.png             size-mismatch  
  ⚠ 16-member-checkin.png              size-mismatch  

رگرسیون: 18 (سقف 0.0%)
```

## تفسیر

- **صفحه‌های کادری ۰٫۴۴٪–۳٫۳۱٪ تغییر** — همان تغییر عمدی: آیکون‌های SVG جای کاراکترها
  (◈ ◉ ▤ ✉ ⚙) و مرز کنترل‌ها از `border` (α≈۰٫۱۸) به `borderStrong` (α=۰٫۶۰).
  هیچ صفحه‌ای سفید یا شکسته نشد.
- **`01-login.png` دقیقاً برابر است** — صفحهٔ ورود نه آیکون نوار کناری دارد نه مرز کنترل
  پرقدرت؛ برابر بودنش نشان می‌دهد diff سرجایش است و «همه‌چیز تغییر کرد» نمی‌گوید.
- **صفحه‌های عضو: `size-mismatch`** — در این اجرا viewport متفاوت بود، نه تغییر محصول.
  دو عکس (`06b-finance-owner`, `07b-analytics-owner`) هم در این اجرا گرفته نشدند چون
  ورود مالک تکرار نشد.
- **پس baseline هنوز گیت نیست:** تا وقتی پروفایل عکس‌گیری (viewport، نقش‌ها، دادهٔ seed)
  قطعی نشود، diff مثبت‌کاذب می‌دهد. این همان بند `D-4` در
  [TODO](../../docs/MuscleParadise/TODO-HANDOFF-DELTA-2026-11-27.md) است.

نمونهٔ بصری: [02-dashboard.png](screens-after/02-dashboard.png) · [10-settings.png](screens-after/10-settings.png)


## به‌روزرسانی — این مقایسه بازنشسته شد

اعداد بالا با **baseline ناپین** گرفته شده‌اند (`evidence/2026-11-30/screens/`
بدون `profile.json`)، پس «۱۸ رگرسیون» عمدتاً نویزِ ابزار بود نه تغییر محصول.
baseline پین‌شده و اندازه‌گیری کف نویز در [SCREENS-PROFILE](SCREENS-PROFILE.md) است.
از این پس `screens_diff` این مقایسه را بدون `--allow-unpinned` رد می‌کند (کد ۲).
