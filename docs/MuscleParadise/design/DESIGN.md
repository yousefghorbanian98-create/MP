# قرارداد طراحی MuscleParadise — DESIGN.md (مرجع اجباری هر میکرو-لوپ UI)

> این سند «قرارداد طراحی» ماست (الگوی `awesome-design.md` + قواعد سخت `getlayers` + چک‌لیست‌های `taste-skill`/`ui-ux-pro-max`/`web-interface-guidelines`).
> قاعدهٔ سخت: **هر تغییر UI باید این سند را بخواند؛ هر تغییر ماندگار در قواعد، این سند را به‌روزرسانی کند** (الگوی hooks-enforcement پروژهٔ getlayers — مستقل و رایگان).
> **منبع عددهای رنگ:** `mp-app/shared/design-tokens.json` (نسخهٔ ۱٫۲٫۰، پالت «گرافیت + زمرد + طلا»، تصمیم مالک WC-001) — برای وب جزئیات در `mp-app/studio/DESIGN.md` است.

## ۱. هویت بصری (توکن‌ها — از `mp-app/shared/design-tokens.json`)
| توکن | مقدار | کاربرد |
|---|---|---|
| background | `#070B0A` | پس‌زمینهٔ اصلی (تم تاریک) |
| surface | `#0E1412` | کارت/سینی (raised)؛ overlay `#162019` |
| primary | `#10B981` | اکشن اصلی/تأیید |
| primaryLight | `#34D399` | hover/هایلایت |
| accent | `#F5C451` | تأکید/جایزه (طلایی) |
| accentSoft | `#FDE68A` | تأکید ملایم |
| textPrimary | `#F2F7F4` | متن اصلی |
| textSecondary | `#8B9E96` | متن ثانویه |
| danger | `#FF6B9D` | خطا/خطر |
| warning | `#FFC857` | هشدار |
| info | `#4DE8FF` | اطلاع‌رسانی |

- **قاعده:** هیچ رنگ خام در صفحات؛ فقط توکن‌ها. افزودن توکن = به‌روزرسانی همین جدول + `mp-app/shared/design-tokens.json` + استودیو (Tailwind config).

## ۲. تایپوگرافی
- فونت فارسی: **Vazirmatn** (هم در استودیو و هم در فلاتر — `pubspec`/`fonts/`).
- اعداد: نمایش فارسی در UI مشتری (۷۸٫۵) با ارقام لاتین در داده/API؛ هرگز قاطی نشود.
- سلسله‌مراتب: عنوان صفحه ۲۴–۲۸sp bold | عنوان بخش ۱۸sp semibold | متن ۱۴–۱۶sp | کپشن ۱۲sp.
- `tabular-nums` برای ستون‌های عددی (کیف‌پول/وزن/تکرار).

## ۳. RTL و زبان فارسی
- RTL صریح در فلاتر (`Directionality`) و استودیو (`dir="rtl"`).
- آیکون‌های جهت‌دار (فلش/بازگشت) در RTL آینه شوند؛ آیکون‌های جهانی (خانه/کاربر) نه.
- متن انگلیسی/توکن فنی داخل متن فارسی: LTR isolate (`unicode-bidi: isolate` / `Directionality`).
- تاریخ: جلالی در نمایش (`Intl` + jalaali)، ISO در ذخیره/انتقال؛ تبدیل فقط در لایهٔ نمایش.

## ۴. حرکت (Motion) — قواعد «کلاس جهانی»
- **یک امضای بصری در هر صفحه (T-35)، نه چند افکت هم‌زمان** (تلهٔ «افکت‌های خوب زیاد که با هم می‌جنگند»).
- **انیمیشن هنگام ورود، نه ابدی** — حرکت مداوم بعد از ~۴ ثانیه «گران» به نظر می‌رسد نه premium.
- فقط `transform`/`opacity` (کامپوزیتور)؛ هرگز `transition: all`.
- احترام به `prefers-reduced-motion` / `disableAnimations` در فلاتر.
- زمان‌بندی: micro 150–200ms | page 250–350ms | emphasis 400ms؛ منحنی `ease-out` برای ورود، `ease-in` برای خروج.
- میکروتعامل‌ها (الگوی 21st.dev): فشردن دکمه (scale 0.97)، pull-to-refresh، شمارندهٔ متحرک KPI، تأیید موفق با لحظهٔ accent — **نه بیشتر**.
- افکت‌های GPU/particles (vgpu/shader-for-interfaces): فقط در صفحات فرود/خاص، حداکثر یکی در صفحه، همیشه با fallback و reduced-motion.

## ۵. وضعیت‌های رابط (اجباری برای هر صفحه)
- **loading:** اسکلت هم‌شکل محتوا (نه spinner تنها)؛ **empty:** تصویر/متن راهنما + اکشن؛ **error:** پیام + دکمهٔ تلاش مجدد + راهنمای رفع؛ **offline:** نوار وضعیت + صف همگام‌سازی.
- متن فارسی، لحن دوم‌شخص، فعال: «برنامه را ذخیره کنید» نه «برنامه ذخیره شود».
- خطا هرگز فقط کد فنی؛ همیشه «چه شد + چه کنید».

## ۶. فلاتر (کلاینت) — قواعد سخت
- Material 3 با تم تاریک توکن‌شده؛ هیچ `Colors.*` خام در صفحات.
- هر صفحه: `Sliver`/`ListView.builder` برای لیست‌ها؛ بدون layout سنگین در build.
- Hero بین لیست و جزئیات؛ `AnimatedSwitcher` برای تغییر وضعیت.
- لمس: هدف ≥۴۸dp؛ بازخورد لمسی (haptic) فقط برای اکشن‌های اصلی (تأیید/پرداخت).

## ۷. استودیو (وب) — قواعد سخت
- **قرارداد تفصیلی و توکن‌ها: `mp-app/studio/DESIGN.md` + `mp-app/studio/preview.html`** (T-26).
- سیستم کنترل: **شیم بومی `mp-app/studio/src/lib/antdShim.tsx`** (همان نام‌های antd، بدون بستهٔ `antd` یا کتابخانهٔ UI خارجی در باندل)؛ تقویم جلالی از `react-multi-date-picker`. Tailwind + Framer Motion برای چیدمان و حرکت. **کتابخانهٔ UI دیگر (antd/shadcn/DaisyUI) هم‌زمان نصب نشود** و بودجهٔ کنترل خام (`tests/uiControlBudget.json`، گیت `uiLibraryGate`) فقط کم می‌شود.
- مرجع کامپوننت‌های پولیش: Skiper UI (رایگان) + Vengeance UI (رایگان/GitHub) — فقط با ذکر منبع و رعایت E12.
- چک‌لیست نهایی هر PR وب: `web-interface-guidelines.checklist.md` (همین پوشه).

## ۸. رسانه
- عکس/ویدئوی حرکات: با `rights_id` و منبع ثبت‌شده (E08)؛ هرگز رسانهٔ بدون حقوق در محصول.
- تصاویر: ابعاد صریح (ضد CLS)؛ فشرده‌سازی webp/avif در وب.

## ۹. تعریف «انجام‌شده» برای هر تغییر UI
1. توکن‌ها/فونت/RTL رعایت شده (این سند).
2. چهار وضعیت loading/empty/error/offline بررسی شده.
3. چک‌لیست `web-interface-guidelines.checklist.md` (وب) یا §۶ (فلاتر) بازبینی شده.
4. motion: یک امضای بصری در صفحه + reduced-motion رعایت شده.
5. اسکرین‌شات/پیش‌نمایش در `docs/MuscleParadise/ui-previews/` ثبت شده.
