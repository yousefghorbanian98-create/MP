# بستهٔ A — گزارش پایانی (دورهای ۱۱–۱۴)

شاخه: `arena/3c08bfbd-mp` · PR #40 · پیش‌نیاز: PR #39 (merge شد)

## اقلام

| بند | وضعیت | شاهد |
|---|---|---|
| SEC-01 (G14 `SEC09_POLICY_DENIED`) | DONE — ۹۷۸ سلول سیاست، ۴۳ واگرایی بسته شد | دور ۱۱ |
| SEC-02 (G19 `FINANCE_GRANT_MATRIX`) | DONE — **حفرهٔ واقعی بسته شد** | دور ۱۴ |
| SEC-03 (owner-only نقش/grant) | DONE — در G19 (۱۵ مسیر، ارتقای خود، ساخت super_admin) | دور ۱۴ |
| SEC-04 + SEC-06 (G20 `SESSION_POLICY_AND_REVOCATION`) | DONE — **ابزار تست ابطال اصلاح شد** | دور ۱۴ |
| SEC-05 (G21 `OTP_LOGIN_CONTRACT`) | DONE | دور ۱۴ |
| SEC-07 (G22 `IDENTITY_FROM_SERVER`) | DONE | دور ۱۴ |
| SEC-08 (G23 `STUDIO_ROUTE_GUARD`) | DONE | دور ۱۴ |
| SEC-09 (G15 `SENSITIVE_FIELD_SCOPING` + `CONTENT_SCANNED`) | DONE | دور ۱۲–۱۳ |
| SEC-10 (بازبین مستقل امنیتی) | `DEVICE_REQUIRED` — ادعا نمی‌شود | — |

## دو یافتهٔ واقعی

۱. **پول باشگاه بدون مجوز (SEC-02):** `GET /payments/finance/summary`، `GET /payments/finance/export.csv`،
`POST /payments/finance/commission` هیچ `Depends(require_grant(...))` نداشتند ⇒ manager بدون
`finance.read`/`finance.write` پاسخ ۲۰۰ می‌گرفت (درآمد کل + ساخت کمیسیون). سه guard اضافه شد.

۲. **تست ابطال نشست هرگز اجرا نمی‌شد (SEC-06):** سلول‌های auth-state در SEC-09 بدنهٔ خالی می‌فرستادند ⇒
۴۲۲، و probe فقط در صورت ۲۰۰/۲۰۴ اجرا می‌شد. G20 نشست را با `hash_token(refresh_token)` می‌سازد و
logout/logout-all/refresh-after-logout/ابطال ردیف همه ۴۰۱ می‌گیرند.

## متریک‌های بسته (با فرمان)

| متریک | مقدار | فرمان |
|---|---|---|
| `SEC_GATED` | ۹۷۸/۹۷۸ | `pytest test_sec09_role_matrix_gate.py test_sec09_policy_gate.py test_sensitive_field_gate.py -q` → `989 passed` |
| `CONTENT_SCANNED` | ۳۴۰ | ثابت در `test_sensitive_field_gate.py` (google/judge مستقل از `SEC_GATED`) |
| `GATE_COVERAGE` | ۲۳/۲۳ | `npx vitest run tests/gateIndexGate.test.tsx` → `4 passed` |
| `STAFF_GATED` | ۶۶ | تعریف یخ‌زدهٔ دور ۱۱؛ این دور بازسنجی نشد (نه ادعای تازه) |
| `STAFF_PAGES` / `MEMBER_ROUTES` / `MEMBER_SCREENS` | ۱۲ / ۱۱ / ۱۱ | همان تعریف یخ‌زده |
| `TODO_DONE` / `OPEN_TESTIDS` | ۷ / ۰ | همان تعریف یخ‌زده |

## جهش‌ها

| ID | گیت | نتیجه |
|---|---|---|
| M31/M32 | G14 | قرمز (دور ۱۱) |
| M33/M34 | G15 | قرمز (دور ۱۲) |
| M35–M37 | G11/G16–G18 | قرمز (دور ۱۳) |
| M38–M42 | G19–G23 | قرمز (دور ۱۴) — M38 بار اول **سبز** ⇒ گیت تقویت شد |

`MUTATIONS_PROVEN = 12/12` · همهٔ بازگردانی‌ها با sha256 (`OK`).

## حمله‌های خصمانه (این بسته)

`adversarial.txt`: ① حذف ردیف G23 از فهرست ⇒ `GATE_INDEX_COMPLETE` قرمز ② افزودن گیت ثبت‌نشده در **هر دو**
ریشه ⇒ قرمز ③ بازگرداندن کد ناامن (= M38) ⇒ قرمز. بازآزمون بعد از بازگردانی: `4 passed` / `22 passed`.

## Skipها

`SKIPPED: 18` — backend ۳: `tree-sitter` نصب نیست (`test_dart_gate`)، `java/apktool` نیست
(`test_apk_deep_audit`)، ADR-008 Proposed (`test_retention_gate`, `OWNER_DECISION`).
studio ۱۵ در ۴ فایل: سه فایل `liveContract*` (۹+۴+۱) نیازمند backend زندهٔ میزبان — `DEVICE_REQUIRED`،
و `driver/cli` (۱) نیازمند شبیه‌ساز.

## تصمیم‌های باز

- `OWNER_DECISION`: دامنهٔ PII برای coach در `admin/members-summary` (تلفن عضو).
- `OWNER_DECISION`: بازیگر/دلیل `POST /payments/{id}/verify`.
- `BLOCKED`: MEM-16.
- `RELEASE = NO-GO` (تصمیم مالک).
