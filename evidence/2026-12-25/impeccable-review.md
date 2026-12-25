# ممیزی Impeccable — PWA استودیو (۲۰۲۶-۱۲-۲۵)

ابزار: `npx impeccable@latest detect` (نسخهٔ CLI از `github.com/pbakaus/impeccable`، بدون حساب و بدون کلید API).
روش: دو پاس واقعی روی build تولیدی استودیو (`vite build` + `vite preview` روی `http://127.0.0.1:4173`) با بک‌اند seedشده:

1. **پاس منبع:** `npx impeccable detect src/` روی ۱۱۲ فایل `.ts/.tsx/.css`.
2. **پاس صفحهٔ رندرشده:** `--cdp 9222 --target <route> --no-advisory` روی ۲۷ مسیر (۲ عمومی + ۱۴ کارکنان با نقش `manager` + ۱۱ مسیر عضو با شمارهٔ `09121000001`). صفحه‌ها با Chromium 131 سندباکس و پروفایل پین‌شده دیده شدند.

خروجی خام: `/tmp/impeccable-url.txt` (داخل مخزن نیست)؛ این فایل خلاصهٔ اعداد و نمونه‌هاست.

## ۱. پاس منبع (۱۱۲ فایل)

| یافته | محل | معنا |
|---|---|---|
| `border-accent-on-rounded` ×۲ | `src/pages/CheckIn.tsx:47` (`border-t-2`, `border-b-2`) | مرز ضخیم روی کارت گوشه‌گرد؛ حذف مرز یا گوشه |
| `codex-grid-background` (advisory) | `src/styles/index.css:174` | شبکهٔ خطی تزئینی در `.mp-shell-bg` |

## ۲. پاس صفحه‌های رندرشده

۲۷ مسیر، **۲۰۵ یافتهٔ اصلی** روی ۲۵ مسیر احرازشده (به‌علاوهٔ ۵ یافته در `/welcome` و `/login`).

| قاعده | تعداد | نمونه |
|---|---:|---|
| `wide-tracking` | ۵۶ | `letter-spacing: 0.16em`/`0.12em` روی متن فارسی در برچسب بخش‌ها و گروه‌های سایدبار |
| `undersized-ui-text` | ۵۰ | متن ۱۰px در سایدبار و برچسب‌های `نگاه کلی`، `اعضا و عملیات`، `ریسک متوسط` |
| `tiny-text` | ۳۵ | متن ۱۱px در همهٔ مسیرهای عضو و چند صفحهٔ کارکنان (`classes`، `analytics`، `checkin`) |
| `radial-spotlight-glow` | ۲۵ | هالهٔ `#bcf053` در `.mp-shell-bg` (همهٔ صفحات کارکنان) و `.mp-app` (همهٔ صفحات عضو) |
| `low-contrast` | ۱۶ | `3.6:1` برای متن/placeholder خاکستری `#636c72`/`#626c71` روی `#091015`/`#080e12`؛ و در `finance` متن `#ebeff2` روی `#bcf053` = `1.2:1` |
| `nested-cards` | ۱۱ | کارت داخل کارت در `dashboard`، `finance`، `expenses`، `chat` و صفحه‌های عضو |
| `skipped-heading` | ۴ | `dashboard`، `checkin`، `programs`، `chat`: h1 سپس h3 |
| `dark-glow` | ۴ | سایهٔ درخشان لیمویی در `finance`، `programs`، `chat` |
| `cramped-padding` | ۳ | محتوای چسبیده به مرز `.surface-card` در `programs`، `chat`، `expenses` |
| `first-viewport-column-overflow` | ۱ | `checkin`: ستون ۱۷۷٪ بلندتر از viewport |

## ۳. تفکیک هر صفحه

| مسیر | یافته | نکتهٔ اصلی |
|---|---:|---|
| `/staff/dashboard` | ۱۱ | هاله، ۳ متن ۱۰px، ۴ wide-tracking، پرش h1→h3، کارت تودرتو |
| `/staff/members` | ۱۰ | بعد از بازطراحی: فقط مشکلات پوسته (هاله، سایدبار ۱۰px، wide-tracking) و کنتراست placeholder جست‌وجو؛ `nested-cards` رفع شد |
| `/staff/classes` | ۱۶ | ۷ متن ۱۱px |
| `/staff/checkin` | ۱۴ | سرریز ستون در viewport اول + پرش عنوان + ۳ متن ۱۱px |
| `/staff/finance` | ۱۳ | کنتراست `1.2:1` متن روی دکمهٔ لیمویی + ۲ سایهٔ درخشان + کارت تودرتو |
| `/staff/analytics` | ۳۰ | بیشترین یافته: ۱۱ متن ۱۰px و ۱۳ متن ۱۱px |
| `/staff/programs` | ۱۳ | padding چسبیده + سایهٔ درخشان + پرش عنوان |
| `/staff/nutrition` | ۹ | فقط مشکلات پایه‌ای پوسته |
| `/staff/settings` | ۹ | فقط مشکلات پایه‌ای پوسته |
| `/staff/shop` | ۹ | فقط مشکلات پایه‌ای پوسته |
| `/staff/assessment` | ۹ | فقط مشکلات پایه‌ای پوسته |
| `/staff/chat` | ۱۳ | کارت تودرتو + padding چسبیده + سایهٔ درخشان + پرش عنوان |
| `/staff/expenses` | ۱۱ | کارت تودرتو + padding چسبیده |
| `/staff/history` | ۹ | فقط مشکلات پایه‌ای پوسته |
| `/member` و ۱۰ زیرمسیر | هر کدام ۲–۳ | هالهٔ `.mp-app`، متن ۱۱px، کارت تودرتو در ۷ مسیر |
| `/welcome` | ۲ | هالهٔ spotlight + متن ۱۱px |
| `/login` | ۳ | دو هالهٔ radial + کارت تودرتو |

## ۴. اولویت پیشنهادی رفع

1. **P0 — دسترس‌پذیری:** کنتراست دکمهٔ لیمویی در `finance` (`1.2:1`)؛ ۱۶ مورد کنتراست ۳.۶:۱ متن کمکی و placeholder؛ ۴ پرش سطح عنوان.
2. **P0 — خوانایی فارسی و اندازه:** حذف `letter-spacing` از متن فارسی (۵۶ مورد)؛ رساندن متن ۱۰px و ۱۱px به کف ۱۲px (۸۵ مورد)؛ رفع سرریز viewport در `checkin`.
3. **P1 — حذف تزئین کلیشه‌ای:** هالهٔ radial در پوسته و `.mp-app` (۲۵ صفحه)؛ سایه‌های درخشان (`dark-glow`)؛ حذف کارت تودرتو (۱۱ مورد)؛ padding چسبیده (۳ مورد).
4. **P1 — منبع:** `border-t-2`/`border-b-2` روی کارت گوشه‌گرد `CheckIn.tsx` و شبکهٔ خطی `.mp-shell-bg`.

## ۵. محدودیت‌ها

- پاس صفحه فقط نمای پیش‌فرض هر مسیر را دید؛ مودال‌ها، منوهای باز، حالت‌های خالی/خطا و صفحه‌های نیازمند نقش `super_admin` (`control`) اسکن نشدند.
- اسکن منبع فقط قواعد الگویی را می‌سنجد؛ قواعد عنصری (کنتراست/اندازه) فقط در پاس صفحه اجرا شدند.
- هر دو پاس روی Chromium 131 سندباکس و دادهٔ seed است؛ دستگاه واقعی و CI GitHub Actions دیده نشد.
