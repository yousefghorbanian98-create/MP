# پروفایل پین‌شدهٔ اسکرین‌شات — `D-4` اجرا شد

تاریخ: ۲۰۲۶-۱۲-۰۵ · شاخه `arena/3c08bfbd-mp` · استک واقعی: backend روی `:8000`، Studio روی `:5174`

## چرا این کار لازم بود (شاهدِ عددی، نه حس)

دور قبل `screens_diff` روی دو اجرای *یک روز* ۱۸ «رگرسیون» داد. تقریباً همه‌اش دروغ بود:

- صفحه‌های عضو `size-mismatch` شدند ⇒ baseline با عرض/DPR دیگری گرفته شده بود؛
- `06b`/`07b` «غایب» شدند ⇒ اسکریپت تازه آن دو عکس را اصلاً نمی‌گیرد؛
- تفاوت ۰٫۴۴٪–۳٫۳۱٪ در صفحه‌های کادری ⇒ آیکون SVG و `borderStrong` — تغییر عمدی، ولی با نویزِ ابزار قاطی شده بود.

ابزاری که «همیشه قرمز» است، هیچ‌وقت چیزی نمی‌گوید. پس ابزار را درست کردیم، **نه آستانه را**.

## چه چیزی تغییر کرد

| فایل | تغییر |
| --- | --- |
| `scripts/dev/sandbox/shoot_screens.py` | `PROFILE` تک‌منبع (`mp-studio-pinned-v1`): دسکتاپ `1440×900` DPR 2، موبایل `390×844` DPR 2 mobile، حساب‌های ثابت، و نوشتن `profile.json` کنار عکس‌ها (نام/URL/عرض/ارتفاع/DPR/`mobile`/`full_page`/بایت هر عکس) |
| `scripts/quality/screens_diff.py` | `profile_status()`: `pinned` / `mismatch` / `unpinned`. مقایسهٔ دو پروفایل متفاوت **رد می‌شود** (کد خروج ۲) مگر `--allow-unpinned` که فقط برای بازرسی دستی است و در گزارش هم علامت می‌خورد |
| `scripts/quality/screens_diff.py --self-test` | سه فقرهٔ تازه: پروفایل یکسان ⇒ `pinned`، متفاوت ⇒ `mismatch`، بدون فایل ⇒ `unpinned` (مجموع ۷/۷ ✅) |

## baseline تازه (پین‌شده)

`evidence/screens-baseline/` — ۱۷ عکس + `profile.json`، گرفته‌شده با همین پروفایل و همان استک.

`evidence/2026-11-30/screens/` دست‌نخورده می‌ماند (شاهد تاریخی)، ولی **برای diff بازنشسته است**:
`profile.json` ندارد و ابزار از این پس بدون `--allow-unpinned` مقایسه‌ش را رد می‌کند.

## اثبات تکرارپذیری (دو اجرای متوالی، همان پروفایل)

اجرای دوم در `/tmp/shots-pinned2` (بیرون مخزن) و مقایسه با baseline:

```text
✅ 01-login.png            identical   0.0%      ✅ 11-shop.png             identical 0.0%
✅ 03-members.png          identical   0.0%      ✅ 12a-member-home.png     identical 0.0%
✅ 06-finance.png          identical   0.0%      ✅ 12b-member-today.png    identical 0.0%
✅ 08-programs.png         identical   0.0%      ✅ 13-member-wallet.png    identical 0.0%
✅ 09-nutrition.png        identical   0.0%      ✅ 14-member-classes.png   identical 0.0%
✅ 10-settings.png         identical   0.0%      ✅ 15-member-payments.png  identical 0.0%
                                                  ✅ 16-member-checkin.png   identical 0.0%
⚠ 02-dashboard.png        changed     0.0520%
⚠ 04-classes.png          changed     0.3534%
⚠ 05-checkin.png          changed     0.0110%
⚠ 07-analytics.png        changed     0.0038%
رگرسیون: 4 (سقف 0.0%)   ← با `--max-changed 0.5`: رگرسیون ۰، کد خروج ۰
```

**۱۳ از ۱۷ عکس بیت‌به‌بیت یکسان**، و چهار عکسِ باقی‌مانده زیر ۰٫۳۶٪ (نمودار/زمان زنده).
یعنی کفِ نویزِ واقعی این ابزار روی این استک اندازه‌گیری شد: **≈۰٫۳۵٪**.

## تصمیم‌هایی که از این عدد بیرون آمد

1. آستانهٔ پیشنهادی برای گیتِ بصری (اگر مالک بخواهد): `--tolerance 8 --max-changed 0.5`.
   کمتر از آن، نویزِ نمودار را رگرسیون می‌بیند؛ بیشتر از آن، تغییر واقعیِ ۰٫۶٪ را هم رد می‌کند.
2. `size-mismatch` دیگر «رگرسیون» نیست، بلکه **خطای پروفایل** است و ابزار همان‌جا می‌ایستد.
3. هر تغییر در `PROFILE` یعنی baseline جدید؛ خودِ `profile.json` این را تحمیل می‌کند (نه یک یادداشت در سند).

## بازتولید

```bash
bash scripts/dev/sandbox/run_ui.sh                       # backend + studio
MP_STUDIO_URL=http://127.0.0.1:5174 \
MP_SCREENS_OUT=evidence/screens-baseline \
PYTHONPATH=scripts/dev/sandbox .venv/bin/python scripts/dev/sandbox/shoot_screens.py
.venv/bin/python scripts/quality/screens_diff.py \
  --baseline evidence/screens-baseline --current <dir> --tolerance 8 --max-changed 0.5
```

## باقی‌مانده (برای مالک)

- این ابزار **گیت نیست**: هیچ `G##` تازه‌ای اضافه نشد (تصمیم `D-1` هنوز باز است).
- اگر مالک بخواهد baseline بخشی از CI شود، باید پروفایل روی runner هم همان باشد (فونت‌ها!) — تا آن روز، این ابزار «ابزار شاهد» است نه دروازه.
