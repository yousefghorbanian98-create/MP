# دور ۲۰ — حسابرسی MEM/STAFF/INV در برابر گیت‌ها

## تصحیح‌های مالک (قبل از حسابرسی)

### ① G37: الگو باز شد

نسخهٔ قبلی فقط `value:\s*"zarinpal"` را می‌گرفت. اثباتِ حفره (همین دور اجرا شد):

```
old-pattern matches '<option value="zarinpal">': False
old-pattern matches 'kind: "zarinpal" | "card_to_card"': False
```

پس `<option value="zarinpal">` و unionِ `kind:` در `lib/api.ts` از گیت **سبز** رد می‌شدند —
دقیقاً همان دو موردی که مالک گفت. تغییرها:

- گیت حالا **همهٔ** `src/**/*.{ts,tsx}` را می‌گردد و هر توکن `zarinpal|idpay` را در هر شکلی
  (`value:`, `value=`, `kind:`, union، مقایسه، آرگومان) ممنوع می‌کند.
- دو جای واقعی که مانده بود اصلاح شد: `ShopGateway.kind` و `checkoutCart(method)` در
  `mp-app/studio/src/lib/api.ts` — بک‌اند فقط `wallet|card|cash|card_to_card` می‌پذیرد،
  پس `"zarinpal"` در تایپ یک دروغ بود.
- جهش‌ها: **M72** `<option value="zarinpal">` در `Shop.tsx` ⇒ قرمز؛ **M73** برگرداندن union ⇒ قرمز.

### ② شمارش G36

`GATES-INDEX` می‌گفت ۵ تست، واقعیت **۶** بود (تست `test_response_never_carries_the_stored_path`
در همان دور اضافه شده بود). تصحیح شد؛ G37 هم از ۶ به **۷** و ستون جهشش `M70, M72, M73` شد.

## ③ حسابرسی MEM/STAFF/INV

فایل: `evidence/2026-11-27/BATCH-E/mem-staff-inv-audit.md` — ۳۳ ردیف، هر ردیف با **مسیرِ موجود
روی دیسک** یا گیتِ ثبت‌شده.

```
AUDIT_COUNTS: DONE=31 PARTIAL=1 BLOCKED=0 DEVICE_REQUIRED=0 STAGING_REQUIRED=0 OWNER_DECISION=1
```

| خانواده | نتیجه |
|---|---|
| MEM-01…15 | `DONE` — هر ردیف به پوشهٔ شاهدِ خودش (`evidence/2026-11-27/MEM-xx/…`) اشاره دارد |
| MEM-16 | `OWNER_DECISION` — policy نشست/آفلاین (چه داده‌ای آفلاین رمز شود، پس از logout چه پاک شود) |
| STAFF-01…08 | `DONE` — هر ردیف یک گیت یا تست مخصوص (`staffRouteCompletenessGate`, `programReviewGate`, `staffClassesGate`, `receiptReviewGate`, `moneySourceGate`, `adminPermissions`, `a11yKeyboardGate`) |
| INV-01…08 | `DONE` — G25 + `scripts/verify_inv_crosswalks.py` (crosswalk v2 با digest) |
| INV-09 | `PARTIAL_SINCE=20` — باقی‌مانده: **ماتریس پذیرش ماشین‌ساز** از `routes.json` (precondition/نقش مجاز/نقش غیرمجاز/خطا/test-id) |

اعتبارسنج `scripts/verify_family_audit.py` + گیت **G39 `FAMILY_AUDIT_COMPLETE`** (۹ تست):
مسیر شاهدِ حذف‌شده (M74)، `DONE` با پیش‌نیاز باز (M75)، `G##` ناموجود، `/api` ناموجود در
`routes.json`، وضعیت ناشناس، عدد دستی، و حذف یک شناسهٔ TODO — همه قرمز می‌شوند.

## ④ `BUILD-SATURATED` — بعد از حسابرسی

**نتیجه: هنوز no — ولی حالا فقط یک بند نام‌دار مانده.**

- ماتریس بستهٔ E: `DONE=14 PARTIAL=0 DEVICE_REQUIRED=12 STAGING_REQUIRED=5 OWNER_DECISION=5`
- حسابرسی MEM/STAFF/INV: `DONE=31 PARTIAL=1 OWNER_DECISION=1`
- کار ساختنیِ باقی‌مانده: **INV-09** (ماتریس پذیرش ماشین‌ساز). بقیهٔ بندها یا `DONE`اند یا به
  دستگاه/staging/تصمیم مالک نیاز دارند.

یعنی «۹۲ تیک باز» توهمِ عددی بود: ۳۱ بندِ آن‌ها شاهد دارند و ۹۲ تیک فقط checkboxهای
به‌روزنشده‌اند. دور بعد: INV-09 را بساز؛ بعد از آن `BUILD-SATURATED=yes` قابل دفاع است.
`RELEASE=NO-GO` بدون تغییر.
