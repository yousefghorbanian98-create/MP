# SENSITIVE-FIELDS — G15 `SENSITIVE_FIELD_SCOPING` (دور ۱۲ · بستهٔ A)

تاریخ: ۲۰۲۶-۱۱-۲۷ · شاخه: `arena/3c08bfbd-mp` · پیش‌نیاز: G14 (دور ۱۱)

## قرارداد

| مورد | مقدار |
|---|---|
| فایل تست | `mp-app/backend/tests/integration/test_sensitive_field_gate.py` |
| گستره | ۹۹ operation GET × نقش‌های مجاز = **۳۴۰ درخواست واقعی** |
| سنجهٔ قبلی | `SEC-09`/G14 فقط کد وضعیت و تصمیم سیاست؛ پاسخ ۲۰۰ نامبرده نمی‌شد |
| کلیدهای ممنوع | `password*`, `otp*`, `refresh_token`, `token_hash`, `session_id`, `secret`, `api_key`, `card_number`, `cvv` |
| قلمرو PII | `PII_SCOPE` اعلام‌شده به‌ازای مسیر (جدول زیر) |

## خروجی (دستور-اول)

```text
$ cd mp-app/backend && python -m pytest tests/integration/test_sensitive_field_gate.py -q
4 passed, 1 warning in 6.25s
```

| تست | چه چیزی را قفل می‌کند |
|---|---|
| `test_forbidden_keys_never_appear` | ۳۴۰ پاسخ اسکن شد، ۵۰+ پاسخ غیرخالی؛ **صفر** کلید ممنوع (گیتِ شمارش قفل است، نه حدس) |
| `test_pii_stays_in_self_scope` | `phone`/`emergency_contact`/`birth_date`/`national_id` فقط در `PII_SCOPE` |
| `test_member_cannot_read_another_member` | عضو A روی رکورد عضو B: ۴۰۳ (مالکیت افقی، نه فقط نقش) |
| `test_own_record_is_still_reachable` | گیت با بستن همه‌چیز سبز نمی‌شود: عضو رکورد و شمارهٔ خودش را می‌بیند |

## قلمرو PII (اعلام‌شده، نه حدس)

| مسیر | کلیدهای مجاز | دلیل |
|---|---|---|
| `/members/me`, `/auth/me` | همهٔ PII | پاسخ خودِ کاربر |
| `/admin/members-summary` | `phone` | جدول STAFF-02 (تماس/جست‌وجو). دامنهٔ نقش‌ها = `OWNER_DECISION` در STATE |
| `/admin/users` | `phone` | مدیریت حساب، فقط super_admin (SEC-03) |
| `/reports/confidential/{member_id}` | `phone`, `birth_date` | بخش هویت گزارش محرمانه، دسترسی DENY‌شده برای member/manager |

## mutation (شاهد: `mutation-proof.txt`)

| ID | جهش | نتیجه |
|---|---|---|
| M33 | افزودن `emergency_contact` به items خلاصهٔ اعضا | **قرمز** (خارج از قلمرو) ✔ |
| M34 | افزودن `password_hash` به پاسخ | **قرمز** (۱۰ نشت در ۵ نقش) ✔ |

بازگردانی: `sha256 7d03a033…` مطابق (OK).

## چه چیزی اثبات نمی‌شود

- نشت PII در log/metrics/prompt (PRIV-02، بستهٔ C).
- مسیرهای غیر-GET (بدنهٔ POST/PATCH) — SEC-09/G14.
