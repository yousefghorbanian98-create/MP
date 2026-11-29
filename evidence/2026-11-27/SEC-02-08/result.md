# SEC-02…08 — بستن بستهٔ A (دور ۱۴)

تاریخ: ۲۰۲۶-۱۱-۲۷ · شاخه: `arena/3c08bfbd-mp` · پیش‌نیاز: G14/G15 (۱۱–۱۲)، کشف دو-ریشه (۱۳)

هر بند یک گیت کوچک گرفت؛ پنج گیت تازه = G19…G23 و پنج جهش قرمز (M38…M42).

| بند | گیت | فایل | تست | جهش |
|---|---|---|---|---|
| SEC-02 | G19 `FINANCE_GRANT_MATRIX` | `test_sec02_grants_gate.py` | ۲۲ | M38 |
| SEC-06 (+SEC-04) | G20 `SESSION_POLICY_AND_REVOCATION` | `test_sec04_session_gate.py` | ۶ | M39 |
| SEC-05 | G21 `OTP_LOGIN_CONTRACT` | `test_sec05_otp_gate.py` | ۸ | M40 |
| SEC-07 | G22 `IDENTITY_FROM_SERVER` | `test_sec07_identity_gate.py` | ۵ | M41 |
| SEC-08 | G23 `STUDIO_ROUTE_GUARD` | `staffAuthGuardGate.test.ts` | ۵ | M42 |

## یافتهٔ امنیتی واقعی (SEC-02) — کد اصلاح شد

`GET /payments/finance/summary`، `GET /payments/finance/export.csv` و `POST /payments/finance/commission`
هیچ guard مجوزی نداشتند: **manager بدون `finance.read`/`finance.write` کل درآمد باشگاه را می‌دید و
کمیسیون می‌ساخت (۲۰۰)**. سه `Depends(require_grant(...))` اضافه شد:

```text
GET  /payments/finance/summary      → require_grant("finance.read")
GET  /payments/finance/export.csv   → require_grant("finance.read")
POST /payments/finance/commission   → require_grant("finance.write")
```

پنج تست موجود که این مسیرها را با manager/admin می‌خواندند، مجوز را صریح گرفتند
(`test_classes_finance`, `test_m59_shop` ×۲, `test_sandbox_bank`) — رفتار امنیتی تغییر کرد، نه تست شل شد.

## یافتهٔ دوم (SEC-06) — ابزار تست دور زدن revocation را نمی‌دید

`SEC-09` در سلول‌های auth-state بدنهٔ `{}` می‌فرستاد ⇒ ۴۲۲، و بررسی «۴۰۱ بعد از revoke» شرطی بود
(`if status in (200,204)`)، پس **هرگز اجرا نمی‌شد**. در G20 نشست با `hash_token(refresh_token)` ساخته
می‌شود و logout با توکن خام همان نشست صدا زده می‌شود؛ هر چهار سناریو (logout، logout-all، refresh بعد از
logout، ابطال ردیف) واقعاً ۴۰۱ می‌دهند. `_actors.create_session_actor` همین الگو را برای گیت‌های بعدی می‌دهد.

## جهش‌ها (شاهد: `mutation-proof.txt`)

| ID | جهش | نتیجه |
|---|---|---|
| M38 | حذف guard `finance.read` از خلاصهٔ مالی | **۱ failed** ✔ (اولین اجرا سبز ماند ⇒ گیت ضعیف بود، تست «manager بدون read» اضافه شد) |
| M39 | نادیده‌گرفتن `revoked_at` در `get_current_user` | **۲ failed** ✔ |
| M40 | همیشه‌روشن‌کردن echo کد توسعه | **۲ failed** ✔ |
| M41 | پذیرفتن نقش از ادعای توکن به‌جای DB | **قرمز** ✔ |
| M42 | حذف اعتبارسنجی نقش در `roleFromToken` | **۱ failed** ✔ |

همه با `sha256` بازگردانی شدند (`OK`).

## SEC-10

`SEC-10` (بازبین مستقل امنیتی) بیرون از این فضاست ⇒ `DEVICE_REQUIRED`؛ ادعا نمی‌شود.

## خروجی‌ها

```text
$ pytest test_sec02_grants_gate.py test_sec04_session_gate.py test_sec05_otp_gate.py test_sec07_identity_gate.py -q
41 passed
$ npx vitest run tests/staffAuthGuardGate.test.ts   → 5 passed
$ npx vitest run tests/gateIndexGate.test.tsx       → 4 passed (۲۳ ردیف)
```
