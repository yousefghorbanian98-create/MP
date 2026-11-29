GATE_INDEX_COMPLETE — کشف پویا (P0 دور ۱۰)
=========================================

## شکافی که داور با دو آزمایش نشان داد

| آزمایش داور | نتیجهٔ نسخهٔ دور ۹ |
|---|---|
| ساخت `tests/zzNewGate.test.tsx` (۲ تست) | `gateIndexGate` **۳ passed** — هیچ اعتراضی |
| ساخت `tests/zzG2.test.ts` (کپی گیت موجود) | **۳ passed** |

علت: `EXPECTED_GATE_TEST_FILES` یک فهرست **دستی** بود؛ گیت فقط می‌سنجید «این ۱۱ نام
در جدول هستند»، نه «هر گیت موجود در مخزن ثبت شده است». یعنی همان کلاس باگی که
خودش برای گرفتنش ساخته شده بود، در خودش زنده بود.

## رفع

1. **یکدستی نام‌گذاری** (پیش‌نیاز کشف): پنج فایل با `git mv` هم‌نام الگو شدند
   (`staffRouteMap` → `staffRouteCompletenessGate`, `memberChat` → `memberChatGate`,
   `staffClasses` → `staffClassesGate`, `uiLibrary` → `uiLibraryGate`,
   `paymentNoApproveGate.test.ts` → `.test.tsx`). الان ۱۰ فایل `tests/*Gate.test.ts(x)`.
2. **`tests/helpers/gateIndex.ts`** (منطق خالص): `discoverGateFiles`, `parseIndex`,
   `coverageProblems` — سه بررسی: گیت کشف‌شدهٔ ثبت‌نشده، ردیف با فایل ناموجود،
   ردیف Studio با نام غیرالگو.
3. **گیت بازنویسی‌شده** چهار تست دارد: پوشش دوطرفه · حدِ پایین (≥۱۰ فایل/≥۱۱ ردیف)
   · ≥۲ تست واقعی + ستون جهش غیرخالی · **رگرسیون خودِ گیت** با ورودی سنتتیک.

## جهش‌ها (`mutation-proof.txt`)

- **M27** — همان آزمایش دستی داور، این‌بار روی دیسک: ساخت `zzNewGate.test.tsx`
  ⇒ **۲ failed / ۲ passed** با پیام
  «گیت کشف‌شده در فهرست نیست: mp-app/studio/tests/zzNewGate.test.tsx»؛ حذف فایل ⇒ ۴ سبز.

## محدودیت

این گیت **وجود و ثبت** گیت‌ها را می‌سنجد، نه کیفیت قفلشان. «گیت توخالی» (تست‌های
بی‌اثر با نام Gate) با این تنها گرفته نمی‌شود؛ جهش هر گیت همان کار را می‌کند و در
`GATES-INDEX.md` ستون جهش برای همین اجباری است.
