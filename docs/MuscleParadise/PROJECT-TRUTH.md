# منبع حقیقت پروژه — Muscle Paradise

> **این تنها منبع وضعیت، تصمیم‌ها، صف کار و برنامهٔ پروژه است.** تاریخ بازنویسی: ۲۰۲۶-۱۲-۲۱ · به‌روزرسانی: ۲۰۲۶-۱۲-۲۶.
> همهٔ TODOها، طرح‌ها، دفترهای وضعیت و گزارش‌های قدیمیِ متناقض حذف شدند و محتوای زندهٔ آن‌ها در همین سند ادغام شد.
> برای رفتار واقعی، کد، تست و CI همان checkout ملاک است؛ این سند ادعای انجام‌نشده نمی‌کند.
>
> **سندهای مرجع فنی که باقی مانده‌اند** (نه منبع وضعیت): [راهنمای جامع](PROJECT_GUIDE.fa.md)، [نقشهٔ دانش](KNOWLEDGE-MAP.fa.md)، [فهرست گیت‌ها](GATES-INDEX.md)، [آمادگی انتشار](RELEASE-READINESS.md)، [صف امنیتی](SECURITY-REVIEW-QUEUE.md)، [ماتریس ابزار](TOOLING-MATRIX.md)، [ADRها](adr/README.md)، [معماری](architecture/README.md)، [طراحی](design/DESIGN.md)، [راهنماها](runbooks/codespaces-execution.md).

---

## ۱. خلاصهٔ اجرایی

- **محصول:** سامانهٔ یک باشگاه بدنسازی برای اعضا و کادر (عضویت، تمرین، تغذیه، ارزیابی، حضور، چت، مالی دستی، فروشگاه نمایش‌محور).
- **شش نقش جاری:** `member`، `coach`، `reception`، `manager`، `admin`، `super_admin`. نقش‌های سه‌تایی در طرح‌های قدیمی هدف مهاجرت نیستند.
- **کلاینت اصلی انتشار اول:** PWA مشترک React در `mp-app/studio/` برای عضو و کادر (ADR-007). Flutter/Android حفظ می‌شود.
- **وضعیت انتشار:** `RELEASE = NO-GO`. کارهای کدِ ساخت‌پذیر در کد تمام شده‌اند (`BUILD-SATURATED=yes`) ولی بندهای بیرونی (دستگاه، staging/TLS، بازبین مستقل، زیرساخت) بازند.
- **آخرین شواهد این checkout (۲۰۲۶-۱۲-۲۲):** `docs_gate` و `assemble_project_guide --check` و `interaction_map --check` سبز؛ `knowledge_map --check` سبز (۱۶۸ عملیات/۳۶ سطح/۶۵ جدول/۵۷ گیت)؛ `tool_usage_gate` سبز؛ پس از commit تغییرات (`b1a1104b`) و بازتولید crosswalkهای INV-02/INV-03 (`8de7894d`، `23024773`) و به‌روزرسانی INV-09 (سه مسیر `admin/profile` و `admin/retention*` از `API_ONLY` به `PAGE` منتقل شدند) `tool_sweep` ۲۱ PASS/۰ FAIL؛ `verify_inv_crosswalks` ۹/۹ PASS؛ `verify_crosswalk_digests` PASS روی درخت تمیز؛ `test_inv_acceptance_gate.py` ۱۴ passed؛ `slop_scan` صفر رنگ شش‌رقمی/ایموجی/پرش عنوان و بدون افزایش کنترل خام یا استایل درون‌خطی؛ `npm run lint` سبز؛ `npm run build` سبز؛ `bundle_budget.py` سبز (۳۶۴٫۴۴/۳۸۰KB)؛ `vitest` کامل ۶۸۴ PASS/۲ FAIL/۱۵ SKIP از ۷۰۱ که هر دو FAIL پس از اصلاح هدفمند سبز شدند (یکی بازتولید نقشهٔ دانش، دیگری تست ناپایدار `offlineCacheWiring`)؛ `pytest` کامل ۲۶۵۵ PASS/۲ SKIP/۳ FAIL (دو INV-02/03 به‌دلیل digest منقضی `adminApi.ts` در درخت dirty — پس از commit باید crosswalk بازتولید شود؛ یکی `interaction_map --check` که با بازتولید رفع شد). ممیزی مرورگر: Lighthouse سه‌اجرا روی `/member` میانهٔ performance ۰٫۶۹، accessibility ۱٫۰، best-practices ۱٫۰، seo ۱٫۰ (TBT بالا در VM اشتراکی)؛ axe روی `/member`، `/staff/dashboard`، `/staff/members` صفر نقض. baseline بصری `evidence/screens-baseline` با ۱۷ تصویر و `profile.json` تازه‌سازی و پین شد؛ `screens_diff` ۰ رگرسیون. Flutter SDK، semgrep، pip-audit، gitleaks، Docker و دستگاه واقعی محلی در دسترس نیستند (`BLOCKED`/`UNKNOWN`) و CI واقعی GitHub Actions از این محیط اجرا نشد.
- **به‌روزرسانی ۲۰۲۶-۱۲-۲۴ (یک‌دست‌سازی روی `main`):** کامیت‌های UX-04/PER-05 و تغییرهای پالت/چیدمان این نشست روی `main` هستند؛ مستندات طراحی (DESIGN محصول و استودیو، design-system، Q11، project-guide، GATES-INDEX، TOOLING-MATRIX، بستهٔ برند M103)، README و AGENTS با پالت جاری (نسخهٔ ۱٫۳٫۰ Vantage)، شیم بومی کنترل‌ها و سقف G54=۸ هم‌راستا شدند. کلاس‌های بی‌توکن `gold` در UI با `accent` جایگزین و رنگ تیرهٔ `#6f4a00` در `.text-warning` اصلاح شد. شاخه‌های محلیِ اضافی حذف شدند (بخش ۲).

---

## ۲. تصمیم‌های قطعی (جایگزین همهٔ سندهای تصمیم قدیمی)

| موضوع | تصمیم جاری | وضعیت/شاهد |
|---|---|---|
| پلتفرم انتشار اول | PWA مشترک React برای عضو و کادر؛ Flutter/Android حفظ می‌شود | ADR-007 |
| نقش‌ها | شش نقش بالا؛ تغییر/اعطا/سلب نقش فقط `super_admin`؛ ارتقا و ساخت `super_admin` از API عادی ممنوع | policy + route guard |
| ورود باشگاه | QR + قفل دستگاه عضو؛ تشخیص چهرهٔ سروری فعلاً ساخته نمی‌شود و وعده داده نمی‌شود | `method=face` با 409 |
| غربالگری سلامت | راهنمای تمرین ساده؛ بدون ادعای پزشکی؛ جملهٔ «جایگزین نظر پزشک نیست» | PRD/UI |
| پرداخت انتشار اول | کارت‌به‌کارت + فیش خصوصی + تطبیق انسانی با منبع بانکی مستقل. **درگاه واقعی فعال نیست.** | config فقط `manual`/`mock`/`sandbox` را می‌پذیرد؛ production `mock`/`sandbox` و `manual+sandbox=true` را رد می‌کند |
| بانک آزمایشی | `mp-app/backend/devtools/sandbox_bank.py` (رایگان، همان قرارداد درگاه) | تصمیم مالک #۴ |
| درگاه واقعی (Zarinpal) | آینده؛ با شناسهٔ تاجر خود مالک. **در وضعیت فعلی `MP_PAYMENT_GATEWAY=zarinpal` در `config.py` معتبر نیست** و راهنماهای قدیمی باید اصلاح شوند | تناقض قدیمی رفع شد: تا هم‌سوکردن config/کد، از zarinpal در production استفاده نشود |
| فروشگاه | نمایش‌محور (قیمت/موجودی/توضیح)؛ خرید حضوری؛ سبد/سفارش/checkout غیرفعال و fail-closed | `shop_online_purchase_enabled=False` |
| عکس پیشرفت بدن | **خارج از دامنهٔ انتشار اول** (F9-7 معوق). قانون آیندهٔ مالک: اگر ساخته شد، مدت نگهداری را خود عضو انتخاب می‌کند | تصمیم مالک #۵ + تصمیم فروشگاه/حریم |
| حریم و نگهداری | ADR-008 **Accepted** (پنجرهٔ ۳۰ روز، گیت G13 فعال)؛ بازبین حقوقی مستقل هنوز لازم است | `adr/008` |
| داده | SQLite انتخاب فعلی؛ PostgreSQL مهاجرت آینده؛ تکه‌تکه/چند شعبه معوق | ADR-002/007 |
| مدل/LLM | موتور قواعد قطعی؛ API/استنتاج بیرونی ممنوع؛ مدل محلی فقط با مجوز جدا | ADR-003 |
| زیرساخت/دامنه | ابر خارج از ایران، دامنهٔ `.com`؛ **نام دقیق دامنه و مالک حساب هنوز باز است** (OPS-01) | RELEASE-READINESS |
| کلید امضای اندروید | اپ خصوصی؛ Play Store در کار نیست؛ کلید قدیمی بازنشسته و `NEVER_REUSE`؛ گیت نگهبان باز نمی‌شود؛ توزیع مستقیم | OPS-04 |
| اعتبارسنجی/ورود | OTP پیامکی؛ `MP_ENVIRONMENT` صریح؛ echo کد فقط dev؛ `dev_code` در production رد می‌شود | config/CI |
| برگشت به عقب/پشتیبان | rollback تمرین‌شده؛ بکاپ رمزگذاری‌شده روی همان هاست؛ offsite/restore واقعی معوق تا شرط زنجیره‌ای | G47/G48 |
| حرکت/UI | Q11: کنترل‌ها از شیم بومی `src/lib/antdShim.tsx` (بدون کتابخانهٔ UI خارجی در باندل؛ بودجهٔ کنترل خام ۲۳ و فقط کاهشی)؛ پالت جاری «Vantage: آبی-سیاه + لیمویی» (`design-tokens.json` ۱٫۳٫۰)؛ `rawPaletteGate` سقف ۸ رنگ خام؛ یک امضای بصری در هر صفحه (T-35)؛ reduced-motion اجباری | UI-CONTROLS-Q11 + گیت‌ها |
| تصمیم‌های WC-001..005 و D-M1..6 | WC-001/002/003 (پالت/سطوح/ترتیب) با اجرای فاز ۱–۴ عملاً پذیرفته شد؛ WC-004 (ثبت منبع الهام) باز؛ WC-005 (قفل حساب/SMS/چک) → F10-19. D-M4 (توکن حرکت ۱٫۲٫۰) اجرا شد؛ D-M1/2/3/5/6 معوق/باز | بخش ۶ |
| یک‌دست‌سازی شاخه‌ها | همهٔ کارها روی `main` است؛ شاخه‌های محلیِ اضافی (`fix/audit-accepted-pillow-cve`، `freebuff/c976…`، `backup/pre-rebase-111fca9`، `local-main-backup`، `freebuff-base`) حذف شدند؛ شاخهٔ `freebuff/a53d…` (worktree نشست دیگر) و شاخه‌های `origin/*` دست‌نخورده‌اند | `git branch -vv` |
| مهاجرت به `main` | تصمیم مالک: ادغام شد؛ CI کامل (`mp-ci` و `lighthouse-three-run` و `perf-budget`) اکنون روی `freebuff/**` هم تریگر دارد (F10-02)؛ اجرای واقعی GitHub Actions از این محیط دیده نشد | `.github/workflows/*.yml` |

---

## ۳. وضعیت واقعی فازها (F0–F10)

| فاز | موضوع | کل ردیف | انجام‌شده | وضعیت واقعی |
|---|---|---:|---:|---|
| F0 | بوت‌استراپ | ۴ | ۰ | تشریفاتی؛ کارهایش در عمل انجام شد ولی ردیف‌ها بسته نشدند→ وارد بخش ۵ شد |
| F1 | توکن و پالت | ۱۵ | ۱۲ | توکن/پالت/همگام‌سازی/CSS/Flutter g.dart انجام شد. ۳ ردیف Dart به‌دلیل نبود Flutter SDK `نامعلوم` است. G54 از ۸۳ به **۸** رسید (نه ۰؛ سقف `PINNED_TOTAL = 8`). |
| F2 | کامپوننت‌های مشترک | ۱۵ | ۱۵ | `StateView`، `ToggleSwitch`، `SaveRow` ساخته و تست شدند. **ادعای قدیمی «Pill/Badge/MoneyField/JalaliDateRange/PageHeader ساخته شد» درست نیست**؛ فقط `ui/JalaliDateField.tsx` و `lib/money.ts` و `lib/errors.ts` پایه‌اند. ردیف F2-11 به بخش ۵ منتقل شد. |
| F3 | پوسته و ناوبری | ۱۵ | ۱۵ | `roleNav` با ۱۶ قاعده؛ `control` فقط `super_admin`؛ دکمه‌های نامجاز پنهان/مسدود. صفحهٔ `ControlCenter` اکنون واقعی است (۵ تب، F10-08)؛ `/staff/payments` برای عملیات پرداخت مستقل از گزارش مالی است (F10-20). |
| F4 | صفحات استودیو | ۵۵ | ۵۵ | همهٔ صفحات موجود به StateView/نقش/تست‌های پایه مجهز شدند؛ تاریخچهٔ یکپارچه (WC-407) با `GET /api/v1/history` ساخته شد. این «پایان WC-40» نیست؛ اقلام باز در بخش ۵ آمده. |
| F5 | مرکز کنترل سوپرادمین | ۳۰ | ۰ | مرکز کنترل واقعی ساخته شد (F10-08): تب‌های نمای کلی (`/health` + `/admin/profile`)، پرچم‌ها (`GET/PUT /admin/flags`)، نقش‌ها/مجوزها (`RoleManager` + `AdminPermissions`)، لاگ ممیزی با فیلتر، و نگهداری داده با تأیید؛ ۵ تست در `tests/controlCenter.test.tsx`. ردیف‌های ریز F5-01..30 جداگانه شمارش نشدند، پس عدد انجام‌شده محافظه‌کارانه ۰ می‌ماند. |
| F6 | پیکرسنجی و فرمول‌ها | ۲۰ | ۰ | فرمول‌ها/محدودیت نقش‌ها و UI تخصصی طبق بخش ۵ باز است. |
| F7 | اپ عضو Flutter | ۱۵ | ۰ | هم‌راستایی پالت/حالات/دسترس‌پذیری Flutter باز؛ SDK محلی نیست. |
| F8 | قابلیت‌های الهام‌گرفته | ۲۵ | ۵ | فقط تاریخچهٔ یکپارچه (F8-16..20 / WC-407 / F4-31) بسته شد. بقیه (کمد، بدهی/تسویه، ابطال UI، قفل حساب، SMS، چک/قسط، نیازمند توجه و…) باز است. |
| F9 | قابلیت‌های پیگیری (۱۵ قابلیت) | ۷۵ | ۰ | F9-1..F9-6، F9-8..F9-15 باز/وابسته به تصمیم مالک. **F9-7 (عکس پیشرفت) خارج از دامنه/معوق** طبق تصمیم مالک. |
| F10 | ایده‌های اولویت‌دار | ۲۰ | ۱۲ | ۱۲ ردیف با وضعیت انجام‌شده در بخش ۴؛ F10-20 پیاده‌سازی شده و ادغام آن در `main` هنوز انجام نشده. |

**نکتهٔ اصلاحی F10-01:** ادعای قدیمی «استودیو نقش `member` را رد می‌کند و `/member` فقط رزرو است» غلط است. در کد فعلی `AuthContext.APP_ROLES` شامل `member` است، `App.tsx` یازده مسیر `/member/*` دارد و `MemberAccount`/صفحه‌های عضو موجودند. کار باقی‌مانده **تکمیل/پذیرش جریان کامل عضو در PWA مشترک (ورود، خانه، برنامه، حضور، آفلاین، دستگاه واقعی)** است، نه نبود مسیر.

---

## ۴. صف فعال F10 (اولویت‌دار)

| رتبه | ID | کار | ارزش | اندازه/مانع | وضعیت |
|---:|---|---|---|---|---|
| ۱ | F10-01 | **تکمیل و پذیرش مسیر عضو در PWA مشترک**: مسیرها و نقش عضو موجودند؛ باقی: QA سفر عضو، آفلاین/نصب/به‌روزرسانی روی دستگاه هدف، هم‌راستایی با سیاست آفلاین. | خیلی زیاد | بزرگ؛ دستگاه واقعی | باز |
| ۲ | F10-02 | **CI کامل روی شاخه‌های کاری/Pull Request**: تریگر `freebuff/**` به `ci.yml`، `lighthouse-three-run.yml` و `perf-budget.yml` اضافه شد و تست CI artifacts سبز است. | زیاد | کم | **انجام شد (۲۰۲۶-۱۲-۲۲)**؛ اجرای واقعی GitHub Actions از sandbox دیده نشد |
| ۳ | F10-03 | کش رمزشدهٔ تاریخچهٔ حضور عضو (MEM-16) در `mp-offline-attendance`، فقط روی خطای شبکه. | زیاد | کوچک | **انجام شد (۲۰۲۶-۱۲-۲۱)** |
| ۴ | F10-04 | صف چک‌این پذیرش در قطعی شبکه: ثبت محلی ورود، ارسال دوباره، جلوگیری از تکرار، نمایش «در انتظار همگام‌سازی». | زیاد | متوسط؛ طرح تداخل + تصمیم مالک | **انجام شد (۲۰۲۶-۱۲-۲۶)** |
| ۵ | F10-05 | مقایسهٔ واقعی بصری `screens_diff`: baseline کهنه بود (تم/لاگین قدیمی، ۱۷ رگرسیون)؛ اکنون با DB دمو تازه و ۱۷ تصویر + `profile.json` بازپین شد و G53 سبز و `screens_diff` ۰ رگرسیون است. | زیاد | متوسط | **انجام شد (۲۰۲۶-۱۲-۲۲)** |
| ۶ | F10-06 | تمرین واقعی backup/restore روی DB ساختگی با شاهد (بدون سرور واقعی هم شدنی). | زیاد | متوسط | باز |
| ۷ | F10-07 | گزارش ناهنجاری مالی: تخفیف دستی، تغییر قیمت، برگشت وجه و اصلاح‌های مشکوک. | زیاد | متوسط | **انجام شد (۲۰۲۶-۱۲-۲۶)** |
| ۸ | F10-08 | مرکز کنترل سوپرادمین (همان F5-01..30): ۵ تب، نقش‌محور برای `super_admin`، تست‌شده در `controlCenter.test.tsx`. | زیاد | بزرگ | **انجام شد (۲۰۲۶-۱۲-۲۲)** |
| ۹ | F10-09 | تشخیص و ادغام عضو تکراری با لاگ ممیزی. | متوسط تا زیاد | متوسط؛ حساس | **انجام شد (۲۰۲۶-۱۲-۲۷)** |
| ۱۰ | F10-10 | چک‌لیست راه‌اندازی اولیهٔ باشگاه (کلاس، عضو، تعرفه). | متوسط | کوچک تا متوسط | **انجام شد (۲۰۲۶-۱۲-۲۶)** |
| ۱۱ | F10-11 | گیت بودجهٔ حجم باندل و عملکرد (ratchet JS/CSS): `scripts/quality/bundle_budget.py` + `bundlewatch.config.json` + گیت G57 و گام CI پس از build؛ کل ۳۶۴٫۴۴/۳۸۰KB. | متوسط | کوچک | **انجام شد (۲۰۲۶-۱۲-۲۲)** |
| ۱۲ | F10-12 | کارت‌های «نیازمند توجه» و پیکرسنجی (F8-21..25، F6-01..20). | متوسط | همان فازها | **انجام شد (۲۰۲۶-۱۲-۲۷)**: `GET /admin/attention` (چهار کارت از رکورد واقعی: اشتراک نزدیک انقضا، فیش در انتظار بازبینی، پرداخت pending، عضو بدون اشتراک) + `AttentionPanel` در داشبورد؛ فرم ورود JP7 (`Jp7EntryPanel` → `POST /assessments/jp7`) و پنهان‌شدن فرم ثبت محیط اندام برای نقش بدون مجوز در صفحهٔ ارزیابی. درصد چربی همچنان قفل است (D-012). UI در مرورگر واقعی دیده نشد. |
| ۱۳ | F10-13 | نمرهٔ ریزش و لیست انتظار (F9-01..10)؛ وابسته به تصمیم مالک. | بالقوه زیاد | همان F9 | **انجام شد (۲۰۲۶-۱۲-۲۷)**: نمرهٔ ریزش (`churn-risk-1.0`) و ارتقای خودکار لیست انتظار از قبل بودند؛ فهرست نامدار رزرو/انتظار `GET /classes/{class_id}/roster` (فقط کارکنان) + دکمهٔ «فهرست رزروها» در صفحهٔ کلاس‌ها اضافه شد. آستانه/وزن قواعد همچنان قابل تغییر با تصمیم مالک است. UI در مرورگر واقعی دیده نشد. |
| ۱۴ | F10-14 | **قفل/بازکردن حساب کارکنان** (WC-805): endpoint/دکمه/ممیزی؛ در `modules/admin` یافت نشد. | متوسط | نیازمند تصمیم مالک | **انجام شد (۲۰۲۶-۱۲-۲۷)**: `POST /admin/users/{id}/lock|unlock` در `modules/admin/roles.py` (`set_user_active`)، فقط `super_admin`؛ قفل حساب خود/مالک/عضو مجاز نیست؛ `AuditLog` با `staff_lock`/`staff_unlock`؛ DENY صریح admin/manager؛ دکمه در `RoleManager`. قفل در `is_active` واقعا اعمال می‌شود (ورود و توکن رد می‌شوند). UI در مرورگر واقعی دیده نشد. |
| ۱۵ | F10-15 | **تنظیمات و تاریخچهٔ پیامک + ارسال مجدد** (WC-806): `notification`/`push` هست؛ تنظیمات تفصیلی SMS دیده نشد. | متوسط | نیازمند تصمیم مالک (WC-005: provider/متن/محدودیت ارسال مجدد) | باز |
| ۱۶ | F10-16 | **چک/قسط با سررسید و یادآور** (WC-807): ماژول cheque یافت نشد. | متوسط | نیازمند تصمیم مالک (WC-005: مدل داده/گردش تأیید چک) | باز |
| ۱۷ | F10-17 | **دوازده قابلیت تعاملی WORKPLAN-D5** (P3-1..P3-12): مرتب‌سازی/فیلتر/صفحه‌بندی اعضا، جست‌وجوی زنده، حضور با واگرد، ظرفیت/لیست انتظار کلاس، رسید پرداخت، فاکتور جلالی، ویرایش درجای برنامه، اسلایدر تغذیه، ارزیابی چندمرحله‌ای، مرکز اعلان، چت خوش‌بینانه، کلیدهای اعطای قابلیت؛ + P2-4 کوئری کانتینر (`@tailwindcss/container-queries`). همه با کنترل‌های شیم بومی (Q11). | زیاد | ۳۳ میکرو-لوپ؛ باز | باز |
| ۱۸ | F10-18 | **اقلام WC باز**: کامپوننت‌های WC-20 (Pill/Badge، MoneyField، JalaliDateRange، PageHeader، یکسان‌سازی خطا)، WC-40 (داشبورد/اعضا/پذیرش/کلاس‌ها/برنامه‌ها/تغذیه/مالی/تحلیل/فروشگاه/تنظیمات/چت)، WC-50 (مرکز کنترل)، WC-60 (پیکرسنجی و فرمول‌ها فقط نقش مجاز)، WC-70 (Flutter)، WC-80 (کمد، بدهی ریزبه‌ریز، ابطال UI، کارت‌های نیازمند توجه)، WC-90 (گیت/شاهد/اسکرین‌شات). | زیاد | چند لوپ | باز |
| ۱۹ | F10-19 | **تصمیم‌های باز مالک**: WC-004 ثبت منبع الهام بدون کپی؛ WC-005 قفل حساب/SMS/چک (با F10-14..16)؛ OPS-01 نام دامنه/provider/مالک؛ D-M1/2/3/5/6 (بستهٔ حرکت، هشدار/گیت‌های تازه)؛ بازبین مستقل حقوقی/امنیتی/پزشکی. | زیاد | تصمیم انسانی | باز |
| ۲۰ | F10-20 | **انطباق سیاست مالی با کد**: `admin`/`manager` پیش‌فرض بدون `finance.read`/`finance.write` هستند؛ مجوز شخصی فعال، ابطال/انقضا و retry پروفایل در UI و سرور اعمال می‌شود. مالک همیشه مجاز است؛ `/staff/payments` برای عملیات پذیرش مستقل از گزارش مالی است. | زیاد | متوسط؛ امنیتی | **پیاده‌سازی شد؛ ادغام در main هنوز انجام نشده** |

### اقلام انتقال‌یافته از audit (وضعیت واقعی، بدون ادعای بسته‌شدن)

| ID | وضعیت | باقی‌مانده |
|---|---|---|
| F-01 | `FIXED-PARTIAL` | متریک `mp_rate_limit_key_source` |
| F-02 | `FIXED-PARTIAL` | گیت زنده روی استقرار `BLOCKED` |
| F-03 | `FIXED-PARTIAL` | بار ۸۰ کلاینت `BLOCKED-ENV`؛ گیت CI برای json_logs/بودجهٔ لاگ |
| F-04 | `FIXED-PARTIAL` | سقف هم‌زمانی/بار ۲۰۰ `BLOCKED-ENV`؛ `mp_db_pool_wait_total` |
| F-07 | `IN-PROGRESS` | شکاف‌های پوشش per-directory |
| F-08 | `FIXED-PARTIAL` | قاعدهٔ Semgrep (WP 0.7) |
| F-12 | `BLOCKED` | تصمیم مالک AD-10 برای گیت باینری ماتریس RBAC |
| F-15 | `FIXED-PARTIAL` | `next_transfer_state`، ۱۰ بلوک D، هشت کلید کیت |
| F-18 | `FIXED-PARTIAL` | هشت کلید کیت، pragmaهای SQLite، rate-limit چند worker |
| F-19 | `FIXED-PARTIAL` | یکدست‌سازی سه لایهٔ دادهٔ استودیو + code-splitting مسیر |
| F-24 | `IN-PROGRESS` | هشدارهای باقی‌ماندهٔ runtime |
| F-30 | `OPEN` | تست ناپایدار `receiptQueue.test.tsx` (کاهش await/تنظیم polling؛ افزایش timeout/skip ممنوع) |
| A5 | `IN-PROGRESS` | گیت‌های SBOM/امضا/provenance |
| F-09/F-25 | `NOT-REPRODUCED` | روی HEAD بازتولید نشد؛ گاردهای تست سبز |
| audit problems | `56 OPEN` | اقلام A/B/C/D ممیزی قدیمی؛ خلاصهٔ زندهٔ آن‌ها در بخش ۵ آمد. فهرست ممیزی قدیمی هم حذف شد. |

---

## ۵. بدهی و اقلام معلوم از اسناد قدیمی (ادغام‌شده)

### ۵.۱ PWA و UI/UX (از TODO-WORLDCLASS/PLAN-REBUILD/PWA tracker)
- WC-101..106: توکن‌ها اعمال شد؛ **سقف G54 = ۸** (نه ۸۳، نه ۰)؛ WC-104 مستندات DESIGN هم‌راستا شد؛ WC-106 کنتراست باید در تست‌ها بماند.
- WC-201..208: فقط `StateView`/`ToggleSwitch`/`SaveRow` هستند؛ بقیهٔ کامپوننت‌های مشترک باز (F10-18).
- WC-301..305، WC-401..411، WC-501..507، WC-601..605، WC-701..703، WC-801..809: باز به‌جز WC-407 (تاریخچه). WC-805/806/807 به F10-14..16 منتقل شد.
- PWA parentها: `PWA-00` فقط ثبت تصمیم؛ `PWA-04`، `PWA-11`، `PWA-14..17`، `PWA-20` `PARTIAL` با شاهد محلی؛ بقیه `PROPOSED/NOT_RUN`؛ `PWA-3F` مسدود. پذیرش دستگاه/مرورگر واقعی/نصب/آفلاین/به‌روزرسانی باز است.
- Flutter: هم‌راستایی پالت/صفحات/دسترس‌پذیری و هر تغییر Dart تا اجرای واقعی `UNKNOWN` (SDK محلی نیست).
- ریسک‌های UX: حالت‌های loading/empty/error/offline، دسترس‌پذیری axe/screen-reader، کنتراست، موبایل، و مقایسهٔ بصری baseline بازند.

### ۵.۲ انتشار و زیرساخت
- مرجع ماشینی و شمارش: `RELEASE-READINESS.md` (`total=23، group1=4، group2=5، group3=14، closed=9، deferred=4، open_required=10، open_required_group3=9، group1_open=0`). بندهای باز: OPS-01/02، WEB-03/10/11، QA-01..05/07، OPS-08/09/10 (DEFERRED: `branch_count > 1 or users > 500`)، QA-07 (DEFERRED: `flavor == "android"`).
- MEM-16 **بسته شد** (کش رمزشدهٔ برنامه/حضور، ورودی رمز در تنظیمات، پارتیشن هر عضو/فیلتر، پاک‌شدن با logout).
- OPS-04 بسته (کلید بازنشسته/`NEVER_REUSE`)؛ OPS-11/12/13/14 و PRIV-01 بسته؛ CI-CVE-01/02 تصمیم‌گیری شد.
- صف امنیتی باز (`SECURITY-REVIEW-QUEUE.md`): ۲ ردیف — `wcmatch 8.5.2` (CVE-2026-132276، accepted-risk) و batch dependabot (open)؛ مهلت ۹۰روزهٔ گیت G44 حدود ۲۰۲۷-۰۲-۲۷.
- اقلام audit باز: CSP (A7)، رخدادنگاری/گزارش خطا، `mp.db` ریشه در Git، proxy/rate-limit، release Android signing/AAB، حذف/پاکسازی مستندات کهنه (بخشی در این ادغام انجام شد)، تست‌های Flutter/device/dast/SBOM/provenance، worker readiness، `MP_DATABASE_URL` production، تست بار واقعی.
- عملیات: deploy/TLS/دامنه، backup خارج از host، restore واقعی، Alertmanager receiver، Zarinpal واقعی — همه بیرونی/باز.

### ۵.۳ آفلاین، مالی و دامنه
- سیاست آفلاین فعلی (`mp-app/studio/src/lib/offlinePolicy.ts`): فقط `program` و `attendance`، رمزنگاری‌شده، کلید مشتق از رمز کاربر (PBKDF2)، پاک‌شدن با logout؛ توکن نشست ذخیره نمی‌شود. این با ادعای قدیمی «وب فقط آنلاین است» در سند Android قدیمی تناقض داشت و آن سند حذف شد.
- آفلاین چک‌این پذیرش/صف ارسال (F10-04) ساخته شد: ثبت دستی پذیرش، صف رمز‌شده در پاکت `attendance`، کلید idempotency `client_request_id` روی `checkins` (migration `a9b8c7d6e5f4`) و نمایش «در انتظار همگام‌سازی». تخفیف آزاد دستی وجود ندارد؛ گزارش ناهنجاری مالی هر `discount_rial > 0` (کوپن) را نشان می‌دهد.
- مالی: مسیر `/api/v1/payments/wallet/charge` شارژ دستی کیف‌پول و مخصوص پذیرش است (بدون اتصال درگاه واقعی). تعریف درآمد/هزینه/سود و گزارش‌های رسمی نیازمند حسابدار/مالک؛ فیچرهای مالی باز (بدهی ریزبه‌ریز، تسویه، ابطال UI، گزارش ناهنجاری) در بخش‌های قبل؛ حساب‌های تست sandbox کافی نیست جای بانک واقعی را بگیرد.
- چهره/بیومتریک: کد/رضایت/حذف وجود دارد؛ تشخیص چهره فعال نیست؛ حریم/رضایت‌نامه و بازبینی قانونی باز.
- فروشگاه: فقط نمایش؛ A3/A4 قدیمی («فروشگاه کامل») منسوخ و حذف شد.
- مدل/AI: بیرونی ممنوع؛ سرویس‌های قاعده‌ای؛ ارزیابی بالینی/پزشکی ادعا نمی‌شود.

### ۵.۴ معوق/خارج از دامنه
| مورد | تصمیم |
|---|---|
| F9-7 مقایسهٔ عکس پیشرفت | خارج از دامنهٔ انتشار اول (تصمیم مالک)؛ قانون آینده: مدت انتخابی عضو |
| فروشگاه آنلاین/checkout | غیرفعال و fail-closed؛ خرید حضوری |
| تشخیص چهرهٔ سروری | فعلاً ساخته نمی‌شود؛ QR + قفل دستگاه |
| درگاه واقعی Zarinpal | بعداً توسط مالک؛ تا هم‌سوکردن config، فعال نیست |
| چند شعبه/زنجیره‌ای (`OPS-08/09/10`, QA-07) | `DEFERRED` با شرط بازگشت |
| مهاجرت PostgreSQL | تا نیاز واقعی/تصمیم |
| مدل AI بیرونی | ممنوع |
| Google Play/امضای گوگل | اپ خصوصی؛ توزیع مستقیم |

---

## ۶. تصمیم‌های باز و مسئولیت مالک

1. `OPS-01`: نام دقیق دامنهٔ `.com`، provider ابر و مالک حساب.
2. `PRIV-01`: بازبین حقوقی مستقل سیاست نگهداری (سیاست پذیرفته و پیاده شده).
3. بازبین امنیتی مستقل (QA-05)، دستگاه/مرورگر هدف برای QA (QA-02/03/04/WEB-03/10/11).
4. WC-004: ثبت رسمی منبع الهام Gym-Management بدون کپی در `NOTICE-THIRD-PARTY.md`.
5. WC-005: تصمیم دربارهٔ قفل حساب، تنظیمات SMS، چک/قسط (F10-14..16).
6. D-M1/2/3/5/6: بستهٔ حرکت، هشدار/گیت‌های تازه، پکیج‌های اختیاری Flutter؛ D-M4 (توکن حرکت ۱٫۲٫۰) اجرا شد.
7. F10-20: سیاست مالی «پیش‌فرض خاموش + مجوز شخصی» پیاده‌سازی شد؛ ادغام در `main` هنوز انجام نشده.
8. F10-02: اجرای واقعی CI روی `freebuff/**` پس از push نهایی (از sandbox قابل مشاهده نیست).

---

## ۷. گیت‌ها، ابزار و محدودیت‌ها

- **گیت‌های UI:** G52 کاهش حرکت، G53 baseline بصری، G54 سقف رنگ خام (**۸**؛ `mp-app/studio/tests/rawPaletteGate.test.ts` `PINNED_TOTAL=8`)، G56 برند، axe صفر، `staffRouteCompletenessGate`، تست توکن‌ها، `uiLibraryGate`/بودجهٔ کنترل خام.
- **گیت‌های release/security:** G13 retention (فعال)، G40 `RELEASE_READINESS_HONEST`، G42 `OFFLINE_SCOPE_HONOURED`، G43 `OFFLINE_CACHE_ENCRYPTED`، G44 `SECURITY_SIGNALS_VISIBLE`، G46 baseline gitleaks، G47 backup رمزگذاری‌شده، G48 `DEPLOYMENT_PROFILE`، G50 CSP، G51 a11y ratchet، G55 `knowledge_map`، و `docs_gate`/`interaction_map`/`tool_usage_gate`.
- **CI:** `mp-ci` روی push `main`/`arena/**`/`freebuff/**` و PR؛ `lighthouse-three-run` و `perf-budget` هم روی `freebuff/**`. اجرای واقعی GitHub Actions از این sandbox دیده نشد.
- **ابزار محلی:** `python3 scripts/docs_gate.py`؛ `python3 scripts/knowledge_map.py --check`؛ `python3 scripts/tool_usage_gate.py`؛ `python3 scripts/quality/tool_sweep.py`؛ `python3 scripts/assemble_project_guide.py --check`.
- **محدودیت‌ها:** Flutter SDK، semgrep، pip-audit، gitleaks، JDK/JADX، Docker/Podman و دستگاه واقعی در این sandbox نیستند → `BLOCKED`/`UNKNOWN` ثبت می‌شوند و در CI بررسی می‌شوند. Pillow فقط در venv موقت (`/tmp/mpvenv`) نصب است؛ `screens_diff` با همان تفسیر اجرا شد و baseline پین‌شده دارد. Chrome محلی با استخراج دستی کتابخانه‌ها/فونت‌ها در `/tmp` اجرا شد.
- **مهارت‌ها:** `docs/skills/` فقط متن مرجع است؛ هیچ runtime/پلاگین/`.claude/` نصب نمی‌شود؛ ECC حذف شده است.

---

## ۸. نقشهٔ سندهای باقی‌مانده (مرجع فنی، نه منبع وضعیت)

| نیاز | سند |
|---|---|
| شناخت کامل محصول/کد/API/داده | [PROJECT_GUIDE.fa.md](PROJECT_GUIDE.fa.md) و فصل‌های `project-guide/` |
| پیدا کردن فایل/تست هر صفحه/endpoint/جدول | [KNOWLEDGE-MAP.fa.md](KNOWLEDGE-MAP.fa.md) |
| فهرست گیت‌ها و تست‌ها | [GATES-INDEX.md](GATES-INDEX.md) |
| آمادگی انتشار (شمارش ماشینی) | [RELEASE-READINESS.md](RELEASE-READINESS.md) |
| صف بازبینی امنیتی | [SECURITY-REVIEW-QUEUE.md](SECURITY-REVIEW-QUEUE.md) |
| تصمیم‌های معماری | [adr/README.md](adr/README.md) (از جمله [ADR-007](adr/007-pwa-primary-release.md)، [ADR-008](adr/008-phone-change-challenge-retention.md)) |
| معماری و نقشهٔ ماژول | [architecture/README.md](architecture/README.md) · [c4.md](architecture/c4.md) · [module-map.md](architecture/module-map.md) |
| طراحی و حرکت | [design/DESIGN.md](design/DESIGN.md) · [mp-app/studio/DESIGN.md](../../mp-app/studio/DESIGN.md) · [UI-CONTROLS-Q11.md](UI-CONTROLS-Q11.md) |
| عملیات/استقرار/نگهداری | [OPS-RUNBOOK.md](OPS-RUNBOOK.md) · [DEPLOYMENT.md](DEPLOYMENT.md) · [runbooks/](runbooks/incident.md) · [DATA-RETENTION.md](DATA-RETENTION.md) |
| ابزارها | [TOOLING-MATRIX.md](TOOLING-MATRIX.md) · [TOOLING-RUNBOOK.md](TOOLING-RUNBOOK.md) |
| دامنهٔ محصول | [PRD.md](PRD.md) · `user-stories/` |
| تست/دستگاه | [DEVICE-TEST-CHECKLIST.fa.md](DEVICE-TEST-CHECKLIST.fa.md) · `testing/` |

**سندهای حذف‌شده در این ادغام:** همهٔ TODOها، طرح‌های dated، دفترهای وضعیت/اجرا، گزارش‌های قدیمی، audit checklists/inventory، صورت‌جلسه‌ها و handoffهای قدیمی در `docs/MuscleParadise/` که با این سند رقابت می‌کردند (فهرست کامل در تاریخچهٔ git). محتوای زندهٔ آن‌ها در بخش‌های ۲ تا ۶ آمده یا عمداً به‌عنوان معوق/خارج از دامنه ثبت شده است.

---

## ۹. صف اجرای نشست ۲۰۲۶-۱۲-۲۶ (ترتیب اجرا، بدون توقف)

> این صف در ۲۰۲۶-۱۲-۲۶ از مرور کامل نشست ثبت شد تا هیچ قلمی فراموش نشود. ترتیب = ترتیب اجرا. هر قلمی که تصمیم مالک لازم دارد با «تصمیم» علامت خورده است. پس از هر قلم، وضعیت همان ردیف به‌روز می‌شود.

### سطح ۱ — فوری / نیاز به تصمیم
1. **PR #56** (`freebuff/c976…` → `main`): باز؛ CI واقعی از sandbox دیده نشد. تصمیم: merge توسط مالک.
2. **mypy** (report-only): اعمال اصلاح‌ها روی `mp-app/backend` — `TYPE_CHECKING` imports در `db/models/membership.py:30` و `db/models/auth.py:29`؛ `None in set` در `db/migrations/versions/8a1f2c3d4e5b_m58_drop_orphan_indexes.py:40`؛ `__exit__` return type در `app/metrics.py:138`؛ `[tool.mypy]` در `pyproject.toml`؛ ۳۸ خطای `modules/` شامل `rowcount` روی `Result`، `int(x)` روی `int | None`، `_load_conversation -> object` در `modules/notification/chat_service.py:26`، `modules/membership/service.py:60/83/91`. تصمیم: اعمال یا ادامهٔ report-only.
3. **فایل‌های untracked** (`evidence/audit-2026-12-22-perf/`، `evidence/audit-2026-12-22-uxcheck/`، `mp-app/studio/preview-member-home.png`، `verify-screens/`): stage نشوند.

### سطح ۲ — صف F10 (کد، به ترتیب ارزش)
4. **F10-01** پذیرش مسیر عضو در PWA مشترک: QA سفر عضو در مرورگر + آفلاین/نصب/به‌روزرسانی روی دستگاه هدف (دستگاه واقعی لازم است).
5. **F10-04** صف چک‌این پذیرش در قطعی شبکه: ثبت محلی ورود، ارسال دوباره، جلوگیری از تکرار، نمایش «در انتظار همگام‌سازی». تصمیم: طرح تداخل.
6. **F10-06** تمرین واقعی backup/restore روی DB ساختگی با شاهد.
7. **F10-07** گزارش ناهنجاری مالی: تخفیف دستی، تغییر قیمت، برگشت وجه، اصلاح‌های مشکوک.
8. **F10-09** تشخیص و ادغام عضو تکراری + لاگ ممیزی. تصمیم: مجوز ساخت (حساس).
9. **F10-10** چک‌لیست راه‌اندازی اولیهٔ باشگاه (کلاس، عضو، تعرفه).
10. **F10-12** کارت‌های «نیازمند توجه» + پیکرسنجی (F8-21..25، F6-01..20). ✅ انجام شد (۲۰۲۶-۱۲-۲۷).
11. **F10-13** نمرهٔ ریزش + لیست انتظار (F9-01..10). ✅ انجام شد (۲۰۲۶-۱۲-۲۷؛ آستانه/وزن با تصمیم مالک قابل تنظیم).
12. **F10-14/15/16** قفل/بازکردن حساب کارکنان (WC-805 ✅ F10-14 انجام شد ۲۰۲۶-۱۲-۲۷)، تنظیمات/تاریخچهٔ SMS + ارسال مجدد (WC-806 — منتظر WC-005)، چک/قسط با سررسید و یادآور (WC-807 — منتظر WC-005).
13. **F10-17** دوازده قابلیت تعاملی WORKPLAN-D5 (P3-1..P3-12) + P2-4 کوئری کانتینر. تصمیم: کدام زیرمجموعه اول.
14. **F10-18** اقلام WC باز: WC-20 (Pill/Badge، MoneyField، JalaliDateRange، PageHeader، یکسان‌سازی خطا)، WC-40 (صفحات)، WC-50 (مرکز کنترل)، WC-60 (پیکرسنجی/فرمول‌ها)، WC-70 (Flutter)، WC-80 (کمد، بدهی ریزبه‌ریز، ابطال UI، کارت‌های نیازمند توجه)، WC-90 (گیت/شاهد/اسکرین‌شات).
15. **F10-20** انطباق سیاست مالی با کد: «پیش‌فرض خاموش + مجوز شخصی» در سرور و UI پیاده‌سازی شد؛ ادغام در `main` هنوز انجام نشده.

### سطح ۳ — انتشار/زیرساخت/بیرونی (RELEASE = NO-GO، open_required=10)
16. **OPS-01**: نام دقیق دامنهٔ `.com`، provider ابر، مالک حساب. تصمیم: مالک.
17. **OPS-02/03، WEB-03/10/11، QA-01..05/07، OPS-08/09/10** (برخی DEFERRED).
18. **عملیات بیرونی**: deploy/TLS/دامنه، backup خارج از host، restore واقعی، Alertmanager receiver، Zarinpal واقعی.
19. **امنیت/انتشار کد**: Android signing/AAB، حذف `mp.db` از root Git، CSP (A7)، رخدادنگاری/گزارش خطا، proxy/rate-limit، تست بار واقعی.
20. **Flutter**: هم‌راستایی پالت/صفحات/دسترس‌پذیری (SDK محلی نیست → `BLOCKED`/`UNKNOWN`).
21. **صف امنیتی**: `wcmatch 8.5.2` (CVE-2026-132276، accepted-risk، مهلت ~۲۰۲۷-۰۲-۲۷) و batch dependabot (open).

### سطح ۴ — تصمیم/بازبینی مالک (بخش ۶)
22. **PRIV-01**: بازبین حقوقی مستقل سیاست نگهداری.
23. **QA-05**: بازبین امنیتی مستقل؛ **QA-02/03/04/WEB-03/10/11**: دستگاه/مرورگر هدف.
24. **WC-004**: ثبت رسمی منبع الهام Gym-Management در `NOTICE-THIRD-PARTY.md`.
25. **WC-005**: تصمیم قفل حساب/SMS/چک (با F10-14..16).
26. **D-M1/2/3/5/6**: بستهٔ حرکت، هشدار/گیت‌های تازه، پکیج‌های اختیاری Flutter (D-M4 انجام شد).
27. **F10-19**: تصمیم‌های باز مالک (WC-004/005، OPS-01، D-M*).
28. **F10-02**: اجرای واقعی CI روی `freebuff/**` پس از push نهایی (از sandbox دیده نمی‌شود).

### سطح ۵ — بدهی/ممیزی جزئی (FIXED-PARTIAL / IN-PROGRESS / OPEN)
29. **اقلام audit**: F-01..F-30 (متریک‌ها، قاعدهٔ Semgrep، شکاف پوشش per-directory، `receiptQueue.test.tsx` ناپایدار و…) + A5 (SBOM/امضا/provenance) + ۵۶ آیتم audit قدیمی OPEN.
30. **گیت‌های release/security**: G13 retention، G40/42/43/44/46/47/48/50/51/55، `docs_gate`/`interaction_map`/`tool_usage_gate`.

### سطح ۶ — شواهد/بازبینی چشمی (بدون تغییر کد)
31. بازبینی چشمی `.mp-shell-bg` و `text-accent`/`text-warning` در پیش‌نمایش.
32. اجرای کامل `npx vitest run` و `npm run build`. ✅ انجام شد (۲۰۲۶-۱۲-۲۷): vitest کامل ۱۰۸ فایل/۷۰۰ تست PASS، ۱۵ SKIP، ۰ FAIL؛ build سبز.
33. Lighthouse سه‌اجرا روی `/member` + axe روی صفحات.

### وضعیت اجرا (به‌روزرسانی ۲۰۲۶-۱۲-۲۷)
- **شواهد کامل تست (۲۰۲۶-۱۲-۲۷):** `npx vitest run` کامل: ۱۰۸ فایل PASS / ۴ SKIP، ۷۰۰ تست PASS / ۱۵ SKIP / ۰ FAIL. `npm run build` سبز.
- **شواهد/گیت‌های ممیزی (۲۰۲۶-۱۲-۲۷):** `tool_sweep` ۲۱ PASS / ۰ FAIL؛ crosswalkهای INV-02/INV-03 و `acceptance-matrix` بازتولید شدند؛ مکمل `contract-matrix-supplement-2026-12-27.json` پنج endpoint تازه (setup-checklist، attention، finance/anomalies، members/duplicates، members/merge) را سنجید؛ `Math.random` در `CheckIn.tsx` حذف شد (INV-05).
- **انجام‌شده:** #2 (mypy اصلاح‌ها اعمال + config + تست ۷۸ passed)، #24 (WC-004 ثبت در NOTICE-THIRD-PARTY)، #6 (F10-06 backup/restore drill — تست‌ها ۱۰ passed)، CSP/mp.db/rate-limit/logging پیش‌تر موجود (audit #19 بخشی)، #5 (F10-04 صف چک‌این آفلاین پذیرش + idempotency سرور؛ ۳ تست backend + ۳ تست frontend)، #7 (F10-07 گزارش ناهنجاری مالی در `/payments/finance/anomalies` + پنل مالی؛ ۲ تست backend + ۱ تست frontend)، #9 (F10-10 چک‌لیست راه‌اندازی در `/admin/setup-checklist` + کارت داشبورد؛ ۳ تست backend + ۱ تست frontend)، #8 (F10-09 تشخیص/ادغام عضو تکراری: `GET /members/duplicates` + `POST /members/merge` با guard نقش manager/admin/super_admin، انتقال همهٔ ردیف‌های وابسته، حذف عضو/کاربر تکراری و `AuditLog` با `member_merge`؛ ۵ تست backend + ۲ تست frontend)، #10 (F10-12 کارت‌های «نیازمند توجه» در `GET /admin/attention` + `AttentionPanel` داشبورد؛ فرم ورود JP7 در صفحهٔ ارزیابی و گیت نقش WC-60؛ ۳ تست backend + ۴ تست frontend)، #11 (F10-13 فهرست نامدار رزرو/انتظار `GET /classes/{id}/roster` + دکمه در صفحهٔ کلاس‌ها؛ ۲ تست backend + ۱ تست frontend)، #12 بخش F10-14 (قفل/بازکردن حساب کارکنان WC-805 در `POST /admin/users/{id}/lock|unlock` + دکمه در RoleManager + AuditLog؛ ۲ تست backend + ۱ تست frontend). typecheck/build سبز.
- **مسدود/نیاز به محیط:** #4 (F10-01 QA مرورگر — preview خصوصی ۴۰۳)، #16 (OPS-01 تصمیم باز)، #20 (Flutter — SDK نیست)، #21 (security queue — خارجی)، #28 (F10-02 CI واقعی — از sandbox دیده نمی‌شود)، #31/33 (بازبینی چشمی/Lighthouse — محیط).
- **انجام‌شدهٔ نشست ۲۰۲۶-۱۲-۲۷ (ادامه):** #10 (F10-12)، #11 (F10-13)، #12 بخش F10-14 (قفل حساب)، #32 (vitest کامل ۷۰۰ PASS/۰ FAIL؛ build سبز)، و گیت‌های شواهد/ممیوزی (tool_sweep ۲۱ PASS/۰ FAIL).
- **نیاز به لوپ اختصاصی (بزرگ، چند فایل+تست):** #12 ادامهٔ F10-15/16 (منتظر WC-005)، #13 (F10-17)، #14 (F10-18)، #17/18/19 (release/infra)، #22/23/25/26/27 (تصمیم‌ها)، #29/30 (debt/audit). #15 (F10-20) پیاده‌سازی شد؛ ادغام در `main` هنوز انجام نشده.
- **پیشنهاد:** هر یک از اقلام بزرگ در یک نشست/PR جداگانه با تست‌های هدفمند انجام شود؛ ترتیب همین §۹ حفظ می‌شود.
