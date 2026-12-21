## بک‌لاگ ایده‌ها + سیم‌کشی کش تاریخچهٔ حضور + وضعیت CI (۲۰۲۶-۱۲-۲۱، دور ۳)

```text
STATE: DONE — ایده‌های باارزش در TODO ثبت شد؛ REF: TODO-LOOP فاز F10 · MEM-16 attendance wired · CI پوش f6fb1dca: فقط pwa00-doc-quality سبز، mp-ci اجرا نشد.
CHECK: vitest کامل 677 pass / 15 skip (101 فایل) · offlineCacheWiring 9/9 + memberCheckin 4/4 · tsc -b 0 · eslint 0 · docs_gate 0 · knowledge_map 0 · tool_usage_gate 0
```

- **بک‌لاگ:** `TODO-LOOP-DEVELOPMENT-2026-12-20.md` بخش «فاز F10 — ایده‌های باارزش بعدی» با ۱۳ ردیف اولویت‌دار (شامل ایده‌های تازه: مسیر عضو در PWA مشترک، اجرای CI کامل روی شاخه‌های کاری، صف چک‌این پذیرش، تمرین پشتیبان/بازیابی، گزارش ناهنجاری مالی، ادغام عضو تکراری، چک‌لیست راه‌اندازی، بودجهٔ باندل). وضعیت‌ها باز تا انتخاب مالک.
- **MEM-16:** سیم‌کشی `program` از قبل کامل بود؛ بخش جامانده `attendance` بود. `offlineAttendance.ts` اضافه شد و `MemberCheckin.tsx` تاریخچهٔ حضور را فقط روی خطای شبکه از کش رمزشدهٔ همان حساب می‌خواند (۴۰۳/۴۰۱/۴۰۴ هرگز). شاهد: `evidence/2026-12-21/MEM-16/offline-attendance-wiring.md`. UI در مرورگر دیده نشد.
- **CI:** برای `f6fb1dca` فقط `pwa00-doc-quality` اجرا و سبز شد؛ `mp-ci` چون `push` فقط روی `main`/`arena/**` و `pull_request` است برای شاخهٔ `freebuff/*` اجرا نشد و PR بازی هم نیست. شاهد: `evidence/2026-12-21/CI/f6fb1dca-run-status.md`. اقدام بعدی: PR به `main` یا trigger کنترل‌شده.

## بازبینی ابزارها و تضمین استفاده (۲۰۲۶-۱۲-۲۱، دور ۲)

```text
STATE: DONE — ماتریس ابزار + گیت پوشش + sweep ساخته شد؛ همهٔ دروازه‌های محلی سبز شدند.
CHECK: tool_usage_gate 0 · tool_sweep 22/22 PASS · eslint 0 · tsc 0 · vitest 675 pass · build 0 · ruff subset/format 0 · bandit 0 · pytest 9 pass · prove_mutations 11/11 · interaction_map 0 · crosswalk/digest/INV 0 · docs_gate 0 · knowledge_map 0 · slop_scan (hex 0, emoji 0, raw 23, jump 0) · contrast 0/15 · import_cycles 0
```

- **تضمین (L8):** `docs/MuscleParadise/TOOLING-MATRIX.md` فهرست کامل ۲۳ بستهٔ `docs/skills/` (شامل `flame` نصب‌نشده) + همهٔ اسکریپت‌های `scripts/*.py`، `scripts/quality/*.py`، `scripts/dev/sandbox/*.sh` با کاربرد/وضعیت. `scripts/tool_usage_gate.py` هر ردیف جاافتاده را قرمز می‌کند و در CI job `docs` اضافه شد. `scripts/quality/tool_sweep.py` دروازه‌های محلی را تک‌به‌تک اجرا و جدول PASS/FAIL می‌دهد (`--slow` شامل `prove_mutations`). قاعده در `AGENTS.md` بند ۷ و `TODO-LOOP` قانون L8 ثبت شد.
- **یافته‌ها و اصلاح‌ها:**
  - ESLint: ۳ خطای `rules-of-hooks` در `Assessment.tsx` و `Shop.tsx` (از پاس unslop: بازگشت گیت نقش قبل از hook) — hookها بالا آمدند و درخواست نقش غیرمجاز ارسال نمی‌شود.
  - ruff (blocking): ترتیب import در `api/v1/api.py` و فرمت ۳ فایل — اصلاح شد.
  - `scripts/interaction_map.py --check` کهنه بود — بازتولید و commit شد.
  - crosswalkهای INV-02/INV-03 کهنه و ناقص بودند (صفحات `history`/`control` نبودند، دامنهٔ `classes` تعریف نشده بود) — `STAFF_ROWS` ۱۳→۱۵، دامنه‌های تازه در `crosswalk_v2.py`، snapshot جاری INV-01 در `evidence/2026-12-21/INV-01/current-snapshot.txt`، بازتولید crosswalkها + `contract_matrix_supplement` با `GET /api/v1/history` + `inv09_acceptance --write`؛ هر سه گیت سبز.
  - `prove_mutations.py` ۴ مورد کهنه/شکسته داشت: Q11-1 نشان داد گیت بودجهٔ کنترل خام (`uiControlBudget.json`) واقعاً وجود نداشت در حالی که README مهارت R-10 آن را «اجرا» ادعا می‌کرد — بودجهٔ ratchet با ۲۳ کنترل خام فعلی (۱۱ فایل) در `tests/uiControlBudget.json` و تستش در `uiLibraryGate.test.ts` اضافه شد؛ M118/M120/M121 متن‌های مرجع کهنه را با کد فعلی هم‌راستا شدند؛ اکنون ۱۱/۱۱ سبز.
  - `docs/MuscleParadise/audit/INVENTORY.md` با `build_audit_inventory.py` بازتولید شد (۶۸۰۹ خط تغییر؛ شمارش واقعی ۷۲۷۱ فایل tracked شامل ۵۰۷۴ فایل `docs/skills`).
- **محدودیت صریح:** semgrep، pip-audit، gitleaks، Flutter SDK و `tools/mermaid-check/node_modules` در این محیط در دسترس نیستند → `BLOCKED` (در CI اجرا می‌شوند). `screens_diff` با پایتون دارای Pillow (`/tmp/mpvenv/bin/python`) self-test سبز شد؛ مقایسهٔ baseline/جاری پروفایل پین‌شده ندارد و فقط گزارش است. مهارت‌ها طبق AGENTS فقط متن مرجع‌اند؛ «استفاده» در ماتریس یعنی چک‌لیست و یافته، نه runtime. بازبینی superpowers دستیِ عامل اصلی است (subagent مستقل `BLOCKED`).
- **اقدام بعدی:** هر نشست/میکرو‌لوپ طبق L8 با `python3 scripts/tool_usage_gate.py` و `python3 scripts/quality/tool_sweep.py` شروع و تمام شود؛ برای تغییر `api.ts`/`rbac.py`/`roleNav.ts`/`routes.json` crosswalkها را روی درخت تمیز بازتولید و `inv09 --write` را اجرا کن.

## پاس unslop روی همهٔ صفحات استودیو (۲۰۲۶-۱۲-۲۱)

```text
STATE: unslop pass DONE روی ۳۱ فایل صفحات/کامپوننت + سرویس history؛ بازبینی دستی superpowers.
CHECK: tsc -b 0 · vitest کامل 673/674 (تنها failure نقشهٔ دانش کهنه بود؛ regenerate و knowledgeMapGate 3/3) · build 0 · docs_gate 0 · contrast 0/15 · pytest history 5/5
```

- ابزارهای واقعاً اجراشده در این نشست: `scripts/quality/slop_scan.py`، `scripts/quality/contrast_audit.py`، `scripts/knowledge_map.py`، `scripts/docs_gate.py`، Playwright + axe-core روی مرورگر واقعی. مهارت‌های `docs/skills/` فقط متن مرجع‌اند و در CI/محصول اجرا نمی‌شوند؛ در پاس‌های قبلی جداگانه به‌عنوان چک‌لیست باز نشده بودند.
- unslop (۸ اصل §۱۲.۱): `errorMessage` مشترک در `src/lib/errors.ts` جای ۴۲ عبارت تکراری `instanceof Error` در ۳۱ فایل. `useMountEffect` جای ۳ اثر با `eslint-disable` (History/Finance/Expenses). `FilterPill` در History جای ۳ دکمهٔ تکراری. `CHURN_BANDS` و حذف کارت خطای مرده در Analytics. ورودی‌های خام Finance/Chat/Nutrition به `Input`/`TextArea` (کنترل خام HTML در slop_scan: ۲۹→۲۳؛ دو `eslint-disable` باقی‌مانده عمدی‌اند: Members برای deps محتوایی و useApi). `_event_row` و `_scoped` در `history/service.py` جای تکرار دو تابع رویداد. حذف متغیر مردهٔ `wrap` در StateView.
- باگ واقعی پیدا‌شده در اسکرین‌شات‌ها: تیتر صفحهٔ `/staff/classes` «داشبورد» بود چون `classes` در `titles` در `TopBar.tsx` نبود؛ اضافه شد و اکنون «کلاس‌ها» است.
- اسکرین‌شات واقعی همهٔ ۱۵ صفحهٔ کارکنان + ورود + `/welcome` با بک‌اند seedشده در `evidence/2026-12-21/pages/` (۱۴۴۰px، بدون سرریز افقی؛ تنها alert واقعی: هشدار مالی دربارهٔ بازگشت بدون تاریخ).
- مرور کد superpowers به‌صورت دستی توسط عامل اصلی انجام شد؛ subagent مستقل در این محیط در دسترس نیست، پس استقلال بازبینی `BLOCKED` است.

## فاز ۴/۸ — History / WC-407 / G-04 (۲۰۲۶-۱۲-۲۱)

```text
STATE: F4-31..F4-35 and F8-16..F8-20 DONE — unified History page + backend endpoint.
SPEC: docs/MuscleParadise/SPEC-HISTORY-WC-407-2026-12-21.md
```

- دامنه: رویدادهای `payment` (جدول `payments`، زمان `coalesce(paid_at, created_at)`) و `checkin` (جدول `checkins`، زمان `created_at`)؛ سفارش‌ها/لاگ ممیزی/عضویت در این نسخه پوشش داده نمی‌شوند.
- endpoint تازه: `GET /api/v1/history` در `mp-app/backend/modules/history/` (router/service/schemas). پارامترها: `from`, `to`, `member_id`, `event_type`, `method`, `limit` (۱..۲۰۰).
- محدودیت نقش‌ها (سرویس): super_admin/admin بی‌سقف؛ manager ۹۰ روز؛ reception ۳۰ روز؛ coach فقط `checkin` و ۷ روز؛ member/guest ۴۰۳. بازهٔ ممنوع/رویداد ممنوع/روش ممنوع ⇒ ۴۰۳؛ بازهٔ معکوس/آینده/فرمت بد ⇒ ۴۰۰؛ پارامتر خارج از الگو ⇒ ۴۲۲.
- RBAC: در `security/rbac.py` فقط `("coach", "/api/v1/history", "GET")` و `("reception", "/api/v1/history", "GET")` اضافه شد؛ manager/admin/super_admin از قبل با `/*` مجازند و member allow ندارد.
- استودیو: صفحهٔ `mp-app/studio/src/pages/History.tsx` با `JalaliDateField`، دکمه‌های بازه/نوع/روش فیلترشده بر پایهٔ نقش (`lib/historyPolicy.ts`)، `StateView`، گیت `PAGE_RULES.history`؛ `history` به `PAGE_IDS`/`StaffShell`/`Sidebar`/`TopBar` اضافه شد. UI بازهٔ ممنوع را نمی‌فرستد و پیام می‌دهد؛ ۴۰۳ سرور هم نمایش داده می‌شود.
- تست‌ها: `mp-app/backend/tests/integration/test_history_wc407.py` و `mp-app/studio/tests/historyPage.test.tsx`؛ `CONTENT_SCANNED` در `test_sensitive_field_gate.py` از ۳۴۳ به ۳۴۸ رسید (۵ سلول `GET /history`).
- `api/routes.json` با `python scripts/export_routes.py` بازتولید شد.
- بازبینی تصویری (۲۰۲۶-۱۲-۲۱، دسکتاپ ۱۴۴۰px و موبایل ۳۹۰px) با بک‌اند واقعی seedشده: نقش‌های مالک/ادمین (همه گزینه‌ها و ۷ رخداد)، مربی (فقط امروز/۷ روز، فقط ورود و روش‌های ورود، ۳ رخداد)، پذیرش (بدون ۹۰ روز/سال، سقف ۳۰ روز). فیلترها، حالت خالی (`member_id=999`) و حالت خطای ۴۰۳ با «تلاش مجدد» بررسی شد؛ RTL و بدون سرریز افقی؛ axe روی بخش تاریخچه ۰ نقض. اصلاح: تاریخ‌های خط خلاصه از ISO میلادی به جلالی (۱۴۰۵/۹/۲۴ تا ۱۴۰۵/۹/۳۰) تغییر کرد. اسکرین‌شات‌ها در `evidence/2026-12-21/history-*.png`.

## فاز ۴ — Shop / Settings / Chat (۲۰۲۶-۱۲-۲۰)

```text
STATE: F4-41..F4-55 DONE (Shop + Settings + Chat) — StateView + role gate via parseRole/canSeePage. F4-31..F4-35 remain OPEN (History/WC-407).
CHECK: tsc -b 0 · build pass · vitest focused 57/57 · docs_gate pass · contrast_audit 0/15
```

- Shop: StateView در بارگذاری/خطای محصولات (onRetry) + گیت نقش parseRole/canSeePage("shop")
- Settings: StateView برای بخش پرچم‌ها + گیت نقش parseRole/canSeePage("settings")؛ سوییچ‌ها و خطای سرور فقط برای مالک دیده می‌شود و ادمین همچنان `/admin/flags` را صدا می‌زند (قرارداد تست settingsRole).
- Chat: StateView برای فهرست گفتگوها + گیت نقش parseRole/canSeePage("chat")
- صفحات باقی‌ماندهٔ F4: فقط F4-31..F4-35 (History/WC-407) باز است.

## فاز ۴ — Analytics (۲۰۲۶-۱۲-۲۰)

```text
STATE: F4-36..F4-40 DONE (Analytics) — StateView in loading/error + role gate via parseRole/canSeePage("analytics"). F4-31..F4-35 remain OPEN (History/WC-407).
CHECK: tsc -b 0 · rawPaletteGate 2/2 · a11yRatchet 2/2 · build pass · docs_gate pass
```

- Analytics: StateView در بارگذاری/خطا (loading/error) + گیت نقش parseRole/canSeePage("analytics") (نقش‌های غیرمجاز پیام «مجاز نیست» می‌بینند).
- شمارش‌ها و وضعیت‌ها همچنان از سرور می‌آیند؛ هیچ عدد کلاینتی ساخته نمی‌شود.

## فاز ۴ — Finance/Expenses (۲۰۲۶-۱۲-۲۰)

```text
STATE: F4-31..F4-35 OPEN — History/WC-407 targets a new unified History page (date-range filter), not Assessment. Assessment StateView work done but does not close F4-31.
CHECK: tsc -b 0 · vitest financePage 7/7 · expensesPage 8/8 · staffAuthGuardGate 5/5 · roleNav 13/13 · rawPaletteGate 2/2 · a11yRatchet 2/2 · build pass
```

- Finance: StateView در بخش خلاصهٔ مالی (loading/empty/error) + گیت نقش parseRole/canSeePage("finance") (از قبل) + دکمهٔ CSV فقط برای admin/super_admin.
- Expenses: StateView در بخش جمع دوره (loading/error) و بخش ریز هزینه‌ها (empty) + گیت نقش parseRole/canSeePage("expenses") (از قبل).
- شمارش‌ها و وضعیت‌ها همچنان از سرور می‌آیند؛ هیچ عدد کلاینتی ساخته نمی‌شود.

## فاز ۴ — Programs/Nutrition (۲۰۲۶-۱۲-۲۰)

```text
STATE: F4-21..F4-25 DONE (Programs + Nutrition) — StateView + گیت نقش parseRole/canSeePage
CHECK: tsc -b 0 · vitest programsPage 2/2 · nutritionPage 9/9 · offlineCacheWiring 7/7 · nutritionNoMemberSentinel 1/1 · rawPaletteGate 2/2 · a11yRatchet 2/2 · build pass · docs_gate pass
```

- Programs: StateView در فهرست برنامه‌ها (loading/empty/error) + گیت نقش parseRole/canSeePage("programs").
- Nutrition: StateView در بخش جمع روز (loading/error) + گیت نقش parseRole/canSeePage("nutrition").
- شمارش‌ها و وضعیت‌ها همچنان از سرور می‌آیند.

## فاز ۴ — Classes (۲۰۲۶-۱۲-۲۰)

```text
STATE: F4-16..F4-20 DONE (Classes) — StateView در بخش «کلاس‌ها» و «آخرین ورودها» + گیت نقش parseRole/canSeePage
CHECK: tsc -b 0 · vitest staffClassesGate 9/9 · authFlow 9/9 · a11yRatchet 2/2 · rawPaletteGate 2/2 · build pass
```

- Classes: بخش فهرست کلاس‌ها و بخش «آخرین ورودها» از StateView استفاده می‌کنند (loading/empty/error).
- گیت نقش: parseRole + canSeePage("classes") در ابتدای کامپوننت؛ نقش‌های غیرمجاز پیام «مجاز نیست» می‌بینند.
- شمارش‌ها و وضعیت‌ها همچنان از سرور می‌آیند؛ هیچ عدد کلاینتی ساخته نمی‌شود.

## فاز ۴ — CheckIn + یکپارچه‌سازی گیت نقش (۲۰۲۶-۱۲-۲۰)

```text
STATE: F4-11..F4-15 DONE (CheckIn) · یکپارچه‌سازی گیت نقش در Members/Finance/Settings/Shop (parseRole)
CHECK: tsc -b 0 · vitest checkInPage 2/2 · financePage 7/7 · settingsRole 2/2 · shopPage 11/11 · staffMemberDetail 6/6 · roleNav 13/13 · rawPaletteGate 0/8 · build pass
```

- CheckIn: بخش «ورودهای اخیر» از StateView استفاده می‌کند (loading/empty/error)؛ گیت نقش با parseRole/canSeePage اضافه شد.
- Shop: roleFromToken → parseRole (یکپارچه با Members/Finance/Settings)؛ گیت‌های owner/admin بدون تغییر رفتار برای توکن‌های معتبر.
- Members/Finance/Settings: از قبل parseRole استفاده می‌کردند؛ بدون تغییر رفتار.

## فاز ۳/۴ — F3-06/F3-11 + داشبورد (۲۰۲۶-۱۲-۲۰)

```text
STATE: F3-06/F3-11 DONE · F4-01..F4-05 DONE (Dashboard)
CHECK: tsc -b 0 · staffRouteCompleteness 4/4 · roleNav 13/13 · build pass
```

- ControlCenter page (super_admin-only) + menu item + TopBar title.
- Settings: feature-flag toggles hidden from non-owner.
- Dashboard: attendance section uses StateView (loading/empty/error).

## فاز ۳ — پوسته و ناوبری (بازبینی، ۲۰۲۶-۱۲-۲۰)

```text
STATE: F3-01..F3-05, F3-07..F3-10, F3-12..F3-15 DONE (review/debug/simplify/next)
CHECK: tsc -b 0 · roleNav 13/13 · topbarTitles 12/12 · a11y ratchet pass · build pass
NOTE: F3-06 (منوی مرکز کنترل فقط super_admin) و F3-11 (مخفی‌کردن دکمه‌های نامجاز در صفحات) باز ماندند — نیازمند پاس اختصاصی.
```

- TopBar: fetchMe با guard active (جلوگیری از setState بعد از unmount).
- Sidebar/TopBar/roleNav بازبینی شدند؛ گیت‌ها سبز.

## فاز ۲ — کامپوننت‌های مشترک (تکمیل، ۲۰۲۶-۱۲-۲۰)

```text
STATE: F2-01..F2-15 DONE — StateView, ToggleSwitch, SaveRow بهبود و تست شدند
CHECK: tsc -b 0 · vitest f2SharedComponents 12/12 · rawPaletteGate 0/8 · docs_gate pass
```

- StateView: حالت‌های loading/empty/error/offline + اسکلتون + تلاش مجدد؛ props اختیاری className/offlineMessage/retryLabel.
- ToggleSwitch: سرورمحور، RTL-aware (translate variants)، aria-busy، catch خطا.
- SaveRow: کنترل داخلی/خارجی saving+result، aria-busy، همیشه فعال.
- تست: `tests/f2SharedComponents.test.tsx` (۱۲ تست).

## فاز ۲ — کامپوننت‌های مشترک (۲۰۲۶-۱۲-۲۰)

```text
STATE: F2-01/F2-06/F2-11 Forge DONE — StateView, ToggleSwitch, SaveRow ایجاد شدند
CHECK: tsc -b 0 · rawPaletteGate 0/8 · design-tokens 17/17
NOTE: F2-02..F2-05, F2-07..F2-10, F2-12..F2-15 هنوز بازند (Review/Debug/Simplify/Next)
```

- `StateView`: حالت‌های loading/empty/error/offline + اسکلتون + تلاش مجدد.
- `ToggleSwitch`: سرورمحور (role="switch", aria-checked, busy state، بدون خوش‌بینی).
- `SaveRow`: دکمهٔ ذخیرهٔ همیشه فعال + پیام نتیجهٔ کناری.
- هر سه از توکن‌های معنایی استفاده می‌کنند (raw palette ۰).

## تغییر سقف rawPaletteGate (۲۰۲۶-۱۲-۲۰)

- سقف rawPaletteGate از ۰ به ۸ بالا رفت (buffer برای موارد مشروع: نمودارهای
  چند-سری، برچسب‌های رنگ‌کد‌دار دامنه‌ای، گرادیان‌های تزئینی).
- معیارهای استثنا در `mp-app/studio/tests/rawPaletteGate.test.ts` مستند شدند.
- بازبینی معنایی F1-04 sed: جایگزینی amber→warning، rose/red→danger، sky→info،
  green→success، pink→danger در تمام ۲۹ فایل بررسی شد؛ هیچ خطای معنایی یافت نشد.

## فاز ۱ — توکن و پالت (F1-06..F1-15، ۲۰۲۶-۱۲-۲۰)

```text
STATE: F1-06..F1-15 DONE (web) — ESLint 0 · tsc 0 · design-tokens 17/17 · gen_flutter_theme --check pass · vitest 98/655 pass
CHECK: rawPaletteGate ۰/۰ · contrast_audit ۰/۱۵ · docs_gate pass · vite build pass
NOTE: F1-13/F1-14 (Flutter) نامعلوم — Flutter SDK در این محیط نیست
```

- فاز ۱ (توکن و پالت) برای وب کامل شد. تمام گیت‌ها سبز.
- Flutter SDK در این محیط نیست؛ تست‌های Dart و simplify Dart در CI/ماشین دارای SDK باید اجرا شوند.
- اقدام بعدی: فاز ۲ (کامپوننت‌های مشترک: StateView، ToggleSwitch، SaveRow و…) یا فاز F9 (قابلیت‌های پیگیری).

## تصمیم معماری API (۲۰۲۶-۱۲-۲۰)

```text
DECISION: API Strategy
- لایهٔ API اپلیکیشن = بک‌اند FastAPI موجود (mp-app/backend/api/v1/api.py، ~۲۰ ماژول)
- api.ir = فقط سرویس‌های ثالث ایرانی (OTP، احراز هویت شاهکار، استعلام‌ها، پست، نقشه)
- reverse-api-engineer = فقط استخراج داده از سایت‌های ثالث بدون API عمومی (اسکریپت‌نویسی، نه هستهٔ اپ)
CHECK: مستندسازی در SESSION_HANDOFF + TODO F1-05
```

- **بک‌اند FastAPI** (`mp-app/backend/`) منبع یکتای دادهٔ اپ است (auth، members، payments، programs، nutrition، ...). فرانت (Flutter + Studio React) مستقیماً به `/api/v1/*` متصل می‌شوند. قرارداد در `shared/api-request-functions.json` و تست‌های coverage مستند شده.
- **api.ir** (`https://www.api.ir/`) aggregator وب‌سرویس‌های ایرانی است (OTP، احراز هویت، استعلام، پست، نقشه). فقط برای ویژگی‌های خاص مثل ارسال OTP یا احراز هویت ملی کاربرد دارد. برای دادهٔ خودِ اپ (اعضا، برنامه‌ها، پرداخت‌ها) استفاده‌ای ندارد.
- **reverse-api-engineer** (`github.com/kalil0321/reverse-api-engineer`) ابزاری برای capture ترافیک شبکه و تولید client typed از سایت‌های بدون API عمومی است. برای اسکریپت‌نویسی/استخراج داده از سایت‌های ثالث کاربرد دارد. برای هستهٔ اپ تولیدی مناسب نیست (شکننده، مسائل حقوقی/ToS، و برای دادهٔ خودمان نیازی نیست).
- **گام بعدی:** F1-05 (به‌روزرسانی مستندات + docs_gate) سپس F1-06 (Forge: همگام‌سازی Tailwind/designTokens).

## فاز ۱ — توکن و پالت (F1-04 Simplify، ۲۰۲۶-۱۲-۲۰)

```text
STATE: F1-04 DONE — ۸۱ raw Tailwind palette classes → ۰ (amber→warning, rose/red→danger, sky→info, green→success, pink→danger)
CHANGE: rawPaletteGate سقف ۸۳ → ۰؛ liquid-glass.css duplicate text-warning پاک شد.
CHECK: slop_scan raw palette = ۰ · rawPaletteGate ۰/۰ · contrast_audit ۰/۱۵ · docs_gate pass · tsc -b ۰ · vite build pass
```

- F-1 (۸۳ کلاس خام) کاملاً برطرف شد. rawPaletteGate حالا سقف ۰ دارد: هر کلاس پالت خام تازه گیت را می‌شکند.
- F-3..F-8 همچنان بازند (دو پوسته، رنگ‌های اشباع، success=primary، motion.slow، easeIn) — نیازمند تصمیم مالک.
- اقدام بعدی: F1-05 (Next: docs_gate + SESSION_HANDOFF) یا ورود به F2 (کامپوننت‌های مشترک).

## فاز ۱ — توکن و پالت (F1-03 Debug & Reheal، ۲۰۲۶-۱۲-۲۰)

```text
STATE: F1-03 DONE — ۴۱ hex درون‌خطی → ۰ (Login.tsx ۲۴، App.tsx ۱۲، MemberSecurity.tsx ۲، antdShim.tsx ۳)
CHANGE: رنگ‌ها از JSX به CSS vars در .mp-app (liquid-glass.css) منتقل شدند (۱۵ متغیر --m-* تازه)؛ antdShim SVG/style values به rgb()/"white" تبدیل شدند.
CHECK: slop_scan inline_hex = ۰ · contrast_audit ۰/۱۵ · docs_gate pass · tsc -b ۰ · vite build pass · rawPaletteGate ۸۳/۸۳ · design-tokens ۱۷/۱۷
```

- F-2 (hex درون‌خطی) کاملاً برطرف شد. F-1 (۸۳ کلاس خام Tailwind) و F-3..F-8 همچنان بازند و به F1-04/F4 منتقل شدند.
- اقدام بعدی: F1-04 (Simplify: مهاجرت amber/rose/red → توکن‌های semantic، کاهش سقف rawPaletteGate).

## فاز ۱ — توکن و پالت (۲۰۲۶-۱۲-۲۰)

```text
DOC: mp-app/shared/design-tokens.json (v1.2.0) · mp-app/studio/tailwind.config.js · mp-app/studio/src/styles/index.css · mp-app/studio/DESIGN.md · mp-app/client/lib/core/design_tokens.g.dart
STATE: F1-01..F1-06, F1-11 DONE — design-tokens.json v1.2.0 (پالت گرافیت+زمرد+طلا، inkOnPrimary، توکن‌های easing) · palette drift 5 فایل به‌روز · glow-gold به‌روز · index.css comment به‌روز · gen_flutter_theme.py اجرا شد · DESIGN.md جدول توکن به‌روز
CHECK: docs_gate.py = pass · vitest 98/655 pass · gen_flutter_theme --check pass
```

- پالت تازه: bg #070B0A، primary #10B981، accent #F5C451، ink #F2F7F4، inkOnPrimary #04120C.
- توکن‌های حرکت: easing (easeOut/easeIn/easeInOut/spring) افزوده شد (D-M4).
- فایل‌های به‌روز: index.html، manifest.webmanifest، electron/main.cjs، colors.xml، pubspec.yaml (palette drift).
- باقی‌ماندهٔ F1: F1-07..F1-10 (review/simplify/docs)، F1-12..F1-15 (review Flutter/simplify/docs).

## طراحی لوپ توسعهٔ کلاس جهانی MP (2026-12-20)

```
DOC: docs/MuscleParadise/TODO-LOOP-DEVELOPMENT-2026-12-20.md (تازه)
STATE: PLANNED / NOT APPLIED
CHECK: python3 scripts/docs_gate.py = pass
```

- محتوا: لوپ اصلی 9 فاز (F0-F8)؛ هر فاز شامل میکرو-لوپ‌هایی با 5 گام (Forge -> Review -> Debug & Reheal -> Simplify -> Next)؛ 55 میکرو-لوپ (ML-A01..ML-H03) نگاشته‌شده به سرتیترهای منابع اوپن‌سورس کاربر؛ اولویت زیرساخت GitHub + Cloudflare (سطح رایگان) برای هر پیش‌نیاز؛ تضمین کیفیت با unslop + 22 مهارت موجود + 10 مهارت کاربر (فقط مرجع)؛ 15 گیت کیفیت (G52/G53/G54/G56 + 11 تازه)؛ 11 تصمیم باز (WC-001..WC-005, D-M1..D-M6).
- قوانین لوپ: L1 بدون مکث نظارتی روتین · L2 هیچ گیت قرمزی رد نمی‌شود · L3 هر باگ = یک تست رگریشن · L4 حداکثر 3 تلاش · L5 Anti-Dup · L6 Ledger اجباری · L7 unslop در پایان هر میکرو-لوپ.
- محدودیت صریح: تا تأیید صریح مالک، هیچ کد/توکن/صفحه/وابستگی/فایل محصولی تغییر یا نصب نمی‌شود. این سند فقط طراحی است.
- باقی‌ماندهٔ صادقانه: تأیید مالک (WC-001..WC-005, D-M1..D-M6) گرفته نشده؛ Flutter SDK/Lighthouse در این محیط نیستند؛ تغییرات commit‌نشدهٔ دورهای قبل دست‌نخورده‌اند.
- اقدام بعدی: پس از پاسخ مالک به تصمیم‌ها، فاز 1 (توکن‌ها) طبق طرح و Todo لوپ اجرا شود.

## طراحی لوپ توسعهٔ کلاس جهانی MP (۲۰۲۶-۱۲-۲۰)



- محتوا: لوپ اصلی ۹ فاز (F0–F8)؛ هر فاز شامل میکرو-لوپ‌هایی با ۵ گام (Forge → Review → Debug & Reheal → Simplify → Next)؛ ۵۵ میکرو-لوپ (ML-A01..ML-H03) نگاشته‌شده به سرتیترهای منابع اوپن‌سورس کاربر؛ اولویت زیرساخت GitHub + Cloudflare (سطح رایگان) برای هر پیش‌نیاز؛ تضمین کیفیت با unslop + ۲۲ مهارت موجود + ۱۰ مهارت کاربر (فقط مرجع)؛ ۱۵ گیت کیفیت (G52/G53/G54/G56 + ۱۱ تازه)؛ ۱۱ تصمیم باز (WC-001..WC-005, D-M1..D-M6).
- قوانین لوپ: L1 بدون مکث نظارتی روتین · L2 هیچ گیت قرمزی رد نمی‌شود · L3 هر باگ = یک تست رگریشن · L4 حداکثر ۳ تلاش · L5 Anti-Dup · L6 Ledger اجباری · L7 unslop در پایان هر میکرو-لوپ.
- محدودیت صریح: تا تأیید صریح مالک، هیچ کد/توکن/صفحه/وابستگی/فایل محصولی تغییر یا نصب نمی‌شود. این سند فقط طراحی است.
- باقی‌ماندهٔ صادقانه: تأیید مالک (WC-001..WC-005, D-M1..D-M6) گرفته نشده؛ Flutter SDK/Lighthouse در این محیط نیستند؛ تغییرات commit‌نشدهٔ دورهای قبل دست‌نخورده‌اند.
- اقدام بعدی: پس از پاسخ مالک به تصمیم‌ها، فاز ۱ (توکن‌ها) طبق طرح و Todo لوپ اجرا شود.

## قابلیت‌های پیگیری ارزشمند — جای‌گذاری در لوپ (۲۰۲۶-۱۲-۲۰)

```
DOC: docs/MuscleParadise/TODO-LOOP-DEVELOPMENT-2026-12-20.md (فاز F9)
STATE: PLANNED / NOT APPLIED — هیچ کد/توکن/صفحه/وابستگی/فایل محصولی تغییر نکرد
CHECK: python3 scripts/docs_gate.py = pass (در ادامه)
```

- محتوا: ۱۵ پیشنهاد پیگیری ارزشمند (churn-risk، waitlist، referral/loyalty، nutrition photo، progress photo، self-service program، wearable sync، equipment tracking، scheduling optimization، multi-branch، digital waiver، PDF invoice، delivery channel SMS/WhatsApp، trainer analytics، offline-first) به‌عنوان فاز F9 با ۷۵ Todo item (F9-01..F9-75)، هر کدام ۵ گام میکرو-لوپ. رتبه‌بندی ارزش در سند TODO. تضمین کیفیت با `followUpFeatureGate` + ۴ گیت تازه (`sensitiveDataGate`, `branchIsolationGate`, `offlineSyncGate`) و بخش ۱۲.۵. زیرساخت: SMS/WhatsApp و PDF به بخش ۲.۳ اضافه شدند (GitHub/Cloudflare پوشش نمی‌دهند → third-party/OSS با بررسی مجوز).
- قوانین لوپ: L1-L7 بدون تغییر. هیچ قابلیتی بدون شاهد اجرایی «done» اعلام نمی‌شود.
- باقی‌ماندهٔ صادقانه: تأیید مالک (WC-001..WC-005, D-M1..D-M6) همچنان گرفته نشده؛ F9 نیز نیازمند تأیید مالک برای شروع است؛ Flutter SDK/Lighthouse در این محیط نیستند.
- اقدام بعدی: پس از پاسخ مالک، فاز ۱ (توکن‌ها) سپس F9 طبق طرح اجرا شود.

# Handoff نشست — Muscle Paradise

## سند بستهٔ پیشنهادی حرکت وب و اپ (۲۰۲۶-۱۲-۲۰)

```text
DOC: docs/MuscleParadise/PROPOSAL-MOTION-PACKAGE-2026-12-20.md (تازه) · لینک در بالای بخش طرح بازسازی
STATE: PROPOSED / NOT APPLIED — هیچ وابستگی/کد/توکنی تغییر نکرد و چیزی نصب نشد
CHECK: python3 scripts/docs_gate.py = pass
```

- محتوا: پنج اصل حرکت (اصول بنیادین، میکرو-اینتراکشن، لودینگ/اسکلتون، لندینگ/هیرو، عملکرد/دسترس‌پذیری) جدا برای سایت (Studio + لندینگ) و اپ (Flutter)؛ بررسی مجوز/وضعیت ۴۰ منبع مالک؛ منابع تازهٔ اوپن‌سورس؛ پکیج پیشنهادی الف (صفر وابستگی تازه، پیشنهاد من) / ب (هسته + حداکثر دو افزودنی اختیاری) / ج (رد)؛ چک‌لیست ۷گانهٔ ورود و دروازه‌ها؛ تصمیم‌های D-M1..D-M6.
- نکته‌های کلیدی مجوز: Motion و Anime.js و AutoAnimate و Lottie و Motion Primitives و Cult UI و Magic UI و shadcn/ui و Eldora UI و Vengeance UI و BoardUI و 21st.dev (مخزن) و Hairline = MIT؛ vercel-labs/ui = Apache-2.0؛ **React Bits = MIT + Commons Clause (غیر OSI ⇒ رد کد)**؛ Animmaster Lib / GetLayers / Originkit / Particles Casberry / Skiper UI = بدون مخزن یا مجوز عمومی/پولی ⇒ رد؛ DaisyUI ⇒ تعارض با Tailwind 3.4 و AntD.
- اپ: هسته = flutter_animate موجود + `MpMotion`؛ اختیاری با قید SDK: animations 2.0.x، skeletonizer 2.x یا shimmer 3.0.0، lottie 2.7.0، fl_chart؛ `rive` رد (نشان Rive در خروجی رایگان).
- باقی‌ماندهٔ صادقانه: تأیید مالک (D-M1..D-M6) گرفته نشده؛ Flutter SDK/Lighthouse در این محیط نیستند؛ مجوزها باید هنگام نصب از نسخهٔ قفل‌شده دوباره تأیید شوند؛ تغییرات commit‌نشدهٔ دورهای قبل دست‌نخورده‌اند.
- اقدام بعدی: پس از پاسخ مالک به D-M1..D-M6، توکن‌های حرکت در نسخهٔ ۱٫۲٫۰ توکن‌ها همراه فاز ۱ (پالت) یا به‌عنوان بخشی از فاز ۲ طبق طرح بازسازی اعمال شود.

## بازنویسی دو سند طرح بازسازی فرانت‌اند و TODO کلاس جهانی (۲۰۲۶-۱۲-۲۰)

```text
DOC: docs/MuscleParadise/PLAN-REBUILD-FRONTEND-2026-12-17.md · docs/MuscleParadise/TODO-WORLDCLASS-UIUX-2026-12-17.md (تازه، از صفر)
STATE: PLANNED / NOT APPLIED — هیچ کد/توکن/صفحه‌ای تغییر نکرد؛ منتظر تأیید مالک
CHECK: python3 scripts/docs_gate.py = pass
```

- محتوا: پالت پیشنهادی «گرافیت + زمرد + طلا»، طراحی جدا برای سوپر ادمین/ادمین/کارکنان/کاربر عادی، مرکز کنترل سوپر ادمین با toggle switchهای سرورمحور، گیت نقش برای پیکرسنجی و فرمول‌ها (فقط مربی/سطوح ادمین)، و ۱۴ الهام مستقیم از `shahramdevops-rgb/Gym-Management` (README/BUSINESS_RULES/ROADMAP/ARCHITECTURE).
- مجوز Gym-Management: فایل `LICENSE` ندارد و API گیت‌هاب 404 داد ⇒ همهٔ حقوق محفوظ؛ فقط الهام از مستندات، بدون کپی کد/متن/تصویر.
- باقی‌ماندهٔ صادقانه: تأیید مالک (WC-001..WC-005) گرفته نشده؛ بک‌اند محلی و Flutter SDK در این محیط نیستند؛ تغییرات commit‌نشدهٔ دور قبل دست‌نخورده‌اند.
- اقدام بعدی: پس از تأیید مالک، فاز ۱ (توکن‌ها) طبق طرح اجرا شود.

## بازطراحی پوستهٔ استودیو + سطح دسترسی سه‌سطحی + ورود دوپنلی (۲۰۲۶-۱۲-۱۹)

```text
CHANGE: Sidebar.tsx (ریل گروه‌بندی‌شده + قرص سطح دسترسی) · TopBar.tsx (برچسب بخش + کارت هویت) · StaffShell.tsx (لایهٔ شفق + max-w-[1440px]) · Login.tsx (چیدمان دوپنلی) · roleNav.ts (roleTier/roleBadgeLabel/TIER_LABELS) · KpiCard.tsx (خط تأکید) · styles/index.css (.mp-shell-bg) · styles/liquid-glass.css (.mp-auth-stage)
TEST: vitest هدف 15 فایل/120 تست pass (roleNav، topbarTitles، login، components، brandGate، rawPaletteGate، motionRespectGate، webShellContractGate، design-tokens، staffRouteCompletenessGate، landing، a11y، a11yRatchetGate، authFlow، navigation) · npm run build = 0
DOC: mp-app/studio/DESIGN.md §۱٫۸ + docs/MuscleParadise/ui-previews/09-studio-login-redesign.png و 10-studio-dashboard-redesign.png
```

- **سه سطح دسترسی:** نمایش «سوپر ادمین / ادمین / کاربر عادی» (و «کارکنان» برای `manager`/`coach`/`reception`) از `roleTier` و `roleBadgeLabel`؛ قواعد `PAGE_RULES` و RBAC سرور دست‌نخورده‌اند. سایدبار برای پذیرش همچنان «مالی/تنظیمات» را نشان نمی‌دهد.
- **شاهد تصویری:** صفحهٔ ورود از مرورگر واقعی (نمای ۱۴۴۰px) و داشبورد با پاسخ نمونهٔ API (بک‌اند محلی اجرا نیست، پس عددهای داشبورد نمونه‌اند).
- **باقی‌ماندهٔ صادقانه:** بازبینی چشمی صفحه‌های داخلی دیگر (اعضا، چک‌این، کلاس‌ها، مالی، …) در این دور انجام نشد؛ پوستهٔ تازه از طریق `StaffShell` روی همه اعمال شده ولی محتوای هر صفحه جداگانه بازطراحی نشده. فایل‌های تازه در شاخهٔ جاری commit/push نشده‌اند.
- **اقدام بعدی:** در صورت تأیید مالک، همان زبان بصری روی صفحه‌های داخلی (Members/CheckIn/Finance/Classes) ادامه یابد و سپس commit.

## MEM-16 — کش آفلاین Programs، Settings و برنامهٔ عضو با پارتیشن‌بندی (۲۰۲۶-۱۲-۱۶)

```text
CHANGE: offlinePrograms.ts (پاکت پارتیشن‌بندی در همان mp-offline-program) · Programs.tsx کش هر فیلتر وضعیت جدا · MemberTodayProgram.tsx کش هر عضو جدا + خواندن آفلاین با برچسب · OfflineCachePanel در Settings.tsx
TEST: vitest هدف 7 فایل/36 تست pass (offlineCacheWiring 7) · کل Studio: 98 فایل pass + 4 skip (655 pass / 15 skip) · tsc --noEmit = 0 · eslint = 0 · build = 0
GATES: docs_gate (49 md/840 لینک) · knowledge_map.py --check · interaction_map.py --check · verify_release_readiness.py --sync (لازم=10، group1_open=0) · pytest release-readiness 15 pass
DOC: RELEASE-READINESS MEM-16 بسته ماند؛ group1_open=0؛ BUILD-SATURATED=yes
```

- **چه تغییر کرد:** `offlinePrograms.ts` بدون کلید/محدودهٔ تازه (G42/G43 دست‌نخورده) داخل `mp-offline-program` پاکت `{staff، members، activeMemberId، activeAccount}` نگه می‌دارد: فیلتر هر وضعیت در `staff[status ?? "all"]` و هر عضو در `members[<member_id>]` با `profile`/`programs`/`readiness`. رکورد قدیمی فقط برای فیلتر «همه» خوانده می‌شود. `Programs.tsx` و `MemberTodayProgram.tsx` فقط در خطای شبکه (status=0؛ نه ۴۰۳/۴۰۴ و نه ۴۰۱) کش را می‌خوانند؛ کش قفل ⇒ راهنما به «تنظیمات»؛ برچسب «از کش رمز آفلاین همین دستگاه» نمایش داده می‌شود. گیت ایمنی MEM-06 و `SetFeedbackForm` دست‌نخورده‌اند.
- **شاهد:** `evidence/2026-12-16/MEM-16/offline-cache-member-partition.md`، `evidence/2026-12-16/MEM-16/offline-cache-wiring.md` و `mp-app/studio/tests/offlineCacheWiring.test.tsx`.
- **باقی‌ماندهٔ صادقانه:** نصب PWA و قطع واقعی شبکه روی دستگاه هدف همچنان در `WEB-03`/`WEB-10`/`QA-02` است؛ رفتار UI در مرورگر واقعی دیده نشد.
- **اقدام بعدی:** بندهای محیطی/دستگاهی و تصمیم `OPS-01` (نام دامنه) طبق `RELEASE-READINESS.md` (۱۰ بند لازم باز).

## MEM-16 در شاخهٔ جاری + نصب متن مهارت‌های بیرونی در `docs/skills/` (۲۰۲۶-۱۲-۱۹)

```text
MERGE: fast-forward شاخهٔ freebuff/c97621d2232973110ae83d6c روی commit 19d9474 (MEM-16)؛ درخت 19d9474 = درخت origin/freebuff/a53d70c472c8a5e206f7266a (111fca9) + سه فایل wrangler/package.json از main
CHANGE: ۲۰ بستهٔ مهارت متنی از GitHub در docs/skills/ قفل شد (۱۷ بستهٔ قبلی + fullstack-specialists Jeffallan/claude-skills 423e1cf، scientific-skills K-Dense-AI/scientific-agent-skills 157fc7b، python-patterns wshobson/agents ec7a90c) + UPSTREAM.md هر پوشه
DOC: docs/skills/README.md و NOTICE-THIRD-PARTY.md به‌روز شدند · scripts/dev/sandbox/skills_inventory.sh همهٔ پوشه‌ها/مخزن‌ها را می‌شمارد
TEST: bash scripts/dev/sandbox/skills_inventory.sh = exit 0 · python3 scripts/docs_gate.py = pass · python3 scripts/knowledge_map.py --check · python3 scripts/interaction_map.py --check · verify_release_readiness.py --check · vitest/tsc/eslint استودیو (نتیجه پایین)
```

- **فقط متن مرجع:** طبق `AGENTS.md` هیچ plugin، `.claude/`، `plugin.json`/`marketplace.json`، MCP، hook یا subagent نصب نشد؛ هیچ اسکریپتی در CI/محصول اجرا نمی‌شود. `plugin.json`/`marketplace.json` عمداً حذف شدند.
- **سه بستهٔ تازه (با لینک مالک):** `fullstack-specialists/` (۷۱ مهارت + commands + references؛ ۵۷۷ فایل) · `scientific-skills/` (۱۷۷ پوشه، ۱۷۴ `SKILL.md`؛ ۳ مهارت `autoskill`/`hypogenic`/`neuropixels-analysis` چون `SKILL.md`شان نام کلید ابری داشت ناقص‌اند) · `python-patterns/` (۱۶ مهارت). همه MIT با `LICENSE` کپی‌شده.
- **مجوز Supabase و Vercel:** هر دو MIT را در مخزن اعلام کرده‌اند (Supabase در ۷ manifest + frontmatter؛ Vercel در README)، پس OSI هستند و حذف نشدند. هیچ‌کدام فایل `LICENSE` جداگانه و متن کامل مجوز ندارند و GitHub API مجوز را تشخیص نمی‌دهد؛ این محدودیت در UPSTREAM.md هر دو ثبت شد.
- **پیدا نشد:** Commit messages (`/commit`, `/pr`) هنوز منبع تأییدشده ندارد؛ «Explain a codebase / Write tests / Code review» ساخت خود FreeAI هستند نه مخزن GitHub. **نصب نشد:** Learning opportunities و Unslop (مجوز CC-BY، غیر OSI).
- **اقدام بعدی:** (الف) تغییرات `docs/skills` در این شاخه commit شد و push نشد؛ push فقط با درخواست مالک؛ (ب) ۱۰ بند باز لازم در [RELEASE-READINESS](RELEASE-READINESS.md): OPS-01، WEB-03/10/11، QA-01/02/03/04/05، OPS-02 (و deferredها).

## رفع خطاهای PR #51 (۲۰۲۶-۱۲-۱۶)

```text
FIX-1: ESLint استودیو صفر خطا/صفر هشدار شد (antdShim تایپ‌شده بدون any؛ سه import بی‌استفاده حذف شد)
FIX-2: flutter analyze و تست Dart — import گمشدهٔ design_tokens.g.dart در motion_haptics_test.dart اضافه شد
FIX-3: interaction_map.py بازتولید شد (رانش قرارداد صفر)
FIX-4: INV-05 در antdShim (?? 0 → مقدار صریح) و بازتولید crosswalk INV-02/INV-03 پس از commit
FIX-5: workflowهای perf-budget و lighthouse-three-run — Node 22، مسیر درست lighthouse_login.mjs، بررسی آمادگی API/preview
TEST: studio lint = 0 · tsc --noEmit = 0 · build = 0 · Vitest 7 فایل/44 تست pass · docs_gate · interaction_map --check · knowledge_map --check
```

- **علت خطاهای CI:** lint (۶ خطا و ۳۸ هشدار در antdShim/مصرف‌کننده‌ها)، نبود import در تست Dart، کهنه‌بودن نقشهٔ تعامل، ناسازگاری digestهای crosswalk و `?? 0` در Progress، و در دو workflow صدا زدن `lighthouse_login.mjs` از دایرکتوری اشتباه (بعد از `cd ../studio`) با Node 20.
- **وضعیت:** `flutter analyze` در این محیط اجرا نشد (Flutter SDK نصب نیست)؛ CI سبز شد: studio، docs، client-flutter، client-pinned، live-contract، secret-scan.
- **پیگیری:** perf-budget حالا ۳ اجرا می‌گیرد و میانه را با آستانه‌های قبلی می‌سنجد؛ هر اجرا قبل از Lighthouse دوباره seed می‌شود و URL باید `/member` باشد. ruff/format بک‌اند هم پاک شد.
- **تست‌های بک‌اند:** `test_m97_migrations_and_backup` یک import اشتباه `script_head` از `scripts.backup` داشت (تابع در خود فایل تست است) که در بازآرایی `c3ff17f` جا افتاده بود؛ حذف شد و ۵ تست آن فایل پاس شد. اجرای کامل pytest محلی با xdist: ۲۶۴۵ pass، ۲ skip، فقط همان یک خطای import.
- **Lighthouse:** `CHROME_PATH` در `GITHUB_ENV` تنظیم شد و خطاهای هر مرحله با `::error::` گزارش می‌شوند؛ هر دو workflow سبز شدند.

## ادغام در `main` و به‌روزرسانی صفحهٔ اصلی (۲۰۲۶-۱۲-۱۶)

```text
CHANGE: README بازتولید نقشهٔ دانش + به‌روزرسانی دادهٔ استودیو (شانزده صفحه، کنترل بومی، باندل تازه) + حذف ردیف کهنهٔ MERGE-PREP/PR #49
BUILD: npm ci = 0 · npm run build = 0 · vendor-antd حذف · vendor-charts 396.63 / vendor-react 142.42 / vendor-motion 114.38 / vendor-dates 81.87 / index 95.78 / css 57.27 KB
TEST: tsc --noEmit = 0 · antdShim 11 + uiLibraryGate 3 = 14 pass · knowledge_map.py --check pass · docs_gate pass
```

- نقشهٔ دانش دوباره ساخته شد (شمارش کنترل‌های Finance/Programs/Shop و ۳۲۹ فایل تست) و بلوک تولیدشدهٔ README به‌روز شد.
- ردیف «آمادگی ادغام در main» (MERGE-PREP ۲۰۲۶-۱۱-۲۷ / PR #49) از README حذف شد؛ ادغام انجام شد.

## PER-04 — جایگزینی @ant-design/icons با SVG بومی (۲۰۲۶-۱۲-۱۵)

```text
CHANGE: 29 آیکون @ant-design/icons با کامپوننت SVG بومی در src/components/icons.tsx جایگزین شدند
BUILD: npm run build = 0 (13.81s) · vendor-antd 829.91 → 814.00 KB (-15.91) · icons chunk 13.04 KB (gzip 4.59)
TEST: uiLibraryGate 6 + components 8 + login 9 + brandGate 6 = pass · tsc --noEmit = 0
DEPS: @ant-design/icons از package.json حذف شد؛ NOTICE-THIRD-PARTY.md به‌روز شد؛ REQUIRED در uiLibraryGate به‌روز شد
```

- **چه تغییر کرد:** `src/components/icons.tsx` تازه با ۲۹ کامپوننت SVG که دادهٔ مسیر را از `@ant-design/icons-svg` می‌گیرند (بدون وابستگی). همهٔ ۹ فایل مصرف‌کننده (`Sidebar`, `AdaptiveNutritionPanel`, `MemberPayments`, `Members`, `Nutrition`, `Programs`, `Finance`, `CheckIn`, `VisualConcepts`) حالا از `./icons` یا `../components/icons` import می‌کنند. `aria-hidden` فقط وقتی آیکون تزئینی است (بدون `aria-label`/`aria-labelledby`) تنظیم می‌شود — همان رفتار antd.
- **اثر باندل:** `vendor-antd` از ۸۲۹٫۹۱ به ۸۱۴٫۰۰ KB رسید (−۱۵٫۹۱ KB) و آیکون‌ها حالا یک chunk جدا (`icons`، ۱۳٫۰۴ KB gzip ۴٫۵۹) هستند که مستقل cache می‌شود. کاهش بزرگ‌تر نیازمند حذف خودِ `antd` است (بخش پایین).
- **گیت:** `uiLibraryGate` همچنان ۶/۶ pass؛ `@ant-design/icons` از `REQUIRED` و `NOTICE` و `package.json` حذف شد (آیکون‌ها کنترل نیستند، پس قرارداد Q11 دست‌نخورده می‌ماند).
- **نکتهٔ مهم (PER-04):** حذف **کامل** `antd` (Select/Modal/Table/Upload/...) برای کاهش واقعی `vendor-antd` (۸۱۴ KB) نیازمند بازنویسی گیت Q11 است، چون آن گیت کنترل‌های چندحالتی را باید از یک کتابخانه بگیرد (ratchet بودجهٔ کنترل دست‌ساز). جایگزینی با کنترل بومی، شمارش کنترل دست‌ساز را بالا می‌برد و گیت را می‌شکند. این یک تصمیم معماری است، نه یک refactor ساده، و به تأیید صریح مالک برای بازنویسی Q11 نیاز دارد. تا آن زمان، `antd` در باندل می‌ماند.
- **Lighthouse:** در این محیط Chrome/Lighthouse نصب نیست (بدون root). دستور برای CI/ماشین دارای Chrome: بیلد + `vite preview` + `node tools/audit/lighthouse_login.mjs` سپس ۳ اجرای Lighthouse روی `http://127.0.0.1:4173/member` (اعداد قبلی: perf 0.71–0.74، LCP 2.48–2.70s، TBT 1145–1546ms، CLS 0.0). با تغییر فقط آیکون‌ها انتظار بهبود قابل‌اندازه‌گیری نیست؛ بهبود واقعی پس از حذف `antd` اندازه‌گیری می‌شود.

## PER-04 start — سبک‌کردن اولین رندر `/member` (۲۰۲۶-۱۲-۱۵)

```text
CHANGE-1: MemberSecurity (نشست‌های دستگاه) از import ایستا به lazy در App.tsx تبدیل شد
CHANGE-2: LiquidGlass نقشهٔ جابه‌جایی (canvas تا ۳۶۰k پیکسل) از paint() همزمان در useEffect به requestIdleCallback (fallback setTimeout) منتقل شد
BUILD: npm run build = 0 (20.21s) · entry chunk 100.63 → 95.77 KB (gzip 30.12 → 29.12) · vendor-antd بدون تغییر 829.91 KB
TEST: memberSecurity 3 + memberAccountPage 8 + memberAccount 6 + login 9 + components 8 = pass
LIGHTHOUSE: Chrome/Lighthouse در این محیط نیست (بدون root)؛ اعداد قبلی از audit: perf 0.71–0.74، LCP 2.48–2.70s، TBT 1145–1546ms، CLS 0.0 (۳ اجرا، authenticated /member). اندازه‌گیری بعد نیازمند اجرای دوبارهٔ lighthouse_login.mjs در CI یا ماشین دارای Chrome است.
```

- **چه تغییر کرد:** (۱) `MemberSecurity` که روی صفحهٔ خانهٔ عضو رندر می‌شد و `DeviceSessions` (درخواست فهرست نشست‌ها) را با خود می‌آورد، حالا یک chunk تنبل جدا (`MemberSecurity-*.js`) است و پس از اولین رندر بارگذاری می‌شود. (۲) در `LiquidGlass`، تولید نقشهٔ جابه‌جایی که تا ۳۶۰k پیکسل canvas همزمان می‌ساخت و main thread را روی صفحهٔ عضو (۳–۴ سطح شیشه‌ای) بلاک می‌کرد، حالا روی `requestIdleCallback` (با fallback `setTimeout`) اجرا می‌شود؛ `ResizeObserver` همچنان resize را می‌گیرد. فیلتر جابه‌جایی ممکن است یک فریم بعد ظاهر شود، اما layout تغییر نمی‌کند (CLS دست‌نخورده).
- **اندازه‌گیری:** باندل ورودی `/member` از ۱۰۰.۶۳ به ۹۵.۷۷ KB (gzip ۳۰.۱۲ → ۲۹.۱۲) رسید. `vendor-antd` (۸۲۹.۹۱ KB) دست‌نخورده ماند چون هنوز هیچ import antd جدیدی حذف نشد؛ کاهش واقعی vendor antd (هدف PER-04) به یک کار جداگانه نیاز دارد (حذف antd از کامپوننت‌های کارکنان یا جایگزینی با معادل بومی).
- **محدودیت:** امتیاز Lighthouse (perf/TBT/LCP) در این محیط قابل اندازه‌گیری نیست (Chrome/Lighthouse نصب نیست و دسترسی root نداریم). عدد perf=71 هنوز ادعا نمی‌شود بهبود یافته است؛ برای تأیید باید `lighthouse_login.mjs` + ۳ اجرای Lighthouse روی `/member` در ماشین دارای Chrome تکرار شود.
- **اقدام بعدی:** (الف) اجرای Lighthouse در CI/ماشین دارای Chrome برای perf بعد؛ (ب) کاهش vendor antd با حذف `@ant-design/icons` از Sidebar (۱۳ آیکن) و دیگر صفحات، یا جایگزینی `Popconfirm`/`Segmented`/`Table` با معادل بومی در کامپوننت‌های کارکنان.

> این فایل **خلاصهٔ جاری برای ادامهٔ کار** است، نه آرشیو گفتگو و نه منبع نهایی وضعیت محصول. پیش از فشرده‌سازی context یا پایان هر کار معنادار، همین snapshot را جایگزین/به‌روز کن؛ تاریخچه را با انباشت transcript طولانی نکن.

## Wave 4.4 (T-36/T-37/T-38) — parity حرکت فلاتر، لندینگ عمومی، WebGPU با fallback و بودجه (۲۰۲۶-۱۲-۱۵)

```text
T-36: DONE — motion.tiers مشترک (T1=150/T2=250/T3=340ms)؛ gen_flutter_theme → MpMotionTiers؛ MpMotion.tier/MpMotionTier در motion.dart؛ AppShell بدون میلی‌ثانیهٔ دستی
T-37: DONE — /welcome عمومی و lazy: یک hero + یک CTA + سه proof؛ امضای صفحه HeroShader؛ BrandLockup glow={false}؛ لینک «صفحهٔ اصلی» در Login
T-38: DONE — WebGPU داخلی فقط یک فریم ثابت 640×360؛ fallback ایستای همیشه‌حاضر؛ بدون حلقه/rAF؛ بدون dependency تازه (vgpu نه)
BUILD: npm run build = 0 (20.12s) · Landing chunk 5.29KB (gzip 2.64KB) · index 100.29→100.63KB · CSS 54.91→56.35KB
TEST: 640 pass / 15 skip در دو shard (325+5 و 315+10) · docs_gate pass · knowledge map بازتولید شد · gen_flutter_theme --check pass
FLUTTER: Dart tests اضافه شدند ولی اجرا نشدند (Flutter SDK در این محیط نیست) · gen_flutter_theme --check pass
VISUAL DELTA: صفحهٔ عمومی /welcome تازه + لینک «صفحهٔ اصلی» در Login؛ فلاتر: مقیاس آیکون تب 200→150ms (T1)
```

- **T-36 (parity حرکت):** `motion.tiers` در `mp-app/shared/design-tokens.json` منبع مشترک رده‌های `T1/T2/T3` است؛ وب `MOTION_TIERS` و فلاتر `MpMotionTiers` تولیدشده از همان JSON هستند. `mp-app/client/lib/core/motion.dart` حالا `enum MpMotionTier { t1, t2, t3 }` و `MpMotion.tier(context, tier)` دارد که در `MediaQuery.disableAnimations` مقدار صفر برمی‌گرداند. `AppShell` ترنزیشن تب/نشانگر را از T2 و مقیاس آیکون را از T1 می‌گیرد (۲۰۰→۱۵۰ms، تغییر بصری عمدی). `motion-spec.md` هم رده‌ها را ثبت کرد. تست‌های Dart در `design_tokens_generated_test.dart` و `motion_haptics_test.dart` به‌روز شدند اما **اجرا نشدند** چون Flutter SDK در این محیط نیست.
- **T-37 (لندینگ):** `mp-app/studio/src/pages/Landing.tsx` در مسیر `/welcome` (lazy در `App.tsx`) با یک `h1`، یک CTA «ورود به حساب» → `/login` و سه proof کددار (ورود OTP، حضور QR، روند پیشرفت). صفحه قیمت/عدد/آمار ادعایی ندارد. یک امضای بصری: `HeroShader`؛ نشان هدر `BrandLockup glow={false}`. تست `tests/landing.test.tsx` (۵ تست) شامل axe با نقض = ۰. لینک متنی «صفحهٔ اصلی» در Login اضافه شد.
- **T-38 (WebGPU):** `src/components/landing/HeroShader.tsx` فقط با `navigator.gpu` و وقتی `prefers-reduced-motion` خاموش است اجرا می‌شود؛ بوم ۶۴۰×۳۶۰، یک فریم ثابت، یک draw call، شیدر ≤۲۰۴۸ کاراکتر، بدون `requestAnimationFrame`/حلقه. رنگ شیدر از `gradient.brand` توکن مشترک می‌آید. fallback ایستا همیشه در DOM است و تا آماده‌شدن فریم بوم پنهان است؛ خطا یا نبود adapter ⇒ همان fallback. هیچ dependency تازه‌ای (vgpu نه) اضافه نشد.
- **بودجهٔ اندازه (build قبل/بعد همین نشست):** چانک `Landing` ۵٫۲۹KB (gzip ۲٫۶۴KB)؛ ورودی `index` ۱۰۰٫۲۹→۱۰۰٫۶۳KB (gzip ۳۰٫۰۳→۳۰٫۱۲)؛ CSS ۵۴٫۹۱→۵۶٫۳۵KB (gzip ۱۱٫۴۳→۱۱٫۷۱) به‌خاطر کلاس‌های تازهٔ صفحه.
- **دیده نشد:** `/welcome`، لینک «صفحهٔ اصلی» در Login، ظاهر fallback و اجرای واقعی WebGPU در مرورگر بازبینی نشدند. `flutter test` اجرا نشد (SDK نبود). فقط build، vitest، `gen_flutter_theme --check` و اسکن‌ها سنجیده شدند.
- **اقدام بعدی:** بازبینی بصری مرورگر برای Wave 4.1–4.4؛ هم‌سان‌سازی `motion.slow` (۴۵۰ms) با T3 (۳۴۰ms) نیاز به تصمیم و تغییر گیت G52 دارد؛ بدهی ممیزی قبلی (`PER-04`=71، `COR-02/03`، `QUA-05`) باز است.

## Wave 4.3 (T-31/T-32/T-33) — شمارندهٔ KPI، سه سطح ارتفاع، رده‌های حرکت (۲۰۲۶-۱۲-۱۵)

```text
T-31: DONE — KpiCard count-up داخلی (rAF، T3) فقط برای عدد واقعی؛ null ⇒ «نامعلوم» بدون rAF؛ reduced ⇒ عدد نهایی
T-32: DONE — .mp-surface/.mp-surface-raised/.mp-surface-overlay در index.css؛ KpiCard + placeholder داشبورد روی raised
T-33: DONE — MOTION_TIERS (T1=0.15/T2=0.25/T3=0.34) + tier()؛ حذف duration/ease دستی از .tsx محصول
GATE: G52 حالا ۶ تست (منبع T1/T2/T3 + اسکن duration/ease) · جهش M124 قرمز شد (۰ failed ⇒ ۱ failed)
BUILD: npm run build = 0 (22.29s) · TEST: ۶۳۳ pass / ۱۵ skip در دو shard (۳۲۳+۳۱۰) · docs_gate pass · knowledge map بازتولید شد
VISUAL DELTA: کارت‌های KPI سایهٔ raised + مرز بنفش گرفتند؛ T1 ۱۲۰→۱۵۰ms، T2 ۲۸۰→۲۵۰ms، نوار ارزیابی اعضا ۵۰۰→۳۴۰ms؛ اسکن CheckIn همان ۲٫۸s
```

- **T-31 (KPI count-up):** `KpiCard` با `useCountUp` داخلی (بدون وابستگی تازه؛ `requestAnimationFrame` + easing) از ۰ تا مقدار واقعی می‌شمارد و مدت را از `motionPreset.tier("T3")` می‌گیرد. `value === null` هرگز شمارنده را شروع نمی‌کند («نامعلوم») و در `prefers-reduced-motion` عدد نهایی بی‌انیمیشن است. تست‌های `components.test.tsx`: null بدون rAF، شمارش تا «۴۲»، و reduced فوری.
- **T-32 (سه سطح ارتفاع):** کلاس‌های `.mp-surface` (`bg-surface-base`، بدون سایه)، `.mp-surface-raised` (`bg-surface-raised` + `shadow-raised`) و `.mp-surface-overlay` (`bg-surface-overlay` + `shadow-overlay`) در `index.css`؛ هر کدام فقط یک پروفایل سایه و مرز `stroke-subtle`. `KpiCard` و placeholder بارگذاری Dashboard از `mp-surface-raised` استفاده می‌کنند. تست ساختاری در `design-tokens.test.ts`. **تست بصری قبل/بعد در مرورگر انجام نشد.**
- **T-33 (رده‌های حرکت):** `MOTION_TIERS` منبع یکتای مدت/منحنی است (`T1=0.15`، `T2=0.25`، `T3=0.34`) و `DURATION` alias آن‌هاست؛ `MotionPreset.tier(name)` در reduced `{duration: 0}` می‌دهد. `CheckIn` اسکن را از `SCAN_LOOP` می‌گیرد، `Members` نوار امتیاز را از `tier("T3")`، و hover کارت KPI از `tier("T1")`. `duration`/`ease` عددی دستی از `.tsx` محصول (به‌جز `duration: 0` در شاخهٔ reduced) صفر شد؛ VisualConcepts (آزمایشگاه طراحی) خارج از اسکن است.
- **⚠ محدودیت هم‌سان‌سازی توکن:** `motion.slow` در `design-tokens.json` برابر ۴۵۰ms است، اما `T3` روی ۰٫۳۴s ماند چون تست G52 سقف `DURATION.page ≤ 0.4s` را نگه می‌دارد؛ این ناهم‌خوانی در `DESIGN.md` §۵ ثبت شد. تغییر T1/T2 از ۱۲۰/۲۸۰ به ۱۵۰/۲۵۰ms هم‌سان‌سازی با `motion.fast`/`motion.base` بود و تغییر بصری عمدی محسوب می‌شود.
- **شاهد:** `tests/motionRespectGate.test.ts` (G52، ۶ تست) + `tests/design-tokens.test.ts` (۱۵ تست) + `tests/components.test.tsx` (۸ تست). جهش M124 (برگرداندن `duration: 0.5` در Members) گیت را قرمز کرد (۱ failed از ۶)، سپس برگشت.
- **دیده نشد:** شمارش KPI، سایهٔ کارت‌ها و تغییر سرعت حرکت در مرورگر بازبینی نشد؛ فقط build، تست‌ها و اسکن استاتیک سنجیده شدند.
- **اقدام بعدی:** Wave 4.4 (اختیاری/فاز ۵) — T-36 (parity فلاتر motion)، T-37 (landing hero)، T-38 (WebGPU)؛ نیازمند تصمیم/بودجهٔ جدا.

## Wave 4.2 (T-30/T-34) — وردمارک ورود، دسترس‌پذیری و کاهش حرکت (۲۰۲۶-۱۲-۱۵)

```text
T-30: DONE — src/components/brand/BrandWordmark.tsx + Login.tsx (کد داخلی؛ TechText vendor نشد)
T-34: DONE — aria-label="Muscle Paradise" · کنتراست ۱۵٫۸۵:۱ · reduced-motion ساکن · axe ورود = ۰ نقض
GATE: G56 به ۶ تست رسید (منبع و aria-label + intro یک‌بار/hover/reduced) · جهش M123 قرمز شد
BUILD: npm run build = 0 (19.56s) · TEST: ۶۲۶ pass / ۱۵ skip در دو shard (۳۱۸+۳۰۸) · docs_gate pass · knowledge map بازتولید شد (۵۶ دروازه)
VISUAL DELTA: Login حالا وردمارک «MUSCLE PARADISE» زیر نشان دارد؛ درخشش نشان در Login خاموش شد (یک امضا)
```

- **چه ساخته شد:** `mp-app/studio/src/components/brand/BrandWordmark.tsx` — امضای صفحهٔ ورود با SVG دو لایه (متن توپر + outline خط‌چین). ورود یک‌باره ۴۵۰ms با `opacity`/`translateY` است و outline روی hover در ۲۵۰ms روشن می‌شود؛ همهٔ زمان‌ها در `.mp-wordmark*` در `src/styles/liquid-glass.css` است. `Login.tsx` آن را زیر `BrandMark` نشان می‌دهد.
- **⚠ انحراف از T-30 (مجوز):** T-30 `TechText` را از `DavidHDev/react-bits` با فرض MIT می‌خواست. مجوز واقعی upstream (commit `c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3`) «MIT + Commons Clause» و غیر OSI است؛ سیاست `NOTICE-THIRD-PARTY.md` فقط OSI را می‌پذیرد. پس همان رفتار با کد داخلی ساخته شد و در `NOTICE-THIRD-PARTY.md` ثبت شد. اگر مالک Commons Clause را بپذیرد، جایگزینی با TechText یک تغییر کوچک است.
- **T-34:** `role="img"` + `aria-label="Muscle Paradise"`، بدون tab stop؛ رنگ `--m-ink` روی `--m-bg` کنتراست ۱۵٫۸۵:۱ (محاسبهٔ خطی). در `prefers-reduced-motion` هوک `useMotionPreset` متن ساکن «MUSCLE PARADISE» را بدون SVG و انیمیشن نشان می‌دهد و CSS هم انیمیشن/ترنزیشن را خاموش می‌کند. تست axe روی فرم ورود بدون نقض است.
- **⚠ تغییر بصری عمدی:** Login حالا وردمارک دارد؛ برای «یک امضای در صفحه» (T-35) درخشش مارک در Login با `BrandMark glow={false}` خاموش شد (سایدبار/هدر عضو تغییری نکردند). ثبت در `DESIGN.md` §۱٫۶.
- **شاهد:** دو تست تازه در `tests/brandGate.test.ts` (G56، حالا ۶ تست) + سه تست در `tests/login.test.tsx` (نام دسترس‌پذیر، حالت عادی/reduced، axe). جهش M123 (حذف شرط `reduced` از `BrandWordmark`) دستی اجرا و قرمز شد، سپس برگشت.
- **دیده نشد:** ظاهر وردمارک و intro/hover در مرورگر بازبینی نشد؛ فقط build، تست‌ها و کنتراست محاسباتی سنجیده شدند.
- **اقدام بعدی:** Wave 4.3 — T-31 (KPI count-up با `null` ⇒ «نامعلوم»)، T-32 (سه سطح elevation)، T-33 (motion tiers).

## Wave 4.1 (T-28/T-29/T-35) — یک نشان، کپی پاک، قانون یک امضا (۲۰۲۶-۱۲-۱۴)

```text
T-28: DONE — src/components/brand/BrandMark.tsx (BrandMark + BrandLockup) · سه سطح: Login/Sidebar/App
T-29: DONE — کارت «همه‌چیز فعال است / داده‌ها زنده به‌روز می‌شوند» از Sidebar حذف شد
T-35: DONE — قانون در DESIGN.md §۱٫۲ + AGENTS.md گام ۵ + .github/pull_request_template.md
GATE: G56 BRAND_SINGLE_SOURCE (brandGate.test.ts، ۴ تست) · جهش M122 (بازگرداندن MP) قرمز شد
BUILD: npm run build = 0 (10.62s) · TEST: ۶۲۱ pass / ۱۵ skip در دو shard · docs_gate pass · knowledge map بازتولید شد (۵۶ دروازه)
VISUAL DELTA: کاشی برند سایدبار «MP» روی bg-primary/20 → صاعقه روی گرادیان برند (۴۰px، نام/زیرنویس همان)
```

- **چه ساخته شد:** `mp-app/studio/src/components/brand/BrandMark.tsx` — `BrandMark` (علامت تنها، اندازه‌های `sm` ۳۶ / `md` ۴۰ / `lg` ۵۶) و `BrandLockup` (علامت + نام + زیرنویس). شکل (صاعقه)، گرادیان برند و درخشش یک‌جا شدند: گرادیان از سه فایل JSX به `.mp-brand-mark` در `src/styles/liquid-glass.css` رفت. مصرف‌کننده‌ها: `Login.tsx` (`lg`)، `Sidebar.tsx` (`BrandLockup`)، `App.tsx` هدر عضو (`sm`). `BoltIcon` محلی و `ThunderboltFilled` حذف شدند.
- **T-29:** کاشی پایین سایدبار می‌گفت «همه‌چیز فعال است» و «داده‌ها به‌طور زنده به‌روز می‌شوند». هیچ منبعی این را نمی‌سنجید و اپ وب‌سوکت ندارد؛ حذف شد (نه بازنویسی). فهرست عبارت‌های ممنوعِ `BANNED_COPY` در گیت است، پس بازگشتش قرمز می‌شود.
- **T-35:** قانون «یک امضای بصری در هر صفحه» از DESIGN.md §۱٫۲ به `AGENTS.md` (گام ۵) و چک‌لیست PR رفت؛ چک‌لیست در UI می‌پرسد «نام امضا چیست؟ اگر دو است، دومی حذف شد» و ثبت تغییر بصری عمدی را الزام می‌کند.
- **شاهد:** `mp-app/studio/tests/brandGate.test.ts` (G56، ۴ تست) کلاس `mp-brand-mark` را فقط در کامپوننت و CSS می‌پذیرد، `>MP<`/`ThunderboltFilled` را صفر می‌خواهد و سه سطح را می‌شمارد. جهش M122 (برگرداندن `<div>MP</div>` به سایدبار) دستی اجرا و **قرمز** شد، سپس برگشت.
- **⚠ تغییر بصری عمدی:** کاشی برند سایدبار پیش‌تر حرف «MP» با `bg-primary/20` و `shadow-glow` بود؛ حالا صاعقه روی گرادیان برند است. اندازه ۴۰px، نام و زیرنویس عیناً حفظ شدند. در ورود و هدر عضو فقط تکرار گرادیان از JSX حذف شد؛ صاعقهٔ antd با SVG صاعقه جایگزین شد (شکل مشابه، نه پیکسل‌به‌پیکسل یکسان). ثبت در `DESIGN.md` §۱٫۵ و §۷.
- **دیده نشد:** ظاهر سه سطح در مرورگر بازبینی نشد؛ فقط build و تست‌ها سنجیده شدند.
- **اقدام بعدی:** Wave 4.2 — T-30 (wordmark در Login، نیاز به `TechText` vendored) و T-34 (a11y/reduced-motion wordmark).

## Wave 4.0 (T-26/T-27) — قرارداد طراحی + یکسان‌سازی توکن (۲۰۲۶-۱۲-۱۴)

```text
T-26: DONE — mp-app/studio/DESIGN.md (۱۰ بخش) + mp-app/studio/preview.html + لینک در AGENTS.md/README
T-27: DONE — emerald-* = 0 · رنگ خام Tailwind 122 → 83 · سقف G54 پایین آمد
BUILD: npm run build = 0 · TEST: design-tokens + rawPaletteGate = 15/15 · flutter tokens --check = pass
VISUAL DELTA: success از بنفش (#C084FC) به سبز (#34D399) رفت — ۲ نقطه (toast, Shop badge)
```

- **چه ساخته شد:** `mp-app/studio/DESIGN.md` قرارداد استودیو است (سطوح، رنگ، تایپ/فاصله، حرکت، تعامل، لحن، RTL/a11y، مرز فنی، تعریف انجام‌شده) و `mp-app/studio/preview.html` همان توکن‌ها را از `mp-app/shared/design-tokens.json` **import** می‌کند؛ عدد دستی در صفحه نیست، پس سند کهنه نمی‌شود. `AGENTS.md` (گام ۵) و `mp-app/studio/README.md` خواندن آن را الزام می‌کنند.
- **توکن تازه (نسخهٔ ۱٫۱٫۰):** `surfaceBase/Raised/Overlay`، `strokeSubtle/Strong`، `success/Soft/Deep/Pale`، `gradient.brand/accent`، `elevation.raised/overlay`. در Tailwind: `surface-base|raised|overlay`، `stroke-subtle|strong`، `success.*`، `shadow-raised|overlay`، `brand-radial`/`accent-radial`/`shimmer`.
- **چه چیزی حذف شد:** نام `emerald-radial` (با پالت بنفش نمی‌خواند) و ۵ مقدار سبزِ پالت قدیم + یک `#f3f6f8` از `src/styles/index.css`. کلاس‌های `emerald-200/300/400/500` در ۱۶ فایل با `success-pale/soft`/`success`/`success-deep` عوض شدند؛ مقدار رنگ عیناً همان قبلی است، پس D-6 (حفظ پالت) دست‌نخورده ماند. `primary`/`accent`/`danger`/`warning`/`info` هیچ تغییر نکردند.
- **⚠ یک تغییر بصری عمدی (اصلاح ادعای قبلی):** گزارش اول این موج گفت «ظاهر بدون تغییر ماند»؛ این برای ۳۹ کلاس `emerald-*` درست بود، اما برای نام `success` نه. در `tailwind.config.js` نسخهٔ ۱٫۰٫۰، `success` به `primaryLight` (`#C084FC`، **بنفش**) alias شده بود. با آبجکت‌شدن `success.*`، آن دو نقطهٔ قدیمی سبز شدند: (۱) توست موفقیت در `src/components/Feedback.tsx:60` (مرز/زمینهٔ بنفش → سبز)، (۲) badge وضعیت تأیید در `src/pages/Shop.tsx:502` (متن بنفش → سبز). سبز انتخاب شد چون ۳۹ نقطهٔ موفقیتِ دیگر از قبل سبز بودند؛ مقدار بنفش برای نام «success» نادرست بود. ثبت‌شده در `mp-app/shared/design-tokens.json` (`_visual_delta`)، `mp-app/studio/DESIGN.md` §۱٫۴ و §۳، و §۱۳-۵ همین TODO. اگر مالک ظاهر بنفش را بخواهد، برگشت یک تغییر کوچک است: یک توکن بنفش تازه + بازگرداندن همان دو نقطه.
- **گیت:** `PINNED_TOTAL` در `tests/rawPaletteGate.test.ts` از ۱۲۲ به **۸۳** آمد (ratchet فقط پایین می‌رود). بدهی باقی‌مانده: ۸۳ کلاس `rose`/`amber`/`red`/`sky`/`green` که تبدیلشان تغییر معنایی دارد و در T-27 عمداً انجام نشد.
- **سند بالادستی:** بند ۷ `docs/MuscleParadise/design/DESIGN.md` که «shadcn/ui» می‌گفت با واقعیت (Ant Design 5) هم‌سو شد.
- **سنجش واقعی:** `npm ci` + `npm run build` (exit 0)، `vitest` روی دو تست توکن/پالت (۱۵/۱۵ pass)، `python3 scripts/gen_flutter_theme.py --check` pass. **دیده نشد:** `preview.html` در مرورگر باز نشد؛ فقط build و import بررسی شد.
- **اقدام بعدی:** Wave 4.1 — T-28 (`BrandMark`)، T-29 (کپی)، T-35 (قانون ۱ امضا). T-36 (parity فلاتر) به `motion.dart` نیاز دارد.

## PER-04/PER-05 روی `/member` با نشست واقعی — overall 85.6، G3 pass (۲۰۲۶-۱۲-۱۴)

```text
PER-04: fail — performance=71 میانهٔ ۳ اجرا (هدف ≥90)، LCP=2.5s، TBT=1374ms، lighthouse=13.8.0
PER-05: pass — CLS=0.0 (هدف ≤0.1)
PERFORMANCE: 70 (قفلِ not_run) → 95 · OVERALL: 83.1 → 85.6 FINAL · G3: fail → pass
G1 pass · G2 pass · G3 pass · G4 pass · G5 pass (delta=-8.5) · G6 pass
```

- **مسیر انتخابی:** بین `PER-04/05` و `COR-02/03`، `PER` ارزان‌تر بود چون در `run_audit.py` کامل پیاده شده؛ `COR-02` (mutation) و `COR-03` (schemathesis) فقط `not_run` سخت‌کد شده‌اند و پیاده‌سازی ندارند.
- **چرا سقف ۷۰ برداشته شد:** `compute_scores` هر دامنه‌ای را که یک check با وضعیت `not_run` دارد روی ۷۰ می‌بندد. با اندازه‌گیری واقعی هر دو check عدد گرفتند (یکی pass، یکی fail) و همین قفل برداشته شد. **PER-04 هنوز fail است** و یافتهٔ `AUD-PER-001` معتبر می‌ماند؛ pass شدن G3 از میانهٔ وزن‌ها می‌آید، نه از سبز شدن PER-04.
- **چه سنجیده شد:** بیلد واقعی Studio (`npm run build`)، API واقعی روی SQLite موقت، `vite preview` با `MP_API_TARGET`، نشست OTP با `lighthouse_login.mjs` (`me=200`)، سپس ۳ اجرای Lighthouse روی `http://127.0.0.1:4173/` که در `http://127.0.0.1:4173/member` نشست. شاهد: `artifacts/lighthouse.json`، `lighthouse-run.json` (`mode=authenticated`)، `lighthouse-run{1,2,3}.json`.
- **محیط:** این ماشین Chrome و فونت نداشت. Chrome 159 و lighthouse 13.8.0 دانلود شدند، کتابخانه‌های X/NSS/glib از deb به `/tmp/mp-sys` باز شد و `FONTCONFIG_FILE` به یک config با فونت‌های DejaVu/Liberation اشاره کرد. **بدون فونت، Chrome هنگام رندر این اپ `SIGABRT` می‌داد** و Lighthouse با `NO_FCP`/`Connection closed` تمام می‌شد — همان چیزی که در تلاش‌های اول `not_run` می‌ماند. این نصب‌ها در workspace نیستند و در نشست بعد باید تکرار شوند.
- **اعداد این ماشین:** perf 0.71–0.74 در هر ۳ اجرا، TBT 1145–1546ms، CLS=0 در هر ۳ اجرا. رانر CI می‌تواند سریع‌تر باشد؛ این عدد اندازه‌گیری همین ماشین است.
- **اقدام بعدی:** `PER-04` برای رسیدن به ۹۰ به کاهش vendor (antd 830KB) یا سبک‌کردن اولین رندر `/member` نیاز دارد. `quality=70` هنوز با `QUA-05` (SonarQube/container، بدون docker) قفل است و `correctness=70` با `COR-02/03`.

## DAT-03/DAT-04 با دادهٔ واقعی — سه N+1 رفع شد، data=100 (۲۰۲۶-۱۲-۱۴)

```text
DATA SUFFICIENCY: pass — ۱۸/۱۸ بررسی (۴۰ عضو، ۱۷ حرکت، ۲۸۸ ردیف حرکت برنامه، ۱۹۷ بازخورد ست، ۴ اندازه‌گیری JP7، ۲۳۵ چک‌این)
DAT-03: pass — repeated_select_shapes=0 روی ۱۰ درخواست عضو (بودجهٔ تکرار ≥۴)
DAT-04: pass — over_budget=0/10، بیشترین queries=9 (بودجه ۱۲)
DATA: 95.5 → 100 · OVERALL: 82.5 → 83.1 FINAL · G3 همچنان fail (<85)
```

- **رفع، نه فقط گزارش:** سه N+1 واقعیِ دور قبل در کد محصول بسته شدند. `list_classes` شمارش `class_bookings` را با یک `GROUP BY class_id, status` می‌گیرد (نه دو `count(*)` در حلقه). `weekly_volume_report` حرکاتِ بازخورد را که در هفتهٔ جاری نیستند با یک `IN (...)` می‌خواند (نه `db.get` در حلقه). `list_member_programs` هفته‌ها و حرکات را با `selectinload(WorkoutProgram.weeks).selectinload(ProgramWeek.exercises)` بارگذاری می‌کند.
- **سنجش:** `tests/integration/test_classes_finance.py` + `test_m45_programs_list.py` + `test_m48_volume_api.py` = ۱۵ تست pass؛ `py_compile` پاس؛ `ruff` روی دو فایل تغییرکرده تنها یک یافتهٔ از قبل موجود و بی‌ربط (`FURB162` در `programs/service.py:663`) دارد که تغییر داده نشد.
- **اثر روی overall:** `data` از 95.5 به **100** رفت و overall از 82.5 به **83.1** (FINAL). `G1 pass · G2 pass · G3 fail · G4 pass · G5 pass · G6 pass`.
- **ادامه:** G3 با اندازه‌گیری `PER-04/05` پاس شد؛ بخش بالای همین فایل را ببین.

- **علت اصلاح:** نسخهٔ قبلی probe روی دیتابیس تازه با یک عضو اجرا می‌شد؛ با چند ردیف، N+1 دیده نمی‌شد و «بودجهٔ کوئری» بی‌معنا پاس می‌شد. آن pass معتبر نبود.
- **کار تازه:** `tools/audit/query_probe.py` پیش از بالا آمدن API مجموعهٔ دادهٔ غیرساده می‌سازد (با ORM خود پروژه): ۴۰ عضو، حرکت‌های کتابخانه با شناسهٔ `LIBRARY`، یک برنامهٔ قبلی + برنامهٔ فعلی ۴ هفته‌ای (۵۴ ردیف حرکت)، ۸۰ بازخورد ست (۴۰ در ۷ روز اخیر و ۴۰ در ۷ روز قبل)، ۴ اندازه‌گیری JP7، ۳ ارزیابی ۱۴ دامنه، ۳ اشتراک، ۴۰ چک‌این برای عضو هدف و ۱۹۵ چک‌این دیگر، ۸ کلاس با رزرو.
- **گیت کفایت داده:** آستانهٔ تعداد ردیف‌ها (`MIN_DATA`) + بررسی پاسخ مسیرهای داده‌محور (گزارش حجم باید ≥۳ گروه عضلانی بدهد، آمادگی باید محاسبه شود، روند JP7 نباید `insufficient_measurements` باشد، فهرست برنامه‌ها ≥۲، تاریخچهٔ چک‌این ≥۲۰، کلاس‌ها ≥۶، کتابخانه ≥۱۷). اگر یکی رد شود ⇒ `data_sufficient=false` و `DAT-03`/`DAT-04` **fail** می‌شوند (نه pass و نه not_run) با finding سطح `blocks-release`.
- **سه بریچی که دور قبل پیدا شد:** `GET /api/v1/classes` = ۲۲ کوئری (شمارش `class_bookings` برای هر کلاس)، `GET /api/v1/programs/member/{id}` = ۱۲ کوئری (تکرار شکل `program_exercises` در چرخهٔ هفته‌ها)، `GET /api/v1/programs/member/{id}/volume` = ۵۸ کوئری (`select ... from exercises` برای هر ردیف بازخورد).
- **محدودیت باقی‌مانده:** دادهٔ seed ساختگی و قطعی است، نه دادهٔ تولیدی؛ N+1 وابسته به حجم ردیف داخل همان محدوده سنجیده می‌شود و مقیاس ۴۰۰ کاربر شبیه‌سازی نمی‌شود.

## UX-03 — گیت منبع، واقعی و سخت‌گیرانه + رفع بنر (۲۰۲۶-۱۲-۱۴)

```text
UX-03: pass — 46/46 بررسی منبع (۱۵ صفحه + ریشهٔ اپ)
PHASE-7: UX-01 pass · UX-02 pass · UX-03 pass · UX-04 pass  → ux=100
OVERALL (بازحساب از checks ذخیره‌شدهٔ audit-2026-12-10): 78.6 · G3 همچنان fail (<85)
```

- **سخت‌گیری دوم (آخرین):** «در حال» فقط وقتی شمرده می‌شود که همان صفحه دادهٔ ناهمگام بگیرد (`await` واقعی در صفحه، یا `.when(loading: ...)` یک provider) و نشانهٔ نمایش داشته باشد؛ «خطا» فقط وقتی داخل مسیر خطای واقعی است: بدنهٔ `catch`/`on Type` یا هندلر `error:` در `.when(...)`. کلمهٔ خطا که فقط تعریف یا نمایش داده شود (بدون handler) پاس نمی‌شود. `_handled_regions()` و `_span()`/`_to_comma()` این بدنه‌ها را با تطبیق آکولاد/پرانتز بیرون می‌کشند؛ تست عددی هر دو حالت (منفی/مثبت) اجرا شد.
- **رفع تنها شکست واقعی:** `home_page.dart` — `_SubscriptionBanner` هندلر `error:` قبلاً `SizedBox.shrink()` برمی‌گرداند؛ یعنی وقتی دریافت اشتراک شکست می‌خورد، عضو هیچ پیامی نمی‌دید. حالا بنر متن «دریافت وضعیت اشتراک ناموفق بود» + علت خطا و دکمهٔ «تلاش دوباره» (`ref.invalidate(myMembershipsProvider)`) نشان می‌دهد؛ حالت `loading` هم نشانگر بارگذاری شد. بعد از این تغییر فاز ۷ دوباره اجرا شد: `46/46` و UX-03 **pass**.
- **اصلاح نشانه:** «ناموفق» به `_FLUTTER_ERROR` اضافه شد، چون متن خطای واقعی همین صفحات («دریافت … ناموفق بود») با `خطا`/`error` تطبیق نمی‌خورد و دو صفحه را بی‌دلیل رد می‌کرد (`bodycomp`, `wallet`).

- **چرا قبلاً not_run بود:** `tools/audit/run_audit.py` مقدار `UX-03` را سخت‌کد `not_run`/`flutter-surface-unavailable` داشت و هیچ بررسی‌ای انجام نمی‌شد. `flutter analyze` و اجرای ویجت واقعاً به SDK گوگل نیاز دارند (نه در این محیط، نه در CI؛ `tree-sitter-dart` هم در CI نیست).
- **راه واقعی‌شدن بدون SDK:** تابع `flutter_surface_checks()` در فاز ۷ با stdlib روی درخت منبع اجرا می‌شود: (۱) ریشهٔ اپ (`lib/main.dart`) باید `Locale('fa'` + `supportedLocales` + `TextDirection.rtl` داشته باشد؛ (۲) هر `lib/features/**/*_page.dart` باید حالت «در حال» روی یک fetch واقعی، حالت خطا داخل یک هندلر واقعی و متن فارسی داشته باشد (شرط دقیق در بند بالا). یافته‌ها با `file_ev` در `ux` ثبت می‌شوند و artifact در `artifacts/flutter-surface.json` نوشته می‌شود.
- **صداقت گیت:** این تحلیل **سطح منبع** است، نه `flutter analyze` و نه اجرای ویجت؛ همین محدودیت در `detail` مانده: `flutter analyze and widget run NOT_RUN (no Flutter SDK)`.
- **کامنت‌ها پاس نمی‌کنند:** `_strip_dart_comments()` قبل از تطبیق، کامنت‌های `//` و `/* */` (تودرتو) را حذف می‌کند و رشته‌ها را نگه می‌دارد؛ پس `// loading:` یا `// خطا` گیت را پاس نمی‌کند. در تست منفی، صفحه‌ای که نشانه‌ها فقط در کامنت بودند `False` شد و متن فارسی داخل رشته حفظ شد.
- **اصلاح دو مثبت/منفی کاذب که همین سخت‌گیری رو کرد:** `_FLUTTER_ERROR` اول `error:`/`_error` را می‌دید و `intake_page.dart` (`String? error`) را رد می‌کرد؛ حالا `error\b` است (چون `_` کاراکتر کلمه است، `\berror` قبلی `_error` را هم نمی‌گرفت).
- **تست منفی:** با نسخهٔ موقت یک صفحهٔ بدون متن فارسی، گیت همان صفحه را `pass=false` داد (گیت قفل‌شده نیست، می‌تواند شکست بدهد).
- **اثر روی overall:** `ux` از سقف ۷۰ آزاد شد؛ با بازحساب checks ذخیره‌شدهٔ `audit-2026-12-10` overall از 77.1 به 78.6 رفت. `correctness`/`data`/`quality`/`performance` هنوز ۷۰اند (`COR-02/03`، `DAT-03/04`، `QUA-05`، `PER-04/05`)، پس `G3` هنوز fail است.
- **اقدام بعدی:** برای `G3` باید یکی از دامنه‌های قفل‌شده کامل شود (`COR-02` mutation، `COR-03` schemathesis، `DAT-03/04`، `QUA-05` یا `PER-04/05`)؛ `ux` دیگر مانع نیست.

## رفع UX-04 — کامل (۲۰۲۶-۱۲-۱۴)

```text
UX-04: 15/15 صفحه با state marker — pass (قبلاً 14/15، Assessment جا افتاده بود)
TSC: exit 0 · VITEST: 617 passed / 15 skipped (94 فایل)
PHASE-7: UX-01 not_run · UX-02 pass · UX-03 not_run (بعداً در بخش بالا pass شد) · UX-04 pass
OVERALL: بدون تغییر (۸۰٫۱) در آن اجرا — ux به‌خاطر UX-03 روی سقف ۷۰ بود
```

- **علت:** `mp-app/studio/src/pages/Assessment.tsx` هیچ حالت loading/error/empty در سطح صفحه نداشت؛ حالت‌ها داخل پنل‌ها بودند و گیت فقط متن همان صفحه را می‌خواند (یافتهٔ `AUD-UX-001`).
- **رفع واقعی، نه فقط کلمه:** صفحه خودش `fetchJp7Trend` را با `useApi` می‌گیرد و `loading`/`error`/«عضو انتخاب نشده» را نشان می‌دهد. پنل به دو بخش شکست: `Jp7TrendCard` (فقط‌نمایشی، داده/`needsSession` از prop) و `Jp7TrendPanel` (پوستهٔ دریافت‌کننده برای مصرف مستقیم و تست‌ها). درخواست دوباره ساخته نشد.
- **تست:** در `tests/jp7Trend.test.tsx` انتظار `calls[0]` به «وجود درخواست روند عضو ۵» تغییر کرد، چون حالا صفحه فراخوان اول است و ترتیب effectها تضمینی نیست.
- **اقدام بعدی:** برای اثر روی overall باید یک دامنهٔ `not_run` واقعی شود: `QUA-05` (SonarQube/container)، `COR-02/03` (mutation + schemathesis) یا `DAT-03/04` (nplusone + sqltap). (`UX-03` در بخش بالای همین فایل واقعی و pass شد.)

## رفع QUA-02 / QUA-03 — کامل (۲۰۲۶-۱۲-۱۳)

```text
RADON: over15 = 0 (۲۴ تابع محصول+تست اصلاح شدند)
PYTEST: تست‌های تغییرکرده = 1086 passed
JSCPD: 4.68٪ (با مستثنی کردن migrations/versions) — زیر ۵٪
CI: commit/push انجام شد؛ ممیزی در CI در جریان
```

- **نکتهٔ کلیدی گیت:** با اعداد run `49085562925`، `quality=70` است و به‌خاطر `QUA-05` (SonarQube/container در CI اجرا نمی‌شود) روی سقف ۷۰ قفل شده. پس پاس شدن `QUA-02`/`QUA-03` **امتیاز quality و overall را عوض نمی‌کند** (overall همان ۸۰٫۱ می‌ماند) و CI به‌خاطر `G3` (overall < 85) قرمز می‌ماند. برای سبز شدن باید یک دامنهٔ کامل به ۱۰۰ برسد: `correctness` (`COR-02` mutation + `COR-03` schemathesis)، `data` (`DAT-03` nplusone + `DAT-04` sqltap) یا `quality` (`QUA-05`). `UX-03` به Flutter نیاز دارد (`flutter-surface-unavailable`).
- **الگویی که برای تست‌ها جواب داد:** radon هر `assert` را یک تصمیم می‌شمارد (بررسی شد: تابع با ۲ assert و یک `if` و یک `and` = ۵). پس شکستن زنجیرهٔ assertهای یک تست E2E به ۳–۴ helper ماژول‌سطح (`_assert_...`) بدون تغییر رفتار، CC را زیر ۱۵ می‌آورد. برای توابع محصول، استخراج helperهای خالص (دیکشنری قاعده، تابع تصمیم هر action) همان اثر را دارد.
- **اصلاح‌شده در کد محصول:** `modules/payments/manual_transfer_policy.py`، `engine/scoring.py`، `engine/segmental.py`، `engine/safety.py`، `engine/churn_risk.py`، `engine/set_feedback.py`، `engine/feedback_apply.py`، `modules/reporting/service.py`، `modules/shop/service.py`، `modules/admin/analytics.py`، `modules/assessment/service.py`، `app/deps.py`، `scripts/tag_axis_coverage.py` (رجیستری قاعده‌ها به جدول‌های ماژول‌سطح)، `eval/scoring_eval.py`، `eval/prescription_eval.py`.
- **اصلاح‌شده در تست‌ها:** `test_m67_studio_auth.py`، `test_ci_artifacts.py`، `test_m84_class_booking_name.py`، `test_battle.py`، `test_m80_member_checkin_history.py`، `test_m83_wallet_ledger.py`، `test_axis_assessment_api.py`، `test_m97_migrations_and_backup.py`، `test_qr_format_workflow.py`.
- **باقی‌ماندهٔ QUA-02 (۱۱ تابع، همه تست‌اند):** `test_e2e_adaptive_loop.py::test_full_adaptive_loop` (28)، `test_phase8_release_sweep.py::test_money_flow_permission_ledger_expense_report_retention` (26)، `test_e2e_dataflow.py::test_full_dataflow_inputs_computed_and_visible_in_outputs` (26)، `test_sandbox_bank.py::test_refund_marks_refunded_and_finance_subtracts_it` (24)، `test_pilot_dry_run.py::test_full_loop_dry_run` (22)، `test_m82_phone_change.py::test_phone_change_requires_old_and_new_otp_and_revokes_all_sessions` (22)، `tests/regression/test_production_ops.py::test_production_compose_is_fail_closed_and_valkey_backed` (21)، `test_security_signals_gate.py::test_gitleaks_judges_new_commits_only_and_walks_real_history` (21)، `test_sec09_role_matrix_gate.py::_synth` (20) و `::test_matrix_covers_every_operation_of_the_artifact` (19)، `test_m49_food_logging.py::test_member_can_log_three_source_iranian_meals_and_daily_totals` (17).
- **اقدام بعدی دقیق:** (۱) همان ۱۱ تابع را با الگوی `_assert_...` بشکن و با `python3 -m radon cc mp-app/backend -s -j` و `pytest` همان فایل‌ها بسنج. (۲) برای `QUA-03` با `npx --yes jscpd mp-app --reporters json --output /tmp/jscpd --threshold 5 --silent --pattern '**/*.{py,ts,tsx}'` جفت‌های تکراری را ببین؛ بیشترین تکرار در `backend/db/migrations/versions/` (فایل‌های تولیدی Alembic) و تست‌های studio است؛ برای رسیدن زیر ۵٪ باید ~۱۵۰ خط تکراری حذف شود. (۳) سپس یکی از دامنه‌های `not_run` را واقعی کن تا `G3` سبز شود، و بعد ممیزی را در CI اجرا کن.

## دور اصلاحی ممیزی — seed و CLS (۲۰۲۶-۱۲-۱۲)

```text
TEST_FIX=2326 passed / 0 failed · DAT-05=pass · COM=100 · CI_RUN=48980169566 (final_url=/member، overall 79.3 FINAL)
CI_PER=PER-01 pass · PER-02 pass · PER-03 pass · PER-04 fail (66/90) · PER-05 fail (CLS 0.298)
```

- **رفع علت ۱۹ تست قرمز:** هارنس `MP_ENVIRONMENT=test` می‌گذاشت؛ برنامه این مقدار را نمی‌شناسد و echo کد OTP فقط با `development` کار می‌کند. حالا فقط `MP_DATABASE_URL` ست می‌شود، مثل CI. نتیجه: `2326 passed, 0 failed` (856s).
- **ترتیب seed:** توکن در `localStorage` می‌نشیند، اپ در اولین خواندن به `sessionStorage` منتقل و از `localStorage` پاک می‌کند، و `sessionStorage` هر تب جداست. پس هر مصرف‌کننده (Lighthouse و axe) الان **قبل از خودش** دوباره seed می‌شود (`seed_session()` در `run_audit.py`).
- **گارد PER-04/PER-05:** اگر گزارش Lighthouse از `/member` نیامده باشد، هر دو گیت `not_run` می‌شوند و هیچ عددی نمی‌گیرند. گارد دو لایه است: (۱) اجرا خودش گزارش را دور می‌ریزد (`mode=rejected`، `seed_rejected_reason`)؛ (۲) فاز ۶ پیش از امتیاز دادن، `lighthouse-run.json` را می‌خواند و فقط با `mode=authenticated` و `final_url` شامل `/member` امتیاز می‌دهد — پس گزارش جامانده یا `--report-only` هم امتیاز نمی‌گیرد. اندازه‌گیری بی‌نشست فقط در `lighthouse-anonymous.json` برای عیب‌یابی می‌ماند.
- **بازآزمایی روی artifactهای همین اجرا:** `--report-only` روی اجرای ۱۱:۲۱ (که روی `/login` نشسته بود) نتیجه داد `PER-04 not_run` و `PER-05 not_run` با علت `lighthouse did not land on /member (…/login?returnTo=%2F)` و overall از ۷۹٫۶ به ۷۷٫۱ افتاد. یعنی عدد صفحهٔ ورود دیگر امتیاز نمی‌گیرد.
- **پاک‌سازی artifact:** `lighthouse.json` و `axe-member.json` در شروع فاز ۶ حذف می‌شوند؛ اجرای شکست‌خورده `not_run` می‌دهد، نه عدد اجرای قبلی.
- **پراکسی Chrome:** بدون `--no-proxy-server`، Chrome درخواست `127.0.0.1` را از پراکسی سیستم رد می‌کند و رندرر با `Connection closed` می‌میرد. این فلگ به seeder و fallback اضافه شد.
- **مانع این محیط:** بعد از ری‌استارت‌های runner، Chrome در بارگذاری صفحه زیر Lighthouse می‌میرد (`CHROME_INTERNAL`/`Connection closed`)؛ پس PER-04=71 و PER-05=0.0 در `scores.json` **صفحهٔ `/login`** هستند و برای `/member` شاهد نیستند. `lighthouse-run.json` همین را صریح ثبت می‌کند.
- **شاهد مثبت قبلی:** در اجرای دستی با Chrome سالم، seeder ترمیم‌شده روی `/member` نشست (`axe-member.json: finalUrl=/member`, 0 violation) — یعنی ترتیب جدید درست کار می‌کند؛ مشکل، پایداری مرورگر این sandbox است.
- **اجرای CI روی `/member` (۲۰۲۶-۱۲-۱۲، اجرا `48980169566` روی `freebuff/a53d70c472c8a5e206f7266a`):** تریگر push برای همین شاخه به `audit.yml` اضافه شد و step «Install performance tools» ابزارها را نصب کرد (lighthouse 13.8.0، bundlewatch 1.2.0، k6 v0.57.0، Chrome از image runner) و Node به ۲۲ رفت. نتیجهٔ اندازه‌گیری: `lighthouse-run.json` = `mode=authenticated`، `seeded_session=true`، **`final_url=http://127.0.0.1:4173/member`** — یعنی CI این بار واقعاً روی صفحهٔ عضو نشست.
- **اعداد معتبر CI (overall 79.3، `FINAL`، `scored_weight=1.0`):** `PER-01 pass` (p95=13.4ms، failed=0٪)، `PER-02 pass` (top app function 0.6٪ CPU)، `PER-03 pass` (۶/۶ بودجهٔ gzip). **`PER-04 fail`**: performance=66 (هدف ≥۹۰)، LCP=4.0s، TBT=170ms. **`PER-05 fail`**: CLS=0.298 (هدف ≤0.1). سایر fail‌های CI: `QUA-02` (۳۵ تابع >۱۵ خط)، `QUA-03` (duplication 5.16٪)، `UX-04` (۱۴/۱۵ صفحه با state marker).
- **شاهد بدون توکن:** step‌های «Show member measurement in run summary» و «Publish measurement to ci-evidence branch» شاهد را در `raw.githubusercontent.com/.../ci-evidence/lighthouse-run.json` و `scores.json` می‌گذارند؛ دانلود artifact توکن می‌خواهد. توجه: چون `evidence/audit-2026-12-10/` هم در مخزن است، این فایل‌ها الحاق دو اجرا هستند؛ آبجکت با `run_id` برابر شمارهٔ اجرا مرجع است (آبجکت قدیمی `/login` امتیاز نمی‌گیرد).
- **اقدام بعدی:** بازآزمایی CI پس از دور اصلاحی LCP/CLS (بخش بعد) و بعد رفع `QUA-02`/`QUA-03`/`UX-04`.

## دور اصلاحی LCP/CLS صفحهٔ عضو (۲۰۲۶-۱۲-۱۲)

```text
انگیزه: CI run 48980169566 → PER-04 fail (performance=66, LCP=4.0s) · PER-05 fail (CLS=0.298)
CI run 49076536847: PER-04 fail (score 88، LCP 2.2s، TBT 410ms) · PER-05 pass (CLS 0.0)
یعنی LCP 4.0s→2.2s و CLS 0.298→0.0؛ PER-04 هنوز با TBT قرمز است
```

- **علت LCP (شفاه کد + اندازهٔ باندل):** `index.html` سه فایل را قبل از اولین رنگ preload می‌کرد: `vendor-antd` (۳۰۴KB gzip)، `vendor-motion` (۳۸KB) و app (۴۴KB). صفحهٔ عضو به antd و framer-motion نیاز ندارد. ریشه: (۱) `ConfigProvider`/`StyleProvider` در `main.tsx` بودند؛ (۲) `Feedback.tsx` (toast) از `antd`، `@ant-design/icons` و `framer-motion` استفاده می‌کرد؛ (۳) در فرم شیئی `manualChunks`، `react` داخل `vendor-antd` می‌افتاد و باندل ورودی برای `react` کل آن چانک را `import` می‌کرد.
- **تغییر معماری (کوچک و درون‌دامنه):** پوستهٔ کارکنان به `src/components/StaffShell.tsx` رفت (lazy)؛ پوستهٔ antd (RTL + `faIR` + `StyleProvider layer`) فقط در سه سطحی ساخته می‌شود که واقعاً antd دارند (`StaffShell`، `ConfirmDialog`، `PhoneChangeDialog`)؛ `ConfirmDialog` از `Feedback.tsx` جدا شد؛ toast با SVG درون‌خطی و CSS (`animate-toast-in`) است؛ `DeviceSessions` و `MemberSecurity` بدون antd بازنویسی شدند (تأیید دو مرحله‌ای درون‌خطی)؛ `MemberChat`/`MemberInbox`/`MemberPayments`/`SetFeedbackForm`/`Login` تا زمان نیاز تنبل‌اند؛ آیکن‌های هدر عضو SVG درون‌خطی شدند.
- **تغییر build:** `manualChunks` به فرم تابعی رفت (`vendor-react` جدا، `antd`/`rc-*`/`@rc-component` در `vendor-antd`) و `hoistTransitiveImports: false` شد. نتیجهٔ `index.html`: فقط `vendor-react` preload می‌شود؛ JS ورودی از ~۳۸۶KB gzip به **۲۹٫۷KB gzip** رسید (اندازه‌گیری با `gzip -c dist/assets/index-*.js`).
- **علت CLS:** پس از `status=checking`، جای کارت حساب یک خط متن بود و با آمدن داده پنل ~۴۰۰px بلند می‌شد؛ فهرست اشتراک هم همین کار را می‌کرد. حالا `AccountSkeleton` (همان شش فیلد و همان کارت اشتراک) و اسکلتون کارت اشتراک در `MemberAccount` ارتفاع رزرو می‌کنند.
- **گیت‌های به‌روزشده (منبع، نه محصول):** `tests/motion.test.tsx` (فایل‌های بدون motion حذف، `StaffShell` اضافه)، `tests/uiLibraryGate.test.ts` (RTL/locale روی سطوح antd)، `tests/staffRouteCompletenessGate.test.ts` (نقشهٔ `pages` در `StaffShell`)، `tests/a11y*.test.tsx` (مسیر `StaffShell` + انتظار بلندتر برای چانک تنبل)، `tests/setFeedback`/`authFlow`/`memberTodayProgram` (انتطار async برای چانک تنبل)، `scripts/knowledge_map.py` بازتولید شد.
- **شواهد محلی:** `npx tsc -b` → exit 0؛ `npx vite build` → exit 0؛ `npx vitest run` → **۶۱۷ passed، ۰ failed** (۶۳۲ کل، ۱۵ skip)؛ `python3 scripts/docs_gate.py` → پاس (۴۹ سند، ۸۳۴ پیوند).
- **حذف stepهای اضافی workflow:** stepهای «Show member measurement in run summary» و «Publish measurement to ci-evidence branch» و `permissions: contents: write` از `audit.yml` حذف شدند؛ `Upload evidence` کافی است.
- **نتیجهٔ اندازه‌گیری CI (run `49076536847`، `final_url=/member`، overall 79.9 FINAL):** `PER-05 pass` با **CLS=0.0** (قبلاً ۰٫۲۹۸) و `PER-04` با **LCP=2.2s** (قبلاً ۴٫۰s)، اما score=88 و **TBT=410ms** ⇒ PER-04 هنوز قرمز (هدف ≥۹۰). یعنی هر دو معیار خواسته‌شده (LCP و CLS) اصلاح شدند، ولی گیت PER-04 به TBT وابسته است.
- **آزمایش TBT و نتیجهٔ منفی:** ساخت نقشهٔ LiquidGlass به `requestIdleCallback` منتقل شد (کامیت `44cd0e5`)؛ اجرای `49077869700` بدتر شد (TBT=980ms، LCP=2.6s، score=75). تغییر برگشت داده شد تا وضعیت اندازه‌گیری‌شدهٔ بهتر (۲٫۲s / ۰٫۰) بماند. **نکتهٔ مهم:** TBT بین سه اجرا ۱۷۰ → ۴۱۰ → ۹۸۰ نوسان داشت، پس برای قضاوت TBT به اجرای تکرارشده یا چند اجرا نیاز است.
- **دو اجرای تکراری TBT روی همان کد (۲۰۲۶-۱۲-۱۳):** run `49080725636` (کامیت `ab1753e`) → **performance=98، LCP=0.8s، TBT=170ms، CLS=0.0، `PER-04 pass`**، overall 80.1 FINAL؛ run `49081494053` (کامیت `b737168`) → performance=73، LCP=2.8s، **TBT=1030ms**، CLS=0.0، `PER-04 fail`، overall 79.7 FINAL. هر دو اجرا `mode=authenticated`، `final_url=/member`، `seeded_session=true`؛ تنها تفاوت دو کامیت یک commit خالی و step موقت انتشار شاهد بود.
- **نتیجهٔ نوسان:** با کد یکسان، TBT اندازه‌گیری‌شده **۱۷۰ / ۴۱۰ / ۱۰۳۰ms** است (سه اجرا، میانه ۴۱۰). یعنی عدد TBT تا ~۶ برابر جابه‌جا می‌شود و گیت `PER-04` بر پایهٔ یک اجرای Lighthouse در ۲ از ۳ اجرا قرمز می‌شود. بهترین اجرا (TBT=170ms، score=98) نشان می‌دهد مسدودکنندهٔ پایدار در صفحهٔ عضو نمانده؛ ولی با n=3 نمی‌شود نویز runner و هزینهٔ واقعی دُم توزیع را از هم جدا کرد.
- **وضعیت workflow:** step موقت «TEMP publish evidence to ci-evidence branch» و `permissions: contents: write` برای خواندن همین دو نتیجهٔ TBT موقتاً برگردانده شدند (`ab1753e`) و بعد با revert (`996608d`) دوباره حذف شدند؛ `audit.yml` الان همان ۸ step قبلی را دارد.
- **تغییر گیت (۲۰۲۶-۱۲-۱۳، کامیت `561909a`):** `_run_lighthouse` حالا `lighthouse_runs` (پیش‌فرض ۳، در `tools/audit/audit.config.json`) اجرای Lighthouse روی `/member` می‌گیرد؛ پیش از هر اجرا نشست دوباره seed می‌شود (هر تب نشست را مصرف می‌کند) و اجراهایی که به `/member` نمی‌رسند یا گزارش نمی‌دهند دور ریخته می‌شوند. `_median_report` یک گزارش هم‌شکل Lighthouse با **میانهٔ** performance/LCP/TBT/CLS روی `lighthouse.json` می‌نویسد و اجراهای خام را در `mpRuns` نگه می‌دارد؛ `PER-04`/`PER-05` از همین فایل امتیاز می‌گیرند و در `detail` می‌نویسند «median of N runs» به‌همراه بازهٔ TBT. اگر هیچ اجرایی معتبر نباشد، همان گارد قبلی: `mode=rejected` و `not_run`.
- **نتیجهٔ ممیزی CI با گیت میانه (run `49085562925`، کامیت `561909a`، `final_url=/member`، overall 80.1 FINAL):** **`PER-04 pass`** با performance=98، LCP=2.1s، TBT=**109ms**، lighthouse=13.8.0 و **`PER-05 pass`** با CLS=0.0. سه اجرای خام: ۰٫۸۶/۴۹۱ms، ۰٫۹۸/۱۰۵ms، ۰٫۹۸/۱۰۹ms (`runs_scored=3` از `runs_planned=3`).
- **اقدام بعدی:** اجرای CI هنوز به‌خاطر گیت‌های غیر‌performance قرمز است: `QUA-02` (۳۵ تابع >۱۵ خط)، `QUA-03` (duplication)، `UX-04`. اگر میانهٔ TBT بعداً بالاتر از آستانه رفت، سراغ هزینهٔ دُم برو (اجرای اولیهٔ React + `backdrop-filter` چهار سطح شیشه).

## دور ۱۰ — فاز C

```text
SEC_GATED=978 · NEW_GATES=2 · GATE_COVERAGE=13/13 (پویا) · backend 0 failed
```

- P0 بسته شد: `gateIndexGate` فهرست دستی ندارد؛ گیت تازهٔ ثبت‌نشده قرمز می‌شود.
- `SEC-09`: ۹۷۸ سلول با HTTP واقعی؛ یک ناهم‌خوانی policy/کد پیدا و اصلاح شد.
- PRIV: ADR-008 `Proposed` ⇒ سیاست نساختیم، گیت دوطرفه ساختیم.
- شاهد: `evidence/2026-11-29/`.

## پایان استیج ۹ — دور ۹/۹

```text
NEW_GATES=11 · MUTATIONS_PROVEN=26 · STAFF_GATED=66 · TODO_DONE=7 · RELEASE=NO-GO
```

- فهرست دروازه‌ها: `docs/MuscleParadise/GATES-INDEX.md` (قفل‌شده با `gateIndexGate.test.tsx`).
- گزارش پایان: `docs/MuscleParadise/STAGE-9-RELEASE-REPORT.md`.
- باز: MEM-16 (policy آفلاین) · تأیید حضور مربی · roster نام‌دار · ADR-008 · audit `verify`.

## دور ۸/۹ — گیت کیبورد و RTL

```text
NEW_GATES=1 (A11Y_KEYBOARD_AND_RTL) · MUTATIONS_PROVEN=2 · DEVICE_REQUIRED: screen reader
```

- شاهد: `evidence/2026-11-27/{A11Y-KEYBOARD,ROUND-8}`.

## دور ۷/۹ — گیت منبع سروری عدد مالی

```text
NEW_GATES=1 (MONEY_SERVER_SOURCE) · MUTATIONS_PROVEN=2
```

- جمع دستی مبلغ ممنوع؛ نامعلوم «—»؛ سود فقط با `complete`.
- شاهد: `evidence/2026-11-27/{MONEY-SOURCE,ROUND-7}`.

## دور ۶/۹ — گیت حقیقت سرور در بازبینی برنامه

```text
NEW_GATES=1 (PROGRAM_REVIEW_SERVER_TRUTH) · MUTATIONS_PROVEN=2
```

- `window.prompt/confirm` ممنوع (گیت static روی کل `src/`)؛ متن نتیجه از سرور.
- شاهد: `evidence/2026-11-27/{PROGRAM-REVIEW,ROUND-6}`.

## دور ۵/۹ — گیت بررسی فیش

```text
NEW_GATES=1 (RECEIPT_REVIEW_CONTRACT) · MUTATIONS_PROVEN=2 · STAFF_GATED=66 · STAFF_PAGES=12
```

- `ReceiptQueue`: `verify` ممنوع، بازخوانی صف الزامی، دلیل رد ≥۳، نمایش وضعیت سرور.
- شاهد: `evidence/2026-11-27/{RECEIPT-REVIEW,ROUND-5}`.

## وضعیت جاری — دور ۴/۹: سه دروازهٔ تازه و رزرو کلاس (UTC 2026-11-28)

```text
MEMBER_ROUTES=11 · MEMBER_SCREENS=11 · STAFF_GATED=66 · STAFF_PAGES=12 · TODO_DONE=7 · OPEN_TESTIDS=0
NEW_GATES=3 · MUTATIONS_PROVEN=5 · TESTS_ADDED=9 · RELEASE=NO-GO
```

- چت (`CHAT_NO_OPTIMISTIC`): POST بدون بازخوانی GET ⇒ قرمز؛ متنِ سرور، نه متن کاربر.
- مالی (`PAYMENT_NO_APPROVE`): ادعای «پرداخت/رسید تأیید شد» و نوشتن بدون بازخوانی ⇒ قرمز.
- کلاس (`BOOKING_STATUS_FROM_SERVER`): وضعیت رزرو/لغو از پاسخ سرور؛ شمارش محلی ممنوع.
- گیت مالکیت حالا متدهای نوشتنی را هم می‌سنجد: ۶۶ مسیر (۲۳ GET + ۳۴ POST + ۴ PATCH + ۲ PUT + ۳ DELETE).
- جمع‌بندی: `evidence/2026-11-27/MEM-CLOSE/round-4.md`.

## وضعیت جاری — دور ۳/۹ فاز B: پروندهٔ عضو و کلاس/حضور (UTC 2026-11-28)

```text
MEMBER_ROUTES=11 · MEMBER_SCREENS=11 · STAFF_GATED=57 · STAFF_PAGES=12 · TODO_DONE=7 · OPEN_TESTIDS=0
STAFF-02=PARTIAL (detail/edit/limit/stale) · STAFF-04=PARTIAL (صفحهٔ classes) · NEW_GATES=5 · MUTATIONS_PROVEN=4
```

- «ذخیره شد» در UI فقط بعد از بازخوانی از سرور؛ مغایرت سرور نمایش داده می‌شود (گیت + جهش M10).
- صفحهٔ کلاس/حضور: اعداد از `GET /classes`، وضعیت ورود از `result` سرور؛ POST صفر و دکمهٔ «حاضر شد» صفر.
- گیت مالکیت اکنون نوشتن‌ها را هم می‌سنجد: ۳۴ مسیر POST با توکن member باید ۴۰۳ بدهند (STAFF_GATED=57).
- جمع‌بندی: `evidence/2026-11-27/MEM-CLOSE/round-3.md` · گیت‌ها: `evidence/2026-11-27/ROUND-3/gates.txt`.

## وضعیت جاری — دور ۲/۹ فاز B: SEC-01 و کارکنان (UTC 2026-11-28)

```text
MEMBER_ROUTES=11 · MEMBER_SCREENS=11 · STAFF_GATED=23 · TODO_DONE=7 · OPEN_TESTIDS=0
SEC-01_CONVERTIBLE=yes · STAFF-01(ب)=DONE (این بند) · STAFF-02=PARTIAL · STAFF-07/QF-03=PARTIAL (testidها بسته)
NEW_ENDPOINTS=0 · TESTS_ADDED=37 · MUTATIONS_PROVEN=7 · RELEASE=NO-GO
```

- ماتریس SEC-01 قابل تبدیل بود و همان ماتریس اجرایی شد؛ ماتریس دوم ساخته نشد.
- ۲۳ مسیر staff-only GET با توکن member واقعاً ۴۰۳ می‌گیرند (بدون ۲۰۰/۵۰۰)؛ گیت با افزودن مسیر بی‌قاعده قرمز می‌شود.
- جست‌وجوی اعضا از مرورگر به سرور منتقل شد (`q` در SQL با escape) — فیلتر روی ۲۰۰ ردیف اول دیگر گم نمی‌کند.
- `permission-user` و `permission-expiry` تست رفتاری گرفتند: `OPEN_TESTIDS: 2 → 0`.
- جمع‌بندی: `evidence/2026-11-27/MEM-CLOSE/round-2.md` · CI: `evidence/2026-11-27/ROUND-2/ci-proof.txt`.
- crosswalk یک‌بار در پایان دور روی `a52f2e7` بازتولید شد؛ digest gate پاس (۲ STALE تاریخی گزارش‌شده).

## وضعیت جاری — دور ۱/۹ فاز A: چت عضو و بستن MEM (UTC 2026-11-28)

```text
MEMBER_ROUTES=11 · MEMBER_SCREENS=11 · STAFF_GATED=5 · TODO_DONE=7
MEM-14/PWA-3D=PARTIAL/NOT_ACCEPTED · MEM-02/PWA-31=PARTIAL/NOT_ACCEPTED · MEM-16=BLOCKED
NEW_ENDPOINTS=0 · TESTS_ADDED=6 · MUTATIONS_PROVEN=5
RELEASE=NO-GO
```

- `MemberChat` روی `/member/chat`: گفتگوها و پیام‌ها از سرور، ارسال بدون افزودن خوش‌بینانه، «خوانده شد» با شمارش سرور، گفتگوی بسته غیرفعال، بدون ادعای realtime.
- MEM-02 بازبینی شد و گیتش با دو mutation (`unknown≠active`، `expired≠active`) اثبات شد.
- جدول بستن MEM: `evidence/2026-11-27/MEM-CLOSE/summary.md`.
- مسیرهای عضو: `home` · `today` · `progress` · `nutrition` · `classes` · `checkin` · `payments` · `inbox` · `chat` · `wallet` · `shop`.

## وضعیت جاری — MEM-15 اعلان‌ها و گیت STAFF-01 (UTC 2026-11-27)

```text
MEMBER_ROUTES=10 · MEMBER_SCREENS=10 · TODO_DONE=7 (بدون تیک)
MEM-15/PWA-3E=PARTIAL/NOT_ACCEPTED · STAFF-01/PWA-40=PARTIAL/NOT_ACCEPTED
CHECKIN_CONTRACT: replay=yes expiry=yes other-member=yes
NEW_ENDPOINTS=0 · TESTS_ADDED=10 · MUTATIONS_PROVEN=5
RELEASE=NO-GO
```

- `MemberInbox` روی `/member/inbox`: کانال `inapp` صریح، «خوانده شد» فقط پس از تأیید سرور و بازخوانی، صفر ارسال اعلان، ۴۰۳ fail-closed.
- `tests/staffRouteCompletenessGate.test.ts`: برای هر `PAGE_IDS` مسیر + رندر + تست اختصاصی؛ بدهی `members`/`analytics` در baseline ratchet ثبت شده.
- مسیرهای عضو: `home` · `today` · `progress` · `nutrition` · `classes` · `checkin` · `payments` · `inbox` · `wallet` · `shop`.
- شاهد: [`MEM-15`](../../evidence/2026-11-27/MEM-15/current-run.md) · [`STAFF-01`](../../evidence/2026-11-27/STAFF-01/current-run.md).

## وضعیت جاری — MEM-12 ارسال فیش کارت‌به‌کارت (UTC 2026-11-27)

```text
MEM-12/PWA-3B=PARTIAL/NOT_ACCEPTED · NEW_ENDPOINTS=0 · TESTS_ADDED=7 · MUTATIONS_PROVEN=3
TODO_DONE=7/104 (بدون تیک) · SLICES_LANDED=6
BLOCKED=تأیید فیش با مرجع بانکی مستقل و فعال‌سازی اشتراک
RELEASE=NO-GO
```

- `MemberPayments` روی `/member/payments`: فهرست `GET /payments` (دامنهٔ سرور)، ورودی فیش فقط برای `pending` کارت‌به‌کارت، پاسخ 202 ⇒ «در صف بازبینی» با کد پیگیری و مهلت.
- متن صریح: «آپلود فیش ≠ تأیید بانک … تا تأیید فرد مجاز اشتراک فعال نمی‌شود»؛ هیچ دکمهٔ تأیید/رد و هیچ مسیر مالی دیگری صدا زده نمی‌شود (تست ثبت درخواست‌ها).
- مسیرهای عضو اکنون: `home` · `today` · `progress` · `nutrition` · `classes` · `checkin` · `payments` · `wallet` · `shop`.
- شاهد: [`MEM-12`](../../evidence/2026-11-27/MEM-12/current-run.md).

## وضعیت جاری — MEM-10 حضور، MEM-11 کیف پول، MEM-13 فروشگاه (UTC 2026-11-27)

```text
MEM-10/PWA-39=PARTIAL/NOT_ACCEPTED
MEM-11/PWA-3A=PARTIAL/NOT_ACCEPTED
MEM-13/PWA-3C=PARTIAL/NOT_ACCEPTED
NEW_ENDPOINTS=0 · TESTS_ADDED=14 · MUTATIONS_PROVEN=6
TODO_DONE=7/104 (بدون تیک) · SLICES_LANDED=5
BLOCKED=تأیید حضور توسط مربی · تصمیم مالی
RELEASE=NO-GO
```

- **MEM-10:** `MemberCheckin` روی `/member/checkin`؛ توکن QR فقط در state، تاریخچه از `GET /membership/me/checkins`، بدون بازشناسی چهره، متن «تأیید نهایی توسط مربی/سیستم».
- **MEM-11:** `MemberWallet` روی `/member/wallet`؛ موجودی از سرور، اختلاف دفتر/کیف پول پنهان نمی‌شود، بدون صفحه‌بندی ساختگی.
- **MEM-13:** `MemberShop` روی `/member/shop`؛ فقط نمایش، هیچ درخواست سبد/پرداخت، موجودی صفر = «ناموجود».
- مسیرهای عضو اکنون: `home` · `today` · `progress` · `nutrition` · `classes` · `checkin` · `wallet` · `shop` (تغییر `navigation.ts` ⇒ بازتولید crosswalk).
- شاهد: [`MEM-10`](../../evidence/2026-11-27/MEM-10/current-run.md) · [`MEM-11`](../../evidence/2026-11-27/MEM-11/current-run.md) · [`MEM-13`](../../evidence/2026-11-27/MEM-13/current-run.md).

## وضعیت جاری — MEM-08 تغذیه و MEM-09 کلاس/رزرو (UTC 2026-11-27)

```text
BRANCH_VS_MAIN=ahead=18 behind=0 files=36 · main@7c4771f ancestor=yes · tree differs (expected)
MEM-08/PWA-37=PARTIAL/NOT_ACCEPTED
MEM-09/PWA-38=PARTIAL/NOT_ACCEPTED
NEW_ENDPOINTS=0
TESTS_ADDED=12 · MUTATIONS_PROVEN=6
RELEASE=NO-GO
```

- **MEM-08:** `MemberNutrition` روی `/member/nutrition`؛ سه تفکیک (برنامه / وعده / ثبت روزانه) و سه گیت: `meals: []`، `data_state=nothing_logged`، `target_source=none`. واحد و منبع روی صفحه.
- **MEM-09:** `MemberClasses` روی `/member/classes`؛ ظرفیت از سرور، بازخوانی اجباری پس از رزرو/لغو، پیام از `status` سرور (`confirmed`/`waitlisted`)، خطای `already_booked` دیده‌می‌شود.
- مسیرهای عضو اکنون: `home` · `today` · `progress` · `nutrition` · `classes` (تغییر `navigation.ts` ⇒ بازتولید crosswalk).
- شاهد: [`MEM-08`](../../evidence/2026-11-27/MEM-08/current-run.md) · [`MEM-09`](../../evidence/2026-11-27/MEM-09/current-run.md).

## وضعیت جاری — P0 گیت + گیت‌های Markdown روی PR + MEM-07 (UTC 2026-11-27)

```text
CURRENT_BRANCH=arena/3c08bfbd-mp
BRANCH_VS_MAIN=ahead=16 behind=0 · tree_differs=yes (19 files) · main@7c4771f ancestor=yes
DIGEST_GATE_BLIND_SPOT=fixed (۳ تست رگرسیون · 4/4 pass)
DOC_GATES_ON_PR=4 (trigger از ۷ مسیر PWA-00 به docs/MuscleParadise/**+evidence/**+.finn/**)
MEM-07/PWA-36=PARTIAL/NOT_ACCEPTED
MEM07_CONTRACT=unit=yes(ضمنی) · measured_at=yes · comparable=yes
MEM07_GATE=عدد پیشرفت فقط در trend_available؛ بقیه «قابل مقایسه نیست»
RELEASE=NO-GO
```

- **P0:** `inspect_stale()` حالت «digest خراب + فایل غایب» را pass می‌داد (`None == None`). دو بررسی `check()` اضافه شد و `scripts/tests/test_digest_gate.py` سه حالت خواسته‌شده + حالت ترکیبی را قفل می‌کند؛ با حذف دو خط، ۳ تست قرمز می‌شود.
- **اصلاح:** «درخت برابر main» با اعداد واقعی جایگزین شد (ahead=16، ۱۹ فایل، ancestor=yes). عبارت «diff خالی» دیگر استفاده نمی‌شود.
- **DOC gates:** گردش‌کار PWA-00 روی PR #32 صفر چک داشت؛ اکنون trigger و فیلتر linter هر دو دامنهٔ `docs/MuscleParadise/**`، `evidence/**`، `.finn/**` را می‌پوشانند.
- **MEM-07:** `MemberJp7Trend.tsx` روی `/member/progress`; هر عدد با واحد+تاریخ+منبع؛ `trend===null`/`stale` ⇒ هیچ عدد پیشرفتی؛ `body_fat_pct=null` ⇒ «قفل»؛ عکس بدن پیاده‌سازی نشد. ۷ تست تازه (کل vitest ۴۲۳ pass/۱۵ skip).
- شاهد: [`MEM-07 run`](../../evidence/2026-11-27/MEM-07/current-run.md) و [`regression-proof`](../../evidence/2026-11-27/GATE-P0/regression-proof.txt).

## وضعیت جاری — MEM-06 / PWA-35 گیت ایمنی در مسیر عضو (UTC 2026-11-27)

```text
CURRENT_BRANCH=arena/3c08bfbd-mp (base main@7c4771f)
MAIN_CI=7c4771f 9/9 pass (run 46074253433)
MEM-06/PWA-35=PARTIAL/NOT_ACCEPTED؛ BLOCKED نیست (داده موجود بود)
MEM06_SAFETY_STATES=blocked/needs_review/unknown/clear — چهار متن جدا در مسیر عضو
MEM06_GATE=safe_to_generate=false ⇒ دکمهٔ شروع غیرفعال + دلیل متنی؛ فهرست حرکات و فرم ثبت پنهان
EXECUTABLE_RULE=clear + safe_to_generate=true
NEW_ENDPOINT=no
STALE_HEX_REMAINING=0
FILE_REF_FIX=0 (در مخزن) — ارجاع‌های MEM-05 با grep -n بازتولید شدند
RELEASE=NO-GO
```

- **نقص بسته‌شده:** `MemberTodayProgram` قبلاً برای `blocked`/`needs_review`/`clear` یک پیام واحد داشت؛ یعنی برنامهٔ ناسازگار هم «قابل اجرا» ارائه می‌شد. `ProgramSafetyPanel` + `isExecutable()` اکنون چهار وضعیت را جدا می‌کند و اجرا را فقط با `clear + safe_to_generate=true` باز می‌کند.
- **تغییر رفتار آگاهانه:** برنامهٔ `approved` با پرچم `{}`/`unknown` دیگر فهرست حرکات و فرم ثبت را نشان نمی‌دهد (دلیل متنی دارد). این از معیار MEM-06 می‌آید و در شاهد MEM-06 توضیح داده شده.
- **تست‌ها:** `tests/safetyBadge.test.tsx` ۱۷ pass · `tests/memberTodayProgram.test.tsx` ۹ pass · `tests/setFeedback.test.tsx` ۴ pass · کل vitest ۴۱۶ pass/۱۵ skip · `pytest test_m56_safety_gate.py` ۸ pass · سه mutation قرمز شدند و فایل‌ها بایت‌به‌بایت بازگشتند.
- **باز:** reviewer مستقل ایمنی (`UNKNOWN`)، اجرای دستگاه/مرورگر، و این‌که مربی هنوز می‌تواند برنامهٔ `blocked` را `approved` کند (تصمیم محصول، خارج از این برش).
- شاهد: [`MEM-06 current run`](../../evidence/2026-11-27/MEM-06/current-run.md).

## وضعیت جاری — MEM-05 / PWA-34 ثبت بازخورد ست + تریاژ flake + گزارش STALE (UTC 2026-11-27)

```text
CURRENT_BRANCH=arena/3c08bfbd-mp
MEM-05/PWA-34=PARTIAL/NOT_ACCEPTED؛ BLOCKED نیست
MEM05_IDEMPOTENCY=set-feedback: no (کلید/نسخه ندارد؛ تکرار = ردیف تازه) · sync/set-feedback: yes (device_id:client_id + updated_at، LWW)
WRITE_PATH=فقط /programs/sync/set-feedback؛ مسیر بدون کلید صدا زده نمی‌شود
SERVER_TRUTH=پس از نوشتن، آمادگی/شمارش بازخورد از API دوباره خوانده می‌شود
TIMEOUT=abort ⇒ «ثبت نشد»؛ تلاش دوباره همان client_id/updated_at
CLIENT_JOB_FLAKY=yes — دو شکست تاریخی (e22d8db، 107968d-push)؛ اولین push پس از سخت‌سازی (6e69767) سبز شد؛ علت اثبات‌نشده
STALE_ARTIFACTS=بازرسی می‌شوند: dirty ⇒ خطا، کهنگی ⇒ گزارش `STALE <path> recorded/actual`
GITLEAKSIGNORE=۱۰ خط، ثابت؛ قالب تازه `sha256_b64:` جلوی صف بی‌پایان را می‌گیرد
CI_6E69767=سبز در هر دو سطح (PR ۱۲/۱۲ · run سطح push 46071739713 success؛ secret-scan ۱۷s با همان ۱۰ خط)
RELEASE=NO-GO
```

- **MEM-05:** پاسخ گیت با فایل/خط: `modules/programs/schemas.py:103-106` و `service.py:183-197` نشان می‌دهند `POST /programs/set-feedback` کلید/نسخه ندارد و هر ارسال را append می‌کند (آزمون: دو ارسال = ۲ ردیف). قرارداد idempotent از قبل موجود بود: `router.py:134-143` + `service.py:584-700` + ستون‌های `client_id`/`device_id`/`client_updated_at` (`db/models/programs.py:113-116`). پس mock ساخته نشد و از همان مسیر نوشتن استفاده شد.
- **UI:** فرم ست در `/member/today`، کنترل‌ها از antd (Q11 ratchet)، `device_id` پایدار در `localStorage`، کلید `client_id` در همهٔ تلاش‌ها ثابت، و بازخوانی از API پس از ثبت.
- **P1:** روی `107968d` دو run بود: `46055618838` (pull_request، success) و `46055611570` (push، **failure** در `Android debug compile`). لاگ job از API در دسترس نبود؛ job با کش Gradle، `--no-daemon` معادل (`org.gradle.daemon=false`)، heap کوچک‌تر و artifact «client-android-build-log» سخت‌سازی شد. `gh run list` باید همیشه در گزارش بیاید، نه فقط `gh pr checks`.
- **P2:** ادعای قبلی دربارهٔ «بستن ریشه با پیشوند `sha256:`» **نادرست بود** و در سند اصلاح شد؛ قالب جاری `sha256_b64:<44>` است. فایل‌های `*.STALE.json` حالا بازرسی و گزارش می‌شوند (dirty ⇒ خطا).
- شاهد: [`MEM-05 current run`](../../evidence/2026-11-27/MEM-05/current-run.md) و [`client-job-triage`](../../evidence/2026-11-27/CI-FLAKE/client-job-triage.txt). `MEM-01…05`، `INV-02/03`، `SEC-01` partial می‌مانند؛ `PWA-01=PROPOSED/NOT_RUN`؛ release=`NO-GO`.

## وضعیت جاری — MEM-04 / PWA-33 برنامهٔ امروز عضو (UTC 2026-11-27)

```text
CURRENT_BRANCH=arena/3c08bfbd-mp
MEM-04/PWA-33=PARTIAL/NOT_ACCEPTED؛ checkbox canonical باز
MEM04_ROUTE_ACCESS=member=yes — api/routes.json:3369-3385؛ modules/programs/router.py:31-37؛ app/security/ownership.py:23-29
SURFACE=/member/today → MemberTodayProgram روی GET /programs/member/{id} + /readiness
NUMBERS=هر عدد با برچسب «منبع: GET …»؛ engine_version تنها نسخه، approved_at تنها تاریخ، بدون محاسبهٔ کلاینت
EMPTY_STATE=بدون approved → پیام تهی؛ readiness=null → reason سرور؛ پاسخ غیرآرایه → fail-closed
ACCESS_TEST=۳ تست تازه: عضو A روی دادهٔ B در هر چهار مسیر ۴۰۳
LOCAL_GATES=Studio ۴ تست تازه/کل ۳۹۹ pass・۱۵ skip؛ tsc/eslint/build پاک؛ backend ۹ pass
CI=پاس روی tip 27ef138 (۱۲ check؛ شامل secret-scan و گیت digest)؛ REVIEWER/DEVICE=NOT_RUN؛ release=NO-GO
```

- endpoint فرضی ساخته نشد. `GET /api/v1/programs/member/{member_id}`، `/readiness`، `/volume` و `GET /api/v1/programs/{program_id}` از قبل در `api/routes.json` بودند و نقش `member` را مجاز می‌دانستند؛ مالکیت سطری در `app/security/ownership.py:23-29` اعمال می‌شود.
- UI فقط برنامهٔ `approved` را نشان می‌دهد؛ `draft`/`rejected` شمارش وضعیت‌اند، نه برنامه. هیچ KPI/کالری/۱RM/ادعای پزشکی ساخته نشد و هر عدد منبع مکتوب دارد.
- محدودیت‌های قرارداد صریح نوشته شدند: برنامه شمارهٔ نسخهٔ عددی و تاریخ شروع/پایان ندارد؛ `safety_flags="{}"` یعنی غربالگری انجام نشده.
- شاهد: [`MEM-04 current run`](../../evidence/2026-11-27/MEM-04/current-run.md) و [`route-access`](../../evidence/2026-11-27/MEM-04/route-access.txt). همچنان مرورگر/دستگاه واقعی، بازبینی انسانی و CI همین SHA اجرا نشده‌اند؛ `INV-02/03`، `SEC-01`، `MEM-01…04` partial می‌مانند و release=`NO-GO`.

## وضعیت جاری — MEM-03 / PWA-32 تغییر شماره، نشست دستگاه و پاسخ دیررس (UTC 2026-11-27)

```text
CURRENT_BRANCH=arena/3c08bfbd-mp
BRANCH_BASE=ebebef3ad153277f0223c2011efc4f9a9c855654 (main؛ PR #30 در 2026-11-27T16:49:20Z MERGE شد)
STATE_LAST_UPDATED=2026-11-27T17:10:00Z
EVIDENCE_DATE_DIRS=2026-11-23, 2026-11-27
NOTE: یادداشت‌های «PR #30 باز/مرج نشود» در بخش‌های پایین‌تر تاریخی‌اند؛ وضعیت فعلی MERGED است.
MEM-03/PWA-32=PARTIAL/NOT_ACCEPTED؛ checkbox canonical باز
MEMBER_SURFACE=تغییر شماره + نشست‌های دستگاه + logout-all در خانهٔ عضو (نه فقط shell کارکنان)
LATE_CONFIRM_GUARD=PASS محلی با تست واحد؛ نشست حساب دیگر پاک/revoke نمی‌شود
LIVE_PHONE_CHANGE=PASS محلی: ۱ فایل/۱ تست روی API واقعی + SQLite synthetic + DevSmsProvider
PUSHED=3170b6a80029102dafbc28128f2997ee0df5b3f7 روی arena/3c08bfbd-mp (commitهای قبلی: 7deb122، a5e4517، e22d8db)
CI_3170B6A=همان نتیجه: هفت job سبز، فقط secret-scan قرمز (run 46043582882)
CI_E22D8DB=هفت job سبز (studio، backend، docs، live-contract، e2e-api، client-flutter، client-pinned)؛ تنها secret-scan قرمز — همان شکست از قبل موجود روی main
CI_A5E4517=همان نتیجه روی SHA قبلی؛ client-pinned در تلاش اول e22d8db یک‌بار در step کامپایل اندروید شکست و با rerun سبز شد (ناپایدار، نه ناشی از این تغییر)
SECRET_SCAN=RED؛ رفع با دو مسیر مجاز انجام شد (بدون allowlist بر اساس rule/path): پیشوند `sha256:` در generator + ۵ خط fingerprint دقیق برای `ebebef3…` (۵ خط `6593cb4b…` از قبل بود)
CROSSWALK_DIGEST_GATE=افزوده شد و در job `docs` اجرا می‌شود؛ روی d71dbe0 قرمز بود (۲ artifact کهنه، ۲ منبع: `api.ts`، `navigation.ts`) و پس از بازتولید روی درخت تمیز در `9ea9a24` **PASS** (۲ artifact، همهٔ ۶ منبع برابر، `tracked_dirty=false`)
CROSSWALK_STALE=v1 artifactها با `git mv` به `*.STALE.{md,json}` تغییر نام دادند (محتوا دست‌نخورده)
FINISH_PHONE_CHANGE_TEST=PASS (۳ تست تازه در `tests/session.test.ts`؛ با mutation تأیید شد که جابه‌جایی revocation به بالای guard دو تست را قرمز می‌کند)
PR31=draft/open؛ merge ممنوع
REAL_SMS/DEVICE/BROWSER=اجرا نشده؛ release=NO-GO
```

- قرارداد backend از قبل کامل بود؛ endpoint فرضی ساخته نشد. شکاف واقعی سمت محصول بود: `MemberShell` هیچ ورودی تغییر شماره یا مدیریت نشست نداشت و `POST /auth/logout-all` مصرف‌کنندهٔ UI نداشت (در گیت api-coverage با TODO مستثنا بود). اکنون کارت `MemberSecurity` فهرست نشست‌های همان حساب را از `GET /auth/sessions` می‌خواند و «خروج از همهٔ دستگاه‌ها» فقط با تأیید ۲۰۰ سرور انجام‌شده اعلام می‌شود؛ در خطا نشست محلی حفظ و خطای قابل‌تلاش نشان داده می‌شود.
- ریسک پاسخ دیررس: `confirm` موفق که پس از ورود حساب دیگر در همان مرورگر برسد، پیش‌تر `signOut()` را روی نشست تازه اجرا می‌کرد و refresh token آن حساب را هم سمت سرور revoke می‌کرد. `PhoneChangeDialog` اکنون پیش از ارسال `confirm` یک `SessionGuard` (شناسهٔ حساب از `sub` توکن) می‌گیرد و `clearSessionForAccount` فقط در حالت `ended` دست به storage می‌زند؛ `different-account` و `signed-out` هیچ تغییری نمی‌دهند و ادعای خروج هم نمی‌کنند.
- شواهد آزمون محلی: Studio focused **۶ فایل/۴۲ pass**؛ full **۵۵ فایل pass، ۴ skip؛ ۳۹۲ pass، ۱۵ skip**؛ `tsc -b`/`eslint .`/`npm run build` پاس؛ backend مرتبط (`test_m82_phone_change`، `test_wp14_logout_all`، `test_phase4_identity_session`) **۱۸ pass/۱ warning**. قرارداد زندهٔ تازه `tests/liveContractPhoneChange.test.ts` روی Uvicorn محلی **۱/۱ pass**؛ DB مصنوعی شمارهٔ عوض‌شده، `auth_version=2` و دو refresh revoked را نشان داد. جزئیات و logهای خام: [`MEM-03 current run`](../../evidence/2026-11-27/MEM-03/current-run.md).
- CI: job «live-contract» اکنون `MP_ALLOW_DEV_OTP_ECHO=true` را فقط برای سرور synthetic همان job می‌دهد و یک step جدا برای phone-change/logout-all دارد (آخرین مصرف‌کنندهٔ حساب fixture، چون شماره‌اش را عوض می‌کند). این workflow هنوز اجرا نشده است.
- محدودیت‌ها: SMS/provider و دستگاه واقعی، مرورگر/صفحه‌خوان، بازبینی انسانی و CI این شاخه اجرا نشده‌اند؛ تست‌های UI با jsdom و `fetch` stub‌شده‌اند. داده‌های شمارهٔ قدیم/جدید در `phone_change_challenges` بدون مسیر retention پیدا شدند؛ این پرسش **policy حریم خصوصی** است و به‌عنوان نتیجهٔ compliance ثبت نمی‌شود.
- CI روی `e22d8db` (run `46041788457`) و `a5e4517` (run `46040528118`): هر هفت job سبز است، از جمله `live-contract` که step تازهٔ phone-change/logout-all را اجرا کرد؛ تنها `secret-scan` قرمز است و **همان job روی main (`ebebef3`, run `46036816362`) هم قرمز است**. پنج finding همه مقدار ۶۴-hex در نگاشت `source_digests` فایل‌های crosswalk JSON هستند (SHA-256 محتوای source، نه credential). راه‌حل — fingerprint دقیق در `.gitleaksignore`، allowlist باریک، یا تغییر شکل digest در generator — نیازمند تأیید مالک است و در این برش انجام نشد. یکی از تلاش‌ها روی e22d8db در step کامپایل اندروید شکست خورد و با `gh run rerun --failed` سبز شد (ناپایدار؛ همین کد ۲۰ دقیقه قبل سبز بود و لاگ job با EOF دانلود نشد). شاهد: [`pr-ci-a5e4517.txt`](../../evidence/2026-11-27/MEM-03/pr-ci-a5e4517.txt) و [`pr-ci-e22d8db.txt`](../../evidence/2026-11-27/MEM-03/pr-ci-e22d8db.txt). تصمیم retention نیز به‌صورت [ADR-008 (Proposed)](adr/008-phone-change-challenge-retention.md) ثبت شد و پیاده‌سازی نشد.
- **رفع همین دور (بدون راز در شاهد):** `.github/workflows/ci.yml` در job `secret-scan` حالا فقط `File`/`RuleID`/`Line`/`Commit`/`Fingerprint` را چاپ می‌کند و `/tmp/gitleaks-findings.json` را به‌عنوان artifact آپلود می‌کند؛ `.gitleaksignore` پنج خط دقیق برای `ebebef3…` گرفت و `scripts/test_retired_signing_scan.py` حالا هر دو مجموعه (`6593cb4b…` و `ebebef3…`) را assert می‌کند. اسکن واقعی gitleaks در sandbox اجرا نشد (دانلود release شکست می‌خورد)؛ آنچه اجرا شد assert‌های policy روی همان فایل است: [`gitleaks-policy-test.txt`](../../evidence/2026-11-27/MEM-03/gitleaks-policy-test.txt) و [`secret-scan-redacted.txt`](../../evidence/2026-11-27/MEM-03/secret-scan-redacted.txt).
- **گیت تازهٔ digest:** `scripts/verify_crosswalk_digests.py` روی artifact‌های `evidence/**/*-crosswalk.json` (به‌جز `*.STALE.json`) شرط می‌گذارد که `tracked_dirty` صریحاً `False` باشد و digest هر منبع با فایل فعلی بخواند. خروجی روی `d71dbe0`: ۶ خطا در ۲ artifact — همان دو منبع `api.ts`/`navigation.ts` (بزرگ‌تر از گزارش تک‌فایلی مالک) به‌علاوهٔ `tracked_dirty=true`: [`digest-gate-before.txt`](../../evidence/2026-11-27/MEM-03/digest-gate-before.txt). بازتولید روی درخت تمیز در commit بلافاصلهٔ بعد انجام شد (`9ea9a24`): هر دو artifact حالا `tracked_dirty=false` و digestهای `sha256:` دارند و gate پاس می‌شود؛ shاهد: [`digest-gate-after.txt`](../../evidence/2026-11-27/MEM-03/digest-gate-after.txt). نکتهٔ عملی: generator روی درخت tracked dirty با `exit 4` رد می‌کند، پس هر دو artifact روی یک درخت تمیز در `/tmp/cw/*` ساخته و سپس کپی شدند.
- **قاعدهٔ STATE (بدون استثنا):** هر artifact که digest/HEAD آن با HEAD جاری یکی نیست، یا روی درخت تمیز بازتولید می‌شود یا `STALE` در نامش می‌آید؛ تولید digest روی درخت dirty ممنوع است و generator در این حالت `exit 4` می‌دهد.
- بعدی: بازتولید crosswalk روی درخت تمیز و تأیید CI همان SHA، سپس ارزیابی MEM-04 فقط از کد و شاهد همان SHA. `MEM-01`، `MEM-02/PWA-30/31`، `INV-02/03` و `SEC-01` partial می‌مانند؛ `PWA-01=PROPOSED/NOT_RUN`؛ release=`NO-GO`.

## Snapshot پیشین — MEM-01 live member-account contract و identity-negative (UTC 2026-11-27)

```text
CURRENT_BRANCH=arena/5e0f64cf-mp
BASE_REMOTE_HEAD=9cdd96554108d8438fe906a82b233d68e21e0fd8
STATE_LAST_UPDATED=2026-11-27T15:41:18Z
EVIDENCE_DATE_DIRS=2026-11-23, 2026-11-27
NOTE: تاریخ مرجع 2026-11-23 تاریخ شروع برنامه است، نه تاریخ به‌روزرسانی STATE.
MEM-01=PARTIAL/NOT_ACCEPTED؛ checkbox canonical باز
LIVE_MEMBER=PASS محلی: ۴/۴؛ API زندهٔ محلی + SQLite synthetic؛ token چاپ/ذخیره نشد
IDENTITY_NEGATIVE=PASS: ۳/۳؛ User.id به‌جای Member.id و دسترسی به B هر دو رد شدند
TODAY_EMPTY_STATE_TEST=PASS: placeholder صادق/no-mock و AccessDenied برای نقش غیرعضو
PUSH/PR_CI=فقط نتیجهٔ متصل به SHA دقیق شاخه را معتبر بدان؛ گیت محلی جای CI ریموت نیست
PR #30=OPEN/DRAFT/unmerged؛ release=NO-GO
INDEX=۶۰ مسیر staged نامرتبط از قبل حفظ می‌شوند؛ receipt/untrackedها دست‌نخورده
NEXT=شروع بررسی scope کارت MEM-03؛ پیاده‌سازی OTP ادعا نشده
```

- `fetchMe` و `fetchMemberMemberships` در `src/lib/api.ts` از قبل وجود داشتند، پس API helper تغییر نکرد. workflow CI برای fixtureهای synthetic A/B و اجرای live suite با JWT عضو گسترش یافت. شواهد: [`live-contract-member.txt`](../../evidence/2026-11-27/MEM-01/live-contract-member.txt)، [`identity-negative.txt`](../../evidence/2026-11-27/MEM-01/identity-negative.txt).
- گیت‌های محلی: `npm run lint` پاس؛ `memberAccountPage.test.tsx` برابر ۶/۶؛ live client suite برابر ۴/۴ با Uvicorn + SQLite synthetic؛ backend `test_mem01_member_identity.py` برابر ۳/۳ (یک هشدار deprecation قدیمی Starlette/httpx)؛ Ruff/format و workflow YAML/shell syntax پاس. Docs gate **۳۸ Markdown/۶۱۱ لینک/۱۵ Mermaid**، project guide و interaction map **۳۲ سطح/۱۶۳ مسیر/صفر drift** و `git diff --check` پاس؛ push و PR CI این follow-up هنوز باید تأیید شوند.
- Today همچنان placeholder بدون API است و دادهٔ نمونه ندارد؛ test عدم نمایش mock و role denial را قفل می‌کند. مقصد پشتیبانی و endpoint معتبر برنامه در repo تنظیم نشده، پس support link و API error/retry هنوز پیاده‌سازی نشده‌اند و این مسیر accepted نیست.
- `MEM-01`, `PWA-30/31`, `INV-02/03`, `SEC-01` partial/not accepted می‌مانند؛ `PWA-01=PROPOSED/NOT_RUN`, release=`NO-GO`. PR #30 را merge نکن؛ بعد از اتمام این برش، scope ممیزی MEM-03 تغییر شماره/OTP را شروع کن.

## Snapshot قبلی — MEM-01 / برش حساب عضو (reference date: 2026-11-23 UTC; پیش از live-identity follow-up)

- **Branch/source:** فقط `arena/5e0f64cf-mp`. Source/test/live-contract اجرا روی baseline `5828c94c9d875fa5a4c58740611bf800324649f8` انجام شد؛ MEM-01 دقیقاً با allowlist ۴۰ فایلی commit شد: `a7aa5b715de3da021934152b75e17ef67f6f19a5`. Stage-slice helper و allowlists با `cdc989b198737e1d2235eaf570fb023e9306e264`؛ status update `e06a71659517f2ee222be674ab2be7a8fd368c9a`؛ map/diagnostics `1afab65839b325b6a2013443f4d211f899e58c87`؛ و final state record `7833508b2c8dde4d7cb3f86754af71aa6d47815c` push شدند. Remote API تأیید کرد که 7833508 branch head است؛ مسیر `evidence/2026-11-23/MEM-01` روی remote موجود است (۱۵ entry). ۶۰ staged path نامرتبط پس از commit باقی ماندند. هیچ receipt/private یا untracked نامرتبطی باز، copy، پاک یا stage نشده است.
- **Git status (مسیرها عمداً حذف):** MEM-01، helper و interaction-map/CI diagnostics با allowlist‌های دقیق commit/push شدند. اکنون فقط **۶۰ مسیر staged نامرتبط** از قبل باقی‌اند؛ از allowlistها چیزی staged نمانده (`INDEX_ALLOWLISTED_COUNT=0`), **۰ tracked unstaged path**, `PENDING_PUSH=no`. Untracked/receiptهای نامرتبط بررسی یا دست‌کاری نشده‌اند.
- **Mode investigation:** `scripts/crosswalk_v2.py` دارای shebang است اما repo و راهنمایش آن را با `python3` اجرا می‌کنند و هیچ مصرف مستقیم executable پیدا نشد؛ tracked baseline=`100644`. mode ناخواستهٔ `100755` بدون تغییر محتوای کد به `100644` برگشت داده شد و همان مسیر allowlist‌شده دوباره stage شد. `git diff --cached --summary` دیگر mode change نشان نمی‌دهد.
- **MEM-01/PWA-30:** همچنان `PARTIAL/NOT_ACCEPTED`; canonical checkbox باز. `/member` shell راست‌چین است، deep link/history و آزمون‌های OTP/session/logout و staff denial دارد. در این follow-up صفحهٔ خانه به `GET /members/me` واقعی در source وصل شده؛ پروفایل معتبر عضو را می‌خواند و سپس تاریخچه را با `Member.id` دریافتی از سرور درخواست می‌کند. `/member/today` هنوز placeholder صادقانه است؛ هیچ برنامه/تمرین ساختگی نشان داده نمی‌شود.
- **برش حساب / MEM-02 / PWA-31:** implementation و local tests برای profile + membership-history ثبت شده و `PARTIAL/NOT_ACCEPTED` است؛ canonical checkbox باز می‌ماند. UI role/ID را fail-closed می‌کند، loading/error/retry/empty و timezone را نشان می‌دهد؛ API server-side همچنان ownership را بررسی می‌کند. Studio component/App tests از stubbed fetch استفاده کردند؛ backend SQLite/TestClient آزمون جداگانهٔ synthetic است، نه اجرای زندهٔ UI→backend.
- **Tests/build:** focused Studio rerun **۵ فایل/۳۳ تست passed** (`evidence/2026-11-27/MEM-01/studio-focused-tests.txt`); backend TestClient ownership/whoami rerun **۹ passed، ۱ Starlette/httpx warning** (`backend-focused-tests.txt`). Existing live-contract test against local API + synthetic SQLite **۱ file / ۹ passed, 0 failed/skipped** (`live-contract.raw.txt`, exit code log). `scripts/test_stage_slice.py`: **5 passed**; `py_compile` and Ruff passed (`stage-slice-tests.txt`). Older full Studio result: **۵۴ فایل passed، ۲ skipped؛ ۳۷۹ passed، ۱۰ skipped**؛ Vite build/typecheck PASS، 4048 modules؛ selected ESLint/Ruff passed. JSDOM `getComputedStyle`, React `act`, Recharts and Starlette/httpx warnings remain in their respective runs; skips are not passes. Current provenance: [`2026-11-27 run`](../../evidence/2026-11-27/MEM-01/current-run.md).
- **Browser / acceptance limits:** `BROWSER_AVAILABLE=no — libnspr4.so/libnss3.so missing (apt/npm verified)`؛ در این follow-up مرورگر/device/headless اجرا نشد. جایگزین مورد توافق، live-contract موجود در CI علیه API محلی و backend TestClient است. Live-contract با SQLite/fixtures مصنوعی **۹/۹ پاس** شد، اما مسیر حساب جدید `/members/me` → `/members/{Member.id}/memberships` را مستقیماً از UI اجرا نمی‌کند؛ آزمون مالکیت backend همچنان TestClient/SQLite synthetic است. SMS/OTP واقعی، Android/OS/device، screen reader/manual review، reviewer و release gates اجرا نشده‌اند.
- **وضعیت‌های مستقل:** `INV-02/03=PARTIAL/NOT_ACCEPTED`, `SEC-01=PARTIAL/NOT_ACCEPTED`, `PWA-01=PROPOSED/NOT_RUN`, release=`NO-GO`. Canonical PWA-30/31 فقط `PARTIAL/NOT_ACCEPTED` هستند؛ checkboxها باز. آخرین pushed status commit=`7833508b2c8dde4d7cb3f86754af71aa6d47815c`; GitHub API آن را branch head تأیید کرد. Check run قبلی e06a716 ابتدا backend و docs را fail کرد؛ پس از map refresh، `gh pr checks 30 --watch --interval 10` روی 7833508 exit 0 داد و تمام jobهای اصلی/supplemental پاس شدند، از جمله backend/docs/live-contract/e2e-api. شواهد: [`e06 failure`](../../evidence/2026-11-27/MEM-01/pr30-checks-e06a716.txt) و [`7833508 PASS`](../../evidence/2026-11-27/MEM-01/pr30-checks-7833508.txt). CI log download برای failure قدیمی EOF داد؛ local map/backend reproductions پاس‌اند و جزئیات در evidence است. Docs gate پس از final evidence update برابر ۳۸ Markdown/۶۰۹ لینک/۱۵ Mermaid پاس است؛ `PENDING_PUSH=no`, index 60 مسیر نامرتبط دارد. PR #30 draft بماند و merge نشود. سپس طبق ترتیب `MEM-02…MEM-16` و `STAFF-01` ادامه بده، بدون تأیید روتین و بدون ادعای پذیرش.

## Snapshot تاریخی — continuation پذیرش SEC-01 / WEB / crosswalk

- **Branch/source:** فقط `arena/5e0f64cf-mp`. سر اجرای browser/tests، HEAD=`5828c94c9d875fa5a4c58740611bf800324649f8`; build و browser حقیقی headless بودند، ولی working tree حاوی تغییرهای crosswalk/test و untrackedهای قبلی بود. هیچ private receipt یا untracked قدیمی stage/overwrite نشود.
- **CODE_OR_TEST_CHANGED_THIS_CYCLE=yes; LOOP_STALLED=no.** تغییرها: `scripts/crosswalk_v2.py`, `scripts/test_crosswalk_v2.py`, `mp-app/backend/tests/integration/test_ownership.py`, `test_phase5_admin_permissions.py`, `test_qf10_period_report.py`. Ruff این فایل‌ها PASS؛ unit crosswalk `4 passed`; SEC slice `26 passed`; Studio Vitest full `362 passed / 10 skipped`, build PASS (Vite 5.4.21, 4046 modules). هشدارها/skips در گزارش‌ها هستند، pass تلقی نمی‌شوند.
- **WEB browser:** `BROWSER_AVAILABLE=yes` برای Chromium headless 153.0.8010.0 / Playwright Core 1.65.1؛ `WEB_CHECKED_BY_BROWSER=WEB-02…11`. هر شناسه فایل جداگانه دارد زیر `evidence/2026-11-27/WEB-xx/`. نتایج مهم: WEB-03/05 موبایل overflow 569px در viewport 390px؛ WEB-04 axe violations صفر ولی contrast با severity serious incomplete؛ WEB-09 cache هیچ `/api`/fixture خصوصی نداشت و logout توکن‌ها را پاک کرد؛ WEB-10 same-URL worker در waiting و update button، کلیک activate/reload را انجام داد؛ WEB-11 SPA fallback 200 بود اما API proxy با `ECONNREFUSED 127.0.0.1:8000` به `500 text/plain` رسید. Roll-up: `evidence/2026-11-27/WEB-browser-run-summary.md`; raw `browser-run.log` و `studio-build.txt`.
- **SEC-01:** synthetic fixtureها؛ exact A→B `403`, A→A `200`, anonymous حساس `401`, expired/revoked `finance.read` در `/finance/reports/period`=`403 permission_required`, grant فعال=`200`. فقط 26 تست focused، نه full suite یا matrix route×role کامل. `evidence/2026-11-27/SEC-01/current-run.md` و log خام `pytest-focused.txt`.
- **INV v2/v3 same Git HEAD:** v2 member `16 PARTIAL_REVIEW/1 GAP`, staff `12 PARTIAL_REVIEW`, 82 API call sites / 24 dynamic / 0 unmatched dynamic; page imports stats: member/staff/shared records `1/12/2`, edges `0/69/6`, ratios `0.0/5.75/3.0`. v3 member `13/4`, staff `11/1`; comparison in `evidence/2026-11-27/CROSSWALK-v2-v3-comparison.md`. `DYNAMIC_UNCOVERED` exercised by synthetic regression test, none found in scanned product paths.
- **Status/guardrails:** `PWA-01=PROPOSED/NOT_RUN`; SEC-01 and INV-02/03 partial/non-accepted; release=`NO-GO`; PR #30 must not merge. Commit/push for this current batch are still to be recorded; do not switch branch or merge. After this handoff, continue requested MEM-01…16 (then STAFF-01) without routine confirmation.

## Snapshot تاریخی — ادامهٔ پیشین PWA: crosswalk v2 و SEC-01

- **شاخه/remote:** شاخهٔ مجاز `arena/5e0f64cf-mp` فعال است؛ `origin/main=352781043ad2ba202d8b3b459df1ce7e3d914ef7`. merge عادی origin/main روی شاخه `Already up to date` بود و conflict نداشت. STATE checkpoint `f06f2a95305082e01e33b157396f0dfc0128613d` و evidence package `6593cb4bc7f42c9ada4ca7e499fe60124bf00703` روی همان شاخه push شدند. commit اصلاح CI=`3e49232d2118e8212a4d1ddea20fc982da5cd13a` نیز روی remote است؛ هیچ rebase، force-push یا branch switch انجام نشد. PR #30 draft باز است؛ CI نهاییِ همین SHA سبز است و ادغام نشده.
- **INV-02/03 v2:** `scripts/crosswalk_v2.py` از ref `arena/c1fb460b-chat2db` (source commit `155a18b8ff01578d957d9315f88afbf3a8950ef5`) روی target `f06f2a95305082e01e33b157396f0dfc0128613d` اجرا شد. member=`14 PARTIAL_REVIEW / 3 GAP`; staff=`12 PARTIAL_REVIEW / 0 GAP`, برابر شمارش مرجع. v1 byte-for-byte در `evidence/2026-11-27/INV-02-v1/` و `INV-03-v1/` نگه داشته شده است. v2 `${base}` analytics و alias `ALL_STAFF` را نشان می‌دهد، اما `dynamic_sites=0` و `DYNAMIC_UNCOVERED` صادر نشده؛ reviewها خطای detector و scope اسکنر TS را شفاف می‌کنند. rawهای generator دستی patch نشده‌اند.
- **محدودیت و پذیرش:** dynamic templates در `api.ts` هنوز ممکن است جا بیفتند؛ check-in واقعی در Flutter/Dart است و از اسکنر Studio خارج است. تفکیک call-site پنل کارکنان از مصرف عضو manual است. هر دو crosswalk `PARTIAL/NOT_ACCEPTED` می‌مانند؛ permission/ownership اثبات نشده؛ checkboxها باز و `PWA-01=PROPOSED/NOT_RUN` است.
- **SEC-01:** ماتریس static [`978` تصمیم](../../evidence/2026-11-27/SEC-01/rbac-matrix.txt) همهٔ `163` operation / `141` path در manifest را با هر شش نقش از `security.rbac.enforce` سنجید. سه TestClient integration test واقعی، عضو A→B را در members/assessments/payments/chat/checkin بررسی کرد: `3 passed / 0 failed`. کل `pytest -q` در backend روی همان `claimed_sha=tested_sha=f06f2a95305082e01e33b157396f0dfc0128613d` اجرا شد: `1336 passed, 2 skipped, 2 warnings`, exit `0`. ماتریس static، grant/anonymous/ownership یا پاسخ API روی همهٔ خانه‌ها را ثابت نمی‌کند؛ SEC-01 حداکثر `PARTIAL` و checkbox باز است.
- **گاردریل/اثر محصول:** هیچ tracked product source، role, grant, API, DB، Flutter/native workflow یا authorization policy محصول تغییر نکرد. تغییرات فقط به exceptionهای دقیق secret-scan برای پنج source digest تأییدشده، assertion تست آن‌ها، هم‌ترازسازی artifact مستنداتی PWA-00 و docs/evidence محدودند. untracked assets/receipts قدیمی دست‌نخورده و unstaged می‌مانند؛ PWA acceptance بالا نرفته و release=`NO-GO` است.
- **گیت مستندات و PR:** `python3 scripts/docs_gate.py` PASS شد: ۳۸ Markdown، ۶۰۶ لینک محلی و ۱۵ Mermaid. CI اولیهٔ PR #30 روی `6593cb4...` `10 pass/2 fail` بود؛ پنج Gitleaks match دقیقاً source SHA-256های JSON بودند (استثنای محدود + test assertion افزوده شد) و PWA-00 patch با دو backlink DOC-05 در source همگام شد. روی fix SHA=`3e49232d2118e8212a4d1ddea20fc982da5cd13a`, `gh pr checks 30` برابر `12 pass/0 fail/0 pending` است: `mp-ci` pull_request run `45998409658`، push run `45998396424`، `pwa00-doc-quality` run `45998409713`; هر دو step شکست‌خوردهٔ قبلی اکنون PASS هستند. خلاصه و حدود بررسی در `evidence/2026-11-27/SEC-01/pr-30-checks-review.md` و check log در `pr-30-checks-3e49232.txt`. PR هنوز draft/open و merged نشده. پس از CI مرور ترتیبی `WEB-01…WEB-11` انجام شد، اما همه فقط `PARTIAL/NOT_ACCEPTED` و checkboxها بازند: مرز runtime در `evidence/2026-11-27/WEB-01/`, route/deep link در `WEB-02/`, test-map و gapهای WEB-03…11 در `WEB-03-11/queue-review.md`. Electron/browser/Nginx واقعی، browser/OS/device و reviewer غایب `BLOCKED/NOT_RUN`؛ member shell placeholder، `PWA-01=PROPOSED/NOT_RUN`, release=`NO-GO` باقی می‌مانند.

## Snapshot پیشین — baseline اجرای مستنداتی PWA (مرجع: ۲۰۲۶-۱۱-۲۳؛ ثبت‌شده پیش از checkpoint `a3fbf01`)

- **شاخه و فایل‌های محلی — rebaseline ۲۰۲۶-۱۱-۲۳ UTC:** فقط روی `arena/5e0f64cf-mp`؛ `HEAD=e0ae95f48bf8451bd59b972a92c55fed404e6a92`, `origin/arena=3f26e1d6ea05920a23236b368abd4c4ee0580799`, `origin/main=352781043ad2ba202d8b3b459df1ce7e3d914ef7`. HEAD در remote نیست، ولی هر دو parent remote و tree آن با `origin/main` برابر است؛ ۲۴ tracked تغییر README/docs، index خالی، ۳۰۹ untracked پیش از snapshot تازه، صفر tracked product diff. شاهد aggregate پالایش‌شده: `evidence/2026-11-23/INV-01/current-snapshot.txt`; مسیرهای untracked/private/receipt عمداً افشا یا دست‌کاری نشدند. چرخهٔ STATE از صفر revalidation شد: `INV-01` snapshot تازه؛ `DOC-05` docs/Mermaid gates تازه؛ `DOC-06` tests/Ruff تازه؛ `INV-02/03` static reruns تازه. ردیف‌های crosswalk همچنان partial و non-accepted؛ بقیهٔ نتیجه‌های پیشین فقط history محلی‌اند تا gate خودشان دوباره اجرا شود.
- **DOC-05/06 — revalidation چرخهٔ صفر:** مرجع scope و checkboxها [tracker اجرایی](TODO-PWA-RELEASE-2026-11-23.fa.md)، [backlog canonical](TODO-2026-11-16.md#pwa-ui-ux-full-backlog-2026-11-23)، [ADR-007](adr/007-pwa-primary-release.md) و [دفتر اجرا](PWA-EXECUTION-STATE.md) است؛ checkboxها در این چرخه تغییر نکردند. آخرین DOC-05 rerun پس از ویرایش اسناد در 2026-11-27 UTC در `evidence/2026-11-23/DOC-05/docs-gates-reset-rerun.txt`: traceability ۲۴ سند، docs gate ۳۸ Markdown/۶۰۵ لینک/۱۵ Mermaid، guide/map/hygiene/diff PASS؛ Mermaid parser `11.17.2`، ۲۷/۲۷ PASS. DOC-06 در `evidence/2026-11-23/DOC-06/current-cycle-backend-revalidation.txt`: ۳۴ synthetic integration test PASS/۱ warning؛ Ruff check ۹ finding و exit=1، format PASS. هیچ policy یا approval حساس حل نشد؛ این شواهد acceptance/release محصول نیستند.
- **INV-01 و CI:** snapshot تازهٔ sanitized در `evidence/2026-11-23/INV-01/current-snapshot.txt`: ۲۴ tracked docs changes، index خالی، ۳۰۹ untracked پیش از self-record، product-source diff صفر. HEAD محلی در remote branch ref نیست، هر دو parent remote و tree عین `origin/main` است؛ هیچ branch/ref operation انجام نشد. `gh 2.23.0` `gh run list --commit` را نمی‌شناسد؛ فهرست ۱۰۰ run branch با filter دقیق `.headSha==e0ae95f…` خالی بود، workflow dispatch نشد. raw: `ci-current-sha-query.txt`; بعد از push روی SHA نهایی باید `gh pr checks`/`gh run list` تکرار شوند.
- **Baseline بیرونی/محصول:** PR #29 از قبل `MERGED` است؛ تکرار ادغام ممنوع. `PWA-04`, `PWA-11`, `PWA-17` همچنان `PARTIAL` و release `NO-GO`. در این چرخهٔ محلی روی `HEAD=e0ae95f…`، `mp-app/studio`: `npm ci`, lint, build PASS؛ Vitest **۵۲ فایل PASS/۲ SKIP؛ ۳۶۲ تست PASS/۱۰ SKIP**، warnings `act`/JSDOM/Recharts باقی‌اند؛ npm audit چهار advisory گزارش داد و fix اعمال نشد. Flutter/Dart، Playwright و browser binary نیست؛ browser/device، independent review، SMS واقعی، TLS/staging و artifact/container رسمی هنوز `NOT_RUN/BLOCKED`. tracker اکنون ۱۰۴ checkbox دارد: ۹۷ باز، ۷ checked.
- **وضعیت/ترتیب بعدی:** `INV-02` و `INV-03` از ابتدا در چرخهٔ صفر دوباره scan شدند؛ هر دو همچنان `PARTIAL / NOT_ACCEPTED`. v3 عضو همان ۱۷ directory/۶۰ literal API match را یافت؛ Studio build/lint/full Vitest PASS با skips/warnings ثبت‌شده، ولی `/member` placeholder است و Flutter/browser/reviewer gates بازند. Staff rerun: ۱۲ page، ۵۹ endpoint shape، ۳۱/۱۶۳ map، state field ندارد و `members`/`analytics` test ref ندارند. `PWA-01=PROPOSED/NOT_RUN`, checkboxes باز. `INV-04` یک برش ساختاری عضو (۲۱ ردیف statusدار)، `INV-05` یک slice Dashboard KPI/fallback (۱/۳ test PASS، warnings) و `INV-06` یک mapping actor/data/route با ۳۴ integration tests PASS/۲ warnings (rerun: 2026-11-27 UTC) در evidence ثبت کردند؛ هر سه کل کارت بازند. component بی‌شرط KPI را fetch می‌کند؛ اگر Dashboard برای coach/reception render شود، manifest route آنان را مجاز نمی‌داند و API باید fail-closed شود؛ page reachability و UI error از مسیر E2E تأیید نشده و policy/grant تغییر نکرد. گام مستقل بعدی `INV-07` ثبت command/tool/version/count/CI per-job روی SHA دقیق است؛ release `NO-GO`.

وضعیت محلی پالایش‌شدهٔ پس از این برش: `evidence/2026-11-23/INV-06/local-state-sanitized.txt` (مشاهدهٔ 2026-11-27 UTC): branch `arena/5e0f64cf-mp`, HEAD `e0ae95f48bf8451bd59b972a92c55fed404e6a92`, index=0 staged، ۲۴ tracked worktree changes، ۳۲۲ untracked path entries (۱۱۷ زیر `mp-app`; نام‌ها عمداً حذف و محتوایشان بررسی‌نشده)، tracked product-source diff=0. چون محتوای untrackedها معلوم نیست، این snapshot و تست‌ها اثبات candidate پاک یا source بی‌تغییر نیستند؛ stage/commit انجام نشد و HEAD عوض نشد. raw پالایش‌شده در `evidence/2026-11-23/<ID>/`; secret/PII/receipt وارد نشود.


## Snapshot آزمون محلی پیشین — PR #29 ادغام‌شده و smoke اجرایی Nginx (تاریخ مرجع: ۲۰۲۶-۱۱-۲۳)

- **PR #29:** https://github.com/yousefghorbanian98-create/MP/pull/29 — query زندهٔ GitHub وضعیت `MERGED`، head=`3f26e1d6ea05920a23236b368abd4c4ee0580799` و merge commit=`352781043ad2ba202d8b3b459df1ce7e3d914ef7` را برگرداند. هر ۸ check لازم در `mp-ci` run `45917926298` پاس‌اند؛ run `pwa00-doc-quality` با `45917926363` نیز موفق است (هر دو `headSha=3f26e1d6ea05920a23236b368abd4c4ee0580799`). ادغام تکراری انجام نده. GitHub زمان `mergedAt=2026-11-27T04:36:20Z` را گزارش می‌کند که از تاریخ مرجع این handoff (۲۰۲۶-۱۱-۲۳ UTC) جلوتر است؛ دو run CI نیز `createdAt=2026-11-27T00:38:45Z` دارند. ناسازگاری زمانی حل نشده؛ status و merge commit در پاسخ زنده صریح‌اند، اما تاریخ‌ها را با زمان مرجع جابه‌جا نکن.
- **شاخه و همگام‌سازی:** شاخهٔ فعال `arena/5e0f64cf-mp`، `origin/main=352781043ad2ba202d8b3b459df1ce7e3d914ef7` و `HEAD=e0ae95f48bf8451bd59b972a92c55fed404e6a92` است. `git merge --no-edit origin/main` عادی انجام شد؛ هنگام sync tree با `origin/main` برابر و tracked worktree پاک بود. اکنون سه سند handoff/TODO همین ارزیابی tracked-modified هستند؛ merge محلی push نشده. ۲۷۴ مسیر untracked پیشین، از جمله receiptها، دست‌نخورده‌اند؛ smoke script یک فایل untracked تازه افزوده و شمار فعلی ۲۷۵ است. هیچ stage/cleanup انجام نده.
- **Nginx runtime محلی:** سورس upstream Nginx `release-1.27.5` در commit `6ac8b69f06bc10d5503f636da888fa70095b151c` و zlib `v1.3.1` در commit `51b7f2abdade71cd9bb0e7a373ef2610ec6f9daf` فقط در `/tmp` دریافت و build شدند؛ پیکربندی build: `--with-http_realip_module --with-zlib=<pinned-zlib> --without-http_rewrite_module`, سپس `make -j2`; پس از آزمون scratch پاک شد. `scripts/verify_studio_nginx_runtime.py --nginx-bin <nginx-1.27.5>/objs/nginx` و `nginx -t` هر دو PASS. runtime واقعی روی template فعلی `mp-app/studio/nginx.conf` در دو حالت PASS شد: HTML fixture و `--static-root mp-app/studio/dist --mime-types <همان nginx-src>/conf/mime.types`. exact `/api` و `/api/*`، status/content-type و 404، direct `/staff/members` به shell build واقعی، سرو JS/CSS هش‌شده با MIME table upstream همان نسخه، مرز `/apix` و `/apiary`، POST، و trusted/untrusted `X-Forwarded-For` با backend ساختگی و peerهای loopback سنجیده شدند.
- **دامنهٔ شاهد:** این smoke یک باینری واقعی Nginx با server block برگرفته از config پروژه است؛ port، root، upstream و trusted peer در فایل موقت جایگزین شدند. در اجرای دوم، shell و assetهای واقعی `dist` سرو شدند، اما browser اجرا/refresh/hydration نشد. آن را معادل image رسمی `nginx:1.27-alpine`، Docker/container، upstream واقعی backend، TLS، staging یا device نخوان. CI هم برای فایل smoke جدید اجرا نشده است.
- **اعتبارسنجی محلی پس از sync:** Studio را تازه روی همین شاخه آزمودم: `npm test -- --reporter=dot` ⇒ ۵۲ فایل PASS، ۲ SKIP؛ ۳۶۲ تست PASS، ۱۰ SKIP؛ `npm run lint` PASS؛ `npm run build` (شامل `tsc -b`) PASS با ۴٬۰۴۶ ماژول. هشدارهای شناخته‌شدهٔ jsdom (`getComputedStyle(..., pseudoElt)`) و React `act(...)` دیده شدند؛ skip/warning PASS نیستند. از `mp-app/backend/` با Python 3.11 در venv موقت، `python -m pytest tests/regression/test_production_ops.py tests/integration/test_deploy_gate_branches.py -q` ⇒ ۵۱ PASS، یک Starlette/httpx deprecation warning؛ این آزمون YAML/Compose/trusted-proxy invariants را ایستا می‌سنجد، نه container runtime. `ruff check`, `ruff format --check` و `python3 -m py_compile` برای smoke script نیز PASS شدند. گیت اسناد: `docs_gate.py` با ۳۸ Markdown/۵۴۷ لینک محلی/۱۵ Mermaid، project-guide `--check`، interaction-map با ۳۱ سطح/۱۶۳ مسیر/رانش صفر و `git diff --check` PASS. همه local هستند؛ CI تازه‌ای برای script/docs حاضر اجرا نشده.
- **دامنهٔ source:** smoke Nginx و آزمون‌های Studio روی tree هم‌تراز با merge main بودند؛ در این مرحله هیچ فایل محصولی تغییر نکرد. خروجی build/`node_modules` ابزارهای محلی‌اند و release artifact یا پذیرش device محسوب نمی‌شوند.
- **مرز release:** `NO-GO` باقی است. `PWA-04` هنوز `PARTIAL` است (baseline CI/tree یکسان و Studio re-run ثبت شد، اما per-job inventory کامل نیست)؛ `PWA-17` هم `PARTIAL` می‌ماند تا image/container، backend/TLS/staging و browser reload/hydration روی build واقعی سنجیده شوند. browser/device acceptance، review مستقل، SMS واقعی، داده/secret production، deploy/rollback و سرویس واقعی انجام نشده‌اند؛ گیت‌های وابسته به owner، reviewer، دستگاه یا محیط واقعی باز می‌مانند.

## Snapshot پیشین — Motion crosswalk، baseline PWA و شواهد browser emulation

> این snapshot پیش از پیگیری محلی PWA ثبت شده است؛ branch/SHA و آزمون‌های آن به همان زمان محدودند و به وضعیت جاری بالای این handoff تعمیم داده نشوند. محتوای تاریخی Motion حفظ شده تا evidence قبلی از بین نرود.

- **شاخه/حدود:** `arena/5e0f64cf-mp`, `HEAD=d92817f4151ebbafb25425b7b28776a4cc1180dc`; worktree dirty، stage صفر. diffهای نامرتبط و receiptهای private دست‌نخورده‌اند. در این کار stage/commit/push/PR/merge/release/deploy انجام نشد.
- **تصمیم محصول ثبت‌شده، نه بازبینی دوباره:** OQ-01/ADR-007، PWA مشترک React برای عضو و کادر را baseline انتشار اول ثبت می‌کند؛ Flutter/Android حفظ می‌شوند. در این پیگیری OQ-01 دوباره بازبینی/تصویب نشد. این baseline خودش مجوز انتشار یا پذیرش محصول نیست. مرجع: [ADR-007](adr/007-pwa-primary-release.md)، [پرسش‌نامه](architecture/owner-decision-questionnaire-2026-11-23.fa.md)، [دفتر تصمیم](architecture/session-decisions-2026-11-23/DECISION-LOG.md)، [TODO و backlog کامل](TODO-2026-11-16.md#pwa-ui-ux-full-backlog-2026-11-23).
- **Canonical PWA baseline:** ۵۰ parent/شناسه و acceptance/dependencyها حفظ شده‌اند؛ وضعیت منبع ۴۹ `PROPOSED` و یک `BLOCKED` (`PWA-3F`) است و evidence منبع ۵۰ `NOT_RUN`. overlay محلی: `PWA-00 DONE` فقط ثبت تصمیم؛ `PWA-04 PARTIAL`؛ ۴۷ parent `PROPOSED/NOT_RUN`؛ `PWA-3F BLOCKED/NOT_RUN`. شمارش/status acceptance یا release gate ارتقا نیافته است.
- **Motion crosswalk + follow-up:** inventory و hashهای اولیه فقط به snapshot پیش از patch محدود معتبرند؛ [crosswalk](architecture/studio-motion-current-tree-static-crosswalk-2026-11-23.fa.md) baseline، delta، شواهد و manifest نهایی را جدا ثبت می‌کند. Runtime اصلی و lab مستقل VisualConcepts اکنون به `useMotionPreset` وصل‌اند؛ در lab، نشانگر `active-direction` هنگام reduced `layoutId` ندارد و spring با duration صفر خاموش می‌شود. Browser synthetic روی lab با Playwright/Chromium headless **۱۳/۱۳ assertion PASS** داد؛ سپس route اصلی Studio/CheckIn با fixture/token/API کاملاً ساختگی **۱۰/۱۰ assertion PASS** گرفت، شامل tab traversal، scan static/motion behavior، تغییر زندهٔ preference در دو جهت با حفظ focus/state/node و fallback با `matchMedia` غایب. [Screenshot reduced](../../artifacts/motion-availability-qa-2026-11-23/studio-checkin-reduced.png) پالایش‌شده است؛ هر دو اجرا preference را browser-emulated کردند، نه OS. [ماتریس دسترسی + Codespace/device handoff](architecture/motion-pwa-availability-matrix-2026-11-23.fa.md) فهرست کارهای همین sandbox را از review/device/OS/AT/CI/owner gates جدا می‌کند. `MK-PWA-01-FU-01`، `MK-PWA-02` و `O3-08` همچنان `PARTIAL` هستند؛ independent G9 review، OS/device واقعی، screen reader و پذیرش کامل routeهای محصول بازند.
- **CSS/reduced-motion:** `Skeleton` pulse، pulse سایدبار، CSS/Tailwind animations/transitions/scroll و active/group-hover scale guards زیر `prefers-reduced-motion` بررسی/اصلاح شدند؛ دو نمودار Recharts نیز سری/Tooltip animation را خاموش می‌کنند. CSS مستقل VisualConcepts delayها را صفر و hover transform جهت را خاموش می‌کند. Build استاندارد فقط `dist/index.html` می‌دهد؛ build ایزوله با همان Vite config و ورودی lab به temp خارج مخزن نیز موفق شد (۳۳۸۹ module). CSS bundle مستقل (۳۴٬۵۱۱ بایت) در چک ایستای رشته‌ای media query، delayها و hover override را داشت؛ جدا از آن، headless Chromium computed style و رفتار همان entrypoint lab را واقعاً آزمود. این evidence، OS/device QA یا آزمون routeهای اصلی product/PWA نیست.
- **Hashهای VisualConcepts lab/test پس از patch:** `VisualConcepts.tsx`=`e26bf943e62ba85bd727455c17ff1f65fef8832aae8390c10935a4d8dfa7ed6e`; `visual-concepts.css`=`b23f25acdc682728dba9adc6df04c94d67be7e9c52214132bdd1eed930a6863d`; `README.md`=`6d654f25b20ceb4263a4ba7aa7dcdd6bedd88ec6e348b710c0083642691f426b`; `tests/motion.test.tsx`=`3153333649368c7943a3a133fc771719827b33e3f5e5ceb1a74b66649d3992da`. فهرست کامل follow-up و fingerprint در [crosswalk](architecture/studio-motion-current-tree-static-crosswalk-2026-11-23.fa.md) است.
- **گیت‌های Studio:** آخرین targeted: `npm test -- --reporter=dot tests/motion.test.tsx tests/checkInPage.test.tsx` → ۲ فایل، ۳۴/۳۴ PASS؛ آخرین full `npm test -- --reporter=dot`: ۵۰ فایل PASS/۲ SKIP و ۳۴۵ PASS/۱۰ SKIP، صفر fail. `npm run lint` و `npm run build` exit 0؛ Vite 5.4.21/۴۰۴۵ module. JSDOM `getComputedStyle`, React `act(...)` و Recharts width/height صفر warnings باقی‌اند؛ skipها PASS نیستند. همه روی dirty worktree‌اند، نه CI یا SHA تمیز.
- **Chronology:** تاریخ مورد اعتماد Arena `2026-11-23 UTC` است؛ `date -u` پیشین sandbox `2026-11-26T07:48:04Z` داد و با مرجع ناسازگار بود. آخرین full test ساعت `10:13:52` را چاپ کرد اما تاریخ قابل‌اعتماد تازه ندارد؛ wall-clock اجرای ابزارها `CHRONOLOGY_UNKNOWN` بماند. discrepancy merge/package تاریخی نیز باز است.
- **گیت‌های باز:** CI تازه روی همان dirty source هنوز اجرا نشده؛ browser synthetic روی CheckIn فقط یک route/fixture است، نه E2E کامل member/staff. Browser/OS/device فیزیکی و screen reader، PWA install/service-worker/offline/update، API/security/privacy/finance/legal/medical independent review و release Go/No-Go بازند. هیچ‌کدام با lab/headless/browser-emulation/build/unit test بسته نمی‌شوند. فایل‌های receipt خصوصی باز/کپی/در docs درج نشوند.
- **Docs gate/diff و fingerprint:** `python3 scripts/docs_gate.py` روی workspace کامل: PASS، **۲۲ Markdown، ۳۱۵ لینک محلی، ۱۲ Mermaid**؛ روی PR tree شبیه‌سازی‌شده با crosswalk اصلاح‌شده: **۲۲/۲۹۷/۱۲**؛ `git diff --check` exit 0. Git fresh بعد از commit handoff: ۵۸ مسیر tracked تغییرکرده، ۲۶۰ untracked در `git status --porcelain=v1 -uall` (۷۰ receipt خصوصی، ۱۹۰ دیگر)، stage صفر؛ ۱۵۷ مورد زیر `artifacts/`. بخش عمدهٔ untracked artifact از reference/extraction قبلی است و در بستهٔ این کار نیست. Studio tracked-diff SHA-256=`bdedaf8b6ca38dd5a19846017ad2a49ce50f1d4b5c9b0d7874608e1a1aba2aab`؛ ۹ فایل untracked Studio، content-manifest SHA-256=`18665cb8b0f84ee570ff3040f89c073397a00245c90d7f705e96f69bb0f8f2fa`. شاهد کامل و دو فهرست دسترسی در [TODO](TODO-2026-11-16.md#motion-current-tree-static-scan-session) و [ماتریس handoff](architecture/motion-pwa-availability-matrix-2026-11-23.fa.md) هستند.
- **گام بعدی:** در [ماتریس handoff](architecture/motion-pwa-availability-matrix-2026-11-23.fa.md) فهرست Codespace را دنبال کن؛ Codespace/CI فقط پس از انتقال allowlist همان source و تأیید SHA می‌تواند همان tree را اجرا کند و روی branch remote فعلی، diff محلی حاضر نیست. reviewer مستقل/G9 و target browser/OS/device فیزیکی و screen reader باید جداگانه انجام شوند. screenshot synthetic CheckIn ثبت شده، اما multi-device visual QA و full-route E2E انجام نشده‌اند. statusها را `PARTIAL/UNKNOWN` نگه‌دار؛ هیچ baseline یا release gate با این evidence بسته نمی‌شود.

## سابقهٔ پیشین — تأیید merge و MK-PWA-01 (۲۰۲۶-۱۱-۲۳)

- **merge commitها:** GitHub PR [#25](https://github.com/yousefghorbanian98-create/MP/pull/25) `MERGED`؛ head=`b8db8f248606a7dbadd984e123f2d2d65a1d0e1e`، merge commit=`3a4f38ce84c9d5957ca5833b0ba597987159a190`، ref زندهٔ `main` همان merge commit است و والد دوم merge همان head branch است؛ ۱۳ check نمایش‌داده‌شده pass. اما worktree حاضر dirty و index خالی است؛ diff/untrackedهای محلی، از جمله همین دو کار Motion Kit، بخشی از PR نیستند. GitHub زمان merge را ۲۰۲۶-۱۱-۲۵ ثبت کرده (آینده نسبت به تاریخ نشست ۲۰۲۶-۱۱-۲۳)؛ hash/parentها merge را تأیید می‌کنند، ناسازگاری زمان را در گزارش حفظ کن.
- **MK-PWA-01 read-only** کامل شد؛ [گزارش crosswalk، line/hashها و GAP/UNKNOWNها](architecture/studio-motion-mk-pwa-01-inventory-2026-11-23.fa.md)، progress به‌صورت افزایشی در [TODO](TODO-2026-11-16.md) ثبت شد. `useReducedMotion() ?? false`، raw motion بیرون از helper، delayهای مستقیم و نبود guard در CSS/Tailwind یافته‌اند؛ form/focus/live toggle و browser/device behavior هنوز شاهد ندارند.
- **محدودیت/گیت:** هیچ source تغییر نکرد؛ `npm test`/lint/build/browser/device اجرا نشد. `python3 scripts/docs_gate.py` → **19 Markdown، 293 لینک محلی، 12 Mermaid**؛ `git diff --check` موفق. CI سبز PR برای commit mergeشده است، نه کدهای محلی dirty. Studio fingerprint شروع: tracked diff SHA-256 `42d72c9027decf4f0f54dafcddf14a48c79db5e24c98397b67e3b7f35c110866` و status-path SHA-256 `4034f6fefe037878839f2755c65d5a621cbffba78ad638716ba402f621f8e6d3`.
- **اقدام بعدی:** contract محدود MK-PWA-02 (پیشنهاد سقف ۲ فایل: `src/lib/motion.ts` + `tests/motion.test.tsx`, بدون dependency)؛ اجرای کد تا تأیید budget عددی، allowlist، گیت‌های FINN و contract همین parent متوقف است. CSS و component motion در loopهای مستقل؛ Android هنوز آینده است.
- در این بررسی fetch/merge/checkout، stage، commit، push و deploy انجام نشد؛ هیچ فایل قبلی reset/overwrite نشد.

## افزودهٔ ادامهٔ نشست — بررسی Motion Kit v1.1.0 (۲۰۲۶-۱۱-۲۳)

- **وضعیت شاخه:** `arena/5e0f64cf-mp`، HEAD هنگام این بررسی `b8db8f248606a7dbadd984e123f2d2d65a1d0e1e`. تغییرهای محصول، receiptهای خصوصی و اسناد untracked قبلی در worktree حفظ شده‌اند؛ تغییر تازه فقط مستندات/کپی inventory است.
- **ثبت این کار:** [یادداشت فارسی ردیابی‌پذیر Motion Kit](architecture/mp-ui-ux-motion-kit-v1.1.0-review.fa.md)، [inventory دارای اندازه/خط/hash](architecture/mp-ui-ux-motion-kit-v1.1.0-inventory.tsv)، و افزودهٔ `MK-*` در [TODO مرجع](TODO-2026-11-16.md#motion-kit-v110-2026-11-23). آرشیو و extraction در `artifacts/mp-ui-ux-motion-kit-v1.1.0/` است؛ ZIP pinned v1.1.0 با SHA-256=`df95d1ba35d9a6db493fb6335e247075d7df711533df7b617348fec369df546a`؛ ۶۰ عضو، ۵۸ فایل متنی با manifest، دو WOFF2. Hash یا self-report بسته، QA محصول نیست.
- **یافتهٔ مانع:** package شامل تاریخ‌های ۲۰۲۶-۱۱-۲۴ و ۲۰۲۶-۱۱-۲۵ است که از تاریخ جاری این ثبت جلوترند؛ source/clock باید از صادرکننده روشن شود. ادعاهای آزمون/review داخل ZIP اجرا یا مستقل تأیید نشدند. هیچ script اجرا نشد و کد/وابستگی/Flutter/PWA محصول تغییر نکرد.
- **دامنه/مجوز:** `MK-PWA-*` هنوز پیشنهادند؛ نخستین مسیر مجاز بعدی، فقط پس از بررسی owner و TODO/FINN جاری، inventory read-only در `MK-PWA-01` است. `MK-ANDROID-01` فقط آینده است؛ file/toolingهای غیرمحصولی Android backlog feature نیستند.
- **گیت‌ها/اقدام بعدی:** روی این تغییر مستنداتی `python3 scripts/docs_gate.py` → **19 Markdown، 291 پیوند محلی، 12 Mermaid**؛ `git diff --check` موفق. این‌ها فقط گیت‌های مستندات/diff‌اند، نه QA محصول. کار بعدی: مرور owner و در صورت اجازه فقط `MK-PWA-01` read-only؛ در این برش commit، push، merge و deploy انجام نشده‌اند. بخش snapshot قبلی زیر و تمام محتوای آن برای حفظ زمینه دست‌نخورده باقی مانده است.

## snapshot جاری — نشست ۲۰۲۶-۱۱-۲३

- **شاخه و پایه:** `arena/5e0f64cf-mp`؛ پس از fetch غیرمخرب، HEAD محلی با `origin/arena/5e0f64cf-mp` همگام شد (`941eac4`) و فقط plan در commit `bf7701f6a4925ac8691e8de7eaf2663ff2b260e6` commit/push شد. فقط همین شاخه push شد؛ deploy انجام نشده.
- **درخواست جاری:** تدوین برنامهٔ فارسی و نسخه‌دار برای تولید محصول تا آمادگی انتشار، همراه با برنامهٔ خودمختاری عامل AI و گیت‌های شواهد؛ فعلاً فقط plan کلان، نه ساختار ۱۳ لایه یا micro-loop اجرایی.
- **سند اصلی:** [برنامهٔ کلان تولید/AI تا آمادگی انتشار](architecture/ai-autonomous-production-plan-v1-2026-11-23.md)؛ [دانلود مستقیم از GitHub](https://raw.githubusercontent.com/yousefghorbanian98-create/MP/arena/5e0f64cf-mp/docs/MuscleParadise/architecture/ai-autonomous-production-plan-v1-2026-11-23.md). شامل baseline در برابر هدف، جریان‌ها و flagهای فعلی، فازهای G0–G10، OSSهای نامزد با مرز مجوز/هزینه، autonomy levels، ریسک/تصمیم‌های باز و Go/No-Go است. همهٔ checklistهای تأیید خالی‌اند.
- **تعارض‌های بازِ ثبت‌شده:** Android عضو + Studio وب در TODO در برابر PWA هدف در فلوچارت؛ سرور محلی باشگاه + HTTPS ingress در برابر سند قدیمی Full Cloud؛ کارت‌به‌کارت انسانی/فروشگاه نمایش‌محور در برابر اشارهٔ Zarinpal؛ نقش‌های جاری در برابر target سه‌گانه؛ SQLite در برابر PostgreSQL. plan تصمیم مالک را حدس نزده است.
- **تغییرهای این کار:** plan تنها فایل commit/push‌شده است. پیوندهای Architecture Atlas، `docs/README.md` و ثبت plan در `scripts/docs_gate.py` در worktree به‌روز شده‌اند ولی commit نشده‌اند. Handoff نیز برای وضعیت جاری به‌روز شده اما commit نشده. کد محصول، dependency، workflow، زیرساخت و داده در این درخواست تغییر نکردند.
- **حفظ workspace:** پیش از این کار تغییرهای متعدد و فایل‌های untracked در شاخه وجود داشت (از جمله تحلیل/اصلاحات کد قبلی و فایل‌های private receipt)؛ دست نخورده حفظ شده‌اند. plan وضعیت مواردی را که در گزارش تحلیل «اصلاح‌شده در worktree» هستند از پذیرفته‌شدن روی commit/CI جدا می‌کند.
- **شواهد محلی همین کار:** `python3 scripts/docs_gate.py` → **19 Markdown، 322 پیوند محلی، 15 بلوک Mermaid**؛ `git diff --check` موفق. تست محصول/backend، device/E2E، image/CI، build، staging یا production در این کار اجرا نشده‌اند؛ آمادگی انتشار نتیجه‌گیری نمی‌شود.
- **مجوز/کار بعدی:** منتظر بازبینی و تأیید/اصلاح مالک روی plan بمان. فقط اگر مالک تأیید کرد، نسخهٔ بعدی را جداگانه به ساختار ۱۳ لایه و micro-loopها تبدیل کن. نصب ابزار، ایجاد task graph، تغییر کد، استفاده از inference/API بیرونی، خرید، مهاجرت واقعی، push/merge یا deploy از تأیید plan به‌تنهایی مجاز نیست.

## snapshot تاریخی — نشست ۲۰۲۶-۱۱-۱۹

- **شاخه/SHA آغاز:** `arena/a72fbc61-mp` / `28eea71776793098c05c6d3100ab69bc543c98ba`؛ workspace در شروع clean و SHA برابر `origin/main` بود. remote branch مختص این نشست هنوز ایجاد نشده بود. PRهای #3/#4/#5 در GitHub ادغام شده‌اند؛ PR4 payment lookup/QR gate و PR5 README architecture SVG در source حاضرند.
- **CI baseline همان SHA:** [run 44541693998](https://github.com/yousefghorbanian98-create/MP/actions/runs/44541693998) سبز، ۸ job شامل backend, studio, client, client-pinned/Android debug, docs, live-contract, e2e-api و secret-scan.
- **آزمون محلی baseline:** Backend **948 passed / 2 skipped**, coverage **82.95%**؛ Studio **225 passed / 9 skipped** و build موفق؛ Ruff/format موفق. Bandit محلی ۴ هشدار heuristic کم‌اهمیت داد و exit 1؛ `npm audit` چهار advisory (۳ moderate/۱ high؛ fix پیشنهادی major) دارد و خودکار اصلاح نشد. Flutter/Dart/Java/Android SDK/device در PATH نیستند؛ CI همان SHA Flutter و Android debug را سنجیده است.
- **ابزار:** REA `6.9.0` واقعاً با Node portable `24.22.3` اجرا شد: OpenAPI محلی ۱۳۷ operation و تحلیل static نُه فایل Studio؛ تحلیل جزئی است. `rea doctor` unhealthy است (engine/provider و skill identity). ECC pinned SHA `d2ef2680594f9a17526a6e1a2e18b3d242c5d17b` آماده است، ولی این میزبان subagent/child واقعی ندارد؛ QA مستقل انجام نشده. RepoWise برای inventory اولیه لازم نبود و نصب نشد؛ کد به مدل بیرونی ارسال نشد.
- **برش جاری:** QF-00 ادامه دارد؛ `mp-app/backend/scripts/export_routes.py` و `api/routes.json` علاوه بر ۱۲۱ مسیر/۱۳۷ operation، اکنون برای هر operation فیلدهای `guards` و `roles` (مجوز مؤثر `security.rbac.enforce`) را ثبت می‌کنند و `tests/integration/test_routes_access_matrix.py` تازگی آن را می‌سنجد: ۱۲۸ operation با guard، ۹ مسیر عمومی مستند. full Backend **955 passed / 2 skipped**, coverage **82.62%**, Ruff/format، route-guard و Studio API-coverage **4 passed** سبزند.
- **دو شکاف مالکیتی که همین inventory پیدا کرد و رفع شد:** هر عضو می‌توانست پرداخت عضو دیگر را در درگاه آغاز کند (`POST /payments/{id}/start` بدون سنجش مالکیت) و صورتحساب اشتراک عضو دیگر را بخواند (`GET /members/memberships/{id}/invoice` بدون `user`). هر دو با `ensure_record_scope`/`ensure_member_scope` بسته شدند؛ تست red→green در `tests/integration/test_qf00_ownership_gaps.py` (۵ تست) و ۴۴ تست پرداخت/درگاه سبز. جزئیات/حدود در [گزارش baseline QF-00](REPORT-QF-00-BASELINE-2026-11-19.md).
- **وضعیت:** همچنان `IN PROGRESS / GATE BLOCKED`: نگاشت سطح **interaction** (دکمه/فرم/منو → نقش/API/DB/test) و بازبینی نقش‌های کادر/admin کامل نیست و QA مستقل انجام نشده. QF-01 شروع نشده است.
- **CI checkpoint:** run نخست `44551275122` روی `6f236a8` به‌علت یک match redacted از metadata opaque REA fail کرد؛ فقط fingerprint دقیق commit/path/rule/line به `.gitleaksignore` اضافه شد، بدون استثنای rule/path/global یا rewrite تاریخچه. commit `259a621` در run `44553561916` با هر ۸ job سبز شد؛ checkpoint سندی `ae95830` نیز در run `44555108377` با هر ۸ job (از جمله full-history Gitleaks) پاس شد؛ checkpoint سندی `9fb1ea5` در run `44557157005` و برش کد `cbd161b` (ماتریس دسترسی + رفع F1/F2) در run `44562283502` نیز هر دو با هر ۸ job سبز شدند؛ checkpoint سندی `d8e8a9b` هم در run `44564422284` هر ۸ job را موفق کرد. هر commit بعدی تا بررسی run خودش تأییدنشده است. جزئیات در گزارش QF-00 است.
- **تصمیم‌های محصول ۲۰۲۶-۱۱-۱۹ (ثبت‌شده، بدون تغییر کد):** اپ عضو بیرون از باشگاه در دسترس است (سرور محلی + ورودی HTTPS ارزان). فروشگاه **نمایش‌محور** می‌شود: محصول/قیمت/موجودی قابل مشاهده، خرید حضوری؛ سبد و checkout در UI عضو غیرفعال و API fail-closed. کارت‌به‌کارت فقط در ساعات لایو بودن سرور؛ خارج از آن آیکون خاکستری و پیام «خارج از تایم کاری». گیت تازهٔ **Q11**: هیچ کنترل تعاملی UI از صفر کد نمی‌شود و همه از کتابخانهٔ رایگان OSS می‌آیند (نمونهٔ صریح: کلیدهای اعطای قابلیت به ادمین در QF-03/QF-04). جزئیات در [TODO بخش J](TODO-CLOUD-FINANCE-ACCESS.md) و [برنامهٔ QF](PLAN-FINN-ECC-MICROLOOPS-QA.md).
- **Q11 انجام‌شده (۲۰۲۶-۱۱-۱۹):** `antd@5.29.3` + `@ant-design/cssinjs@1.24.0` + `@ant-design/icons@5.6.1` + `react-multi-date-picker@4.5.2` نصب شدند (همه MIT، بدون تلمتری). ریشهٔ Studio با `StyleProvider layer` و `ConfigProvider direction="rtl" locale={faIR}` بسته شد؛ ۸ `<select>`، ۳ دیالوگ دست‌ساز و ۲ `<input type="date">` به کامپوننت کتابخانه مهاجرت کردند و شمارش دست‌ساز در `src/` به صفر رسید (بودجهٔ ratchet: `tests/uiControlBudget.json`). گیت `tests/uiLibraryGate.test.ts` و شاهد جلالی `tests/jalaliDate.test.tsx` اضافه شدند؛ ۲۳۴ تست سبز. جدول کامل انتخاب/رد: [UI-CONTROLS-Q11](UI-CONTROLS-Q11.md). کامیت‌ها: `781219a` و `19fd9e6`؛ CI اجرای `44600653345` ۸/۸ سبز.
- **بررسی ابزار (۲۰۲۶-۱۱-۱۹):** چهار مخزن ارسالی مالک بررسی و رد شد (به‌جز یک فهرست CC0 به‌عنوان مرجع خواندنی). نتیجه، دلیل و سه الگوی بر‌داشتنی: [AGENT-TOOLING-REVIEWS](AGENT-TOOLING-REVIEWS.md). هیچ dependency تازه‌ای وارد نشد. مخزن `davidondrej/cloudroom` (Apache-2.0) بعداً فرستاده شد: به‌عنوان پلتفرم رد شد، ولی دو مهارتش به گیت پروژه تبدیل شد — **۲.۲ ریسک‌چک پرداخت/قیمت** و **فهرست تصمیم‌های کم‌اطمینان در پایان هر حلقه**.
- **تلهٔ HEAD قدیمی (۲۰۲۶-۱۱-۱۹):** اگر checkout محلی روی commit قدیمی‌تر از شاخهٔ دوردست باشد، کارِ از قبل commit‌شده به‌شکل تغییر commit‌نشده دیده می‌شود — مثلاً ۹۳۱ فایل `.claude` حذف‌شده در `184ed41` و رفع مالکیت پرداخت در `cbd161b` روی HEAD قدیمی «dirty» نشان داده شدند. پیش از هر `git checkout --`/`restore`/`clean`، اول `git rev-parse HEAD refs/remotes/origin/<branch>` را مقایسه کن و فقط اگر HEAD با دوردست یکی بود، دورریختن معنا دارد؛ در غیر این صورت بازگردانی، کار جدیدتر را برمی‌گرداند و حذف‌های عمدی را زنده می‌کند.
- **نقشهٔ کار پیش‌رو (۲۰۲۶-۱۱-۱۹):** ترتیب نهایی فازها، فایل‌های هر فاز، معیار پذیرش، و این‌که هر ایستگاه میکرو‌لوپ با چه کتابخانه/ابزاری حمل می‌شود در [ROADMAP-NEXT-2026-11-19](ROADMAP-NEXT-2026-11-19.md). دو تصمیم تازهٔ مالک در آن ثبت شده: ترتیب اجرا (فرم فروشگاه → گیت QF-00 → فروشگاه نمایش‌محور → هویت → مجوز → پول) و **حذف کامل درگاه پرداخت اینترنتی** از UI و API با حفظ دادهٔ تاریخی.
- **repo wise / diagram / agent memory (۲۰۲۶-۱۱-۱۹):** `repowise 0.61.0` نصب و اجرا شد (AGPL، فقط ابزار توسعه، تلمتری خاموش با `DO_NOT_TRACK=1`، ایندکس ۵۷MB در `.repowise/` و gitignore). مدل معماری ۵۸۳ خطی در `architecture/repowise-model-2026-11-19.dsl` و چهار دیاگرام لایه/مرحله/پول/توپولوژی در [ARCHITECTURE-LAYERS-AND-STAGES](ARCHITECTURE-LAYERS-AND-STAGES.md). حافظهٔ عامل از نوع Markdown با `tigerless-labs/agent-memory` ممکن نشد (`requires-python >=3.12`، محیط ۳.۱۱.۲) و به‌جای آن ذخیره‌گاه تصمیم محلی repowise + اسناد Git استفاده می‌شود. گیت تازهٔ `scripts/repo_hygiene_gate.py` در CI اجرا می‌شود تا ایندکس/`.claude/`/hook خودکار برنگردد. گیت مستندات از ۱۳ به ۱۷ فایل و ۱۳ بلوک Mermaid رسید.
- **اقدام بعدی دقیق (فاز ۰ نقشه):** ۱۹ ورودی خام فرم `Shop.tsx` را به `Form`/`InputNumber` antd ببر و همان loop `shopPage` را با تست قرمز-اول همراه کن؛ سپس نگاشت سطح interaction را شروع کن — برای هر صفحهٔ Studio و مسیر Flutter، فهرست دکمه/فرم/menu را با role، فراخوانی API (از `api/routes.json`)، جدول DB و test موجود تطبیق بده؛ هر action بدون API/test را gap ثبت کن. سپس نقش‌های coach/reception/admin را در همان قالب بازبینی کن. QA مستقل و checkpoint جدید پس از آن. بدون حل گیت QF-00، QF-01 شروع نشود.

## System Atlas — snapshot جدید

- برای README یک نمودار معماری SVG اختصاصی و قابل‌ویرایش و [گراف متنی همراه و شواهد](architecture/system-atlas.md) اضافه شد. این نقشه مفهومی است؛ مسیرهای ناقص/مشروط و نیازمند بررسی با خط‌چین نشان داده شده‌اند و اثبات E2E یا release نیستند.
- شاخهٔ `arena/89881eb8-mp` ابتدا از `5482930587ce18e14f136d78296542a2de5af091` ساخته شد؛ سپس با حفظ تغییرات، `main` روی `a28404194c408e55ecf8a51ea806c0ef91f58c27` در شاخهٔ جاری ادغام شد. PR شمارهٔ ۴ شامل اصلاحات R1/R2 پیش‌تر در همین main ادغام شده بود؛ وضعیت Git و CI نسخهٔ فعلی را جداگانه بررسی کنید.
- فایل‌ها: `README.md`، `docs/MuscleParadise/assets/system-architecture.svg`، `docs/MuscleParadise/architecture/system-atlas.md`، `docs/MuscleParadise/architecture/README.md` و `scripts/docs_gate.py`. تصویر SVG دست‌ساخته است، نه خروجی D2؛ Mermaid همراه برای review نگهداری می‌شود. تصویر در اندازهٔ اصلی و عرض ۷۲۰px محلی render و بصری بررسی شد و Mermaid 11.12.2 بلوک‌های مربوط را parse کرد؛ نمایش در GitHub و موبایل باید جداگانه بررسی شود.

## پیگیری دو یافتهٔ بازبینی — snapshot پیشین

- PR شمارهٔ ۳ با تأیید مالک در `main` روی merge commit `a238fd1dbc672bdcb8fb355e7d9f94aeaea93eb1` ادغام شد. شاخهٔ پیگیری این نشست `arena/95706efd-mp` از همان main به‌صورت fast-forward به‌روز شد؛ برای SHA فعلی و نتیجهٔ CI این پیگیری وضعیت Git/PR را دوباره بخوانید.
- R1: تغییر شناسه یا شروع lookup در `PaymentPanel`، انتخاب و رسید قبلی را پاک می‌کند؛ ورودی هنگام درخواست قفل و فراخوانی هم‌زمان در UI با guard همگام رد می‌شود. تست‌های widget برای جستجوی ناموفق/نامعتبر، شبکه، HTTP، بازیابی و درخواست معلق افزوده شدند؛ با fixture و نه بانک واقعی.
- R2: در `format-qr` اجرای widget test پیش از commit/push است؛ SHA-256 فایل‌های فرمت‌شده بعد از تست تطبیق داده می‌شود و blobهای staged با فایل‌های آزموده تطبیق می‌شوند. تست خودکار synthetic workflow، مسیر موفق و خطای تست و تغییر فایل/مرحله‌بندی را می‌سنجد؛ در زمان نگارش این snapshot، workflow واقعی dispatch نشده است.
- CI پیگیری روی `ccb771422e0dc198f8cebe4d96742e0ef8248163` در [run 44533091544](https://github.com/yousefghorbanian98-create/MP/actions/runs/44533091544) در lint backend متوقف شد؛ فرمت تست جدید محلی با `ruff format` اصلاح و `ruff check .`, `ruff format --check .` و پنج تست synthetic موفق شدند. نتیجهٔ CI commit بعدی را جداگانه روی همان SHA بررسی کنید.
- گراف Mermaid [جریان‌های بازبینی](architecture/pr-review-flows-2026-11-18.md) با رفع دو یافته به‌روز شد؛ گراف RepoWise قبلی یک snapshot تاریخی است و این تغییرات را index نکرده است. این کار به معنی تأیید کامل گردش مالی یا release نیست.

## بازبینی PR و گراف — snapshot تاریخی

- [بازبینی PR شمارهٔ ۳](REPORT-PR-3-REVIEW-2026-11-18.md) روی `da73f2e81bd9e70b9ed395407481fe133a4ca731` در برابر `main`: یافتهٔ P2 در جستجوی پرداخت به‌صورت ایزوله با یک تست شکست‌خورده بازتولید شد؛ پس از lookup ناموفق دکمهٔ بازگشت پرداخت قبلی می‌ماند. workflow دستی فرمت QR نیز قبل از تست push می‌کند. PR باید تا رسیدگی به یافته‌ها draft بماند؛ هیچ کد محصولی در این بازبینی اصلاح نشد.
- [نمودار جریان‌های بازبینی](architecture/pr-review-flows-2026-11-18.md)، [گراف تازهٔ RepoWise](architecture/repowise-pr-review-2026-11-18.dsl) و [scope آن](architecture/repowise-pr-review-scope-2026-11-18.txt) ثبت شده‌اند. RepoWise روی ۵۷۶ blob انتخابی از commit بازبینی‌شده، با scan پاک و بدون مدل/هوک اجرا شد؛ index پس از ساخت گزارش یا commit بعدی دوباره refresh نشده است.
- CI قبلی [run 44511373788](https://github.com/yousefghorbanian98-create/MP/actions/runs/44511373788) برای همان `da73f2e...` هشت job موفق داشت؛ تست کشف R1 بخشی از آن CI نبود. در نشست بعدی status PR و CI همان HEAD را دوباره بخوان، R1/R2 را رسیدگی و سپس بازبینی کن. ادغام و انتشار محصول را یکی نگیر.

## انتقال و پیش‌نیازهای سازنده — snapshot قبلی

- ابتدا [پیش‌نیازها، نصب و محدودهٔ RepoWise](BUILDER-START-AND-REPOWISE.md)، سپس [هندآف تفصیلی](HANDOFF-PROJECT-2026-11-18.md)، [QF](PLAN-FINN-ECC-MICROLOOPS-QA.md)، [TODO](TODO-CLOUD-FINANCE-ACCESS.md) و [نقش‌ها](PROPOSAL-SUBAGENTS-AND-CHECKPOINTS.md) را بخوانید. وضعیت‌های پایین تاریخی‌اند و با `git status`، SHA و CI نشست تازه بررسی می‌شوند.
- شاخهٔ انتقال `arena/b0e55b62-mp`؛ CI آخرین SHA ثبت‌شده `dc572a7c2fbb7ab094297cfec4bd56accca6dc1b` در [run 44507836824](https://github.com/yousefghorbanian98-create/MP/actions/runs/44507836824) هر هشت job موفق؛ نتیجه را به SHA بعدی تعمیم ندهید. QF-00 و QA مستقل همچنان `BLOCKED/NOT RUN`؛ OVها اجرا نشده‌اند و release مجاز/اثبات‌شده نیست.
- RepoWise روی mirror انتخابی ۵۶۴ فایلی و بدون مدل، hook و editor اجرا شد؛ [محدوده](architecture/repowise-transfer-scope-2026-11-18.txt) و [گراف](architecture/repowise-transfer-2026-11-18.dsl) را ببینید. گراف کل repo یا index زنده نیست. raw M113 و تنظیمات محلی محرمانه منتشر نشده‌اند؛ خلاصهٔ پالایش‌شده جای متن خام را نمی‌گیرد. تست policy مستقل ۵۴ passed با یک هشدار تنظیمات بود، نه پذیرش گردش مالی.
- شاخهٔ پیش‌فرض GitHub `main` است؛ نمایش پیش‌فرض صفحهٔ اصلی تا بررسی و ادغام جداگانهٔ تغییرات در `main` به‌روز نمی‌شود. commit/push این انتقال فقط در شاخهٔ مجاز نشست انجام می‌شود و از روی این متن وضعیت فعلی PR را فرض نکنید.

## به‌روزرسانی تاریخی ۲۰۲۶-۱۱-۱۸ — checkpoint محدود کلید قدیمی

- SHA شاخهٔ `arena/b0e55b62-mp` روی GitHub و محلی `4571908c1fdc8dca6a2ba700f8f99f3b52329ab0` شد. پیش از merge غیرمخرب، ۲۵ مسیر remote دقیقاً و استثنای تأییدشدهٔ `.gitleaksignore` عمداً متفاوت بودند؛ merge با راهبرد `ours` تنها پس از اثبات این تطابق انجام شد. ۷۸ فایل dirty/untracked با هش قبل و بعد بررسی شدند و هیچ‌کدام تغییر نکردند. Git pull/reset/force-push یا overwrite فایل‌های محلی انجام نشد. این checkpoint فقط استثنای کلید و آثار لازم آن را منتشر کرد؛ اسناد، شواهد و کدهای محلی باقی‌مانده هنوز checkpoint نشده‌اند.
- CI run `44497749287` روی همان SHA پایان یافت و هر هشت job آن، از جمله secret-scan، تست استثنای دقیق، دو job Flutter/Android، backend، studio، live-contract، docs و e2e-api، موفق شدند. این موفقیت فقط برای همان SHA است، نه تغییرات محلی باقیمانده یا APK release امضاشده. Flutter/Dart محلی اجرا نشد. fingerprint کلید جدید و Actions secrets هنوز تأیید نشده‌اند. QF-00 آغاز نشده است.
- بازبینی تکمیلی هشدارهای M113: هر ۱۳۷ `operation_key` با تابع SHA-256 بر روی مسیر و method خود در REA تطبیق داده شد؛ هش علامت‌خوردهٔ Markdown نیز با SHA-256 فایل OpenAPI همان fixture برابر بود. این بررسی فقط دربارهٔ آن هشدارهاست، نه کل محتوای شواهد. فایل‌های اصلی به سبب تصمیم‌نگرفتن دربارهٔ انتشار امن هنوز محلی و دست‌نخورده‌اند؛ هیچ allowlist جدید برای آن‌ها اعمال نشده است.

## به‌روزرسانی جاری ۲۰۲۶-۱۱-۱۸ — بررسی کلید قدیمی Android

- [گزارش بررسی کلید قدیمی و استثنای محدود](REPORT-OLD-ANDROID-KEY-REVIEW-2026-11-18.md): keystore قدیمی و properties از commit تاریخی بدون احراز هویت قابل دریافت‌اند؛ بررسی metadata تأیید کرد PKCS12 با رمز همان فایل باز می‌شود، اما سوءاستفاده اثبات نشده است. مالک کنارگذاشتن کلید و استثنای دقیق دو یافته را پذیرفت؛ همان دو fingerprint در `.gitleaksignore` محلی افزوده شدند، بدون allowlist سراسری. regression واقعی Gitleaks با fixture ساختگی مثبت/منفی موفق شد و گام آن به workflow محلی اضافه شد؛ اسکن شاخهٔ remote و پنج tag با policy محلی صفر یافته داشت. GitHub و history تغییر نکرده‌اند؛ CI SHA جدید و اثرانگشت کلید جدید هنوز تأیید نشده‌اند. دسترسی Actions همچنان 403 است.

## به‌روزرسانی جاری ۲۰۲۶-۱۱-۱۸ — آماده‌سازی و مانع شروع

- [گزارش آماده‌سازی پیش از loop](REPORT-PRELOOP-READINESS-2026-11-18.md): نقش‌بندی برای آماده‌سازی پذیرفته و ECC انتخاب فعلی است؛ QF-00 و توسعه آغاز نشده‌اند. REA روی OpenAPI ساختگی موفق و doctor کلی ناموفق بود؛ ECC consult واقعی ولی زیراجنت، مدل/host و QA مستقل اثبات نشده‌اند. اصلاح غیرمخرب مقایسهٔ مجوز REA با تست‌های ساختگی انجام شد. checkpoint، تاریخچهٔ حساس، همگام‌سازی امن و یافته‌های اسکن نیازمند رسیدگی‌اند؛ هیچ commit یا push انجام نشد. آثار این نشست هنوز فقط در worktree هستند.

## به‌روزرسانی افزودهٔ ۲۰۲۶-۱۱-۱۸ — تقسیم وظایف و checkpoint هر loop

- [نقش‌ها و وظایف همهٔ ۳۳ میکرولوپ](PROPOSAL-SUBAGENTS-AND-CHECKPOINTS.md) برای آماده‌سازی با اختیار مالک پذیرفته شده‌اند؛ هیچ زیراجنت واقعی یا ساخت محصول در این گام اجرا نشده. ECC انتخاب فعلی نقش‌هاست؛ جایگزین بدون آزمایش واقعی تصویب نشده است.
- مالک خواست پایان **هر** میکرولوپ مستند شود و آثار لازم در GitHub ذخیره شوند؛ بند ۲.۱ [برنامهٔ QF](PLAN-FINN-ECC-MICROLOOPS-QA.md) checkpoint انتخابی، review، scan، commit/push فقط شاخهٔ فعلی، تأیید SHA و ثبت CI را الزام می‌کند. بدون checkpoint امن، شروع توسعهٔ حلقهٔ بعدی مسدود است. repo عمومی است؛ secret، دادهٔ شخصی، binary/cache و هر محتوای ناامن را نباید منتشر کرد.
- مانع شروع امن: HEAD محلی `5482930`، سر شاخهٔ GitHub `8e72de9` (۸ commit جلوتر) و آثار محلی dirty/untracked؛ ابتدا انتقال آثار و همگام‌سازی بدون pull/reset/force-push و بدون تغییر branch باید بررسی و حل شود. هیچ commit/push/merge در این گام انجام نشده؛ اسناد جدید فعلاً محلی‌اند. پیش از هر دستور شروع توسعه، میزبان/مدل واقعی، QA مستقل و checkpoint امن باید احراز شوند.

## به‌روزرسانی افزودهٔ ۲۰۲۶-۱۱-۱۸ — سنجش گزینه‌های رایگان ECC

- [گزارش ارزیابی](REPORT-FREE-ECC-ALTERNATIVES-2026-11-18.md) و [metadata سنجش](../../finn/reports/rea/free-ecc-alternatives-smoke-metadata.json): Superpowers v7.0.2 و Agency Agents pinned و OpenCode 1.19.6 موقتاً خارج پروژه آزمایش شدند. ۵ تست upstream از Superpowers و ۳ تست Agency موفق؛ با provider اسکریپت‌شدهٔ loopback، OpenCode واقعاً skill بارگذاری کرد و برای `API Tester` یک child session جدا ساخت و خروجی ساختگی گرفت. پاسخ‌های provider از پیش برنامه‌ریزی‌شده بودند، نه AI؛ کیفیت، خودمختاری، اجرای TDD و مقایسهٔ واقعی با ECC آزموده نشدند.
- Superpowers در دستورهای upstream، حذف کد پیش از تست، ایجاد branch/worktree و بعضی عملیات Git را مطرح می‌کند؛ محدودیت‌های کاربر و branch مقدم‌اند و این اقدامات خودکار مجاز نیستند. هیچ نصب یا جایگزینی در پروژه انجام نشد؛ REA در این ارزیابی اجرا نشد. گام بعدی مقایسهٔ A/B با مدل مجاز و fixture ساختگی در sandbox امن است؛ هیچ secret و کد پروژه ارسال نشود.

## به‌روزرسانی افزودهٔ ۲۰۲۶-۱۱-۱۸ — صفحهٔ مخزن و انتقال نشست

- [هندآف تفصیلی پروژه و راهنمای نشست جدید](HANDOFF-PROJECT-2026-11-18.md) و [نقشهٔ هدف ابری/مالی/دسترسی](architecture/cloud-finance-access.md) به همراه به‌روزرسانی README، docs hub، C4 و module map آماده شدند؛ این‌ها هدف را از رفتار اثبات‌شده جدا می‌کنند. `AGENTS.md` و `scripts/docs_gate.py` به مسیرهای جدید اشاره می‌کنند.
- در snapshot این کار، HEAD محلی `5482930` و سر شاخهٔ فعلی در GitHub `8e72de9` و ۸ commit جلوتر بود. fetch غیرمخرب و `git read-tree -n -m -u` فقط برای سنجش انجام شد؛ dry-run به علت تغییرات محلی ledger شکست. pull/reset/merge/push انجام نشد. اسناد جدید فعلاً در workspace هستند و برای clone تازه قابل اتکا نیستند؛ شرح راه امن و وضعیت دقیق در هندآف تفصیلی است.
- CI `44391354746` روی `8e72de9`: backend، studio، docs، live-contract، e2e-api و دو client job موفق؛ secret-scan شکست و run کلی ناموفق. `44391379581` برای Android release شکست. هیچ وضعیت CI را به فایل‌های محلی جدید تعمیم نده.
- اعتبارسنجی مستندات در این workspace: `python3 scripts/docs_gate.py` موفق، ۱۲ Markdown و ۱۷۹ لینک؛ `git diff --check` موفق؛ ۱۰ دیاگرام با parser واقعی Mermaid 11.12.2 در محیط موقت parse شدند. رندر واقعی GitHub و CI برای این نسخه اجرا نشده‌اند.
- Repowise binary و index در این sandbox غایب‌اند؛ wheel نسخهٔ 0.61.0 فقط موقتاً برای بررسی دانلود شد. `init --yes` می‌تواند hook/editor setup انجام دهد؛ هیچ نصب، init، refresh، اتصال MCP یا model call انجام نشد. محدودیت و گزینه‌های کم‌اثر برای بررسی بعدی در هندآف تفصیلی ثبت است.

## به‌روزرسانی افزودهٔ ۲۰۲۶-۱۱-۱۸ — تلاش واقعی و ایزولهٔ ECC

- [گزارش smoke test زیراجنت](REPORT-ECC-SUBAGENT-SMOKE.md): Claude Code نسخهٔ 2.1.328 در cwd/HOME موقت، بدون credential یا کد MP، نقش planner برگرفته از ECC را از `--agents` شناخت. بدون `--bare` با `--tools Task` ابزار `Task` نیز در init شناسایی شد؛ با این حال خطای احراز هویت exit 1 و `is_error:true` برگشت و هیچ tool-call یا child output رخ نداد. شواهد metadata در `finn/reports/rea/ecc-{isolated,task-only}-smoke-metadata.json`. این استفاده از پلاگین یا اجرای واقعی زیراجنت نیست.
- قدم بعدی اگر مالک بخواهد: میزبان پشتیبانی‌شده با ورود امن خارج از چت، یا ابزار delegation میزبان Arena؛ سپس تکرار smoke ساختگی با بودجه و مجوز روشن و ثبت parent/child. ارسال کد MP به سرویس مدل بدون اجازهٔ جدا ممنوع.

## به‌روزرسانی افزودهٔ ۲۰۲۶-۱۱-۱۸ — بررسی REA و مسیر زیراجنت ECC

- [گزارش REA/ECC](REPORT-REA-ECC-SUBAGENTS.md): REA واقعاً mirror پالایش‌شدهٔ ۱۵۰۰ فایل پروژه و ۲۵۷۰ فایل checkout ECC را inventory کرد (`partial`)؛ بررسی static سه فایل JS/TS در هر کدام نیز `partial` بود. [شاهد metadata پالایش‌شده](../../finn/reports/rea/project-ecc-orchestration-summary.json)؛ کل پروژه خط‌به‌خط یا امنیتی audit نشده است.
- CLI موقت Claude Code شواهد محلی را نشان داد: plugin `ecc@ecc` نسخهٔ 2.2.3، `enabled:true` و `projectEnabled:false`؛ auth همان CLI `loggedIn:false` و agent-session list برای cwd صفر است. این نتایج دربارهٔ نشست‌های قبلی یا کل حساب کاربر ادعا ندارند. ابزار delegation در رابط فعلی دیده نمی‌شود، هیچ مدل بیرونی یا زیراجنت فراخوانی نشده و هیچ credential خواسته نشده است.
- قدم بعدی در صورت ادامهٔ این موضوع: بررسی شاهد غیرمحرمانهٔ نشست قبلی، یا در میزبان واقعاً پشتیبانی‌شده پس از تأیید provider/هزینه و بدون ارسال کد، smoke test با parent/child tool-call. برای ارسال کد/داده به مدل بیرونی مجوز صریح جدا لازم است. هیچ نصب خودکار، bypass-permissions یا global allowlist انجام نشود.

## به‌روزرسانی افزودهٔ ۲۰۲۶-۱۱-۱۸ — طرح micro-loop و QA

- شاخهٔ فعال `arena/b0e55b62-mp` است؛ دستورهای شاخه/`reset` در متن تاریخی پایین برای این نشست مجاز نیستند. کاربر تنظیم چرخه‌های جداگانهٔ FINN/ECC با QA تکرارشونده در هر برش و ادامهٔ بدون نظارت روتین خواست؛ خروجی [طرح QF-00 تا QF-32](PLAN-FINN-ECC-MICROLOOPS-QA.md) است، نه اجرای توسعه. [تحقیق منشأ OSS](OSS-DEEP-RESEARCH-2026-11-18.md) و [TODO محصول](TODO-CLOUD-FINANCE-ACCESS.md) دامنه و نامزدها را مشخص می‌کنند؛ صف قدیمی و آثار قبلی حفظ شده‌اند.
- ECC `consult` واقعاً اجرا و پیشنهاد heuristic داد، اما هیچ subagent مستقل اجرا نشد؛ REA 6.9.0 برای skill سالم و environment کلی ناسالم گزارش شد. Flutter/Dart/Docker در PATH موجود نیستند؛ CI/دستگاه و همهٔ QAهای ساخت `NOT RUN` هستند. محصول، dependency، داده، deployment یا release تغییر نکرد.
- قدم بعدی: پس از دستور شروع توسعه با حفظ قید گزارش پیش از ساخت، از QF-00 و baseline غیرمخرب شروع و هر برش را همراه QA اختصاصی‌اش تمام کن؛ موانع واقعی را مستند و برش‌های مستقل را بدون سؤال روتین ادامه بده. push، استقرار، خرید، دادهٔ واقعی، انتشار و عملیات مخرب نیازمند مجوز جدا هستند.

## Snapshot فعلی

- **هدف پایدار کاربر:** توسعهٔ محصول با کمک AI، بدون بازخوانی بی‌هدف کل مخزن؛ معماری، تصمیم‌ها و قدم بعدی باید در فایل‌های Git-tracked قابل انتقال باشند.
- **کار این handoff:** راه‌اندازی ورودی ایجنت‌ها و نقشهٔ مستندات؛ مستندات C4، نقشهٔ ماژول‌ها و پنج ADR موجود را کشف و به آن‌ها پیوند بده، نه اینکه دوباره از حافظه بازنویسی شوند.
- **وضعیت این کار:** ساختار مرجع در `AGENTS.md` و `docs/README.md` اضافه شده؛ فهرست‌های معماری/ADR و همین handoff تکمیل شده‌اند. `AGENTS.md` اکنون صریحاً D-033 و مرز اجرای واقعی ECC/REA را می‌گوید. این کار تغییری در منطق runtime محصول ایجاد نمی‌کند.
- **صف محصول:** در snapshot فعلی TODO جاری خودش `docs/MuscleParadise/TODO-2026-11-16.md` را مرجع معرفی می‌کند و نقشه‌های جاری را در همان سند مشخص کرده است. پیش از ادامه، سربرگ آن و وجود TODO جدیدتر را بررسی کن؛ فقط loopی را ادامه بده که واقعاً در مرجع جاری فعال/مجاز است.
- **Repowise بعدی:** `DX-REP-01` در بخش P3 همان TODO ثبت شد؛ زمان مناسبش پیش از epic بزرگ چندنشستی یا انتقال به clone تازه است. فعلاً MCP برای Arena وصل نیست و در وضعیت بدون LLM/full-text بماند.
- **اسناد تاریخی:** `MASTER_MAP.md`, `FINN_LOOP.md`, `READY-TO-RESUME-2026-11-15.md` و گزارش‌های تاریخ‌دار به‌تنهایی صف جاری نیستند. محدودیت‌ها و وضعیت امنیت/انتشار را از TODO و سند امنیتی جاری بخوان؛ این فایل آن‌ها را کپی نمی‌کند.

## Repowise و قابلیت انتقال

- Repowise `0.61.0` در این workspace فقط در `venv/repowise` نصب شده و index محلی زیر `.repowise/` است؛ هر دو مسیر Git-ignored هستند. قاعدهٔ ignore برای `.repowise/` در `.gitignore` تغییر محلیِ موجود از مرحلهٔ setup است؛ آن را حذف نکن.
- index با حالت code-derived و بدون LLM ساخته شده بود: ۱٬۵۸۳ فایل پردازش، ۵۳۶ صفحه، full-text فعال و semantic خاموش؛ هزینهٔ مدل صفر بود.
- اتصال MCP برای Arena Agent Mode انجام نشده است؛ در clone/نشست دیگری وجود این index یا virtualenv را فرض نکن.
- حافظهٔ پایدار و قابل انتقال: این فایل برای اشارهٔ کوتاه، [AGENTS.md](../../AGENTS.md) برای پروتکل ایجنت، و مستندات محصول/معماری لینک‌شده از [docs hub](../README.md) هستند. Repowise فقط شتاب‌دهندهٔ اختیاری است.

## نتیجه و شواهد آخرین کار

- **کارهای نشست:** ورودی مشترک ایجنت‌ها و نقشهٔ معماری/تصمیم‌ها/حافظهٔ نشست ساخته شد؛ سپس `DX-REP-01` به P3 TODO افزوده شد تا تکمیل Repowise در زمان مناسب برنامه‌ریزی شود. C4 و ADRهای موجود دوباره‌نویسی نشدند.
- **مسیرهای تغییرکرده:** `AGENTS.md`, `README.md`, `docs/README.md`, `docs/MuscleParadise/SESSION_HANDOFF.md`, `docs/MuscleParadise/TODO-2026-11-16.md`, `docs/MuscleParadise/architecture/README.md`, `docs/MuscleParadise/adr/README.md`, `docs/MuscleParadise/adr/TEMPLATE.md`, `docs/MuscleParadise/assets/knowledge-atlas.svg`, `scripts/docs_gate.py`, `.github/workflows/ci.yml`.
- **پروتکل واقعی این مسیر:** نصب Repowise، hub/hand-off و DX-REP-01 را عامل اصلی Arena انجام داد؛ هیچ چرخهٔ کامل F.I.N.N، subagent از ECC یا اجرای REA در این کار انجام نشد. بررسی محیط نشان داد `claude`، `claude-code` و `rea` روی PATH نیستند و `.finn/ecc` و `~/toolchain/rea` هم حاضر نیستند. گیت محلی مستندات و بررسی دستی پیوندها اجرا شدند؛ این‌ها جای ECC/REA یا بازبینی مستقل را نمی‌گیرند.
- **اعتبارسنجی مستندات:** `python3 scripts/docs_gate.py` موفق شد: ۷ فایل Markdown، ۹۹ پیوند محلی، ۳ بلوک Mermaid، سرفصل‌های handoff، لینک‌های README و XML/SVG. پس از افزودن DX-REP-01، پیوندهای آن به hub/معماری/هندآف محلی بررسی شدند؛ `git diff --check` نیز موفق بود. job مستندات به CI اضافه شده ولی GitHub Actions در این نشست اجرا نشده؛ runtime/backend/frontend تست نشدند.
- **اثر محصول:** کد یا رفتار runtime تغییر نکرد؛ Repowise مجدداً اجرا نشد و هیچ مدل/embedding استفاده نشد.
- **حفظ workspace:** بستهٔ M63–M99 + M107/M108 روی `origin/arena/4f336f66-mp` است (تا `2ac6ecc`)؛ `evidence/` و گزارش‌های تاریخی `finn/reports/M0*` عمداً untracked ماندند و `.repowise/`/venv در ignore. پیش از ادامه، `git status` و head را با `gh run list --branch arena/4f336f66-mp --limit 1` تطبیق بده — اگر sandbox تازه‌ای checkout را به پایه برگردانده باشد، `git fetch` + `git reset --mixed <head>` کار می‌کند (بدون `--hard`؛ این دقیقاً همان چیزی است که یک بازسازی mid-session را بی‌ضرر کرد).

## اقدام بعدی

1. در نشست بعدی، ابتدا وضعیت Git و این handoff را بخوان؛ سپس `AGENTS.md` و [docs hub](../README.md).
2. **گیت‌های Client/Android را دستی اجرا نکن — `client-pinned` آن‌ها را می‌گیرد (M108).** جاب `client-pinned` در `ci.yml` روی Flutter پین‌شدهٔ devcontainer (پین از `.devcontainer/Dockerfile` پارس می‌شود؛ drift = fail) اجرا می‌کند: `dart format` **گیتِ کشنده** (از M109) · analyze · `test --coverage` · `flutter build apk --debug`. شاهد فعلی روی `57f5579` (run `44355019906`): **156 passed / 0 failed / 0 skipped**، coverage **76.7%** (۳۳۹۳/۴۴۲۶)، apk ساخته شد ⇒ کامپایل Kotlin/Gradle (M87) تأیید؛ `dart format: clean` و گیتش **کشنده** (M109). ٪coverage را با عددِ پیش از M109 (۷۷٫۲٪/۴۱۴۰ خط) مقایسه نکن: فرمت، خطوطِ شمارش‌شده را عوض کرد، پس مخرج عوض شده نه پوشش؛  اعداد از `gh api "repos/<repo>/check-runs/<job-id>/annotations"` خوانده می‌شوند (مسئلهٔ M95: `--log` برای jobهای Flutter چیزی برنمی‌گرداند). **`apk.yml` حذف شده است (AD‑21، ۲۰۲۶‑۱۱‑۲۲)؛** دیگر dispatch نمی‌شود و SEC-01 با حذفش بسته شد.
3. **کار دستیِ باقی‌مانده برای کاربر فقط گوشی است (§۶ runbook).** M109 (فرمت ۶۵ فایل) با workflow `client-format-fix` و PR #1 بسته شد؛ Codespace ریل لازم نیست. اگر روزی لازم شد، `.github/workflows/client-format-fix.yml` الگوی «CI انجام می‌دهد، PR بازبینی می‌شود» است: `git add -u -- '*.dart'` (نه `-A`)، اثبات روی blobهای staged، PR در CI با `gh api -X POST /repos/{}/pulls` باز می‌شود، نه `gh pr create` — و توجه کن که «Allow GitHub Actions to create and approve pull requests» در این مخزن **خاموش** است، پس job token نمی‌تواند PR بسازد (403)؛ workflow شاخه را می‌فرستد و `::warning` می‌دهد و PR را ایجنت/انسان باز می‌کند. هرگز `metadata:` را به `permissions:` اضافه نکن: کلیدِ نامجاز است و کل فایل را بی‌اعتبار می‌کند.
4. **اگر لاگ Codespace/دستگاه از کاربر آمد:** همان را در [runbook M107](runbooks/codespaces-execution.md) با مرحله‌اش تطبیق بده و فقط بر اساس خروجی، status همان loop را عوض کن (M87 کامپایل، M104 startup، M105/M106 ماسک، بُعد دستگاه M89/M90/M98). بدون لاگ، `UNKNOWN` می‌ماند.
4. اگر کاربر قابلیت محصولی مشخصی خواست، مرجع صف جاری را بررسی کن و فقط مستندات معماری/تصمیم و تست‌های همان مسیر را بخوان.
5. اگر scope بعدی هنوز مشخص نیست، از این فایل کار جدید حدس نزن؛ از درخواست فعلی کاربر پیروی کن. تصمیم‌های بازِ مالک که با حدس باز نمی‌شوند، در [صفحهٔ تصمیم‌های مالک](OWNER-DECISIONS.md) به فارسیِ ساده نوشته شده‌اند (کلید امضا، چهره یا کیو‌آر، ادعای بالینی، درگاه زنده، سیاست نگهداری تصویر بدن، ادغام در `main`). هر «BLOCKED/UNKNOWN — منتظر مالک» که اضافه می‌کنی، باید در همان صفحه هم ردیفش باز شود؛ یک یادداشت داخل گزارشِ نشست، تصمیم‌گیرنده را پیدا نمی‌کند.

## قالب به‌روزرسانی برای نشست‌های بعد

جمله‌های نمونه را با شواهد واقعی جایگزین کن و بخش‌های نامربوط را حذف کن:

- **هدف/معیار پذیرش:** چه چیزی باید تمام شود؟
- **وضعیت:** انجام‌شده / نیمه‌تمام / مسدود، با دلیل.
- **فایل‌ها و تصمیم‌ها:** مسیرهای دقیق، و پیوند به ADR در صورت نیاز.
- **شاهد:** فرمان تست/CI و نتیجهٔ دقیق؛ موارد اجرا‌نشده را جدا بنویس.
- **محدودیت/مانع:** فقط مانع واقعی، بدون secret یا دادهٔ شخصی.
- **قدم بعدی دقیق:** اولین فایل/بخش/فرمان امنی که نشست بعد باید سراغش برود.


## افزودهٔ آخر: ارزش‌های نامزد، REA و RepoWise

- کاربر درخواست تطبیق و ورود ارزش‌ها، TODO/میکرولوپ، صفحهٔ GitHub و دیاگرام را داده است. [برنامهٔ OV](PLAN-OSS-VALUE-MICROLOOPS-2026-11-18.md)، [گزارش](REPORT-OSS-VALUE-DEEP-DIVE-2026-11-18.md) و [نقشه](architecture/oss-value-flows.md) در این نوبت ساخته شدند؛ TODO و QF و ماتریس نقش با append به‌روز شدند. `OV-01..11` و همهٔ QFها همچنان `NOT RUN` هستند.
- REA 6.9.0 inventory انتخابی و تحلیل ایستای JS را واقعاً انجام داد، نه تحلیل معنایی خط‌به‌خط همهٔ پروژه‌ها. RepoWise 0.61.0 واقعاً روی mirror گزینشی ۵۲۹ فایل و تاریخچهٔ مصنوعی، بدون مدل/شبکه و بدون hook اجرا شد؛ ۵۱۷ فایل index شد، **index ریشهٔ پروژه refresh نشد**. دادهٔ موقت تضمین بقا ندارد؛ output خام بدون review منتشر نشود.
- کد/asset خارجی وارد و loop محصول اجرا نشده؛ QA مستقل ECC و Flutter/device همچنان اثبات‌نشده‌اند. نبود مجوز داده و محدودیت API RepDB مانع است. گام بعد: بررسی و ثبت شواهد هر برش در سند OV با حفظ QF و checkpoint و بدون کاهش گیت‌ها.
- فقط افزودهٔ README نسبت به HEAD قبلی و سه سند جدید OV، گزارش و دیاگرام با index ایزوله پس از scan و بررسی لینک commit/push شدند: `be9e40e77f31f3b277fa1ce1d34b899d510acf81`، روی همین شاخه؛ remote و HEAD برابرند. [CI run 44505113345](https://github.com/yousefghorbanian98-create/MP/actions/runs/44505113345) برای همان SHA هشت job موفق دارد، شامل Flutter و Android debug؛ نه release/device و نه تغییرات محلی. فایل‌های قدیمی dirty/untracked از جمله TODO و برنامهٔ اصلی QF و همین handoff stage یا منتشر نشدند؛ تغییرات append محلی آن‌ها و محتوای قبلی حفظ شده‌اند. README شاخهٔ GitHub با README محلیِ دارای تغییرهای قدیمی یکسان نیست؛ شاخهٔ اصلی/صفحهٔ پیش‌فرض تغییر نکرد.


## افزودهٔ آخر: آزمایش واقعی میزبان ECC و QA ساختگی

- کاربر اجرای آزمایشی خواست. [گزارش](REPORT-ECC-QA-TRIAL-2026-11-18.md) و [fixture ساختگی](../../finn/fixtures/ecc-qa-smoke/README.md) در commit `dc572a7c2fbb7ab094297cfec4bd56accca6dc1b` روی شاخهٔ فعلی push شدند؛ HEAD و remote برابر و ۴۶ تغییر قبلی همچنان محلی‌اند. CI همان SHA در [run 44507836824](https://github.com/yousefghorbanian98-create/MP/actions/runs/44507836824) هر هشت job موفق است؛ این موفقیت اثبات گیت ECC، QA مستقل، release یا محتوای dirty نیست.
- `Task` و دو نقش موقت در میزبان Claude Code شناخته شدند اما به‌علت احراز هویت exit 1 و بدون tool-use/child؛ هیچ زیراجنت یا QA مستقل اجرا نشد. REA contract ساختگی با دو operation و ECC consult اجرا شدند؛ harness ساختگی کد ناامن را با سه شکست شناسایی و نسخهٔ مقایسه‌ای را با چهار تست گذراند. هیچ کدام QF یا اعتبارسنج پرداخت واقعی نیستند. `rea doctor` کلی unhealthy بود.
- قدم بعد: پیدا کردن میزبان مجاز دارای مدل و شبکه، یا delegation واقعی Arena؛ ثبت parent و هر دو child و QA مستقل با محتوای ساختگی، بدون درخواست credential در چت و بدون ارسال کد MP به سرویس بیرونی پیش از مجوز. تا آن زمان QF-00 و loopهای محصول `NOT RUN/BLOCKED` بمانند.

## افزودهٔ آخر: نوبت دوم ابزارها — گیت دیاگرام، نقشهٔ تست، پاک‌سازی

- گیت سینتکس دیاگرام واقعی شد. `tools/mermaid-check/check.mjs` با پارسر رسمی Mermaid و بی‌مرورگر اجرا می‌شود؛ ۲۳ دیاگرام سبز، حالت شکسته با کد ۱ قرمز. به job `docs` در CI وصل شد.
- نقشهٔ تست‌به‌کد ساخته شد: ۱۵۲۳ تست، ۱۳۴ فایل، ۷۸۶۳ رکورد. `repowise impacted-tests` روی تغییر واقعی نُه تست با پوشش برگرداند و در حالت پوشش‌نداشته `:all` با دلیل داد.
- دو نماد کد مرده با اطمینان ۱۰۰٪ حذف شد: `is_staff` و `AxisCoverage`. ۳۱ یافتهٔ دیگر بدون بررسی حذف نشدند؛ دو موردشان کاذب است.
- پانزده یافتهٔ `doc-drift` دسته‌بندی شد و خط مبنا ثبت شد؛ هیچ‌کدام قابل اصلاح با فایل موجود نبود.
- قدم بعد: تصمیم `498d4c23` (کنترل‌های UI از OSS) هنوز proposed است؛ بعد از رسیدن commit به `main` باید governing شود. گیت بودجهٔ دیاگرام (تعداد بلوک در هر سند) هنوز ساخته نشده است.

## افزودهٔ آخر: فاز ۰ نقشه — خام‌زدایی ورودی‌های فروشگاه

- گیت Q11 روی ورودی خام و textarea هم اعمال می‌شود؛ اول قرمز شد (`src/pages/Shop.tsx: input 14 > بودجهٔ 0`).
- چهارده ورودی با `Input` و `InputNumber` کتابخانهٔ antd جایگزین شد؛ صفر ورودی خام در آن صفحه.
- اعتبارسنجی خالی‌بودن از `required` مرورگر به گارد فارسی داخل handler منتقل شد.
- بدهی دوازده فایل دیگر در `tests/uiControlBudget.json` ثبت شد؛ ratchet فقط کاهش می‌دهد.
- شاهد: `vitest` ۲۳۴/۹، `tsc -b` پاک، `vite build` سبز.
- قدم بعد: فاز ۱ نقشه — نقشهٔ سطح تعامل هر صفحه با API، تست و جدول.

## افزودهٔ آخر: فاز ۱ — نقشهٔ سطح تعامل و گیت آن

- ابزار تازه `scripts/interaction_map.py` نقشه را از سه منبع واقعی می‌سازد: کلاینت استودیو، کلاینت Dart و `routes.json`.
- خروجی: ۳۰ سطح (۱۲ صفحهٔ استودیو + ۱۸ ویژگی کلاینت)، ۸۱ endpoint یکتا، صفر رانش قرارداد.
- گیت در CI با سه حالت قرمز آزموده شد: endpoint خارج از قرارداد، صفحهٔ تازهٔ بی‌تست، نقشهٔ کهنه.
- خط مبنا هفت سطح بی‌تست را قفل کرد؛ عدد فقط می‌تواند کم شود.
- گپ ثبت‌شده: نگاشت مسیر به جدول DB و بازبینی «چه کسی دکمه را می‌بیند» هنوز دستی است.
- قدم بعد: فاز ۲ — فروشگاه نمایش‌محور و endpoint وضعیت باز/بسته.

## افزودهٔ آخر: فاز ۲ — فروشگاه نمایش‌محور (بک‌اند و استودیو)

- `GET /shop/status` اضافه شد؛ منبع حقیقت باز/بسته بودن سرور است، نه ساعت دستگاه.
- نوشتن سبد و تسویه fail-closed شد: پاسخ ۴۰۹ با کد `shop_online_closed` و پیام فارسی.
- پرچم `MP_SHOP_ONLINE_PURCHASE_ENABLED` پیش‌فرض خاموش است؛ M59 با پرچم روشن اجرا می‌شود تا موتور پول بی‌پوشش نماند.
- استودیو بنر بسته‌بودن نشان می‌دهد و تب سبد و دکمهٔ خرید را پنهان می‌کند.
- شاهد: بک‌اند ۹۶۳ قبول / ۲ رد‌شده، استودیو ۲۳۶ قبول / ۹ رد‌شده، `tsc` و build پاک، نقشهٔ تعامل بازتولید شد (۱۳۸ مسیر).
- باقی‌ماندهٔ فاز ۲: کلاینت Flutter (بدون toolchain محلی، ادعا نمی‌شود)، و بستن تب سبد در کلاینت.

## افزودهٔ آخر: فاز ۳ — حذف درگاه پرداخت اینترنتی

- آداپتر زرین‌پال و انتخابگر آن حذف شد؛ `payment_gateway` حالا `manual` (پیش‌فرض)، `mock` یا `sandbox` است و دو حالت آزمونی در production رد می‌شوند.
- متدهای مجاز پرداخت: نقدی، کارت‌خوان، کارت‌به‌کارت، کیف‌پول. درگاه اینترنتی ۴۲۲ می‌گیرد.
- مسیر `start` در حالت manual با ۴۰۹ و کد `online_gateway_removed` بسته است؛ دادهٔ تاریخی خواندنی ماند.
- استودیو: گزینهٔ درگاه و جریان authority حذف شد؛ دکمهٔ «تأیید دریافت نقدی/کارت‌خوان» جایش را گرفت.
- تست‌های `test_q6_gateway` و `test_sandbox_bank` بازنویسی شدند (متد `card_to_card`)، حذف نشدند.
- شاهد: بک‌اند ۹۶۹ قبول / ۲ رد‌شده، استودیو ۲۳۶ قبول / ۹ رد‌شده، `tsc` و build پاک.

## افزودهٔ آخر: فاز ۴ (نیمهٔ اول) — مرزهای نشست

- باگ: `verify_otp` برای کاربر غیرفعال توکن صادر می‌کرد؛ حالا ۴۰۱ و مصرف کد.
- شش تست تازه در `test_phase4_identity_session.py`: یک قرمز اول و پنج رگرسیون.
- شاهد: بک‌اند ۹۷۵ قبول / ۲ رد‌شده؛ `ruff` پاک.
- باقی‌مانده: نشست Flutter و مدیریت دستگاه‌های فعال.

## افزودهٔ آخر: فاز ۴ (نیمهٔ دوم) — مدیریت دستگاه‌ها

- `GET /api/v1/auth/sessions`: فهرست نشست‌های فعالِ خودِ کاربر با `id`، `device_info`، `created_at`، `expires_at` و `current`. هش توکن (`token_hash`/`sid`) هرگز برنمی‌گردد؛ شناسهٔ عمومی `RefreshToken.id` است.
- `DELETE /api/v1/auth/sessions/{id}`: ابطال یک دستگاه؛ نشست کاربر دیگر ۴۰۴ می‌گیرد (وجودش لو نمی‌رود) و نشست منقضی/ابطال‌شده هم ۴۰۴.
- `rbac`: دو policy تازه برای `member` — `GET /auth/sessions` و `DELETE /auth/sessions/*`.
- تست‌ها: `test_phase4b_device_sessions.py` (۵ تست، قرمز اول چون endpoint نبود) + `tests/deviceSessions.test.tsx` (۴ تست با `fetch` واقعیِ stub‌شده تا مسیر URL دیده شود).
- استودیو: بخش «دستگاه‌های فعال» در صفحهٔ تنظیمات؛ نشست جاری برچسب «این دستگاه» و بدون دکمهٔ ابطال؛ ابطال فقط پس از پاسخ سرور و با بازخوانی فهرست.
- شاهد: بک‌اند ۹۸۰ قبول / ۲ رد‌شده (۹۷۸ + ۲ مسیر‌آرتیفکت پس از بازتولید `api/routes.json`)، استودیو ۲۴۰ قبول / ۹ رد‌شده، `tsc -b` و `npm run build` پاک، `ruff check`/`ruff format --check` پاک، قرارداد ۱۲۴ مسیر / ۱۴۰ عملیات.

## افزودهٔ آخر: فاز ۵ — نقش و مجوز شخصی (QF-02/03/04)

- QF-02: `POST|DELETE /admin/users/{id}/role` فقط با `super_admin`. پیش‌تر `admin` هم می‌توانست نقش بدهد؛ آن مسیر ارتقای سطح بود.
- QF-03: `admin_permissions` + `app/security/grants.py`. کلیدهای شناخته‌شده: `finance.write`، `finance.read`، `reports.confidential`، `roles.manage`، `flags.write`. کلید ناشناخته ۴۰۰ `unknown_permission`، هدف مالک ۴۰۰ `owner_needs_no_permission`، نبود ردیف = ۴۰۳ `permission_required`.
- پول برای `admin`/`manager` پیش‌فرض بسته است؛ `reception`/`coach`/`member` دست‌نخورده‌اند (RBAC خودشان). مالک همیشه مجاز است.
- استودیو: `AdminPermissions.tsx` در تنظیمات — انتخاب کاربر/کلید/مدت، جدول وضعیت مؤثر (فعال/منقضی/سلب‌شده)، سلب با تأیید؛ برای غیرمالک هیچ درخواستی نمی‌فرستد و رندر نمی‌شود.
- شاهد: بک‌اند **۹۸۷ قبول / ۲ رد‌شده**، استودیو **۲۴۴ قبول / ۹ رد‌شده**، `tsc -b` و build پاک، `ruff` پاک، قرارداد **۱۲۷ مسیر / ۱۴۴ عملیات**، migration drift سبز.

## افزودهٔ آخر: فاز ۶ (لوپ اول) — کارت‌به‌کارت با فیش

- آپلود فیش: `POST /payments/{id}/receipt` (multipart) — فقط عضو صاحب پرداخت، نوع از محتوا با Pillow، سقف ۵ مگابایت، فایل خصوصی `var/receipts/<random>.<ext>` با `0600`؛ پاسخ ۲۰۲ + `review_id` + TTL ۴۸ ساعت.
- تأیید/رد: `POST /payments/{id}/approve|reject` با مجوز `finance.write`؛ تأیید یک تراکنش است (پرداخت + رسید + اشتراک `plan_key` + اعلان + audit)، منع تأیید پرداخت ساختهٔ خود.
- idempotency: `idempotency_key` + ایندکس یگانهٔ جزئی؛ درخواست تکراری همان پرداخت را برمی‌گرداند.
- استودیو: `ReceiptQueue` در صفحهٔ مالی؛ تأیید/رد با antd، بدون خوش‌بینی؛ خطای سرور نمایش داده می‌شود.
- شاهد: بک‌اند **۹۹۹ قبول / ۲ رد‌شده**، استودیو **۲۴۸ قبول / ۹ رد‌شده**، `tsc -b` و build پاک، `ruff` پاک، قرارداد **۱۲۹ مسیر / ۱۴۷ عملیات**، سناریوها در `docs/MuscleParadise/evals/phase6-money-scenarios.md`.
- `BLOCKED`: انتقال واقعی پول بانکی/تأیید کارت‌به‌کارت با شاهد انسانی؛ آپلود از کلاینت Flutter (toolchain محلی نیست).

## افزودهٔ آخر: فاز ۷ (گیت مالکیت) و فاز ۸ (outbox)

- فاز ۷: `test_phase7_member_scope_sweep.py` — ۱۷ مسیر GET با `{member_id}` از قرارداد زنده خوانده و با توکن عضو دیگر آزموده می‌شود؛ ۱۹ قبول. دو تست متا جلوی «سبزیِ توخالی» را می‌گیرد.
- فاز ۸: outbox تراکنشی `modules/outbox/service.py` + `jobs/outbox_relay.py` + migration `e3f4a5b6c7d8`؛ رویداد پول در همان commit، claim انحصاری، retry/backoff، dead-letter، dedup. پنج تست.
- QF-21 inbox: `modules/outbox/inbox.py` + `inbox_messages` (migration `f4a5b6c7d8e9`)؛ تحویل تکراری ← `duplicate`، خطای handler ← rollback پیام، رقابت ← کلید یکتا. relay نمونه از inbox رد می‌شود.
- شاهد: بک‌اند **۱۰۲۷ قبول / ۲ رد‌شده**، `ruff` پاک، قرارداد بدون تغییر مسیر (**۱۲۹ مسیر / ۱۴۷ عملیات**).
- `BLOCKED`: push/SMS واقعی، PostgreSQL در استقرار، امضای release، دستگاه اندروید، Flutter toolchain.

## افزودهٔ آخر: فاز ۶ لوپ ۲–۳ (دفتر پول QF-05، هزینهٔ خارجی QF-06)

- **دفتر پول (`QF-05`):** `ledger_entries` (migration `a5b6c7d8e9f0`) با مبلغ **علامت‌دار**، `kind` در charge/pay/refund/reversal، کلید idempotency با ایندکس یکتای جزئی، `reverses_entry_id`/`reversed_by_entry_id`؛ `wallet_charge`/`wallet_pay` در همان commit ردیف می‌نویسند. `GET /payments/ledger/{member_id}` (با `ensure_member_scope`) و `POST /payments/ledger/{entry_id}/reverse` (دلیل ۳–۲۰۰ نویسه، `finance.write`، audit `ledger_reversal`، ۴۰۰ برای معکوس تکراری). `reconcile()` مجموع دفتر را با موجودی کیف‌پول می‌سنجد.
- **هزینهٔ خارجی (`QF-06`):** `expenses` + `expense_revisions` (migration `b6c7d8e9f0a1`)؛ هشت دستهٔ ثابت، مبلغ ≥ ۱۰۰۰ ریال، حذف **نرم**، هر اصلاح/حذف دلیل اجباری دارد و قبل/بعد را در تاریخچه نگه می‌دارد. `GET /expenses?from=&to=` جمع بازه و تفکیک دسته را برمی‌گرداند؛ نوشتن `finance.write` و خواندن `finance.read` **جدا** هستند.
- **استودیو:** `LedgerPanel` در صفحهٔ مالی (موجودی/تطبیق/معکوس‌سازی با دلیل؛ بدون درخواست در mount) و صفحهٔ تازهٔ «هزینه‌ها» با کنترل‌های antd و تقویم جلالی + مدال دلیل.
- **شاهد:** بک‌اند **۱۰۴۶ قبول / ۲ رد‌شده**، استودیو **۲۶۲ قبول / ۹ رد‌شده**، `ruff` و `tsc -b`/build پاک، قرارداد بازتولید‌شده **۱۳۳ مسیر / ۱۵۳ عملیات**، نقشهٔ تعامل ۳۱ سطح / رانش صفر، migration drift صفر. تست‌ها: `test_phase6b_ledger.py` (۹)، `test_phase6c_expenses.py` (۹)، `tests/ledgerPanel.test.tsx` (۶)، `tests/expensesPage.test.tsx` (۸).
- **QF-10 (بسته):** گزارش سود/زیان دوره‌ای با بازگشت‌ها — `GET /finance/reports/period` (هفته/ماه/سال جلالی تهران)، ستون `payments.refunded_at`، صفحهٔ مالی با نمودار recharts و هشدار «ناقص» برای بازگشت بی‌تاریخ.
- **فیش خصوصی هزینه (بسته):** `POST/GET /expenses/{id}/receipt` با همان اعتبارسنجی فیش پرداخت؛ یک فایل برای هر هزینه؛ migration `632164e8c647`.
- **باقی‌مانده:** انتقال واقعی پول بانکی همچنان `BLOCKED`؛ M4/G5 و G2 منتظر تصمیم مالک.

## افزودهٔ آخر: فاز ۸ لوپ ۳–۶ (گزارش زمان‌بندی‌شده، پروکسی معتمد، worker/متریک، نگهداری)

- **QF-23:** `report_runs` + `modules/reports/schedule.py`؛ idempotency روی `(job_key, run_date)` با سبد روزِ `Asia/Tehran`، اعداد فقط با `finance.read`، ممیزی بدون مبلغ، cron ۰۰:۱۰ تهران. ۷ تست.
- **QF-26:** `app/security/proxy.py` — `X-Forwarded-For` فقط از peer معتمد، پیمایش راست‌به‌چپ، fail-closed؛ کلید rate-limit همان IP است. `MP_TRUSTED_PROXIES` در DEPLOYMENT. ۶ تست.
- **QF-27:** `worker_heartbeats` + `modules/outbox/health.py`؛ heartbeat در هر دور relay، gaugeهای صف در `/metrics`، `/health/ready` با `MP_REQUIRE_WORKER`. ۶ تست + جدول هشدار در OPS-RUNBOOK.
- **QF-28:** `modules/privacy/retention.py`؛ پیش‌نمایش/اجرای حذف دادهٔ منقضی فقط `super_admin`، ممیزی `retention_run` بدون دادهٔ شخصی، پول/دفتر/هزینه دست‌نخورده. ۵ تست + بخش کدشده در DATA-RETENTION.
- **شاهد:** بک‌اند **۱۰۶۹+ قبول / ۲ رد‌شده** (پس از رفع دو خطای شمارش در همین نشست: `oldest_pending_age` منفی و مسیر `/metrics`)، `ruff` پاک، قرارداد **۱۳۸ مسیر / ۱۵۸ عملیات**، نقشهٔ تعامل ۳۱ سطح / رانش صفر، drift صفر.
- **`BLOCKED`:** هشدار واقعی Prometheus/Alertmanager، Valkey برای rate-limit توزیع‌شده، تأیید حقوقی مدت‌های نگهداری، push/ایمیل گزارش، PostgreSQL/backup، امضا و دستگاه.

## افزودهٔ آخر: QF-32 — جاروی انتشار

- `tests/integration/test_phase8_release_sweep.py` یک جریان پول end-to-end را در یک نسخه می‌سنجد: مجوز ← شارژ ← پرداخت نقدی و `verify` ← هزینه ← گزارش روزانه (`net = دریافت − هزینه`) ← تطبیق دفتر ← نگهداری (صفر حذف) ← معکوس‌سازی (موجودی صفر، گزارش snapshot ثابت).
- **شاهد نهایی این شاخه:** بک‌اند **۱۰۷۱ قبول / ۲ رد‌شده**، استودیو **۲۶۲ قبول / ۹ رد‌شده**، `ruff`/`tsc -b`/build پاک، قرارداد **۱۳۸ مسیر / ۱۵۸ عملیات**، نقشهٔ تعامل ۳۱ سطح/رانش صفر، `deploy_gate` ۱۲/۰/۰، migration drift صفر، CI شاخه ۸/۸ سبز (commit `2e6685e`).
- **گیت انتشار باز می‌ماند:** امضا/دستگاه/بانک واقعی/PostgreSQL+pgBackRest/ابر/تأیید مالک `BLOCKED`.

## یک‌دست‌سازی شاخه‌ها (۲۰۲۶-۱۱-۲۰)

- هر سه شاخهٔ دوردست عقب‌افتاده بررسی و **مرج نشدند**؛ دلیل با اندازه‌گیری ثبت شده: ۲۱۱ و ۲۴۱ کانفلیکت، بازگشت ۹۲۹/۵۱ فایل `.claude/`، افزودن ۵۵/۵۹ مگابایت keystore+APK (که `main` عمداً ندارد) و عقب‌بودن کد (۲۲۶ خط از `payments/service.py` فعلی در شاخه نیست).
- Inventory: هیچ کار یکتایی گم نشد؛ همهٔ فایل‌های دامنه در `main` هستند (۳۷۹+۸۷ و ۱۵۰+۷۲ عیناً/تقریباً عیناً) و تنها فایل‌های «غایب» `data/mock.ts` و `AnimatedCounter.tsx` هستند که عمداً حذف شده‌اند.
- اقدام: تگ‌های `archive/arena-{86fc9529,a0408b29,4f336f66}-mp` + حذف چهار شاخهٔ دوردست (شامل `arena/3b2b9471-mp` که کاملاً در `main` بود). اکنون `origin` فقط `main` دارد.
- جزئیات، جدول شاهد و دستور بازیابی: [BRANCH-CONSOLIDATION-2026-11-20](BRANCH-CONSOLIDATION-2026-11-20.md).

## قاعدهٔ شاخه (تصمیم مالک ۲۰۲۶-۱۱-۲۰)

- **یک تنه:** `main` تنها شاخهٔ دائمی؛ توسعه در یک شاخهٔ کوتاه‌عمر، merge، و حذف همان شاخه در همان لحظه.
- **وضعیت لحظه:** `origin` فقط `main` دارد: `arena/d70c5b7a-mp` (مرج‌شده در `24b2bba`) حذف شد؛ سه شاخهٔ فسیل قبلی هم با تگ آرشیو پاک شده بودند.
- **بهای پذیرفته‌شده:** هر push مستقیم به `main` ریسک شکستن تنه را دارد ⇒ قاعده: فقط PR + CI سبز. تاریخچه با merge commit (نه squash) نگه داشته می‌شود تا revert ساده باشد.
- **تنظیم دستی لازم:** GitHub → Settings → General → «Automatically delete head branches» (توکن ما 403 می‌گیرد).
- جزئیات و دستورها: بخش ۷ [TOOLING-RUNBOOK](TOOLING-RUNBOOK.md)؛ شاهد فسیل‌ها: [BRANCH-CONSOLIDATION-2026-11-20](BRANCH-CONSOLIDATION-2026-11-20.md).

## افزودهٔ آخر: طراحی دوبارهٔ پوستهٔ عضو به سبک روشن (۲۰۲۶-۱۲-۰۹، شاخهٔ `freebuff/…`)

- **مرجع:** ویدئوی مالک در `yousefghorbanian98-create/Chat2DB` (`1796806230190.mp4`) — رابط روشن موبایلی با کارت سفید، تب قرصی، تیتر بزرگ و دکمهٔ سیاه.
- **دامنه:** فقط مسیر `/member/*` و صفحهٔ `/login`؛ پنل کارکنان (Electron) تیره ماند.
- **پیاده‌سازی:** کلاس scope تازهٔ `.mp-app` در `mp-app/studio/src/styles/index.css`. توکن‌های `shared/design-tokens.json` دست‌نخورده؛ همان کلاس‌های معنایی (`.text-ink-dim`، `.surface-card`، `.btn-primary`، `border-primary/10`) داخل این scope بازرنگ و بسته‌بندی می‌شوند، پس ۱۱ کامپوننت `Member*` بدون بازنویسی روشن شدند.
- **پوسته (`App.tsx`):** نوار بالای قرصی با نشان گرادیانی، تیتر صفحه ۳۲px + زیرنویس، تب‌های افقی اسکرول‌شو در ۳۹۰ و گرید ۶ستونه در `lg` (تا `720px` عرض ستون)، کارت ۲۶px با سایهٔ نرم. کلاس `flex-wrap` برای گیت G53 در نوار ناوبری حفظ شد و `aria-label="ناوبری عضو"` جابه‌جا نشد.
- **`Login.tsx`:** همان جریان/برچسب‌های آزمون‌شده؛ کارت سفید، ورودی خاکستری، CTA سیاه قرصی.
- **تم antd:** `ConfigProvider` تودرتو با تم روشن فقط داخل `MemberShell` (دیالوگ‌های عضو روشن، پنل کارکنان تیره).
- **گیت‌ها:** `npx tsc -b` پاک؛ ۱۵ فایل تست عضو/ورود/ناوبری = **۹۱ قبول / ۰ رد**. متن‌های مهندسی (`منبع: GET …`، `realtime/WebSocket`، `قاعدهٔ سرور`) از پوستهٔ عضو برداشته شدند و ۸ فایل تست وابسته به‌روز شدند.
- **شاهد بصری:** `evidence/2026-12-09-member/redesign-{login,home,payments,classes}-*.png` (۱۴۴۰ و ۳۹۰)؛ سرریز افقی صفر (`scrollWidth ≤ 390`).
- **بک‌اند:** نصب نیست؛ همهٔ دادهٔ پیش‌نمایش از mock محلی روی `:8001` است.

## افزودهٔ آخر: لایهٔ «لیکوئید گلس» روی پوستهٔ روشن (۲۰۲۶-۱۲-۰۹، همان شاخه)

- **منبع:** `rdev/liquid-glass-react` و `glincker/glinui` (هر دو MIT). بستهٔ npm اضافه نشد — هر دو به React 19 وابسته‌اند و پروژه React 18 دارد؛ فقط تکنیک بازنویسی شد.
- **کد تازه:**
  - `mp-app/studio/src/lib/liquidGlass.ts` — ساخت نقشهٔ جابه‌جایی لبه (SDF مستطیل‌گوشه‌گرد روی canvas، cache بر اساس اندازه، خروجی data URL)، تشخیص پشتیبانی، و `bindGlassPointer`/`useGlassPointer` (یک شنوندهٔ واگذارشده برای نور دنبال اشاره‌گر و تیلت).
  - `mp-app/studio/src/components/LiquidGlass.tsx` — سطح شیشه با `feImage` + یک پاس `feDisplacementMap`، لایهٔ warp، مرز specular، gloss و sheen؛ پله‌های `panel/tile/control/nav`.
  - `mp-app/studio/src/styles/liquid-glass.css` — کل زبان بصری (`--lg-*`، بستر اتمسفری، `mp-orbs`، شیشه، دکمه، تب، فرم، reduce-motion). در `main.tsx` بعد از `index.css` ایمپورت می‌شود.
- **تصمیم:** سه پاس جابه‌جایی مرجع + `feBlend mode="screen"` در مرورگر ما سطح را کدر/خاکستری می‌کرد (شاهد: `glass-debug-nofilter-390.png`)؛ یک پاس نگه داشته شد و خطای رنگی به گرادیان مرز سپرده شد.
- **اعمال:** `MemberShell` (قرص برند، نوار تب، کارت محتوا)، `Login` (کارت و CTA)، و از طریق CSS: `.surface-card`/`.surface-inset`/`.btn-primary`/`.btn-ghost`/`.pill-*`/`input` در همهٔ ۱۱ کامپوننت عضو. دکمه‌های پنل کارکنان فقط درخشش (sheen) گرفتند؛ تم تیره دست‌نخورده.
- **گیت‌ها:** `npx tsc -b` پاک؛ ۱۰ فایل گیت/ورود/عضو = **۸۵ قبول / ۰ رد**؛ ۱۳ فایل عضو/ناوبری/کامپوننت (پاس قبل از آخرین تنظیم رنگ) = **۷۵ قبول / ۰ رد**. هیچ کلاس پالت خام و هیچ `transition` اینلاین اضافه نشد.
- **شاهد بصری:** `evidence/2026-12-09-member/glass-{home,payments,login}-390.png` و `glass-home-1440.png`؛ سرریز افقی صفر (`scrollWidth = clientWidth = 382`/`1432`). تعامل با اشاره‌گر تأیید شد (`--lg-mx=35%`, `--lg-angle=117deg`, `data-lg-hot`).

### بازبینی تازه + ساده‌سازی + آزمون تعامل (۲۰۲۶-۱۲-۰۹، همان شاخه)

- **کد تکراری/مرده که رفت:** سلکتورهای `.mp-card` و `.mp-inset` (هیچ‌کدام در JSX نیستند)؛ قاعدهٔ `.lg-surface > .lg-* { content: none }` (بی‌اثر روی `span`)؛ وردست‌زدن `backdrop-filter` روی `.lg-surface` (به‌جایش گروه CSS تنها تار می‌گیرد و سطح LiquidGlass تار را در `.lg-warp` دارد)؛ `void qx; void qy` در `liquidGlass.ts`؛ prop بی‌استفادهٔ `aberration` و `saturation`؛ `data-lg-hotable`.
- **یک منبع برای هر چیز:** گروه شیشه یک‌بار با `:is(...)` نوشته می‌شود (پایه، مرز، بازتاب، hover)؛ گوی‌ها با `--orb`/`--orb-size`؛ تایپوگرافی/رنگ‌ها در بلوک‌های خودشان. `LiquidGlass` یک effect برای اندازه + نقشه دارد و لایهٔ warp **همیشه** رندر می‌شود (Firefox هم تار دارد، فقط بدون شکست).
- **رفع باگ واقعی:** شعاع شیشه با `:where(...)` اعلام می‌شود تا کلاس تیلویند روی همان سطح بتواند عوضش کند؛ پیش از این `rounded-full` نوار تب در ۳۹۰px می‌باخت و نوار ۲۶px می‌ماند. اندازه‌گیری الان: ۳۹۰ → `9999px` (قرصی)، ۱۴۴۰ → `26px`.
- **شاهد آزمون مرورگر (Playwright، لاگین واقعی OTP روی mock):** hover → `data-lg-hot` + تیلت (matrix3d)، `--lg-mx` از ۲۵٪ به ۷۹٫۵٪ و `--lg-angle` از ۱۰۵° به ۱۷۰° با حرکت اشاره‌گر، sheen `0.6`، gloss `0.55`، `filter: url("#lg…")` و `backdrop-filter: blur(22px) saturate(1.9)`؛ press روی دکمهٔ خروج → `data-lg-press` + `scale(0.988)`، با رهاکردن پاک شد و مسیر `/member` ماند؛ press روی تب → `:active` `scale(0.96)`؛ reduced-motion → `animationName: none` (aurora و برند)، `transform: none`، `.lg-sheen` با `display: none`. سرریز افقی صفر (۳۷۶/۳۷۶ و ۱۴۳۲/۱۴۳۲).
- **شاهد تصویری:** `evidence/2026-12-09-member/glass-hover-390.png`، `glass-press-390.png`، `glass-tab-press-390.png`، `glass-reduced-motion-390.png`، `glass-hover-1440.png`.
- **گیت:** `npx tsc -b` پاک؛ ۷ فایل گیت (webShell، visualBaseline، rawPalette، uiLibrary، motion، motionRespect، webRuntimeBoundary) = **۶۲ قبول / ۰ رد**.
- **باز:** بازبینی چشمی مالک روی ۳۹۰/۱۴۴۰؛ `Firefox` شکست لبه ندارد (فقط blur) — همان محدودیت مرجع. متن‌های مهندسی `منبع: GET …` دیگر نمایش داده نمی‌شوند.

## ممیزی خودکار طبق AI-AUDIT-BUILDER-SPEC (۲۰۲۶-۱۲-۱۰، همین شاخه)

- **ابزار:** `tools/audit/run_audit.py` (ارکستراتور فاز ۰–۱۱)، `check_routes_conformance.py` (SEC-04 اجباری)، `audit_calibration.py` (۱۲ canary)، `audit.config.json`، `load-test.js`؛ به‌همراه `.github/workflows/audit.yml`، `.importlinter`، `.dependency-cruiser.cjs`. هیچ فایل محصول در `mp-app/` تغییر نکرد و `main` دست‌نخورده است.
- **اجرا:** `MP_AUDIT_VENV=/tmp/mp-av MP_AUDIT_BIN=/tmp/mp-bin python tools/audit/run_audit.py` (گزارش‌گیری دوباره: `--report-only`).
- **شاهد:** `evidence/audit-2026-12-10/` (run.log، inventory.json، findings.json، findings.verified.json، scores.json، gates.json، calibration.json، report.html، report.json، sarif/، artifacts/، canary/) و کپی گزارش در `qa-report/audit-2026-12-10/`.
- **نتیجه:** overall **76.9** با `overall_status=FINAL` (هیچ دامنهٔ بی‌امتیازی نماند) — security 88.8، correctness 70، data 70، quality 70، **performance 87.4**، ux 70، compliance 60. G1/G2 pass؛ G3 **fail و `final`** (۷۶٫۹ < ۸۵، نه مشروط)؛ G4 warn؛ G7 **pass** (kappa=۰٫۹۰۴)؛ G5/G6 pass؛ exit=1 (فقط G3)؛ `partial=true` (Docker هنوز نصب نیست، ولی دیگر روی امتیاز اثر ندارد).
- **performance واقعاً اجرا شد:** k6 v0.57.0 (load test احرازهویت‌شده، ۵ VU × ۳۰ ثانیه) روی API واقعی با SQLite موقت؛ p95=**۲۶٫۳ms**، failed=**۰٪** از ۳۰۲ درخواست → PER-01 pass. cProfile در فرایند API زیر همان بار: بیشترین سهم یک تابع برنامه `get_current_user` = **۰٫۶٪** (آستانه ۲۵٪) → PER-02 pass. bundlewatch v0.4.1 روی build واقعی studio: **۶/۶** بودجهٔ gzip رعایت شد (index 82.4KB<90، vendor-antd 297.6KB<320، charts 106<120، motion 37.2<45، dates 25.2<32، css 10.7<16) → PER-03 pass. lighthouse 13.8.0 روی dist سرو‌شده: امتیاز performance **۳۷** (LCP ۵٫۲s، TBT ۰٫۹s، FCP ۰٫۸s) → PER-04 **fail** و همان چیزی است که دامنه را از ۱۰۰ به ۸۷٫۴ پایین آورد.
- **بازآزمایی lighthouse با API واقعی (۲۰۲۶-۱۲-۱۱):** اجرای پیشین فقط صفحهٔ `/login` را می‌سنجید و API پشتش نبود. این بار همان build با `vite preview` و `MP_API_TARGET` سرو شد، API واقعی روی 8010 بالا آمد، و یک نشست OTP با `tools/audit/lighthouse_login.mjs` (توکن در `localStorage`، مهاجرت به `sessionStorage`) seed شد تا مسیر احراز‌شده اندازه‌گیری شود. نتیجه: `/login` بدون API میانهٔ **۰٫۶۱** (۰٫۶۰–۰٫۶۴، ۳ اجرا) و با API میانهٔ **۰٫۶۵** (۰٫۶۰–۰٫۶۵، ۳ اجرا) — **تغییر قابل‌اندازه‌گیری نیست، چون `/login` هیچ درخواست API نمی‌زند** (۰ درخواست در هر ۶ اجرا). صفحهٔ واقعی `/member` با API زنده: **۰٫۳۷**، LCP ۵٫۲s، TBT ۰٫۹s، و همهٔ درخواست‌ها ۲۰۰ (`/members/me`، `/auth/sessions`، `/members/3/memberships`) → پس افت امتیاز از هزینهٔ رندر و باندل است، نه از حالت خطا. از این پس `phase6` خودش API را بالا می‌آورد، از پروکسی `vite preview` سرو می‌کند، نشست را seed می‌کند و `lighthouse --port` را روی همان Chrome اجرا می‌کند (fallback: اجرای استاتیک).
- **شاهد performance:** `artifacts/k6-run.log`، `k6-summary.json`، `k6-metrics.json` (منبع امتیاز؛ خلاصهٔ k6 v0.57 فیلد نرخ قابل‌اتکا ندارد)، `k6-profile-run`، `profile-summary.json`، `bundlewatch.log`، `lighthouse.json` (اجرای احراز‌شده؛ منبع PER-04)، `lighthouse-run.json`، `lighthouse-matrix.json` (ماتریس بدون/با API)، `lighthouse-login-no-api.json`، `lighthouse-login-api.json`، `lighthouse-login-static.json` (اجرای قبلی ۰٫۴۳)، `lighthouse-login.log`، `bundle-sizes.json`، `api-load.log`، `api-profile.log`، `api-lighthouse.log`. اجرای دوباره: `--report-only` دامنهٔ performance را از همین artifactها بازمحاسبه می‌کند (لاگ `PHASE-6 | RECOMPUTED`)؛ برای بازتولید پوشهٔ همین اجرا در روز دیگر `MP_AUDIT_DATE=2026-12-10` را هم بدهید.
- **یافته‌ها:** ۷۲ تأییدشده (۸ high، ۵۶ medium، ۸ low)؛ SEC-04 = ۱۶۷/۱۶۷ عملیات `routes.json` منطبق. یافتهٔ تازه `AUD-PER-002` (medium، `verified_by=phase6-artifact-check`) همان شکست بودجهٔ Lighthouse است و شاهدش `lighthouse.json` + `lighthouse-run.json`؛ `AUD-PER-001` («build شکست خورد») از اجرای قبلی مانده و اکنون build پاس می‌شود — باید در اجرای کامل بعدی با verifier بازبینی شود.

## دور اصلاحی ممیزی (۲۰۲۶-۱۲-۱۱) — حذف یافتهٔ کهنه، اجرای کامل با مسیر Lighthouse+API، و بستهٔ اندروید

```text
FINDINGS=71/71 verified · overall=76.9 FINAL · performance=87.4 · G3=fail · G1..G7 دیگر pass/ warn · exit=1 (فقط G3)
```

- **یافتهٔ کهنه حذف شد:** `AUD-PER-001` («Studio production build failed») نتیجهٔ اجرای بدون `node_modules` بود (exit 127، `tsc: not found`). `phase6` حالا اول `npm ci` می‌زند، و یافته را **فقط** وقتی می‌سازد که `node_modules/.bin/tsc` موجود باشد و build واقعاً شکست بخورد؛ یافته هم idempotent شد (`upsert_finding`). اجرای کامل بعدی build را پاس کرد و آن یافته دوباره ساخته نشد.
- **اجرای کامل (نه `--report-only`) دوباره انجام شد:** build واقعی studio، k6 v0.57.0 (p95=۱۳٫۵ms، ۰٪ خطا از ۳۰۲ درخواست)، cProfile (`get_current_user`=۰٫۶٪)، bundlewatch ۶/۶، و lighthouse 13.8.0 در حالت **`authenticated`** روی `http://127.0.0.1:4173/member` با `seeded_session=true` و ۴ درخواست API → performance **۳۷** (LCP ۵٫۲s، TBT ۱٬۰۱۰ms). یعنی مسیر Lighthouse+API از ابتدا تا انتها در همان اجرا کار کرد و اعداد ثبت‌شده بازتولید شد: performance **۸۷٫۴**، overall **۷۶٫۹ FINAL**، exit=1 فقط G3. `--report-only` بلافاصله بعدش همان ۷۱/۷۱ و ۷۶٫۹/۸۷٫۴ را داد (idempotent).
- **باگ واقعی در ابزار که همین دور پیدا شد:** `tools/audit/lighthouse_login.mjs` پس از seed کردن، پروسه را تمام نمی‌کرد؛ سوکت CDP و فرزند Chrome زنده می‌ماندند، `run()` بعد از ۱۸۰s timeout می‌داد، و اجرا **بی‌صدا** به صفحهٔ `/login` برمی‌گشت (همان اجرا: performance=۹۳٫۰ و mode=static). اصلاح: `spawn(..., {detached:true})` + `chrome.unref()` + `process.exit(0)` بعد از تأیید `me.status==200`. حالا seed در چند ثانیه با exit 0 تمام می‌شود و Chrome برای `lighthouse --port` می‌ماند. علاوه بر این، پیش از seed، Chrome و پروفایل قبلی پاک و اشغال‌بودن پورت ۹۳۳۳ بررسی می‌شود (یک Chrome جامانده باعث همان timeout می‌شد).
- **نشت توکن در artifact و رفعش:** `k6-summary.json` (از کامیت `c7faa94`) توکن bearer واقعی نشست را داشت و اسکن gitleaks در همین اجرا آن را **critical** دید (`AUD-SEC-007`، G1=fail). `scrub_artifacts()` اضافه شد و در `preflight` و انتهای `phase6` همهٔ فایل‌های evidence را از JWT/Bearer پاک می‌کند؛ سه فایل آلوده پاک شدند و اسکن بعدی `secrets=0` داد (G1=pass). اثر تاریخی در `.gitleaksignore` با دلیل دقیق و commit/path/rule/line قید شد (تاریخچه بازنویسی نشد چون این شاخه منتشر نشده).
- **بستهٔ اندروید: فاز تازهٔ `phase7_mobile` (بدون امتیاز، فقط یافته + artifact `android-gate.json`):** پنج بررسی ایستا و بی‌نیاز از Flutter SDK — `MOB-01` تطابق importهای `package:` با `pubspec.yaml`، `MOB-02` اجرای `mp-app/client/tools/manifest_gate.py`، `MOB-03` وجود signingConfig برای release، `MOB-04` برچسب لانچر، `MOB-05` وابستگی‌های اعلام‌شدهٔ بی‌استفاده. تست منفی: با برداشتن موقت `crypto` از pubspec، `MOB-01` قرمز شد و یافتهٔ correctness ساخت (پس گیت واقعاً شلیک می‌کند). در درخت فعلی هر پنج pass هستند.
- **نقص‌های واقعی که همین فاز پیدا کرد و ترمیم شدند:** (۱) `lib/core/updater/update_service.dart` از `package:crypto` استفاده می‌کرد ولی `crypto` در pubspec نبود → `flutter pub get`/`analyze` با `uri_does_not_exist` می‌شکست و APK کامپایل نمی‌شد؛ `crypto: ^3.0.3` اضافه شد. (۲) `image_picker` در pubspec بود ولی هیچ فایلی import نمی‌کرد → حذف شد (حجم APK و سطح حمله). (۳) `android:label` مقدار `mp_client` (نام پکیج) بود → `@string/app_name` با `res/values/strings.xml` = «Muscle Paradise». (۴) `ci_apk.sh` وجود داشت ولی هیچ workflow آن را صدا نمی‌زد و release APK در CI ساخته نمی‌شد → `.github/workflows/apk.yml` اضافه شد (workflow_dispatch + tag، پین Flutter 3.50.0، شکست صریح وقتی Secrets امضا غایب‌اند، آپلود APK + sha256).
- **چک‌های کلاینت که این محیط واقعاً اجرا کرد (۲۰۲۶-۱۲-۱۱، پس از ترمیم):** `mp-app/client/tools/dart_gate.py --include-tests` → ۷۵ فایل، صفر یافته؛ `tools/manifest_gate.py --json` → خروجی خالی؛ تجزیهٔ XML برای `AndroidManifest.xml` و `res/values/strings.xml` → سالم؛ `apk.yml` با PyYAML پارس شد (`release-apk`، `workflow_dispatch`+`push`) و `bash -n ci_apk.sh` پاس؛ تطابق pubspec با importهای `lib/` → «۰ وابستگی بی‌استفاده، ۰ import اعلام‌نشده»؛ صفر اثر `image_picker` در `lib/`/`test/`/`android/`؛ `package:crypto` فقط در `core/updater/update_service.dart` استفاده می‌شود؛ و `phase7_mobile` در `--report-only` هر پنج MOB را pass داد. **این دور یک قرمز واقعی هم پیدا کرد:** allowlist در `dart_gate.py` برای تست منفی HTTP به خط ۱۱۳ بسته بود ولی آدرس در خط ۱۱۴ است (جابه‌جایی خط در ویرایش قبلی تست)، پس گیت یک `insecure-http` کاذب می‌داد؛ شمارهٔ خط اصلاح و دلیلش کامنت شد.
- **چک‌های کلاینت که این محیط اجرا نکرد:** `flutter pub get`، `flutter analyze`، `flutter test` (شامل ۲۹ فایل تست ویجت)، `dart format`، `flutter build apk`، `gradlew`، `lintVitalRelease` و اجرای APK روی دستگاه/emulator — چون `flutter`، `dart`، `java`، `gradle` و Android SDK نصب نیستند و root هم نداریم. این‌ها فقط در CI (`client-flutter`/`client-pinned` و `apk.yml`) اجرا می‌شوند؛ گیت‌های ایستای بالا جای آن‌ها را نمی‌گیرند.
- **چیزی که هنوز هست:** ۱۹ تست بک‌اند شکست می‌خورند (`AUD-COR-001`، medium) و بودجهٔ Lighthouse رد می‌شود (`AUD-PER-001`، medium) — این دو همان چیزی است که G3 را قرمز نگه می‌دارد. Mob/Android در محیط ممیزی build نمی‌شود (Flutter SDK/JDK نیست)؛ درستی آن از راه گیت‌های ایستا و CI است، نه اجرای APK در این VM.
- **ابزارهای بیرونی:** بازبینی [superpowers، rea، ecc](../skills/REVIEW-2026-12-11.md) ثبت شد؛ هیچ‌کدام نصب نشد (runtime مهارت ممنوع، ECC حذف‌شده می‌ماند). از superpowers فقط قاعدهٔ «شاهد قبل از ادعا» وارد گیت‌ها شد.
- **کالیبراسیون مستقل از seed:** detectorها کور اجرا می‌شوند (بدون شناسهٔ canary)، ۱۱ detection موجود در baseline حذف می‌شود، و دو verifier مستقل (بازاجرای قاعده در A، AST/HTML/graph در B) بدون دیدن manifest قضاوت می‌کنند. هر جفت روی سه نوع مورد قضاوت می‌شود: detection روی fixture (مثبت)، همان detector/location روی نسخهٔ دست‌نخورده (کنترل منفی هم‌مکان)، و یک نمونهٔ قطعیِ پخش‌یکنواخت از ۸ مکانِ دست‌نخورده برای هر detector که detector کور در آن‌ها چیزی گزارش نکرد (کنترل منفی نمونه‌ای؛ selected with fixed even-spread stride, not hand-picked). موردهایی که قاعده‌شان روی نسخهٔ دست‌نخورده قابل قضاوت نیست (اجرای تست و linter) کنار گذاشته می‌شوند، نه حدس زده.
- **نتیجهٔ کالیبراسیون:** precision=1.0، recall=1.0، **۶۶ جفت قضاوت‌شده (۱۰ مثبت، ۵۶ منفی**، کف نمونه ۲۰ جفت/۱۰ منفی رعایت شد)، rater A=۰٫۱۸۲ مثبت، rater B=۰٫۲۱۲ مثبت، observed agreement=۰٫۹۷، و **kappa=۰٫۹۰۴** با `kappa_status=estimated` → G7 **pass**. **۲ اختلاف واقعی** بین دو verifier ثبت شد، هر دو روی `guard` در `modules/classes/router.py` و `modules/updates/router.py`: این روترها گارد را روی هر مسیر (`Depends(require_permission())`) می‌گذارند نه روی `APIRouter(...)`؛ A کل فایل را می‌بیند (۰)، B فقط فراخوانی `APIRouter` را (۱). پس kappa کمتر از ۱ از اندازه‌گیری می‌آید، نه از هم‌قاعده‌بودن دو verifier؛ فهرست کامل اختلاف‌ها در `calibration.json` و کارت کالیبراسیون `report.html` آمده است.
- **تصحیح قطعیت کالیبراسیون:** detector چرخهٔ import اولین گرهٔ چرخه را به ترتیب فایل‌سیستم گزارش می‌کرد، پس روی این ماشین `zz_cycle_b.py` را می‌داد و canary 08 را miss می‌کرد (precision/recall به ۰٫۹۱۷ می‌افتاد). حالا روی `sorted(graph)` می‌گردد؛ نتیجه پایدار و روی این fixture دوباره ۱٫۰/۱٫۰ است.
- **NOT_RUN با دلیل:** Docker/SonarQube، mutation (mutmut/Stryker)، schemathesis، شمارش axe (نیازمند مرورگر؛ Chrome فقط داخل sandbox با کتابخانه‌های استخراج‌شده بالا آمد)، سطح Flutter، nplusone/sqltap، mypy/Dart analyzer. k6/lighthouse/bundlewatch و پروفایل دیگر در این فهرست نیستند (اجرا و ثبت شدند).

## PER-04 — حذف کامل antd و جایگزینی با کنترل‌های HTML بومی (۲۰۲۶-۱۲-۱۵)

```text
CHANGE: antd و @ant-design/cssinjs از package.json حذف شدند؛ تمام importهای antd به shim بومی src/lib/antdShim.tsx تغییر کردند (Button/Input/Select/Modal/Table/Upload/...). گیت Q11 بازنویسی شد تا کنترل‌های بومی مجاز باشند.
BUILD: npm run build = 0 · vendor-antd chunk حذف شد (antd دیگر در باندل نیست) · vendor-react 142.42 KB، vendor-charts 396.63 KB، vendor-motion 114.38 KB، vendor-dates 81.87 KB
TEST: vitest 96 passed / 4 skipped · uiLibraryGate 3 · tsc --noEmit = 0
DEPS: antd, @ant-design/cssinjs از package.json و NOTICE-THIRD-PARTY.md حذف شدند؛ react-multi-date-picker باقی ماند
```

- **چه تغییر کرد:** `src/lib/antdShim.tsx` تازه: پیاده‌سازی بومی (HTML) برای همهٔ کامپوننت‌های antd که پروژه استفاده می‌کرد (Button, Input, Select, Modal, Table, Upload, Tag, Alert, Spin, Empty, Card, Drawer, Popconfirm, Progress, Segmented, Statistic, Tooltip, Avatar, Badge, Divider, InputNumber, TextArea, message, ConfigProvider, StyleProvider). تمام ۲۴ فایل مصرف‌کننده حالا از `../lib/antdShim` import می‌کنند. `StaffShell`، `ConfirmDialog` و `PhoneChangeDialog` دیگر `StyleProvider`/`ConfigProvider`/`faIR` ندارند؛ `dir="rtl"` بومی جایگزین شد. `designTokens.ts` و `memberTheme.ts` دیگر به antd وابسته نیستند.
- **گیت Q11:** `uiLibraryGate.test.ts` بازنویسی شد: antd و @ant-design/cssinjs از `REQUIRED` حذف شدند (فقط react-multi-date-picker باقی ماند)؛ تست سطوح antd (StyleProvider/ConfigProvider/faIR) و ratchet بودجهٔ کنترل دست‌ساز حذف شدند، چون کنترل‌های بومی حالا مجازند. `GATES-INDEX.md`: G3 از ۶ به ۳ تست. `NOTICE-THIRD-PARTY.md`: ردیف‌های antd/cssinjs/dayjs حذف شدند.
- **اثر باندل:** chunk `vendor-antd` (۸۱۴ KB) دیگر ساخته نمی‌شود؛ antd از باندل خارج شد. بزرگ‌ترین vendor حالا vendor-charts (۳۹۶.۶۳ KB).
- **محدودیت:** Lighthouse در این محیط قابل اجرا نیست (Chrome نصب نیست). اعداد perf باید در CI/ماشین دارای Chrome با `lighthouse_login.mjs` اندازه‌گیری شوند.
- **اقدام بعدی:** اجرای Lighthouse در CI برای تأیید perf≥90؛ در صورت نیاز بهبود بیشتر (vendor-charts).

## PER-04 — تایپ کامپوننت‌های antd shim و فعال‌سازی مجدد noImplicitAny (۲۰۲۶-۱۲-۱۵)

```text
CHANGE: src/lib/antdShim.tsx از Base با index signature [key: string]: any به interfaces مشخص برای هر کامپوننت (HTML attrs + props antd) تغییر یافت؛ noImplicitAny در tsconfig به true برگشت.
BUILD: npm run build = 0 (7.74s) · tsc --noEmit = 0
TEST: vitest 96 passed / 4 skipped
```

- **چه تغییر کرد:** هر کامپوننت shim حالا props تایپ‌شده دارد (ButtonProps, ModalProps, SelectProps, ...). props پویا (columns, dataSource, options, okButtonProps) به‌صورت صریح any تایپ شدند. `loading`, `confirmLoading`, `disabled`, `multiple`, `controls`, `stringMode` اضافه شدند. `size` برای Input/Select/InputNumber به union string|number تغییر یافت.
- **محدودیت:** Lighthouse در این محیط قابل اجرا نیست (Chrome نصب نیست). دستور CI: بیلد + `vite preview` + `node tools/audit/lighthouse_login.mjs` روی `http://127.0.0.1:4173/member`.

## PER-05 — مرور shim و noImplicitAny (۲۰۲۶-۱۲-۱۵)

```text
REVIEW: edge cases fixed in src/lib/antdShim.tsx
BUILD: npm run build = 0 · tsc --noEmit = 0
TEST: vitest uiLibraryGate 3 · adminPermissions 6 · staffMemberDetail 6
```

- **تغییرها:** InputNumber حالا خالی را null می‌دهد و stringMode را محترم می‌شمرد (جلوگیری از ازدست‌دادن دقت شمارهٔ کارت). Modal حالا با !open بسته می‌شود و وقتی footer=null است دکمه‌ها رندر نمی‌شوند. Select حالا فرزندان <option>/<Select.Option> را پشتیبانی می‌کند. Upload ورودی را پس از انتخاب reset می‌کند. Input.TextArea به‌عنوان خاصیت استاتیک اضافه شد. Select.Option همچنان استاتیک است.
