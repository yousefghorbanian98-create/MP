# بستهٔ پیشنهادی حرکت (Motion) برای وب و اپ — سند تصمیم (۲۰۲۶-۱۲-۲۰)

**وضعیت:** `PROPOSED / NOT APPLIED` — فقط پیشنهاد و بررسی منابع است. هیچ وابستگی، کد، توکن، صفحه یا فایلی از محصول تغییر نکرده و چیزی نصب نشده است.
**هدف:** پنج اصل حرکتِ خواستهٔ مالک (اصول بنیادین، میکرو-اینتراکشن، لودینگ/اسکلتون، لندینگ/هیرو، عملکرد/دسترس‌پذیری) برای **سایت (MP Studio + لندینگ)** و **اپ عضو (Flutter)** جدا تعریف شود؛ منابع مالک و منابع تازهٔ اوپن‌سورس بررسی شوند؛ و یک «پکیج پیشنهادی» با تضمین کیفیت و دروازه‌ها برای تصمیم مالک آماده شود.
**روش بررسی:** جست‌وجوی وب برای مجوز/وضعیت منابع در دسامبر ۲۰۲۶ + خواندن کد و قراردادهای فعلی مخزن. مجوزها از فایل `LICENSE`/توضیحات رسمی هر مخزن خوانده شده‌اند؛ این سند مشاورهٔ حقوقی نیست و **هنگام افزودن هر وابستگی، مجوز باید دوباره از نسخهٔ قفل‌شده تأیید و در [NOTICE-THIRD-PARTY.md](../../NOTICE-THIRD-PARTY.md) ثبت شود**.
**مراجع داخلی خوانده‌شده:** [handoff جاری](SESSION_HANDOFF.md)، [طرح بازسازی فرانت‌اند](PLAN-REBUILD-FRONTEND-2026-12-17.md)، [TODO کلاس جهانی](TODO-WORLDCLASS-UIUX-2026-12-17.md)، [قرارداد طراحی استودیو](../../mp-app/studio/DESIGN.md)، [مشخصات حرکت مشترک](../../mp-app/shared/motion-spec.md)، `mp-app/studio/src/lib/motion.ts`، `mp-app/studio/tests/motionRespectGate.test.ts`، `mp-app/studio/package.json`، `mp-app/client/pubspec.yaml`، `mp-app/client/lib/core/motion.dart`، `mp-app/shared/design-tokens.json`.

> **صداقت وضعیت:** این سند چیزی را «واردشده» یا «تأییدشده» اعلام نمی‌کند. هر ردیف «پیشنهادی» با تصمیم مالک و سپس با تست/شاهد واقعی (طبق طرح بازسازی) اجرا می‌شود. Flutter SDK و Lighthouse در این محیط نیستند؛ هر ادعای اجرایی سمت اپ یا امتیاز عملکرد باید در CI/دستگاه سنجیده شود.

---

## ۰. خلاصهٔ اجرایی

۱. **سایت (Studio + لندینگ): هستهٔ پیشنهادی = صفر وابستگی تازه.** `framer-motion` (نام تازهٔ رسمی: Motion، MIT) از قبل نصب است و پریست حرکت (`motion.ts`)، رده‌های `T1/T2/T3` و گیت کاهش حرکت هم وجود دارد. کاری که لازم است **گسترش همین پریست + APIهای بومی مرورگر** است: CSS Scroll-driven Animations با fallback، `IntersectionObserver` برای reveal، View Transitions (API مستقیم مرورگر، چون React 18 هستیم)، WAAPI برای شمارنده/متن.
۲. **افزودنی‌های اختیاری سایت (فقط با تصمیم مالک، فقط در چانک تنبل لندینگ یا پس از اندازه‌گیری):** `animejs` (MIT) برای توالی اسکرولی لندینگ؛ `@formkit/auto-animate` (MIT) برای حذف/افزودن ردیف‌های لیست؛ `lottie-web` (MIT) فقط اگر فایل Lottie با مجوز روشن داشته باشیم.
۳. **اپ عضو (Flutter): هستهٔ پیشنهادی = صفر وابستگی تازه.** `flutter_animate` (BSD-3) و `MpMotion` (`tier`/`reduced`/`target`) موجود کافی‌اند. افزودنی‌های اختیاری با قید نسخهٔ SDK: `animations` 2.0.x، `skeletonizer` 2.x یا `shimmer` 3.0.0، `lottie` 2.7.0، و `fl_chart` (تصمیم محصول جدا). `rive` رد می‌شود چون خروجی رایگانش نشان Rive دارد.
۴. **از فهرست مالک:** تعداد کمی از منابع «کتابخانهٔ نصب‌شدنی با مجوز OSI» هستند (Anime.js، AutoAnimate، Lottie، React Spring، Motion، Hairline). بیشتر موارد «رجیستری کپی-پیست» هستند که در پشتهٔ Ant Design + Tailwind 3.4 ما **نصب نمی‌شوند** و فقط منبع الهام‌اند؛ و چند مورد بدون مخزن/مجوز عمومی یا پولی‌اند و طبق سیاست «فقط OSI» رد می‌شوند (Animmaster Lib، GetLayers، Originkit، Particles Casberry، Skiper UI، React Bits به‌علت Commons Clause، DaisyUI به‌علت تعارض با پشته).
۵. **تضمین کیفیت** با یک چک‌لیست ورود (مجوز، اندازه، مجوز تو‌در‌تو) و دروازه‌های موجود/تازه در بخش ۵ آمده: فقط `transform/opacity`، فقط از پریست `motion.ts`/`MpMotion`، `prefers-reduced-motion` در CSS و JS، گیت axe=۰، یک امضای بصری در هر صفحه (T-35)، و آستانه‌های LCP/INP/CLS.
۶. **تصمیم‌های لازم مالک** در بخش ۶ آمده (D-M1 تا D-M6). تا تأیید، هیچ‌کدام اجرا نمی‌شود.

---

## ۱. پنج اصل حرکت — قرارداد جدا برای سایت و اپ

### ۱-۱. اصول بنیادین (Motion Principles)

| اصل | سایت (MP Studio + لندینگ) — وضعیت | اپ عضو (Flutter) — وضعیت |
|---|---|---|
| **سلسله‌مراتب سه‌سطحی** | پیاده: رده‌های `T1/T2/T3` در `MOTION_TIERS` (`motion.ts`) و `motion.tiers` در `design-tokens.json`. هر عنصر فقط یکی از سه رده را می‌گیرد؛ حرکت «نمایشی» درجهٔ چهارم نداریم. | پیاده: `MpMotionTier.t1/t2/t3` و `MpMotion.tier(context, …)` از `MpMotionTiers` تولیدشده از همان توکن مشترک. |
| **زمان‌بندی و ایزینگ** | پیاده: T1=۱۵۰ms (micro)، T2=۲۵۰ms (base)، T3=۳۴۰ms (emphasis؛ سقف گیت G52 `DURATION.page ≤ 0.4s`). منحنی واحد `EASE = [0.22, 1, 0.36, 1]` (ease-out). خروج ease-in و منحنی‌های استاندارد **پیشنهادی** برای افزودن به‌صورت توکن در نسخهٔ ۱٫۲٫۰ توکن‌ها (هم‌زمان با پالت فاز ۱). | پیاده: همان سه رده از توکن مشترک. منحنی‌های سفارشی در `flutter_animate` فعلاً داخل هر ویجت است؛ **پیشنهادی:** ثابت‌های منحنی در `lib/core/motion.dart` تا با وب هم‌نام باشند. |
| **حرکت پایان‌دار، نه ابدی** | قاعدهٔ `DESIGN.md` §۵: حرکت دائمی بعد از ۴ ثانیه «گران» است؛ حلقهٔ اسکن CheckIn استثنای مستند است (`SCAN_LOOP`). | همین قاعده: حلقه‌ها فقط برای اسکن/درخشش کوتاه؛ انیمیشن تزئینی صفحه‌ای نداریم. |
| **یک منبع برای زمان** | عدد `duration` یا `ease` رشته‌ای در JSX ممنوع (G52)؛ فقط `motionPreset.tier(...)`. | فقط `MpMotion.tier`/`dur`/`target`؛ duration ثابت داخل ویجت‌ها بدهی است. |
| **یک امضای بصری در هر صفحه (T-35)** | الزامی؛ اگر صفحه دو افکت هم‌زمان دارد، یکی حذف می‌شود. | همان: هر صفحه حداکثر یک افکت امضا (مثلاً ورود پلکانی کارت‌ها)، بقیه ساکن. |

### ۱-۲. میکرو-ترنزیشن‌ها و میکرو-اینتراکشن‌ها

| خواستهٔ مالک | سایت — وضعیت و پیشنهاد | اپ — وضعیت و پیشنهاد |
|---|---|---|
| بازخورد فوری | پیاده: `whileTap: scale 0.97` در پریست؛ فشار دکمه در T1. **پیشنهاد:** بازخورد `active` برای همهٔ دکمه‌های اصلی/فرعی از یک کلاس مشترک تا بازخورد در همهٔ صفحه‌ها یکسان باشد. | پیاده: `InkWell`/`Material` ripple بومی. **پیشنهاد:** `HapticFeedback` سبک فقط برای تأیید/خطا (طبق `motion_haptics_test.dart` و سیاست `MpHaptics`). |
| حالت‌های هاور | پیاده: `whileHover: y -2` در پریست؛ `transition-colors` برای رنگ. **پیشنهاد:** هاور کارت‌های قابل‌کلیک در T1 و بدون جابه‌جایی چیدمان. | هاور در موبایل موضوعیت ندارد؛ معادل آن `onHighlightChanged`/state فشرده است. |
| انتقال‌های نرم | پیاده: `rise/slide/fade` با T2؛ نشانگر فعال سایدبار با `layoutId` + فنر (stiffness 260, damping 24). **پیشنهاد:** انتقال تب‌ها و ردیف‌های جدول از همان پریست؛ `transition-all` ممنوع. | پیاده: `AnimatedSwitcher`/`Hero`/`TweenAnimationBuilder`. **پیشنهاد:** `animations` 2.0.x فقط اگر انتقال shared-axis بین تب‌ها لازم شد (اختیاری). |
| جزئیات انسانی | **پیشنهاد:** تأخیر پله‌ای محدود (`stagger` با سقف ۱۲ آیتم در پریست)، احترام به «کاهش حرکت»، شمارندهٔ KPI فقط برای عدد واقعی (نه null). | همان: ورود پلکانی با `flutter_animate` و `target: MpMotion.target(context)`. |

### ۱-۳. لودینگ و اسکلتون‌ها

| خواستهٔ مالک | سایت — وضعیت و پیشنهاد | اپ — وضعیت و پیشنهاد |
|---|---|---|
| نمایش فوری چیزی | پیاده: اسکلت هم‌شکل محتوا در `StaffShell` و صفحه‌ها؛ چهار وضعیت loading/empty/error/offline در `DESIGN.md` §۶. | پیاده: حالت‌های بارگذاری در صفحه‌ها. **پیشنهاد:** هر صفحهٔ داده‌ای پیش از پاسخ، اسکلت هم‌شکل همان صفحه نشان دهد. |
| اسکلتون به‌جای اسپینر | قاعدهٔ §۶. **پیشنهاد:** یک کامپوننت مشترک `Skeleton` با درخشش CSS (فقط `opacity`/`background-position`؟ نه — برای انطباق با «فقط transform/opacity» درخشش با `opacity` روی لایهٔ رویی) و توقف در reduced-motion. `react-loading-skeleton` فقط اگر کامپوننت داخلی جواب نداد. | `flutter_animate` shimmer در مشخصات حرکت آمده. **پیشنهاد:** `skeletonizer` 2.x (MIT، نیاز Dart 3.7 در v3) یا `shimmer` 3.0.0 (BSD-3، Dart 3) فقط اگر اسکلتون‌های فعلی کافی نیستند. |
| نردبان زمان انتظار | **پیشنهاد:** < ۳۰۰ms بدون نشانگر؛ ۳۰۰ms–۲s اسکلت؛ > ۲s متن «در حال بارگذاری…» + دکمهٔ تلاش مجدد در خطا؛ بدون قفل کردن صفحه. | همان نردبان در `FutureBuilder`/Riverpod. |
| پری‌لودر به‌عنوان تیتراژ آغازین | **پیشنهاد:** فقط در صفحهٔ ورود (`Login.tsx`) یک ورود یک‌بارهٔ وردمارک (۴۵۰ms، `iteration=1`) — همین امروز پیاده است؛ اسپلش جدا در استودیو لازم نیست. | **پیشنهاد:** اسپلش بومی Flutter (بدون پکیج)؛ انیمیشن اسپلش تزئینی طولانی نه. |

### ۱-۴. لندینگ موشن و هیرو

| خواستهٔ مالک | سایت — وضعیت و پیشنهاد | اپ — وضعیت و پیشنهاد |
|---|---|---|
| ورود آرام و هدفمند | پیاده: `/welcome` (`Landing.tsx`) تنبل، یک hero، یک CTA، یک ردیف سه‌قلمی؛ امضای بصری `HeroShader` (یک فریم ثابت WebGPU با fallback ایستا). **پیشنهاد:** ورود یک‌بارهٔ hero (fade + translateY 8–12px، T3) و reveal بخش‌ها با `IntersectionObserver`/`useInView` (یک‌بار). | اپ landing عمومی ندارد؛ صفحهٔ شروع عضو (`home_page.dart`) ورود آرام کارت‌های امروز با `flutter_animate`. |
| پرهیز از افکت‌های نمایشی | قاعدهٔ T-35 و §۱: حرکت فقط برای معنا. **پیشنهاد:** پرهیز از parallax سنگین، ذرات، WebGL جدید؛ `vgpu` اضافه نمی‌شود (تصمیم T-38 حفظ می‌شود). | بدون ذرات/ویدئوی پس‌زمینه. |
| عمق و لایه‌بندی | سه سطح ارتفاع `.mp-surface`، `.mp-surface-raised`، `.mp-surface-overlay` (T-32). **پیشنهاد:** لایه‌بندی هیرو با همین سطوح و شفافیت، نه افکت شیشه‌ای تازه. | `Material` elevation و سطوح موجود؛ بدون سایهٔ تازه. |
| روایت اسکرولی | **پیشنهاد:** فقط با CSS Scroll-driven Animations (بدون کتابخانه، با fallback به حالت نهایی ساکن) یا `useScroll` در Motion؛ `animejs` فقط اگر تایم‌لاین چندمرحله‌ای لازم شد و در چانک تنبل `/welcome`. متن/CTA هرگز به انیمیشن وابسته نباشد. | `CustomScrollView` + `SliverAppBar` بومی؛ اسکرول روایتی سنگین در اپ لازم نیست. |

### ۱-۵. عملکرد و دسترس‌پذیری

| خواستهٔ مالک | سایت — وضعیت و پیشنهاد | اپ — وضعیت و پیشنهاد |
|---|---|---|
| فقط `opacity` و `transform` | قاعدهٔ §۵؛ گیت `motionRespectGate` + G52. **پیشنهاد:** افزودن بررسی اسکن برای `width/height/top/left/box-shadow` در `transition`/`animate` به همان گیت هنگام فاز ۲. | Flutter هم `Transform`/`Opacity` (و `FadeTransition`/`SlideTransition`)؛ از انیمیت `width/height/`layout سنگین پرهیز شود. |
| احترام به `prefers-reduced-motion` | پیاده در CSS (`index.css`) و JS (`useReducedMotion`/`useMotionPreset`، حالت نامعلوم = reduced). **پیشنهاد:** هر انیمیشن تازه (اسکلتون، reveal، اسکرول) هم شاخهٔ reduced داشته باشد. | پیاده: `MpMotion.reduced` از `MediaQuery.disableAnimations`؛ **پیشنهاد:** بررسی سیگنال iOS (`MediaQuery.reduceMotion` در نسخه‌های تازه‌تر Flutter) هنگام ارتقای SDK؛ `accessibleNavigation` جای آن نیست. |
| `IntersectionObserver` | **پیشنهاد:** هر reveal اسکرولی فقط با آن یا `useInView`؛ هیچ حلقهٔ `scroll` دستی برای دیدن عناصر. | `VisibilityDetector` لازم نیست؛ `ScrollController` + `Sliver` کافی است. |
| سقف عملکرد | آستانه‌های Core Web Vitals: LCP ≤ ۲٫۵s، INP ≤ ۲۰۰ms، CLS ≤ ۰٫۱ (صدک ۷۵). اسکلت باید هم‌ابعاد محتوای نهایی باشد تا CLS نسازد. | `TickerMode` برای زیردرخت‌های غیرفعال؛ پروفایل Impeller در دستگاه واقعی. |

---

## ۲. بررسی منابع خود مالک (۴۰ مورد)

راهنمای حکم: ✅ **در پروژه/پایه** · 🟡 **نامزد افزودن (OSI، با شرط)** · 🔵 **فقط الهام/الگو** (رجیستری کپی-پیست؛ در پشتهٔ AntD نصب نمی‌شود) · ⛔ **رد** (غیر رایگان، بدون مجوز روشن، یا ناسازگار با پشته/سیاست).

### ۲-۱. کتابخانه‌ها و رجیستری‌های UI/حرکت

| منبع | مجوز (بررسی‌شده، دسامبر ۲۰۲۶) | نوع | حکم | دلیل و شرط |
|---|---|---|---|---|
| [21st.dev](https://21st.dev) (`serafimcloud/21st`) | MIT برای مخزن/نرم‌افزار رجیستری؛ پلن‌های پولی دارد | رجیستری کپی-پیست | 🔵 الهام | مجوز هر کامپوننت جداست؛ نصب در پشتهٔ AntD ممنوع (§۹ `DESIGN.md`). |
| [Animmaster Lib](https://animmasterlib.dev) | مخزن/مجوز عمومی یافت نشد؛ بستهٔ پولی | فروش بسته | ⛔ رد | سیاست: فقط OSI؛ کد قابل‌تأیید عمومی ندارد. |
| [Anime.js](https://github.com/juliangarnier/anime) | MIT | npm (`animejs`؛ نسخهٔ v5.1.0، دسامبر ۲۰۲۶) | 🟡 اختیاری | فقط برای تایم‌لاین اسکرولی/هیرو در چانک تنبل `/welcome`؛ برای استودیو لازم نیست (Motion هست). حجم v4 حدود ۱۳–۱۶KB gzip برای هسته. |
| [AutoAnimate](https://github.com/formkit/auto-animate) | MIT | npm (`@formkit/auto-animate`؛ v0.11.0، نوامبر ۲۰۲۶) | 🟡 اختیاری | انیمیشن خودکار افزودن/حذف/جابه‌جایی ردیف‌ها؛ اگر layout animation خود Motion کافی بود، اضافه نشود. |
| [BoardUI](https://github.com/BoardUI/boardui) | MIT | CLI/کپی | 🔵 الهام | فعال (دسامبر ۲۰۲۶) اما کپی-پیست؛ الگو. |
| [Cult UI](https://github.com/nolly-studio/cult-ui) | MIT | رجیستری کپی-پیست | 🔵 الهام | آخرین فعالیت اکتبر ۲۰۲۶. |
| [DaisyUI](https://github.com/saadeghi/daisyui) | MIT (v5.8.3) | npm | ⛔ رد | تعارض با Tailwind 3.4 (v5 نیاز Tailwind 4 دارد) و ممنوعیت نصب هم‌زمان با Ant Design در `DESIGN.md` §۹. |
| [Eldora UI](https://github.com/karthikmudunuri/eldoraui) | MIT | رجیستری | 🔵 الهام | آخرین فعالیت فوریه ۲۰۲۶ (کم‌تحرک). |
| [Framer Motion / Motion](https://github.com/motiondivision/motion) | MIT (هستهٔ OSS؛ Motion+ محصول جدا و پولی است) | npm | ✅ در پروژه | `framer-motion` 11 نصب است. نام تازهٔ رسمی `motion` است؛ مهاجرت نام اجباری نیست و پیشنهاد نمی‌شود. |
| [GetLayers](https://getlayers.ai) | مخزن/مجوز عمومی یافت نشد؛ سرویس پولی | سرویس | ⛔ رد | خارج از سیاست رایگان/OSI. |
| [Hairline](https://github.com/lucasmarkes/hairline) | MIT (`@lucasmarkes/hairline`؛ v0.5.1) | npm | 🔵 نامزد نامشخص | MIT و فعال است، اما کاربرد دقیقش برای ما هنوز بررسی نشده؛ قبل از تصمیم نیاز به بررسی مستندات دارد. |
| [Lottie (lottie-web)](https://github.com/airbnb/lottie-web) | MIT | npm | 🟡 اختیاری | آخرین کامیت ۲۰۲۴؛ فقط اگر فایل Lottie با مجوز روشن داشته باشیم. مجوز خود فایل‌های Lottie جداست. |
| [Magic UI](https://github.com/magicuidesign/magicui) | MIT + بخش Pro پولی جداست | رجیستری کپی-پیست | 🔵 الهام | فعال (دسامبر ۲۰۲۶)؛ فقط ایده. |
| [Motion Primitives](https://github.com/ibelick/motion-primitives) | MIT | رجیستری کپی-پیست | 🔵 الهام | مبتنی بر Motion؛ الگوهای ورود/اسکرول. |
| [Originkit](https://originkit.dev) | مخزن/مجوز عمومی یافت نشد؛ اشتراکی/اعتباری | سرویس | ⛔ رد | خارج از سیاست رایگان/OSI. |
| [Particles Casberry](https://particles.casberry.in) | مخزن/مجوز یافت نشد | ابزار/شبیه‌ساز | ⛔ رد | بدون مجوز روشن؛ افکت ذره‌ای هم با T-35 و پرهیز از افکت نمایشی ناسازگار است. |
| [React Bits](https://reactbits.dev) (`DavidHDev/react-bits`) | **MIT + Commons Clause** (غیر OSI) | رجیستری | ⛔ کد / 🔵 الهام | مثل `TechText` که در T-30 رد شد؛ Commons Clause با سیاست «فقط OSI» سازگار نیست. |
| [React Spring](https://github.com/pmndrs/react-spring) | MIT | npm | ⛔ رد | تکراری با Motion؛ v11 هنوز beta است. |
| [shadcn/ui](https://github.com/shadcn-ui/ui) | MIT | رجیستری کپی-پیست | 🔵 الهام | نصب در پشتهٔ AntD ممنوع (§۹)؛ الگوی دسترس‌پذیری/ترکیب. |
| [Skiper UI](https://skiper-ui.com) | مخزن جاری/مجوز یافت نشد؛ رایگان‌ها با شرط انتساب + Premium | رجیستری | ⛔ رد | مجوز روشن OSI ندارد. |
| [Vengeance UI](https://github.com/Ashutoshx7/VengeanceUI) | MIT | کپی/CLI | 🔵 الهام | فعال (دسامبر ۲۰۲۶). |
| [vercel-labs/ui](https://github.com/vercel-labs/ui) | Apache-2.0 | npm (بتا) | 🔵 الهام | بتا؛ برای پشتهٔ React 18/Vite 5 توصیه نمی‌شود. |
| [vgpu](https://github.com/vercel-labs/vgpu) | MIT | npm (WebGPU) | 🔵 الهام | در T-38 آگاهانه WebGPU بدون افزودن کتابخانه پیاده شد؛ حفظ همان تصمیم. |

### ۲-۲. زیرساخت، فریم‌ورک و ابزار

| منبع | مجوز | حکم | یادداشت |
|---|---|---|---|
| React (`facebook/react`؛ نشانی `react/react` در فهرست اشتباه است) | MIT | ✅ در پروژه | React 18.3 |
| Tailwind CSS | MIT (شامل v4) | ✅ در پروژه | 3.4.14 |
| Vite | MIT | ✅ در پروژه | 5.4 |
| TypeScript | Apache-2.0 | ✅ در پروژه | 5.6 |
| Ant Design | MIT | ✅ در پروژه | سیستم کنترل استودیو (Q11) |
| Recharts | MIT | ✅ در پروژه | 2.13 |
| Zustand | MIT | ✅ در پروژه | 5.0 |
| ESLint / typescript-eslint / PostCSS | MIT | ✅ در پروژه | ابزار توسعه |
| Next.js | MIT | ⛔ | پروژه Vite است؛ مهاجرت موضوع این بسته نیست. |
| Angular / Vue / Solid / Svelte | MIT | ⛔ | فریم‌ورک دیگر؛ ناسازگار با پشته. |

---

## ۳. منابع تازهٔ اوپن‌سورس (خارج از فهرست مالک) و جمع‌بندی پیشنهادی

### ۳-۱. سایت (MP Studio + لندینگ)

| لایه | پیشنهاد | مجوز / حجم | وضعیت | توضیح |
|---|---|---|---|---|
| هستهٔ حرکت | **Motion** (= `framer-motion` نصب‌شده) | MIT؛ بدون افزایش باندل | ✅ موجود | تعامل، ورود، `layoutId`، `useScroll`/`useInView` برای لندینگ. |
| رده‌ها/پریست | `motion.ts` + `design-tokens.json` v1.2.0 (توکن منحنی‌ها و مدت‌ها) | داخلی | پیشنهادی | افزودن `easeOut`/`easeIn`/`easeInOut`/`spring` به‌صورت توکن تا CSS و JS و فلاتر یکی شوند. |
| اسکلتون | کامپوننت داخلی `Skeleton`؛ جایگزین: `react-loading-skeleton` (MIT، ~چند KB) | بدون وابستگی (ترجیح) | پیشنهادی | نردبان انتظار و اسکلت هم‌ابعاد؛ در reduced-motion ساکن. |
| اسکرول/هیرو | CSS Scroll-driven Animations + `IntersectionObserver`؛ `useScroll` از Motion | صفر KB / موجود | پیشنهادی | پشتیبانی مرورگرها در ۲۰۲۶ گسترده است، با fallback ساکن؛ React 18 `<ViewTransition>` ندارد، پس View Transitions فقط با احتیاط و fallback. |
| توالی پیچیدهٔ لندینگ | `animejs` (MIT) | ~۱۳–۱۶KB gzip (هسته) | 🟡 اختیاری | فقط در چانک تنبل `/welcome`؛ اگر `useScroll` جواب داد، اضافه نشود. |
| ردیف‌های لیست | `@formkit/auto-animate` (MIT) | چند KB gzip | 🟡 اختیاری | فقط جایی که layout animation موجود کافی نیست. |
| فایل‌های برداری متحرک | `lottie-web` (MIT) | — | 🟡 اختیاری | فقط با فایل Lottie دارای مجوز روشن. |
| توست | `Feedback.tsx` موجود؛ `sonner` (MIT) فقط در صورت نیاز | — | پیش‌فرض: نه | از دوباره‌کاری UI جلوگیری می‌شود. |
| نمودار | Recharts موجود | MIT | ✅ | بدون تغییر. |

### ۳-۲. اپ عضو (Flutter؛ Dart ≥ ۳٫۳، Flutter ≥ ۳٫۱۹)

| لایه | پیشنهاد | مجوز / قید SDK | وضعیت | توضیح |
|---|---|---|---|---|
| هستهٔ حرکت | `flutter_animate` 4.5.x + `lib/core/motion.dart` | BSD-3 | ✅ موجود | کافی است؛ کتابخانهٔ انیمیشن عمومی دوم اضافه نمی‌شود. |
| انتقال صفحه/تب | `Hero`/`PageRouteBuilder` بومی؛ `animations` 2.0.x (BSD-3؛ Dart 3.2/Flutter 3.16) | MIT/BSD-3 | 🟡 اختیاری | نسخهٔ ۳ این پکیج Dart 3.12/Flutter 3.44 می‌خواهد و با کف فعلی سازگار نیست. |
| اسکلتون | `skeletonizer` 2.x (MIT؛ v3 نیاز Dart 3.7) یا `shimmer` 3.0.0 (BSD-3؛ Dart 3) | MIT/BSD-3 | 🟡 اختیاری | فقط اگر اسکلتون‌های فعلی کافی نیستند؛ یکی، نه هر دو. |
| Lottie | `lottie` 2.7.0 (MIT؛ Dart 3.0) | MIT | 🟡 اختیاری | نسخهٔ جاری ۳٫۸ Dart 3.13 می‌خواهد؛ فقط در صورت وجود فایل مجوزدار. |
| نمودار | `fl_chart` (MIT؛ جاری نیاز Dart 3.6 ⇒ نسخهٔ سازگار انتخاب شود) | MIT | 🟡 تصمیم محصول | موضوع جدا از حرکت؛ در [تحقیق OSS](OSS-REUSE-RESEARCH-2026-11-16.md) هم آمده. |
| گرافیک تعاملی | `rive` | MIT (runtime) | ⛔ رد | خروجی طرح رایگان نشان Rive دارد؛ برای حذف آن طرح پولی لازم است. |
| slivers/list | `sliver_tools`، `scrollable_positioned_list` | — | ⛔ رد | حدود ۳ سال بی‌انتشار؛ ابزار بومی Flutter کافی است. |

> **قید مهم Flutter:** هر پکیج تازه باید با `flutter pub get` و CI روی نسخهٔ واقعی Flutter پروژه قفل شود؛ من اینجا Flutter SDK ندارم و نسخه‌های بالا از pub.dev/گیت‌هاب خوانده شده‌اند، نه با اجرای `pub get`.

---

## ۴. پکیج پیشنهادی نهایی (برای تصمیم مالک)

### ۴-۱. گزینهٔ الف — «سبک، بدون وابستگی تازه» (پیشنهاد من)

- **سایت:** صفر وابستگی تازه. Motion موجود + توکن‌های حرکت نسخهٔ ۱٫۲٫۰ + کامپوننت داخلی `Skeleton` + `IntersectionObserver`/CSS Scroll-driven + بازبینی گیت‌ها. یعنی همهٔ پنج اصل با کد داخلی و همان پشته پیاده می‌شود.
- **اپ:** صفر وابستگی تازه. `flutter_animate` + `MpMotion` + همان‌سازی منحنی‌ها در `motion.dart`.
- مزیت: کمترین ریسک مجوز/باندل/شکست CI؛ با گیت‌های موجود سازگار.
- هزینه: توالی‌های اسکرولی بسیار پیچیدهٔ لندینگ (تایم‌لاین چندمرحله‌ای) با `useScroll` ساخته می‌شود، نه با موتور جدا.

### ۴-۲. گزینهٔ ب — «هسته + افزودنی‌های گزینشی»

همان گزینهٔ الف، به‌علاوهٔ حداکثر دو مورد از این فهرست بر اساس نیاز واقعی فاز ۲/۶ (هر کدام با گیت بخش ۵):
- `@formkit/auto-animate` برای لیست‌های استودیو؛
- `animejs` برای لندینگ؛
- `lottie-web` (سایت) و `lottie`/`skeletonizer` (اپ) فقط در صورت وجود دارایی/نیاز واقعی.

### ۴-۳. گزینهٔ ج — «پکیج کامل» (توصیه نمی‌شود)

افزودن هم‌زمان چند رجیستری (Magic UI، Cult UI و…): با پشتهٔ Ant Design + Tailwind 3.4 ناسازگار است، قانون «یک سیستم کنترل» (Q11) و گیت بودجهٔ کنترل‌ها را می‌شکند و برای چند افکت، بدهی نگه‌داری می‌آورد. **پیشنهاد نمی‌شود.**

---

## ۵. تضمین ورود با کیفیت (دروازه‌ها و چک‌لیست)

### ۵-۱. چک‌لیست ورود هر کتابخانه/الگو (هر ۷ پاسخ باید «بله» باشد)

1. **مجوز:** OSI (MIT/BSD/Apache/ISC) در خود نسخهٔ قفل‌شده؛ بدون Commons Clause، GPL/AGPL یا بند غیرتجاری. ثبت در `NOTICE-THIRD-PARTY.md` با نسخهٔ دقیق.
2. **رایگان واقعی:** بدون کلید لایسنس، پلن Pro اجباری یا تلمتری.
3. **زنجیرهٔ وابستگی:** مجوز dependencyهای تو‌در‌تو بررسی شده.
4. **نیاز واقعی:** صفحه/الگوی مشخصی در این طرح هست که بدون آن حل نمی‌شود؛ «چون قشنگ است» کافی نیست.
5. **اندازه:** پیش از/پس از افزودن با `npm run build` اندازهٔ چانک گزارش شود؛ وابستگی تازه وارد چانک ورودی نشود (فقط lazy/dynamic import در صفحهٔ مربوط) و در اپ افزایش حجم APK ثبت شود.
6. **دسترس‌پذیری:** مسیر reduced-motion دارد و محتوا/CTA به انیمیشن وابسته نیست.
7. **شاهد:** تست یا اندازه‌گیری واقعی در گزارش فاز ثبت شده است.

### ۵-۲. دروازه‌های موجود که باید سبز بمانند (سایت)

| دروازه | چه چیزی را نگه می‌دارد |
|---|---|
| G52 / `motionRespectGate` | هیچ `framer-motion` بدون پریست؛ بدون `duration` عددی/`ease` رشته‌ای در JSX؛ `buildPreset(true)` بدون transform و stagger؛ T3 ≤ ۰٫۴s |
| `motion.ts` | رده‌های T1/T2/T3 و منحنی واحد؛ `SCAN_LOOP` تنها حلقهٔ مستند |
| G53 | baseline بصری |
| G54 / `rawPaletteGate` | سقف ۸۳ کلاس رنگ خام Tailwind؛ سقف فقط پایین می‌آید |
| G56 / `brandGate` | فقط `BrandMark`/`BrandLockup`/`BrandWordmark`؛ فهرست `BANNED_COPY` |
| axe (تست‌های a11y) | مجموع نقض = ۰ |
| تست توکن‌ها | تطابق توکن‌ها و کنتراست (متن ≥ ۴٫۵:۱، مرز کنترل ≥ ۳:۱) |
| `DESIGN.md` §۵/§۶/§۱۰ | فقط `transform`/`opacity`؛ `transition-all` ممنوع؛ چهار وضعیت صفحه؛ یک امضای بصری |

**پیشنهاد افزودن (فاز ۲، بعد از تأیید):**
- گسترش `motionRespectGate`: اسکن الگوهای انیمیت پرخاصیت (`width/height/top/left/box-shadow` در `animate`/`transition`) و حلقهٔ CSS بدون مجوز.
- گیت بودجهٔ حرکت: هر وابستگی حرکت جدید فقط در چانک lazy لندینگ (اندازه در گزارش فاز) و سقف سخت برای چانک ورودی طبق اعداد اندازه‌گیری‌شدهٔ همان بیلد.

### ۵-۳. دروازه‌ها و شاهدهای اپ (Flutter)

| سنجه | آستانه/شاهد |
|---|---|
| `MpMotion.reduced/tier/target` | همهٔ انیمیشن‌های سفارشی از آن عبور کنند؛ `motion_haptics_test.dart` سبز بماند (CI) |
| انیمیشن‌های بومی | `AnimationBehavior` / `MediaQuery.disableAnimations` / `TickerMode` برای زیردرخت‌های غیرفعال |
| عملکرد | پروفایل Impeller در دستگاه واقعی؛ بدون انیمیشن layout سنگین؛ حجم APK قبل/بعد ثبت شود |
| دسترس‌پذیری | متن‌ها و CTA بدون انیمیشن هم دیده شوند؛ هدف لمسی ≥ ۴۸dp |
| SDK | هر پکیج تازه باید با کف `sdk: ">=3.3.0 <4.0.0"` و CI فعلی `pub get`/`analyze` سبز شود |

### ۵-۴. سنجه‌های عملکرد وب (برای گزارش فازها)

- فقط `opacity` و `transform` (خودِ کامپوزیتور).
- Core Web Vitals: LCP ≤ ۲٫۵s، INP ≤ ۲۰۰ms، CLS ≤ ۰٫۱ (صدک ۷۵) — از طریق `lighthouse_login.mjs`/CI، چون در این محیط Chrome/Lighthouse نیست.
- `prefers-reduced-motion` هم در CSS و هم در JS؛ حالت نامعلوم = reduced.
- IntersectionObserver/`useInView` به‌جای حلقهٔ scroll؛ `requestAnimationFrame` فقط برای شمارنده؛ WAAPI برای کنترل پخش.
- WCAG 2.2: SC 2.2.2 (محتوای متحرک بیش از ۵ ثانیه → دکمهٔ توقف/پنهان) و SC 2.3.3 (حرکت ناشی از تعامل قابل خاموش‌شدن؛ سطح AAA) — قاعدهٔ «حرکت پایان‌دار» و reduced-motion آن را پوشش می‌دهد.

---

## ۶. تصمیم‌های لازم مالک

| شناسه | پرسش | پیشنهاد |
|---|---|---|
| **D-M1** | گزینهٔ پکیج: الف (صفر وابستگی)، ب (هسته + حداکثر دو افزودنی)، یا ج (کامل)؟ | **الف**؛ ب فقط اگر فاز ۶ نشان داد لندینگ به تایم‌لاین جدا نیاز دارد. |
| **D-M2** | منابعی که «فقط الهام» شدند (shadcn/ui، Magic UI، Cult UI، Motion Primitives، Eldora UI، Vengeance UI، BoardUI، 21st.dev) فقط ایده باشند، بدون کپی کد؟ | بله؛ هیچ کد/تصویر/متن از آن‌ها کپی نمی‌شود. |
| **D-M3** | منابع ردشده (Animmaster Lib، GetLayers، Originkit، Particles Casberry، Skiper UI، React Bits، DaisyUI، React Spring، vgpu، Next.js/فریم‌ورک‌های دیگر) از فهرست حذف شوند؟ | بله؛ طبق سیاست OSI و پشتهٔ فعلی. |
| **D-M4** | توکن‌های حرکت (منحنی‌ها، مدت‌ها، قاعدهٔ نردبان انتظار) در نسخهٔ ۱٫۲٫۰ توکن‌ها هم‌زمان با فاز ۱ (پالت) اضافه شوند؟ | بله؛ وب و فلاتر از یک منبع بخوانند. |
| **D-M5** | آیا پکیج‌های اختیاری Flutter (`animations`، `skeletonizer`/`shimmer`، `lottie`، `fl_chart`) بررسی شوند و در صورت نیاز فاز ۷ اضافه شوند؟ (نیازمند CI با Flutter واقعی) | فقط پس از نیاز مشخص و با قید SDK بند ۳-۲. |
| **D-M6** | گیت‌های تازهٔ پیشنهادی بخش ۵-۲ (اسکن انیمیت پرخاصیت + سقف چانک) در فاز ۲ اضافه شوند؟ | بله. |

---

## ۷. منابع بیرونی کلیدی

- مجوز/وضعیت: [Motion](https://github.com/motiondivision/motion) · [Anime.js](https://github.com/juliangarnier/anime) · [AutoAnimate](https://github.com/formkit/auto-animate) · [lottie-web](https://github.com/airbnb/lottie-web) · [React Bits](https://github.com/DavidHDev/react-bits) · [shadcn/ui](https://github.com/shadcn-ui/ui) · [Magic UI](https://github.com/magicuidesign/magicui) · [Motion Primitives](https://github.com/ibelick/motion-primitives) · [21st.dev](https://21st.dev) · [DaisyUI](https://github.com/saadeghi/daisyui) · [vercel-labs/vgpu](https://github.com/vercel-labs/vgpu)
- اپ: [flutter_animate](https://pub.dev/packages/flutter_animate) · [animations](https://pub.dev/packages/animations) · [skeletonizer](https://pub.dev/packages/skeletonizer) · [shimmer](https://pub.dev/packages/shimmer) · [lottie](https://pub.dev/packages/lottie) · [rive](https://pub.dev/packages/rive) · [fl_chart](https://pub.dev/packages/fl_chart)
- استانداردها: [web.dev — animations guide](https://web.dev/articles/animations-guide) · [web.dev — prefers-reduced-motion](https://web.dev/articles/prefers-reduced-motion) · [web.dev — Web Vitals](https://web.dev/articles/vitals) · [MDN — scroll-driven animations](https://developer.mozilla.org/docs/Web/CSS/Guides/Scroll-driven_animations) · [MDN — IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) · [WCAG 2.2 SC 2.2.2](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) · [WCAG 2.2 SC 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions) · [Flutter — MediaQueryData.disableAnimations](https://api.flutter.dev/flutter/widgets/MediaQueryData/disableAnimations.html) · [Flutter — Impeller](https://docs.flutter.dev/perf/impeller)
- مرجع متنی موجود در مخزن: `docs/skills/emil/` (مهارت‌های متنی انیمیشن، MIT، فقط متن مرجع؛ runtime نیست).

---

## ۸. چک‌لیست تأیید مالک

- [ ] D-M1: انتخاب گزینهٔ پکیج (پیشنهاد: الف)
- [ ] D-M2: الهام‌ها فقط ایده، بدون کپی کد
- [ ] D-M3: حذف منابع ردشده از فهرست
- [ ] D-M4: افزودن توکن‌های حرکت در نسخهٔ ۱٫۲٫۰ همراه فاز ۱
- [ ] D-M5: موافقت با بررسی پکیج‌های اختیاری Flutter در فاز ۷
- [ ] D-M6: افزودن گیت‌های تازهٔ حرکت در فاز ۲
