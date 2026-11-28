PROGRAM_REVIEW_SERVER_TRUTH — G10 (دور ۶/۹، STAFF-03 / PWA-42)
=============================================================

## کلاس خطایی که بسته می‌شود

تأیید/رد برنامه با **دیالوگ مرورگری** (`window.prompt`) گرفته می‌شد و پیام موفقیت
(«برنامهٔ #id تأیید شد») **از کلاینت** ساخته می‌شد، بی‌آنکه `status`/`approved_by`
سرور خوانده شود. اگر سرور رد می‌کرد یا وضعیت تغییر نمی‌کرد، کاربر همان موفقیت را
می‌دید.

## قفل‌ها (`tests/programReviewGate.test.tsx`، ۴ تست)

| # | قفل | نوع |
|---|---|---|
| ۱ | کل `src/` بدون `window.prompt|confirm|alert` (Q11) | static |
| ۲ | تأیید: `POST /programs/{id}/approve` ⇒ بازخوانی (`onSettled`) و متن از `status` سرور + `approved_by` | رفتاری |
| ۳ | سرور `draft` بدهد ⇒ «تأیید ثبت نشد»، نه موفقیت | رفتاری (fail-closed) |
| ۴ | رد: `{reason}` ≥۳؛ دلیل کوتاه ⇒ صفر درخواست؛ بازخوانی بعد از نوشتن | رفتاری |

## تغییر محصول

- `components/ProgramReviewActions.tsx` (تازه): تأیید/رد با `Popconfirm`/`Modal` antd،
  دلیل ≥۳، و متن نتیجه از پاسخ سرور: `وضعیت سرور: <status>` + `تأییدکننده: #<id>` +
  «دلیل ثبت‌شده» از `reject_reason`.
- `pages/Programs.tsx`: `window.prompt` و پیام‌های ساختگی حذف شد؛ اکشن به کامپوننت سپرده شد.
- `PaymentPanel.tsx`: `window.confirm` بازگشت وجه به `Popconfirm` تبدیل شد (همان کلاس خطا).

## یافتهٔ واقعی زمان ساخت

گیت static در اجرای اول `src/components/PaymentPanel.tsx` را به‌عنوان متخلف پیدا کرد
(`window.confirm` برای refund). به‌جای استثنا کردن فایل، خودِ کد اصلاح شد و تست قبلی
(`tests/paymentPanel.test.tsx`) هم به کلیک روی دکمهٔ `Popconfirm` به‌روز شد. این تغییر
رفتار محصول است، نه تطبیق تست با کد.

## جهش‌ها

- **M19** متن موفقیت ثابت مستقل از سرور ⇒ **۱ failed / ۳ passed**.
- **M20** بازگشت `window.prompt` در مسیر رد ⇒ **۱ failed / ۳ passed** (قفل static).

## باز (ادعا نمی‌شود)

`GAP:` `ProgramOut` فیلد `version` ندارد؛ «تغییر نسخه» فقط با `engine_version` قابل
ردیابی است و ادعای نسخه‌بندی کامل نمی‌شود. نمایش نسخهٔ مجاز به عضو (member view) در
دامنهٔ MEM-XX است.
