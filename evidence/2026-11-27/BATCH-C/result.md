# بستهٔ C — WEB + PRIV + G24 (دور ۱۶)

شاخه: `arena/3c08bfbd-mp` · دو تصحیح مالک اجرا شد + چهار گیت تازه

## تصحیح ① — INV-05 معکوس شد

قاعدهٔ قبلی فقط کلیدهای پولی/امتیازی را می‌دید؛ `{data.readiness?.value ?? 0}` **سبز** رد می‌شد.
حالا: **هر** `?? 0` در `src` ممنوع است مگر در `ALLOWED_ZERO_DEFAULTS` با دلیل.

- allowlist چهار مدخل دارد: دو شمارندهٔ محلی (`ExerciseLibrary`, `FoodLibrary`) و دو ورودی کاربر
  (`SetFeedbackForm` وزن/تکرار) — هر یک با دلیل فارسیِ ≥۲۰ نویسه؛ قطعه‌کد باید عیناً در همان خط باشد،
  وگرنه گیت قرمز می‌شود تا دوباره داوری شود.
- اثبات مالک به‌صورت تست دائمی: `test_inv05_flags_a_server_field_zero_default` یک کامپوننت
  `ZzServerFieldProbe.tsx` با همین الگو می‌سازد، اجرا می‌کند، می‌بیند قرمز شد و پاکش می‌کند.
- یافتهٔ سوم (کد، نه گیت): `RemindersPanel` آستانه‌هایی را که سرور نمی‌فرستاد «۰ روز» نشان می‌داد؛
  حالا «نامعلوم — سرور این مقادیر را نفرستاد». تست `remindersPanel` سه‌گانه شد.

## تصحیح ② — G24 رزرو، بعد ساخته شد

مسیر میانی (فهرست ۲۵ ردیفی با یک رزرو) واقعاً اجرا و تست شد: ردیف `RESERVED` با دلیل،
جدا از پوشش فعال. سپس G24 ساخته شد و رزرو **جایگزین** شد (رزرو باقی نمانده است).

- `helper/gateIndex.ts`: `reserved` + `reservedReason` + `reservedProblems()` (دلیل الزامی،
  تست/جهش نباید ادعا شود، رزرو نباید فایل کشف‌شده داشته باشد، حداکثر ۳ رزرو).
- گیت ۵ تستی شد؛ `GATE_COVERAGE = 27/27 active`، `RESERVED = 0`.

## گیت تازه — G24 `VERIFY_AUDIT_COMPLETENESS`

یافتهٔ واقعی: `audit(db, None, …)` در **همهٔ** مسیرهای پولی. یعنی audit می‌گفت «چه شد» ولی نه
«چه کسی کرد». اصلاح کد:

| عمل | پیش از اصلاح | پس از اصلاح |
|---|---|---|
| `payment_created` | هیچ ردیفی نبود | actor = نشست |
| `payment_verified` | `None` | actor = نشست (+ `manual`) |
| `payment_started` | `None` | actor = نشست |
| `wallet_spent` | `None` | actor = نشست |
| `commission_computed` | هیچ ردیفی نبود | actor = نشست (+ نرخ) |
| `payment_refunded` | actor داشت ✔ | بدون تغییر |

`ACTORLESS_BY_DESIGN` (با دلیل): `payment_failed` (callback خودکار درگاه) و
`order_paid_but_not_pending` (پیامد خودکار تسویه). گیت هر عمل پولیِ تازه را که در هیچ‌کدام از
دو فهرست نباشد قرمز می‌کند.

## گیت‌های تازهٔ WEB/PRIV

| گیت | بند | چه چیزی قفل می‌کند |
|---|---|---|
| G26 `WEB_RUNTIME_BOUNDARY` | WEB-01 | هیچ URL مطلق بی‌دلیل، هیچ localhost/127.0.0.1، هر درخواست نسبی؛ allowlist دلیل‌دار و زنده |
| G27 `DEEP_LINK_AND_RETURN` | WEB-02 | returnTo بیرونی/مخدوش رد؛ مسیر ناشناخته و origin بیگانه ⇒ not-found؛ deep link فقط در نقش خودش |
| G28 `PRIVACY_NO_SECRET_LOGGING` | PRIV-02 (گیت‌فقط) + WEB-09 | صفر `console.*`، توکن فقط در allowlist دلیل‌دار، صفر telemetry حساس، ADR-008 همچنان Proposed |

اصلاح کد جانبی: `session.ts` پایهٔ تجزیه `http://localhost` بود ⇒ `https://studio.invalid`
(هیچ میزبان شبکه‌ای در کلاینت).

## وضعیت بندهای بستهٔ C

| بند | وضعیت |
|---|---|
| WEB-01 | گیت G26 ✅ (runtime واقعی proxy/dev-server: `DEVICE_REQUIRED`) |
| WEB-02 | گیت G27 ✅ |
| WEB-03 offline fallback | `DEVICE_REQUIRED` (مرورگر/شبکهٔ قطع لازم است) |
| WEB-04 back-button · WEB-05 state restore | `DEVICE_REQUIRED` (تاریخچه/پایداری مرورگر) |
| WEB-06 motion · WEB-07 Q11 | G3 (بودجهٔ UI) پوشش می‌دهد؛ motion بدون مرورگر سنجیدنی نیست ⇒ `PARTIAL` |
| WEB-08 manifest | `PARTIAL` — مانیفست موجود است، اعتبارسنجی نصب روی دستگاه `DEVICE_REQUIRED` |
| WEB-09 SW امن | G20 (بدون کش `/api/`) + G28 ✅ |
| WEB-10 چرخهٔ update · WEB-11 reverse proxy | `DEVICE_REQUIRED` |
| PRIV-01 | `OWNER_DECISION` (بازبین مستقل) |
| PRIV-02 | گیت G28 ✅ — **پیاده‌سازی نه**، ADR-008 `Proposed` |

## جهش‌ها

M53 (G24 actor= None) · M54 (URL مطلق) · M55 (گارد «//»: **سبز** ⇒ طبقه‌بندی: کد دو-گارد؛
سنجش origin و routeForPath هم می‌گیرند) · M55c (حذف هر دو گارد ⇒ قرمز) · M56 (console.log توکن) ·
M57 (ردیف RESERVED بدون دلیل). همهٔ بازگردانی‌ها sha256 `OK`.

## اجراها

```
backend: 2475 passed, 3 skipped   (pytest -q، 221.8s)
studio : 538 passed | 15 skipped  (tsc -b && eslint . && vitest run)
gate index: 5 passed (27 ردیف فعال، صفر رزرو)
```
