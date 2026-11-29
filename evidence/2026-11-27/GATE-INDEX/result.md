GATE_INDEX_COMPLETE — G11 (دور ۹/۹، بستن استیج)
==============================================

## کلاس خطایی که بسته می‌شود

دروازهٔ برداری می‌تواند **در سکوت** حذف یا خالی شود و کسی نفهمد: تست پاک می‌شود،
فایل جابه‌جا می‌شود، یا فهرست گیت‌ها کهنه می‌ماند. این گیت فهرست را به کد وصل می‌کند.

## قفل‌ها (`tests/gateIndexGate.test.tsx`، ۳ تست)

| # | قفل |
|---|---|
| ۱ | هر ردیف `docs/MuscleParadise/GATES-INDEX.md` به فایل موجود اشاره کند و آن فایل ≥۲ تست داشته باشد (TS: `it(`, Python: `def test_`) |
| ۲ | فهرست کامل باشد (≥۱۱ ردیف)، شناسه تکراری نداشته باشد، و ۱۰ فایل گیتِ جهش‌دار در آن حاضر باشند |
| ۳ | هر ردیف ستون جهش (اثبات قرمز) غیرخالی داشته باشد |

## جهش‌ها

- **M25** حذف ردیف `G11` ⇒ **۲ failed / ۱ passed**.
- **M26** مسیر ناموجود در ردیف `MONEY_SERVER_SOURCE` ⇒ **۲ failed / ۱ passed**.
- بازگردانی فایل فهرست بایت‌به‌بایت تأیید شد (`sha256sum -c`).

## فهرست نهایی (۱۱ گیت)

`STAFF_WRITES_403` · `STAFF_ROUTE_COMPLETENESS` · `UI_LIBRARY_BUDGET` ·
`MEMBER_CHAT_NO_OPTIMISTIC` · `PAYMENT_NO_APPROVE` · `BOOKING_STATUS_FROM_SERVER` ·
`RECEIPT_REVIEW_CONTRACT` · `PROGRAM_REVIEW_SERVER_TRUTH` · `MONEY_SERVER_SOURCE` ·
`A11Y_KEYBOARD_AND_RTL` · `GATE_INDEX_COMPLETE`
