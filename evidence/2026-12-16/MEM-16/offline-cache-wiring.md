# MEM-16 — اتصال کش آفلاین به Programs و Settings (۲۰۲۶-۱۲-۱۶)

## چه تغییر کرد

- `mp-app/studio/src/pages/Programs.tsx`: پس از fetch موفق `fetchProgramsSummary` (فیلتر «همه»)
  و فقط وقتی کش با رمز باز است، `saveOffline("program", data)` رکورد رمز‌شده را می‌نویسد.
  در خطای شبکه (بدون `needsSession`) با کش باز `loadOffline("program")` خوانده می‌شود،
  فیلتر وضعیت روی همان فهرست اعمال می‌شود و برچسب «از کش رمز آفلاین همین دستگاه» نمایش
  داده می‌شود. با کش قفل، دادهٔ حدسی نمایش داده نمی‌شود و راهنما به «تنظیمات» اشاره می‌کند.
- `mp-app/studio/src/components/OfflineCachePanel.tsx` (تازه): ورودی `type="password"` برای
  `unlockOfflineCache` و دکمهٔ `lockOfflineCache`. رمز پس از بازشدن از state پاک می‌شود و
  در هیچ storage نوشته نمی‌شود.
- `mp-app/studio/src/pages/Settings.tsx`: کارت `OfflineCachePanel` پیش از `DeviceSessions`.

## شواهد آزمون (اجرای محلی، ۲۰۲۶-۱۲-۱۶)

```text
vitest run tests/offlineCacheWiring.test.tsx tests/programsPage.test.tsx tests/settingsRole.test.tsx tests/offlineCacheGate.test.ts tests/offlineScopeGate.test.ts tests/memberTodayProgram.test.tsx
  Test Files  6 passed (6)
       Tests  29 passed (29)
tsc -b --noEmit = 0
eslint (چهار فایل تغییرکرده) = 0
```

تست‌های تازه در `mp-app/studio/tests/offlineCacheWiring.test.tsx` (۴ تست):
ذخیرهٔ رمز‌شده و نمایش کش در قطع شبکه؛ کش قفل و راهنمای تنظیمات؛ باز/قفل با رمز بدون
ماندن رمز در storage؛ حضور فرم رمز در صفحهٔ Settings.

## محدودیت صادقانه

این شواهد، رفتار سیم‌کشی را در jsdom با Web Crypto اثبات می‌کنند. نصب PWA و قطع واقعی
شبکه روی دستگاه هدف همچنان بندهای `WEB-03`، `WEB-10`، `QA-02` هستند و این تغییر آن‌ها را
نمی‌بندد.
