# دور ۱۹ — PARTIALها یک‌جا بسته شدند

## ① `STAGING_REQUIRED` دستهٔ چهارم رسمی

`docs/MuscleParadise/AUTOPILOT.md` §«③٫۵ دسته‌بندی وضعیت» اضافه شد: چهار برچسب
(`DEVICE_REQUIRED` / `STAGING_REQUIRED` / `OWNER_DECISION` / `BLOCKED(<file:line>)`)
با معنا، چیزِ لازم و قاعدهٔ عمل. دلیل ثبت: پیش‌تر «بدون داکر» و «بدون مرورگر» یک
برچسب می‌گرفتند، در حالی که دو پیش‌نیاز و دو صاحب متفاوت‌اند. همچنین نوشته شد که
**`PARTIAL` وضعیت نیست، بدهی است** و باید در دور بعد بسته شود.

## ② گیت G34 `PARTIAL_HONESTY`

`scripts/verify_status_matrix.py` سه قاعده گرفت و `test_partial_honesty_gate.py` (۷ تست)
آن‌ها را می‌سنجد:

۱. `MATRIX_ROUND: <n>` لازم است.
۲. هر `PARTIAL` باید `PARTIAL_SINCE=<n>` داشته باشد و **همان دور جاری** باشد
   (PARTIAL از دور قبل = قرمز).
۳. هر `PARTIAL` باید «باقی‌مانده: …» نام‌دار داشته باشد.

جهش M67 (`PARTIAL_SINCE=18` در دور ۱۹) قرمز شد.

## ③ ده ردیف در یک دور

| ردیف | نتیجه | شاهد |
|---|---|---|
| WEB-04 | **DONE** (a11y خودکار) | G10 — درک screen reader رفت زیر QA-04 |
| WEB-05 | **DONE** | G35 + `src/lib/format.ts`: پنج نسخهٔ `Intl.DateTimeFormat("fa-IR")` (MemberChat/Checkin/Inbox/Payments/Wallet) و `toLocaleDateString` در `Programs.tsx` یکی شد |
| WEB-06 | **DONE** | G35 — `lib/motion.ts` + بلوک `prefers-reduced-motion` در `styles/index.css` |
| WEB-07 | **DONE** | G3 (بودجه/کنترل‌های UI) |
| WEB-08 | **DONE** | G35 — manifest + وجود فایل آیکن‌ها + `index.html` |
| OPS-05 | **DONE** | G37 + G30 — **یافتهٔ واقعی:** API درگاه اینترنتی را با schema رد می‌کرد ولی UI استودیو همان دو گزینه را نشان می‌داد (زرین‌پال/آی‌دی‌پی)؛ حالا UI فقط کارت‌به‌کارت/نقدی دارد و سرویس هم مستقیم ۴۰۹ می‌دهد |
| OPS-07 | **DONE** | G36 — نام تصادفی ۳۲ هکس، `0600`، بیرون static، بدون مسیر در پاسخ/لاگ، اعتبارسنجی محتوا قبل از نوشتن |
| OPS-10 | **DEVICE_REQUIRED** | G29 + G32؛ ۱۱ rule و ۵ متریک زنده — شلیک واقعی نیاز به receiver دارد |
| PRIV-02 | **DONE** | G38 (+G28، G31) — بدون تصویر بدن، برچسب متریک بسته، لاگ بدون PII، بدنهٔ `/metrics` بدون شماره/ایمیل |
| QA-05 | **DEVICE_REQUIRED** | بازبین مستقل (`SEC-10`)؛ حمله‌های خودکار در `BATCH-C/adversarial.txt` |

`MATRIX_COUNTS: DONE=14 PARTIAL=0 BLOCKED=0 DEVICE_REQUIRED=12 STAGING_REQUIRED=5 OWNER_DECISION=5`

### یافتهٔ جانبی که ثبت شد (نه ادعا)

- UI استودیو دو گزینهٔ درگاه اینترنتی را نشان می‌داد که API با آن‌ها ۴۲۲ می‌داد ⇒ ناهم‌خوانی
  UI/API در محصولی که تصمیمش کارت‌به‌کارت است. اصلاح شد (UI + نگهبان سرویس).
- `payment_sandbox` پیش‌فرض `True` است در حالی که `payment_gateway` پیش‌فرض `manual` است؛
  در production اعتبارسنج این ترکیب را رد می‌کند، پس **تغییر پیش‌فرض انجام نشد** (تصمیم مالک:
  آیا حالت صندباکس در توسعه بماند؟ ثبت در §تصمیم‌ها).

## ④ سنجش `BUILD-SATURATED`

**نتیجه: نه (no).**

- در محدودهٔ ماتریس (WEB/QA/OPS/PRIV): `PARTIAL=0`، `BLOCKED=0` ⇒ کار ساختنی باقی نمانده.
- اما در TODO همین انتشار **۹۲ تیک باز** هست و خانواده‌های MEM/STAFF/INV در این دور
  دوباره در برابر گیت‌ها حسابرسی نشدند؛ `BLOCKED: MEM-16` هم باز است.

پس `BUILD-SATURATED=yes` گفته نمی‌شود؛ گام بعد: حسابرسی خانواده‌های MEM/STAFF/INV و
سپس سنجش دوباره. `RELEASE=NO-GO` بدون تغییر.
