# فهرست دروازه‌های برداری (GATES INDEX)

هر دور با یک دروازهٔ برداری بسته می‌شود که **همان کلاس خطا** را قفل می‌کند و با یک
جهشِ قرمز اثبات شده است. این فهرست مرجع یکتاست: اگر گیت حذف یا بی‌اثر شود،
`tests/gateIndexGate.test.tsx` قرمز می‌شود.

| گیت | شناسه | فایل | تست | جهش |
|---|---|---|---|---|
| G1 | `STAFF_WRITES_403` | `mp-app/backend/tests/integration/test_staff_ownership_gate.py` | ۷۰ | M1, M2, M16 |
| G2 | `STAFF_ROUTE_COMPLETENESS` | `mp-app/studio/tests/staffRouteMap.test.ts` | ۴ | M7 |
| G3 | `UI_LIBRARY_BUDGET` | `mp-app/studio/tests/uiLibrary.test.ts` | ۵ | Q11-budget |
| G4 | `MEMBER_CHAT_NO_OPTIMISTIC` | `mp-app/studio/tests/memberChat.test.tsx` | ۷ | M12b |
| G5 | `PAYMENT_NO_APPROVE` | `mp-app/studio/tests/paymentNoApproveGate.test.ts` | ۳ | M13a, M13b |
| G6 | `BOOKING_STATUS_FROM_SERVER` | `mp-app/studio/tests/staffClasses.test.tsx` | ۹ | M14, M15b |
| G7 | `RECEIPT_REVIEW_CONTRACT` | `mp-app/studio/tests/receiptReviewGate.test.tsx` | ۴ | M17, M18b |
| G8 | `PROGRAM_REVIEW_SERVER_TRUTH` | `mp-app/studio/tests/programReviewGate.test.tsx` | ۴ | M19, M20 |
| G9 | `MONEY_SERVER_SOURCE` | `mp-app/studio/tests/moneySourceGate.test.tsx` | ۵ | M21, M22 |
| G10 | `A11Y_KEYBOARD_AND_RTL` | `mp-app/studio/tests/a11yKeyboardGate.test.tsx` | ۴ | M23, M24 |
| G11 | `GATE_INDEX_COMPLETE` | `mp-app/studio/tests/gateIndexGate.test.tsx` | ۳ | M25, M26 |

> شمارش «تست» از خودِ فایل‌ها در `tests/gateIndexGate.test.ts` بازخوانی و با این جدول
> تطبیق داده می‌شود (حدِ پایین، نه سقف)؛ اگر فایلی برود یا خالی شود، گیت قرمز می‌شود.
