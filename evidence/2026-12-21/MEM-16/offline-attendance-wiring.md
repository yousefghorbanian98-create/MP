# MEM-16 — سیم‌کشی کش آفلاین تاریخچهٔ حضور (۲۰۲۶-۱۲-۲۱)

```text
STATE: DONE — محدودهٔ دوم مجاز (`attendance`) هم مثل `program` رمزشده سیم‌کشی شد.
CHECK: vitest offlineCacheWiring 9/9 + memberCheckin 4/4 pass · tsc -b 0 · eslint 0
```

- **یافته:** سیم‌کشی `program` از ۲۰۲۶-۱۲-۱۶ کامل بود (`offlinePrograms.ts`، `Programs.tsx`، `MemberTodayProgram.tsx`، `OfflineCachePanel` در Settings). محدودهٔ `attendance` در `offlinePolicy.ts` مجاز بود ولی هیچ مصرف‌کننده‌ای نداشت.
- **تغییر:**
  - `mp-app/studio/src/lib/offlineAttendance.ts` (تازه): پاکت `{version:1, account, history}` زیر همان کلید `mp-offline-attendance` با `saveOffline`/`loadOffline`؛ حساب از `tokenSubject(getAccessToken()) ?? token`؛ نوشتن‌ها زنجیره‌ای‌اند؛ رکورد حساب دیگر یا خراب ⇒ `null`.
  - `mp-app/studio/src/components/MemberCheckin.tsx`: پس از fetch موفق، اگر کش باز است، ذخیرهٔ بهترین‌تلاش. فقط خطای شبکه (`ApiError.status === 0`) سراغ کش می‌رود؛ ۴۰۳/۴۰۱/۴۰۴ همچنان fail-closed. کش قفل ⇒ راهنما به «تنظیمات»؛ دادهٔ کش‌شده با برچسب «از کش رمز آفلاین همین دستگاه».
  - `mp-app/studio/src/lib/offlinePolicy.ts`: توضیح کهنهٔ «کش ساخته نشده» به وضعیت واقعی سیم‌کشی هر دو محدوده اصلاح شد.
  - تست‌ها در `mp-app/studio/tests/offlineCacheWiring.test.tsx`: ذخیرهٔ رمزشده بدون متن خام + خواندن در قطعی شبکه؛ جداسازی حساب دیگر؛ کش قفل بدون دادهٔ حدسی.
- **محدودیت:** UI در مرورگر واقعی دیده نشد؛ تأیید فقط از راه تست‌های jsdom، `tsc` و ESLint است.
