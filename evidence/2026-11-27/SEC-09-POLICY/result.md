# SEC-09-POLICY — G14 `SEC09_POLICY_DENIED` (دور ۱۱ · بستهٔ A)

تاریخ: ۲۰۲۶-۱۱-۲۷ · شاخه: `arena/3c08bfbd-mp` · ADR مرتبط: D-004 (DENIES بر allow مقدم)

## قرارداد

| مورد | مقدار |
|---|---|
| فایل تست | `mp-app/backend/tests/integration/test_sec09_policy_gate.py` |
| ورودی | `mp-app/backend/api/routes.json` (۱۶۳ operation) × `ROLES` (۶) = **۹۷۸ سلول** |
| سنجهٔ قبلی | `SEC-09` = HTTP فقط؛ جهش روی سیاست بی‌اثر بود (M28 دور ۱۰) |
| سنجهٔ جدید | `rbac.enforce(role, path, method)` مستقیم، بدون FastAPI/توکن/DB |
| تعریف قفل‌شده | `ALLOWED_STATUS = {200,201,204,400,404,409,422}` (نه ۵xx، نه ۴۰۱/۴۰۳) |

## خروجی (دستور-اول)

```text
$ cd mp-app/backend && python -m pytest tests/integration/test_sec09_policy_gate.py -q
6 passed, 1 warning in 0.93s

$ python -m pytest tests/integration/test_sec09_role_matrix.py -q
979 passed, 1 warning in 9.95s
```

شش تست G14: کاردینالیتی (۱۶۳/۹۷۸) · قفل `ALLOWED_STATUS` · برابری سیاست↔artifact برای همهٔ سلول‌ها ·
۲۴۸ سلول «نه» در لایهٔ سیاست رد · رگرسیون پنج‌ردیفی `/members/me/checkins` · هر ردیف `DENIES` یک واگرایی واقعی.

## یافتهٔ اجرایی: ۴۳ واگرایی سیاست↔کد (صفر در گزارش‌های قبلی)

گیت تازه در اولین اجرا **۴۳ سلول** را نشان داد که artifact و سیاست یکسان تصمیم نمی‌گرفتند:

**(الف) ۲۸ سلول — سیاست بازتر از کد.** `manager`/`admin` (و برای فروشگاه: `reception`) با wildcard
`("/*","*")` و `("reception","/api/v1/shop/*","*")` به مسیرهای `super_admin_only` دسترسی سیاستی داشتند:

```text
GET  /api/v1/admin/retention [manager, admin]        POST /api/v1/admin/retention/run [manager, admin]
GET  /api/v1/admin/users [manager, admin]            POST|DELETE /api/v1/admin/users/{id}/role [manager, admin]
POST /api/v1/shop/products [manager, admin, reception]        PATCH /api/v1/shop/products/{id} [...]
POST /api/v1/shop/gateways [...]                     PUT /api/v1/shop/gateways/{id} [...]
POST /api/v1/shop/prices [...]                       POST /api/v1/shop/change-requests/{id}/review [...]
```

خطر واقعی: این مسیرها **فقط** با `require_roles` روی روت بسته بودند؛ حذف/جابه‌جایی آن dependency
به ارتقای دسترسی تبدیل می‌شد. ⇒ **کد اصلاح شد** (نه تست): بلوک `_SUPER_ADMIN_ONLY` + `DENIES += _DENY_TAIL`
در `security/rbac.py`. رفتار HTTP عوض نمی‌شود (روت از قبل ۴۰۳ می‌داد) — این لایهٔ دفاع دوم است.

**(ب) ۱۵ سلول — سیاست تنگ‌تر از کد.** `GET /auth/sessions`، `DELETE /auth/sessions/{id}`، `POST /auth/logout-all`
برای coach/reception و `POST /auth/phone-change/{request,verify-old,confirm}` برای member/coach/reception
در HTTP مجاز بودند (dependency نقش) ولی `enforce` «نه» می‌گفت ⇒ ۱۵ ردیف allow صریح اضافه شد تا اگر
guard سراسری policy روشن شود، نشست و تغییر شماره نشکند.

پس از اصلاح: `test_policy_matches_artifact_for_every_cell` = ۰ واگرایی.

## mutation (شاهد: `mutation-proof.txt`)

| ID | جهش | نتیجه |
|---|---|---|
| M31 | حذف `("coach","/api/v1/members/me/checkins","*")` | **۳ failed** ✔ |
| M32 | خنثی‌کردن `DENIES += _DENY_TAIL` | **۲ failed** — دقیقاً ۲۸ سلول ✔ |

بازگردانی: `sha256 73598d95…` مطابق (OK).

## چه چیزی اثبات نمی‌شود

- ترتیب validation پیش از guard (۴۲۲) — در `SEC-09`.
- محتوای پاسخ و redaction فیلد حساس — **G15، دور ۱۲**.
