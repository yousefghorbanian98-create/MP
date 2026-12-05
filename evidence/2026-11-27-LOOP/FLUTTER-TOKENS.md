# توکن‌های فلاتر، تولیدشده (تصمیم `D-3` = «بله، از همان فایل توکن‌ها»)

تاریخ: ۲۰۲۶-۱۲-۰۵ · شاخه `arena/3c08bfbd-mp`

## مشکل قبل از این تغییر

رنگ‌ها یک بار در `mp-app/shared/design-tokens.json` بودند (که Studio می‌خواند) و یک
بار دستی در `mp-app/client/lib/core/theme.dart` (که کلاینت فلاتر می‌خواند). یعنی
دو منبع برای یک واقعیت. اگر پالت عوض شود و یکی جا بماند:

- کلاینت رنگ کهنه نشان می‌دهد؛
- هیچ تستی قرمز نمی‌شود، چون هر طرف internally consistent است.

این همان «فهرست دستی که از منبع جدا می‌افتد» است (R-10)، فقط با رنگ.

## کاری که شد

| فایل | نقش |
| --- | --- |
| `scripts/gen_flutter_theme.py` | JSON ⇒ Dart. دو حالت: نوشتن، و `--check` (فقط سنجش کهنگی) |
| `mp-app/client/lib/core/design_tokens.g.dart` | **تولیدشده و commit‌شده**: `MpColors` · `MpSpace` · `MpRadius` · `MpMotion` · `MpType` |
| `mp-app/client/lib/core/theme.dart` | دیگر هیچ رنگ دستی ندارد؛ `import` + `export` می‌کند و `ThemeData` را روی همان ثابت‌ها می‌سازد |
| `.github/workflows/ci.yml` (`client-flutter`) | step تازه: `python3 scripts/gen_flutter_theme.py --check` |
| `mp-app/client/test/design_tokens_generated_test.dart` | ۴ تست: رنگ/فاصله/شعاع/حرکت و «تم واقعاً از همین ثابت‌ها ساخته می‌شود» |

## چرا فایلِ تولیدشده هم commit می‌شود

`.gitignore` مخزن `*.g.dart` را رد می‌کند (برای خروجی build_runner). این فایل از
build_runner نمی‌آید و هیچ مرحله‌ای در CI قبل از کامپایل، آن را نمی‌سازد؛ اگر
commit نشود `import` تم می‌شکند. پس یک استثنای صریح با دلیل در `.gitignore` اضافه شد
و خودِ گیت کهنگی، مانع دست‌کاری دستی است.

## چرا ۲۷۴ نقطهٔ مصرف دست نخورد

فایل تولیدشده همان نام `MpColors` را می‌دهد و `theme.dart` آن را `export` می‌کند.
نتیجه: هر فایلی که از قبل `import '.../core/theme.dart'` داشت، بدون تغییر کار
می‌کند — تغییر در نقطهٔ تعریف، نه در ۲۷۴ نقطهٔ استفاده.

## ریسک صادقانه

SDK فلاتر در این محیط نصب نیست، پس **تحلیل و تست Dart محلی اجرا نشده**. اعتبارسنجی
واقعی در CI است (`client-flutter`: analyze + test + apk debug). اگر نحو Dart جایی
غلط باشد، همان job قرمز می‌شود و اصلاح می‌شود — نه با رد کردن گیت.

## بازتولید

```bash
python3 scripts/gen_flutter_theme.py           # نوشتن
python3 scripts/gen_flutter_theme.py --check    # همان چیزی که CI اجرا می‌کند
```

## ۵) اصلاح پس از CI — کلاس هم‌نام

اولین اجرای CI این تغییر دو چک را قرمز کرد و **یک ریشه** داشت:

- فایل تولیدشده کلاس `MpMotion` می‌ساخت، ولی `lib/core/motion.dart` از قبل همان نام را
  برای رفتار «کاهش حرکت» داشت (`reduced`/`dur`/`target`).
- نتیجه: دو تعریفِ هم‌نام ⇒ «ambiguous import» در `classes_page.dart:155`؛ سه تست
  (`classes_cancel`، `member_chat_page`، و تست رنگ‌ها) قرمز شدند.

اصلاح: کلاس مدت‌ها در فایل تولیدشده `MpDurations` است؛ تست رنگ‌ها به‌جای رشتهٔ
`Color.toString()` خودِ `Color` را مقایسه می‌کند (آن رشته بین نسخه‌های Flutter عوض
می‌شود)؛ و مولد حالا **گارد هم‌نامی** دارد: هیچ نام کلاسِ تولیدشده نباید جای دیگری در
`lib` تعریف شده باشد — همان گارد در `--check` هم اجرا می‌شود.

درسِ ثبت‌شده: بدون SDK محلی، «سبز» یعنی «CI سبز»، نه «تست‌ها را خوانده‌ام».
