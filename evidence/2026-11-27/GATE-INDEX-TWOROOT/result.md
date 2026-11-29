# GATE-INDEX-TWOROOT — دور ۱۳ (بستن بستهٔ A: سه مورد مالک)

تاریخ: ۲۰۲۶-۱۱-۲۷ · شاخه: `arena/3c08bfbd-mp` · پیش‌نیاز: G11 (دور ۱۰)، G14/G15 (دور ۱۱–۱۲)

## ① کشف دو-ریشه در `GATE_INDEX_COMPLETE`

پیش‌تر فقط `mp-app/studio/tests/*Gate.test.ts(x)` کشف می‌شد؛ پنج گیت pytest بیرون از کشف بودند و
حذفشان گیت را سبز می‌گذاشت. حالا:

| ریشه | الگو (بدون استثنا) | تعداد امروز |
|---|---|---|
| Studio | `mp-app/studio/tests/*Gate.test.ts(x)` | ۱۰ |
| Backend | `mp-app/backend/tests/integration/test_*_gate.py` | ۸ |

**یکدست‌سازی نام (پیش‌نیاز کشف):** `test_sec09_role_matrix.py` ⇒ `test_sec09_role_matrix_gate.py`
(`git mv`؛ ارجاع import در `test_sec09_policy_gate.py` و ردیف G12 به‌روز شد).

**چیزی که کشف تازه فوراً گرفت — سه گیت ثبت‌نشده:**

| ردیف تازه | فایل | تست | جهش |
|---|---|---|---|
| G16 `COVERAGE_THRESHOLDS_PINNED` | `test_coverage_gate.py` | ۶ | M35 (آستانهٔ engine ۹۵→۹۴) قرمز |
| G17 `SAFETY_SCREEN_GATE` | `test_m56_safety_gate.py` | ۸ | M36 (`blocked`→`clear`) قرمز |
| G18 `FACE_SELF_ENROLL` | `test_m61_face_member_gate.py` | ۵ | M37 (حذف allow ثبت چهره) قرمز |

سه جهش با خروجی خام در `mutation-proof.txt` و بازگردانی sha256 `OK`.

**رگرسیون خودِ گیت:** ورودی سنتتیک در **هر دو ریشه** (`zzNewGate.test.tsx` و `test_zz_new_gate.py`).

```text
$ npx vitest run tests/gateIndexGate.test.tsx
4 passed (4)       # ۱۸ ردیف، ۱۸ فایل کشف‌شده، دو ریشه
```

## ② دقیق‌کردن assert تست M59

پیش‌تر `"مجاز نیست"` عمومی پذیرفته می‌شد — یعنی هر ۴۰۳ دیگری هم تست را سبز می‌کرد (نقد درست مالک).
حالا دو پیام **دقیق** پذیرفته می‌شود:

- لایهٔ روت: `super_admin` یا `مالک`
- لایهٔ سیاست: `نقش admin برای POST /api/v1/shop/products` (نقش + همان operation)

`"مجاز نیست"` تنها حذف شد؛ ۴۰۳ بودن هم assert مستقل با پیام دارد.

## ③ جداسازی `CONTENT_SCANNED` از `SEC_GATED`

| متریک | تعریف | مقدار |
|---|---|---|
| `SEC_GATED` | سلول (route × role) که **پاسخ HTTP واقعی** گرفت | ۹۷۸ |
| `CONTENT_SCANNED` | پاسخی که **بدنهٔ JSON آن** بازرسی شد | ۳۴۰ |

در `test_sensitive_field_gate.py` به ثابت `CONTENT_SCANNED = 340` تبدیل شد و در
`AUTOPILOT.md` (قالب گزارش) و `STATE-AUTOPILOT.md` (جدول تعریف) جدا ثبت شد. جمع‌زدن این دو
«۹۷۸ سلول محتوا سنجیده شد» می‌سازد که دروغ است: بدنهٔ POST/PATCH و پاسخ‌های ۴۰۱/۴۰۳ خوانده نمی‌شود.

## خروجی‌ها

```text
$ python -m pytest tests/integration/test_sec09_policy_gate.py tests/integration/test_sec09_role_matrix_gate.py tests/integration/test_retention_gate.py -q
987 passed, 1 skipped

$ python -m pytest tests/integration/test_m59_shop.py tests/integration/test_sensitive_field_gate.py -q
46 passed

$ npx vitest run tests/gateIndexGate.test.tsx
4 passed
```
