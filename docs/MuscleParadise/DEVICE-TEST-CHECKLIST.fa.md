# چک‌لیست اجرایی پنج بند دستگاه (WEB-03، WEB-10، QA-02، QA-03، QA-04)

> این فایل فقط **راهنمای اجرا** است؛ وضعیت بندها را [RELEASE-READINESS.md](RELEASE-READINESS.md) و معیار پذیرش را [TODO-PWA-RELEASE-2026-11-23.fa.md](TODO-PWA-RELEASE-2026-11-23.fa.md) تعیین می‌کند. بندهای باز این پنج مورد از گروه ۳ ماتریس‌اند ([RELEASE-READINESS.md خطوط ۴۲–۴۸](RELEASE-READINESS.md)) و runner مرورگر ندارد ([خط ۱۱۸](RELEASE-READINESS.md)). پیش‌نیاز دستگاه هم از [HANDOVER.md](HANDOVER.md) (خطوط ۲۳۶–۲۳۹) می‌آید.
>
> اعتبارسنج وضعیت: گیت `G40 RELEASE_READINESS_HONEST` (`mp-app/backend/tests/integration/test_release_readiness_gate.py`) با `python3 scripts/verify_release_readiness.py`.

## پیش‌نیاز مشترک (پیش از شروع هر بند)

1. **SHA کاندید را ثابت کنید.** همهٔ آزمون‌ها و build روی همان SHA اجرا شوند و در شاهد نوشته شود.
2. **QA-03 را اول انجام دهید.** تا دستگاه/مرورگر/صفحه‌خوان و نسخه‌ها pin نشده، چهار بند دیگر شاهد پذیرش ندارند.
3. **حساب‌های ثابت آماده کنید:** دو عضو ثابت A و B (دادهٔ ساختگی، جدا از دادهٔ واقعی) و حساب برای هر شش نقش واردشده — `super_admin`، `admin`، `manager`، `coach`، `reception`، `member` — و بررسی `guest` بدون ورود.
4. **پوشهٔ شاهد برای هر بند:** `evidence/2026-12-XX/<ID>/` شامل یک `summary.md` کوتاه (SHA، دستگاه/مرورگر/نسخه، گام‌ها، نتیجهٔ هر گام PASS/FAIL، گپ‌های باقی‌مانده) و لاگ خام یا تصویر. تصویر فقط برای ردیابی بصری است، نه معیار کارکرد.
5. **بین گام‌ها وضعیت را پاک کنید:** خروج از حساب، حذف PWA، پاک‌کردن Cache Storage و Service Worker فقط برای origin خود برنامه.

## ترتیب اجرا

### ۱. QA-03 — هدف دستگاه و مرورگر (اول)

- **مرجع:** [RELEASE-READINESS خط ۴۷](RELEASE-READINESS.md) · [TODO خط ۲۷۵](TODO-PWA-RELEASE-2026-11-23.fa.md) · رجیستر `OD-04` در [TODO خط ۱۳۷](TODO-PWA-RELEASE-2026-11-23.fa.md).
- **گام‌ها:**
  1. هدف را انتخاب کنید: Android Chrome برای عضو؛ Chrome یا Edge دسکتاپ برای کادر.
  2. مدل دستگاه، نسخهٔ OS، نسخهٔ مرورگر، viewport، نوع شبکه و نام/نسخهٔ صفحه‌خوان را ثبت و pin کنید.
  3. تأیید کنید که emulation، headless یا axe جای شاهد دستگاه را نمی‌گیرد.
- **شاهد لازم:** `evidence/2026-12-XX/QA-03/summary.md` با جدول device/OS/browser/viewport/network/AT و به‌روزرسانی ردیف `OD-04` با همین مقادیر.
- **پذیرش:** فقط پس از ثبت pin؛ تا آن روز بندهای دیگر «آزموده‌نشده روی دستگاه» می‌مانند.

### ۲. WEB-03 — shell نقش‌محور و responsive

- **مرجع:** [RELEASE-READINESS خط ۴۲](RELEASE-READINESS.md) · [TODO خط ۲۰۱](TODO-PWA-RELEASE-2026-11-23.fa.md).
- **گام‌ها:**
  1. PWA را روی مرورگر هدف نصب کنید (یا در صورت نبود نصب، مرورگر هدف را باز کنید) و با هر نقش واقعی وارد شوید.
  2. برای هر نقش، ناوبری و صفحه‌های مجاز را بپیمایید و دسترسی خارج از نقش را بررسی کنید.
  3. حالت‌های `loading`، `empty`، `zero`، `unknown`، `stale`، `error`، `401/403` و `session-expired` را جداگانه ببینید و ثبت کنید.
  4. viewport موبایل عضو و دسکتاپ کادر را کنترل کنید؛ سرریز افقی را ببینید (یافتهٔ قبلی: عرض ۵۶۹px در viewport ۳۹۰px).
- **شاهد لازم:** `evidence/2026-12-XX/WEB-03/` شامل `summary.md` (نقش‌به‌نقش)، جدول حالت‌ها با نتیجه، لاگ کنسول/شبکه و بررسی سرریز افقی.

### ۳. WEB-10 — چرخهٔ update

- **مرجع:** [RELEASE-READINESS خط ۴۳](RELEASE-READINESS.md) · [TODO خط ۲۰۸](TODO-PWA-RELEASE-2026-11-23.fa.md) · یادداشت `PWA-16` در [TODO خط ۶۸](TODO-PWA-RELEASE-2026-11-23.fa.md).
- **گام‌ها:**
  1. نسخهٔ N را نصب و باز کنید؛ سپس نسخهٔ N+1 را روی همان URL سرو کنید.
  2. ببینید worker در حالت `waiting` می‌ماند و کنترل update نمایش داده می‌شود؛ فعال‌سازی و reload را با دکمه انجام دهید و نسخهٔ قبل/بعد را ثبت کنید.
  3. با فرم dirty و درخواست درحال‌اجرا، update را بزنید و از دست نرفتن داده را بررسی کنید.
  4. خرابی asset تازه و برگشت به نسخهٔ قبلی، و رفتار چند تب را بررسی کنید. activation فوری را بدون اثبات سلامت قبول نکنید.
- **شاهد لازم:** `evidence/2026-12-XX/WEB-10/` شامل `summary.md` با SHA نسخهٔ N و N+1، لاگ `waiting → activated`، نتیجهٔ فرم dirty/درخواست درحال‌اجرا، خرابی asset و چند تب.

### ۴. QA-02 — مرورگر واقعی، نصب و Service Worker

- **مرجع:** [RELEASE-READINESS خط ۴۶](RELEASE-READINESS.md) · [TODO خط ۲۷۴](TODO-PWA-RELEASE-2026-11-23.fa.md).
- **گام‌ها:**
  1. در مرورگر هدف، نصب، update، offline shell و cache را آزمون کنید.
  2. با دو عضو ثابت A و B، logout و تغییر حساب را اجرا کنید و بررسی کنید پاسخ‌های API/PII/receipt/health پس از logout یا تغییر حساب از cache برنگردند.
  3. بررسی کنید cache مربوط به origin نامرتبط باقی می‌ماند و حذف نمی‌شود.
- **شاهد لازم:** `evidence/2026-12-XX/QA-02/` شامل `summary.md`، عکس‌برداری از Cache Storage در هر مرحله و لاگ شبکه‌ای که نشان دهد پاسخ حساس از cache نیامده است.

### ۵. QA-04 — accessibility و RTL

- **مرجع:** [RELEASE-READINESS خط ۴۸](RELEASE-READINESS.md) · [TODO خط ۲۷۶](TODO-PWA-RELEASE-2026-11-23.fa.md).
- **گام‌ها:**
  1. پیمایش فقط با کیبورد، ترتیب و نمایش focus، zoom، contrast، label‌ها و خطای پویا را بررسی کنید.
  2. با صفحه‌خوان هدف آزمون کنید؛ تقویم/ارقام فارسی، RTL و `prefers-reduced-motion` را هم ببینید.
  3. هر گرهٔ بحرانی یا بالا (critical/high) که باز بماند، مانع GO است.
- **شاهد لازم:** `evidence/2026-12-XX/QA-04/` شامل `summary.md` با معیار به معیار (PASS/FAIL)، نام/نسخهٔ صفحه‌خوان، مسیر پیمایش کیبورد و فهرست گره‌های باز با شدت.

## بستن هر بند

1. ردیف همان بند را در [RELEASE-READINESS.md](RELEASE-READINESS.md) با مسیر شاهد به‌روز کنید و checkbox همان بند در [TODO](TODO-PWA-RELEASE-2026-11-23.fa.md) را تیک بزنید.
2. فقط با شاهد واقعی ببندید؛ اگر گامی اجرا نشد، بند باز می‌ماند.
3. `python3 scripts/verify_release_readiness.py --sync` را اجرا کنید و سپس تست گیت `G40` را بگذرانید.
4. انتشار تا بسته‌شدن همهٔ بندهای لازم (از جمله `OPS-01`، `WEB-11`، `QA-01`، `OPS-02`، `QA-05` و همین پنج مورد) `NO-GO` است.
