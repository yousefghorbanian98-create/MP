# To-do: ادغام تغییرات شاخه‌ها در main — Muscle Paradise

تاریخ: ۲۶ دسامبر ۲۰۲۶ · مبنای فعلی `main`: `4a7f98f667e63b76b7dad7479b4b64ff796ac23e` · شاخهٔ جاری جلسه: `arena/f28af0aa-mp` (با `main` یکسان در شروع).

> **وضعیت اجرا:** تغییرات محصول در شاخهٔ جاری `arena/f28af0aa-mp` commit و push شدند؛ PR ادغامی [#57](https://github.com/yousefghorbanian98-create/MP/pull/57) باز است. **۳۹ از ۴۴ بند انجام شد**؛ پنج بند باقی‌مانده فقط «پس از merge توسط کاربر» و «حذف شاخه پس از دستور صریح» هستند. merge و حذف شاخه انجام نمی‌شود؛ کاربر merge را خودش انجام می‌دهد. هیچ شاخهٔ منبع/دیگری checkout یا push نشد.
>
> **محدودهٔ منبع:** این فهرست از snapshot `34df38ed5743741dde8933660908a49f13d62b30` برای Vantage و `8d50eb406e8c912925c3598ab5f286c7f6e68d97` برای motion تهیه شد. پس از آن، tip ریموت `freebuff` به `3ff31215172f8da2adb9ce4b576d8677152e2c22` رسید؛ کامیت اضافه‌شده صف آفلاین پذیرش، checklist راه‌اندازی و گزارش ناهنجاری مالی را اضافه کرده است. این قابلیت‌ها در دامنهٔ ۴۴ بند و snapshot مشخص‌شده نبودند و هدفمند منتقل نشدند. PR #56 همچنان متعلق به شاخهٔ `freebuff` است.

## حکم و ترتیب پیشنهادی

1. **`freebuff/c97621d2232973110ae83d6c`** منبع اصلی تغییرات آمادهٔ ادغام است: ۸ فایل بک‌اند، طراحی Vantage در Studio، توکن مشترک/Flutter، مستندات و شواهد. PR باز [#56](https://github.com/yousefghorbanian98-create/MP/pull/56) فعلاً `CONFLICTING` است و `backend` در Ruff قرمز است؛ کل شاخه را بدون اصلاح merge نکن.
2. **`feature/world-class-ui-ux-motion`** منبع انتخابی حرکت/RTL است، نه merge کورکورانه. شاخه با `main` بدون conflict است، ولی با `freebuff` ۱۴ conflict دارد؛ آخرین کامیت `wip` است، پنج وابستگی اضافه شده که در کد مصرف نمی‌شوند و Lottie در tip فقط placeholder است.
3. **شاخه‌های قدیمی و mergeشده** را ادغام نکن. بعضی‌شان شاخهٔ واقعی جلوتر نیستند؛ بعضی فقط شواهد تاریخی دارند. اگر فایل خاصی لازم شد، انتقال هدفمندِ همان فایل/تکه، نه merge شاخهٔ کامل.
4. ابتدا **بک‌اند و Ruff**، سپس **توکن مشترک/Flutter**، سپس **Studio/Vantage**، سپس **motion انتخابی**، سپس **مستندات/شواهد/CI و تأیید نهایی**. این ترتیب ریسک و تضاد UI را کم می‌کند.

## جدول شاخه‌ها — تصمیم بر اساس merge-base و درخت واقعی

| شاخه | جلو / عقب نسبت به `main` | تصمیم |
|---|---:|---|
| `freebuff/c97621d2232973110ae83d6c` — `34df38ed` | ۱۸ / ۱ | **ادغام هدفمند پس از اصلاح:** ۱۲۳ مسیر نسبت مستقیم به `main`، شامل ۸ بک‌اند، ۷۳ Studio، ۳ Flutter، ۱ توکن مشترک، ۱۴ docs، ۱۹ evidence، ۲ scripts و ۳ فایل ریشه. PR #56 باز و conflict دارد. |
| `feature/world-class-ui-ux-motion` — `8d50eb40` | ۴ / ۰ | **انتخاب حرکت/RTL و تست‌ها پس از Vantage:** ۲۲ مسیر Studio؛ با `main` merge-tree تمیز، با `freebuff` ۱۴ conflict. PR باز ندارد. |
| `fix/audit-accepted-pillow-cve` — `45818a55` | ۳ / ۱ | **ادغام دوباره لازم نیست:** درخت نهایی با `main` یکسان است؛ PR #55 merge شده. |
| `arena/f991e52a-mp` — `8f32a526` | ۶ / ۴۰ | **ادغام دوباره لازم نیست:** هر سه مسیر branch-only (`wrangler.jsonc` ریشه، `mp-app/studio/wrangler.jsonc`، `package.json`) در `main` یکسان‌اند؛ PR #52/#53 merge شده‌اند. |
| `arena/3c08bfbd-mp` — `6ab76258` | ۱۸۱ / ۴۳ | **merge کامل نه:** ۲۷۵ مسیر branch-only در تاریخچهٔ قدیمی، ۹۹ مسیر هنوز با `main` متفاوت؛ از ۱۵ مسیر بک‌اند branch-only فقط ۴ متفاوت‌اند و نسخه‌های قدیمی‌ترند. PR #49 merge شده. |
| `arena/5e0f64cf-mp` — `dac4d44f` | ۱۸ / ۶۲ | **merge کامل نه:** ۱۴۰ مسیر branch-only، ۵۷ متفاوت با `main`؛ سه تست بک‌اند branch-only دقیقاً یکسان با `main` هستند. PR #30 merge شده. |
| `arena/9e7e9167-mp` — `4df75276` | ۰ / ۴۲ | **ادغام لازم نیست:** tip جد `main` است و هیچ مسیر branch-only ندارد؛ PR #50 بسته شد و موضوع آن MATLAB/Iris بود. |
| `arena/cfb2687f-mp` — `847daa14` | ۱ / ۲۳۷ | **اختیاری، نه merge کد:** فقط دو PDF برنامهٔ تمرین در ریشه؛ اگر محتوا لازم است، انتقال هدفمند به محل مستندات مناسب. |
| `ci-evidence` — `a56f5690` | ۱ / ۳۸۲ در شمارش Git | **merge نه:** orphan و بدون merge-base؛ فقط `lighthouse-run.json` و `scores.json` در ریشهٔ شاخه، نه درخت محصول. |

`ahead/behind` را با `git rev-list --left-right --count main...ref` اندازه‌گیری شد؛ مسیر branch-only با `git diff merge-base ref` و مسیر واقعاً متفاوت با `git diff main ref` جدا شد. تعداد خام diff شاخه‌های قدیمی (هزاران مسیر) به معنای کار باقی‌مانده نیست.

## To-do مرتب — از مهم به کم‌ریسک

### ۰. آماده‌سازی و محافظت

- [x] مبنای `main` و SHA شاخه‌های منبع در این یادداشت ثبت شد؛ هیچ شاخه‌ای حذف نشد.
- [x] کار در شاخهٔ جاری جلسه انجام شد؛ هیچ checkout یا push شاخهٔ دیگر انجام نشد.
- [x] شبیه‌سازی `git merge-tree --write-tree origin/main HEAD` بدون conflict انجام شد (tree `6e2e6f21a03d7334ccb7b387fb9a5395ffc1a428` برای `c97c0d09afa69c789aa3e8d01108a22685b95924`؛ tree محصول `2adb24c542141dab81ca43ef3093b5d5dfe5f709`); هیچ checkout یا merge واقعی انجام نشد.

### ۱. بک‌اند `freebuff` — اولویت اول

- [x] هشت فایل بک‌اند `freebuff` هدفمند منتقل و مرور شدند؛ `pyproject.toml` فقط تنظیمات mypy را اضافه می‌کند. `mypy 2.5.0` روی شش فایل هدفمند سبز است؛ اجرای اختیاری گسترده روی ۲۲۱ فایل ۳۰ خطا در ۱۶ فایل دارد (از جمله handlerهای Starlette و `rowcount` nullable). CI را برای mypy مسدود نکردیم؛ اجرای گسترده نیازمند تصمیم جدا دربارهٔ رفع بدهی نوع است.
  - `mp-app/backend/app/metrics.py` — `Timer.__exit__` اکنون `None` برمی‌گرداند.
  - `mp-app/backend/cache/store.py` — decode صریح `bytes/bytearray` در Valkey.
  - `mp-app/backend/db/migrations/versions/8a1f2c3d4e5b_m58_drop_orphan_indexes.py` — فیلتر نام `None` و تبدیل به `str`.
  - `mp-app/backend/db/models/auth.py` و `mp-app/backend/db/models/membership.py` — `TYPE_CHECKING` برای ارجاع نوع.
  - `mp-app/backend/modules/membership/service.py` — `404` برای عضو حذف‌شده در cache؛ فیلتر `None` از فهرست؛ کاهش تکرار `get_own_member`.
  - `mp-app/backend/modules/notification/chat_service.py` — نوع بازگشتی دقیق‌تر با `TYPE_CHECKING`.
  - `mp-app/backend/pyproject.toml` — تنظیمات mypy؛ وابستگی و CI اجباری اضافه نشد.
- [x] **Ruff قرمز PR #56** در شاخهٔ جاری رفع شد: `UP037` و format `ensure_member_scope`؛ انتخاب دقیق Ruff و format روی ۴۶۷ فایل سبز است. [job تاریخی قرمز](https://github.com/yousefghorbanian98-create/MP/actions/runs/51968073398/job/160676390859)
- [x] تست‌های هدفمند `cache/chat/ownership/migration` و `receipt`: ۹۶ passed / ۱ skipped؛ paging/health: ۱۸ passed؛ suite کامل نهایی پس از refresh digest: **۲٬۶۷۸ passed / ۳ skipped**، پوشش ۹۲٪ و cache ۱۰۰٪. اجرای میانی با دو خطای digest فقط پیش از بازتولید بود و دیگر وجود ندارد.
- [x] invalidation عمومی جنسیت/فهرست‌ها جدا از stale-ID اصلاح شد؛ تست تغییر جنسیت، فهرست و دو نمونهٔ cache اضافه شد.

### ۲. توکن مشترک و Flutter — هم‌زمان با طراحی

- [x] `mp-app/shared/design-tokens.json` Vantage `1.3.0` ادغام شد: `#04090C/#BCF053/#CCFC76/#EBEFF2`، شعاع `4/6/8` و فونت fallback.
- [x] `design_tokens.g.dart` از JSON بازتولید شد؛ Android colors و `pubspec.yaml` نیز منتقل شدند. گیت تولید توکن سبز است؛ فایل‌های Flutter با snapshot `34df38ed` یکسان‌اند.
- [x] Flutter format/analyze/test و Android debug build در CI شاخهٔ جاری سبز شدند: `client-flutter` و `client-pinned` در [run 52034765206](https://github.com/yousefghorbanian98-create/MP/actions/runs/52034765206). پین‌شده: ۱۶۶ تست، ۰ failed/skipped، coverage ۷۶.۷٪، Dart format clean و APK debug ساخته شد؛ SDK محلی موجود نبود.

### ۳. Studio/Vantage از `freebuff` — بعد از توکن مشترک

- [x] تغییرات Studio/Vantage، Members، کف `12px`، حذف glows/nested cards، CheckIn و `NumberTicker` هدفمند ادغام شدند؛ CSS مستقل Badge/EmptyState/ThinkingLoader که از snapshot جا مانده بود نیز اضافه شد.
- [x] conflictهای واقعی `main` + `freebuff` دستی حل شدند:
  - `LiquidGlass.tsx` و `liquidGlass.ts` فقط پس از حذف مصرف‌های `App.tsx` و `Login.tsx` حذف شدند؛ UI با `surface-card`/`surface-inset` جایگزین شد.
  - `Landing.tsx`: عملکرد و markerهای `main` با طراحی Vantage حفظ شدند.
  - `MemberAccount.tsx`: lazy/eager و CLS `main` حفظ شدند؛ skeleton پروفایل/اشتراک و تاریخچه اصلاح و با تست و مرورگر سنجیده شدند.
  - `styles/liquid-glass.css`: حذف glows و قواعد performance/visual دستی ترکیب شد.
- [x] `App.tsx` و `DeviceSessions.tsx` هم با build و تست بررسی شدند؛ `App` lazy member و `DeviceSessions` motion سبک را حفظ می‌کند.
- [x] شواهد `evidence/screens-baseline/` (۱۷ تصویر + `profile.json`) و `evidence/2026-12-25/impeccable-review.md` منتقل شدند؛ ۹ اسکرین‌شات مرورگر تازه و `ui-audit-member-mobile.png` نیز محلی ثبت شدند.
- [x] سقف `377 KB` حفظ شد؛ build پس از pagination و minify CSS داخلی `TextReveal`/`NumberTicker`: `376.60/377.00 kB`. Lighthouse محلی احراز‌شدهٔ `/member` سه‌بار `0.98` و CLS هر سه `0`؛ LCP `1962.657/2016.367/2026.592 ms`. axe `/member`: صفر violation. اجرای دستی CI سه‌باره نیز سبز بود: [run 52035662079](https://github.com/yousefghorbanian98-create/MP/actions/runs/52035662079).

### ۴. حرکت/RTL از `feature/world-class-ui-ux-motion` — انتخابی

- [x] فقط `motion.ts`، تست motion، RTL spacing و انیمیشن‌های منتخب منتقل شدند؛ `wip` کامل cherry-pick نشد. `TextReveal` و `NumberTicker` به Vantage سازگار شدند.
- [x] پنج وابستگی بلااستفاده `@formkit/auto-animate`، `animejs`، `lottie-react`، `motion-primitives` و `react-spring` و lock مرتبط منتقل نشدند؛ `framer-motion` موجود در `main` حفظ شد.
- [x] `LottieIllustration.tsx`ِ WIP منتقل نشد؛ فقط SVG/متن `MP` و fallback داشت و asset واقعی در snapshot نبود.
- [x] `/member` سبک باقی ماند؛ `framer-motion` در entry عضو اضافه نشد. Lighthouse سه‌بار `0.98`، CLS صفر و bundle `376.60/377.00 kB`.
- [x] ۱۴ conflict شبیه‌سازی `feature` + `freebuff` هدفمند حل شدند: `AdaptiveNutritionPanel.tsx`، `DeviceSessions.tsx`، `FoodLibrary.tsx`، `Jp7TrendPanel.tsx`، `LiquidGlass.tsx`، `MemberCheckin.tsx`، `MemberWallet.tsx`، `RemindersPanel.tsx`، `Expenses.tsx`، `History.tsx`، `Landing.tsx`، `MemberAccount.tsx`، `Nutrition.tsx`، `styles/liquid-glass.css`.
- [x] `MemberClasses.tsx`، `MemberJp7Trend.tsx` و `MemberNutrition.tsx` انتخاب شدند؛ reduced-motion و RTL در تست و مرورگر بررسی شدند.

### ۵. مستندات، شواهد و اسکریپت‌ها

- [x] ۱۴ سند `freebuff` ادغام شدند؛ knowledge و interaction map از کد بازتولید شدند (۱۶۸ عملیات / ۳۶ سطح / ۶۵ جدول / ۵۷ دروازه، رانش قرارداد صفر). سندهای قدیمی به‌عنوان منبع حقیقت جایگزین نشدند.
- [x] `AGENTS.md`، `README.md` و `NOTICE-THIRD-PARTY.md` بررسی و به‌صورت هدفمند ادغام شدند؛ منبع WC-004 حفظ شد.
- [x] `scripts/dev/sandbox/install_chromium.sh` و `scripts/quality/bundle_budget.py` با گیت فعلی هماهنگ شدند.
- [x] تصمیم: اسناد تاریخی `arena/3c08` / `arena/5e0` برای این ادغام لازم نبودند؛ هیچ merge کامل یا جایگزینی وضعیت `main` انجام نشد.
- [x] تصمیم: دو PDF `arena/cfb` و دو JSON `ci-evidence` وابستگی محصول نیستند؛ منتقل نشدند و شاخه‌ها حفظ شدند.

### ۶. تست و گیت‌های کل پروژه — پیش از merge نهایی

- [x] بک‌اند: Ruff blocking + `ruff format --check` سبز؛ pytest کامل نهایی **۲٬۶۷۸ passed / ۳ skipped**، پوشش ۹۲٪ و cache ۱۰۰٪. CI backend نیز سبز است.
- [x] Studio: lint، `tsc -b`، build، Vitest (۷۰۰ passed / ۱۵ skipped)، motion/reduced-motion، RTL، accessibility/axe (صفر violation)، contrast، impeccable و bundle budget. Lighthouse سه‌بار `/member` احراز‌شده محلی: `0.98`، CLS صفر؛ اجرای دستی CI سه‌باره نیز سبز ([52035662079](https://github.com/yousefghorbanian98-create/MP/actions/runs/52035662079)).
- [x] Flutter: format، analyze، test و Android debug build در CI شاخهٔ جاری سبز شدند؛ توکن تولیدشده با JSON هم محلی و در CI تأیید شد. SDK محلی موجود نبود.
- [x] گیت‌های پروژه: `tool_usage_gate.py`، `tool_sweep.py`، `docs_gate.py`، `assemble_project_guide.py --check`، `knowledge_map.py --check`، `interaction_map.py --check` و `git diff --check` سبز؛ tool sweep نهایی: ۲۱ PASS / ۰ FAIL. دو crosswalk جاری از commit محصول بازتولید شدند؛ دو artifact v1 همچنان STALE تاریخی‌اند.
- [x] CI PR #57 روی شاخهٔ جاری سبز است: backend، Studio، Flutter، Android debug، PostgreSQL، live-contract، docs، security، staging و `e2e-api` (۳m48s)؛ [run 52034765206](https://github.com/yousefghorbanian98-create/MP/actions/runs/52034765206). PR #56 تاریخی همچنان `CONFLICTING` است و دست‌کاری نشد.
- [x] `git merge-tree --write-tree origin/main HEAD` برای ترکیب نهایی بدون conflict بود؛ tree پس از commit شواهد `6e2e6f21a03d7334ccb7b387fb9a5395ffc1a428`. هیچ `-X ours/theirs` یا merge واقعی اجرا نشد.

### ۷. merge به `main` — فقط پس از تأیید و سبز شدن گیت‌ها

- [x] بک‌اند و سپس UI/Flutter/docs/motion در شاخهٔ جاری ترکیب، commit و push شدند؛ PR ادغامی [#57](https://github.com/yousefghorbanian98-create/MP/pull/57) از همین شاخه به `main` باز است. PR #56 روی شاخهٔ دیگر است و دست‌کاری نشد.
- [x] خلاصهٔ فایل‌های منتقل‌شده، تست‌ها، conflictهای حل‌شده و تصمیم دربارهٔ وابستگی‌های motion در PR #57 ثبت شد؛ merge برای کاربر باقی می‌ماند.
- [ ] پس از merge توسط کاربر، `main` و نتایج CI بررسی شود؛ شاخه‌های اضافی بدون دستور جداگانه حذف نشوند.

### ۸. حذف شاخه‌های اضافی — معلق تا دستور صریح

- [ ] پس از دستور کاربر، ابتدا تأیید کن که تغییرات لازم در `main` هستند و شواهد/فایل‌های منحصربه‌فرد محفوظ‌اند.
- [ ] شاخه‌های mergeشده/قدیمی (`fix/audit-accepted-pillow-cve`، `arena/f991e52a-mp`، `arena/3c08bfbd-mp`، `arena/5e0f64cf-mp`، `arena/9e7e9167-mp`) برای حذف آینده بررسی شوند.
- [ ] `arena/cfb` و `ci-evidence` فقط پس از تصمیم دربارهٔ PDF/JSONهایشان حذف شوند؛ در صورت نیاز tag/archive بگیر.
- [ ] `feature/world-class-ui-ux-motion` و `freebuff/...` فقط پس از تأیید ادغام نهایی و سبز شدن `main` حذف شوند. شاخهٔ جاری جلسه را بدون دستور حذف نکن.

## کارهای جداگانهٔ ممیزی — در شاخه‌ها حل نشده‌اند

این‌ها را با «تغییرات موجود شاخه» اشتباه نگیر؛ پس از ادغام یا به‌صورت موازی در PR جدا انجام شوند:

- [x] P0: PostgreSQL engine (`check_same_thread` فقط SQLite)، Boolean migration/model و offline M47/M58/f9 اصلاح شدند. PostgreSQL 16.2 واقعی: upgrade، check، downgrade، reupgrade و rollback coupon سبز (۶.۹۵ ثانیه)؛ CI job `postgres-migrations` اضافه شد. SQL آفلاین ۱٬۵۹۹ خط تولید شد.
- [x] P0: `HTTPBearer(auto_error=False)` و OpenAPI BearerAuth/MetricsBearer؛ ۱۵۹ عملیات امن، ۱۶۱ پاسخ ۴۰۱ و ۱۵۹ پاسخ ۴۰۳؛ `401/403` و هدر برای routes عمومی/امن در تست پوشش داده شد.
- [x] P0/P1: invalidation مشترک در `GET/PUT /members/me` و فهرست‌های جنسیت/صفحه؛ تست stale-ID، تغییر جنسیت و دو نمونهٔ cache/Valkey اضافه شد.
- [x] P1: سقف receipt قبل از خواندن کامل، `read(limit+1)`، `413` و گیت `read(-1)` در payments/expenses و تست واحد/یکپارچه.
- [x] P1: `async /health`، SQL projection و pagination پایدار `ORDER BY id` با offset محدود `0..1_000_000`، و UI صفحه‌بندی کتابخانه. k6 v1.1.0 روی API واقعی محلی، SQLite مصنوعی ۳۰۰ حرکت، ۸ VU/۸ ثانیه: health `782.15 rps / 12.935ms p95`، readiness `263.87 / 53.833ms`، exercise صفحهٔ اول `175.35 / 80.349ms`، صفحهٔ دوم `166.18 / 84.346ms`؛ failures صفر، checks ۱۰۰٪ و SLO خواندنی `p95<300ms` سبز. این نتیجه تولید نیست؛ دادهٔ نمایندهٔ مصنوعی است. [شاهد SLO](slo.json) · [اسکریپت k6](../../mp-app/backend/tests/load/k6_library_slo.js)
