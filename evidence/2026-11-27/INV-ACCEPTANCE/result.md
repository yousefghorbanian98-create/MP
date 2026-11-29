# بستهٔ B — پذیرش INV-01…08 (دور ۱۵)

شاخه: `arena/3c08bfbd-mp` · گیت تازه: **G25 `INV_CROSSWALK_ACCEPTANCE`** · اسکریپت: `scripts/verify_inv_crosswalks.py`

## چرا Acceptance و نه Crosswalk دیگر

crosswalkها وجود داشتند و `verify_crosswalk_digests.py` فقط **digest منابع** را می‌سنجید.
خودِ ادعاها هیچ گیتی نداشتند: تغییر دستی `status`، route جعلی، endpoint ناموجود، نقش‌های
کهنه، خاموش‌کردن job CI، و snapshot ساختگی همه بی‌سروصدا می‌گذشتند.

## هشت ادعا، هشت بررسی، هشت تست

| بررسی | چه چیزی را قفل می‌کند | جهش |
|---|---|---|
| INV-01 | snapshot جاری: `HEAD` موجود و ancestor همین HEAD (تاریخی فقط ساختاری) | M43 |
| INV-02 | crosswalk عضو: ۱۷ ردیف، فایل/endpoint موجود، دلیل، digest منابع | M44 |
| INV-03 | crosswalk کارکنان: ۱۳ ردیف، `route == /staff/<key>`، کلیدها = `PAGE_IDS` | M45 |
| INV-04 | واژگان چهارگانه؛ `CURRENT` بدون roles/tests ممنوع | M46 |
| INV-05 | هیچ عدد سرور با `?? 0` صفر نمی‌شود؛ فایل mock/fake ممنوع | M47 |
| INV-06 | `roles` هر صفحه == `PAGE_RULES` (alias `ALL_STAFF` resolve) | M48 |
| INV-07 | هفت job لازم CI، بدون `if:false`، + baseline با `SHA=`/`run=` | M49 |
| INV-08 | مرز native: pubspec، ≥۴۰ Dart، `web.yml`، گام‌های flutter | M50 |

## دو حفرهٔ واقعی که INV-05 پیدا کرد (کد اصلاح شد)

۱. `MemberWallet.tsx` وقتی `reconcile` از سرور نمی‌آمد، **«کیف پول: ۰ ریال»** نشان می‌داد — عدد
پول ساختگی روی صفحه، خلاف قاعدهٔ «عدد از سرور». حالا «نامعلوم».
۲. `ReadinessPanel.tsx` امتیاز را «—» می‌نوشت ولی نوار را با `r.score ?? 0` روی **۰٪** می‌کشید
(بدترین حالت آمادگی). حالا برای امتیاز نامعلوم خط‌چینِ بی‌ادعا رندر می‌شود.
هر دو با تست رفتاری تازه lock شدند (`memberWallet`: «نامعلوم» و نبود «۰ ریال»؛ `readinessPanel`:
`data-score-unknown`).

## جهش‌ها

M43…M50 هر هشت **قرمز** با بازگردانی sha256 `OK` — شاهد: `mutation-proof.txt`.

## سه حملهٔ خصمانه

`adversarial.txt`: ① حذف ردیف G25 از فهرست ⇒ `GATE_INDEX_COMPLETE` قرمز ② بازگرداندن اصلاح
INV-05 = M47 ⇒ قرمز ③ افزودن ردیف ناقص به crosswalk کارکنان ⇒ **دو** تست قرمز (INV-03 و INV-06).
بازآزمون پس از بازگردانی: `11 passed` و `4 passed`.

## یافتهٔ سوم — گیت خودش ضعیف بود (کشف با CI واقعی)

push اول این بسته (`5a6d7a4`) در CI **شکست خورد**: run `46254157221` فقط `markdownlint` را اجرا کرد
و `failure` شد. علت: درج نام گام تازه بالای `run:` موجود، خط run **گام قبلی** را داخل گام تازه انداخت؛
YAML خطا نمی‌دهد (کلید `run` تکراری ⇒ آخری برنده) پس `test_digest_gate.py` جای گیت INV اجرا می‌شد.

تست `test_script_is_wired_into_ci` اول فقط رشته را grep می‌کرد ⇒ **سبز بود**. طبقه‌بندی: *گیت ضعیف بود*،
نه کد. اصلاح: ① `ci.yml` درست شد ② `step_structure_problems()` اضافه شد (هیچ گام CI کلید تکراری
ندارد) و گام INV باید بدنهٔ درست داشته باشد ③ جهش M51 همان خطا را بازتولید می‌کند و **قرمز** است.
