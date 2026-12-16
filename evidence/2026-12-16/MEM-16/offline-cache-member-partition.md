# MEM-16 — اتصال کش آفلاین به برنامهٔ عضو و پارتیشن‌بندی (۲۰۲۶-۱۲-۱۶)

## چه تغییر کرد

- `mp-app/studio/src/lib/offlinePrograms.ts` (تازه): پاکت پارتیشن‌بندی‌شده در همان کلید
  مجاز `mp-offline-program` (بدون کلید یا محدودهٔ تازه؛ G42/G43 دست‌نخورده):
  - `staff[status ?? "all"]` برای هر فیلتر وضعیت صفحهٔ «برنامه‌ها»؛
  - `members[<member_id>]` برای برنامهٔ هر عضو، همراه `profile`/`programs`/`readiness`؛
  - خواندن «آخرین عضو فعال» فقط وقتی `GET /members/me` در دسترس نیست و اگر پاکت به
    حساب نشست گره خورده باشد و حساب توکن فرق کند، `null` برمی‌گردد.
  - رکورد قدیمی (بدون پاکت) فقط برای فیلتر «همه» خوانده می‌شود.
- `mp-app/studio/src/pages/Programs.tsx`: ذخیره/خواندن از پارتیشن همان فیلتر وضعیت
  (`saveStaffPrograms`/`loadStaffPrograms`)؛ کش یک فیلتر دادهٔ فیلتر دیگر را بازنویسی
  نمی‌کند و در قطع شبکه فقط کش همان فیلتر نمایش داده می‌شود.
- `mp-app/studio/src/components/MemberTodayProgram.tsx`: پس از fetch موفق (و فقط وقتی
  کش باز است) برنامه/آمادگی/پروفایل عضو در پارتیشن همان عضو رمز‌شده ذخیره می‌شود.
  در خطای شبکه (status=0، نه ۴۰۳/۴۰۴) کش همان عضو خوانده و با برچسب «از کش رمز آفلاین
  همین دستگاه» نمایش داده می‌شود؛ با کش قفل راهنما به «تنظیمات» و بدون کش پیام صریح
  «برای این عضو ندارد» است. گیت ایمنی MEM-06 و انتخاب آخرین برنامهٔ approved دست‌نخورده‌اند.

## شواهد آزمون (اجرای محلی، ۲۰۲۶-۱۲-۱۶)

```text
vitest run tests/offlineCacheWiring.test.tsx tests/programsPage.test.tsx tests/settingsRole.test.tsx tests/offlineCacheGate.test.ts tests/offlineScopeGate.test.ts tests/memberTodayProgram.test.tsx tests/setFeedback.test.tsx
  Test Files  7 passed (7)
       Tests  36 passed (36)
vitest run (کل Studio)
  Test Files  98 passed | 4 skipped (102)
       Tests  655 passed | 15 skipped (670)
tsc -b --noEmit = 0 · eslint . = 0 · npm run build = 0
docs_gate = 49 Markdown/840 local links/15 Mermaid · knowledge_map.py --check = current · interaction_map.py --check = رانش صفر
verify_release_readiness.py --sync = READINESS OK (لازم=10، group1_open=0) · pytest test_release_readiness_gate.py = 15 passed
```

تست‌های تازه در `mp-app/studio/tests/offlineCacheWiring.test.tsx` (۳ تست تازه، مجموع ۷):
ذخیره/خواندن رمز‌شدهٔ برنامهٔ عضو در قطع شبکه؛ نشان‌دادن‌نشدن کش عضو ۱۷ به عضو ۱۸؛
جدا ماندن کش فیلتر «تأییدشده» از فیلتر «در انتظار» در صفحهٔ برنامه‌ها.

## محدودیت صادقانه

این شواهد رفتار سیم‌کشی و پارتیشن‌بندی را در jsdom با Web Crypto اثبات می‌کنند. نصب PWA و
قطع واقعی شبکه روی دستگاه هدف همچنان بندهای `WEB-03`، `WEB-10`، `QA-02` است؛ رفتار UI در
مرورگر واقعی دیده نشد.
