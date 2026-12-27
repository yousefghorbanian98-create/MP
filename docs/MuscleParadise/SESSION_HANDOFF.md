# Handoff جاری — Muscle Paradise

## Snapshot فعلی

> **منبع واحد وضعیت و صف کار:** [PROJECT-TRUTH.md](PROJECT-TRUTH.md). این فایل فقط خلاصهٔ عملیاتی نشست است.
> تاریخ: ۲۰۲۶-۱۲-۲۷ · شاخهٔ کاری: `freebuff/c97621d2232973110ae83d6c` (PR #56 باز)

- **آمادهٔ مرج نهایی PR #56 (۲۰۲۶-۱۲-۲۷):** `origin/main` (`eefcd360`) با `--no-ff` در شاخه ادغام شد؛ همهٔ ۳۷ تعارض دستی حل شد و اصلاحات main حفظ شدند (lazy-loading صفحات عضو + eager بودن `MemberSecurity`، pagination/offset کتابخانهٔ تمرین، skeleton/motion در `MemberAccount`، ارقام فارسی/CSS فشردهٔ `NumberTicker`/`TextReveal`، CSS خارجی `Badge`/`EmptyState`/`ThinkingLoader`، قید یکتای `face_templates`، invalidation کش membership، `psycopg`/`mypy`، گاردهای migration در M58/f9) و قابلیت‌های F10 شاخه هم ماندند. `CheckIn.tsx` روی `now()` از `lib/clock` نشست (`now().getTime()`/`now().toISOString()`) و `eslint-disable` بلااستفاده حذف شد؛ `chat_service.py` نوع `Conversation` بدون نقل‌قول؛ ۸ فایل با Ruff فرمت و خط خالی انتهای `pyproject.toml` حذف شد. F10-09: اولویت `confirmed > waitlisted > cancelled` در رزرو کلاسِ ادغام (تساوی waitlisted ← زمان ثبت زودتر)، `actor_user_id` لاگ‌های ممیزی تاریخی دست‌نخورده و در صورت وجود ارجاع تاریخی حساب تکراری غیرفعال/آرشیو می‌شود (تست با FK فعال). F10-04: `syncQueue` فقط با موفقیت یا `409 duplicate_checkin` قلم را حذف می‌کند؛ ۵۰۰/۴۲۹/۴۰۱/۴۰۳ در صف می‌مانند؛ سرور برای کلید تکراری عضو دیگر ۴۰۹ `duplicate_checkin` می‌دهد. بودجهٔ باندل: `m` + `LazyMotion(domAnimation)` در `MotionProvider` (بدون layoutId در Sidebar/Shop) حجم vendor-motion را از ۳۷٫۵۶ به ۲۵٫۴۳ kB gzip رساند و مجموع از ۳۸۳٫۵۶ به ۳۷۲٫۰۴/۳۷۷ رسید (سقف بالا نرفت).
- **تست کامل Vitest (۲۰۲۶-۱۲-۲۷):** `npx vitest run` کامل: ۱۰۸ فایل PASS / ۴ SKIP، ۷۰۰ تست PASS / ۱۵ SKIP / ۰ FAIL. `pytest` کامل backend در این محیط در ۵ دقیقه تمام نشد (timeout)؛ تست‌های هدفمند همان مسیرها (۱۰۸۸ تست از جمله route/guard/sec09/F10-12..14) PASS.

- **F10-14 قفل/بازکردن حساب کارکنان (۲۰۲۶-۱۲-۲۷):** `modules/admin/roles.py` → `set_user_active` + `POST /admin/users/{id}/lock` و `/unlock`؛ فقط `super_admin` (DENY صریح admin/manager)؛ قفل خود/مالک/عضو مجاز نیست؛ `AuditLog` با `staff_lock`/`staff_unlock`؛ دکمه در `RoleManager` (`lockUser`/`unlockUser` در `adminApi.ts`). قفل از قبل در `is_active` ورود/توکن اعمال می‌شود. تست‌ها: `test_f10_14_staff_lock.py` (۲ passed) و `tests/roleManagerLock.test.tsx` (۱ passed). UI در مرورگر واقعی دیده نشد. F10-15 (SMS WC-806) و F10-16 (چک/قسط WC-807) منتظر تصمیم WC-005 ماندند.

- **F10-13 نمرهٔ ریزش + فهرست لیست انتظار (۲۰۲۶-۱۲-۲۷):** نمرهٔ ریزش (`engine/churn_risk.py` + `GET /admin/analytics/churn-risk` + پنل تحلیل‌ها) و ارتقای خودکار لیست انتظار از قبل بودند. `GET /classes/{class_id}/roster` (coach/reception/manager/admin/super_admin، عضو ۴۰۳) اضافه شد: فهرست نامدار confirmed و waitlisted به ترتیب زمان + شمارش/جای خالی از DB. UI: دکمهٔ «فهرست رزروها» در صفحهٔ کلاس‌ها. تست‌ها: `test_f10_13_class_roster.py` (۲ passed) و `tests/classRoster.test.tsx` (۱ passed). UI در مرورگر واقعی دیده نشد.

- **F10-12 کارت‌های «نیازمند توجه» + پیکرسنجی (۲۰۲۶-۱۲-۲۷):** `modules/admin/attention.py` + `GET /admin/attention` (چهار کارت از رکورد واقعی DB: اشتراک نزدیک انقضا تا ۷ روز، فیش `in_review`، پرداخت `pending`، عضو بدون اشتراک؛ coach/reception مجاز، member ۴۰۳). UI: `components/AttentionPanel.tsx` در داشبورد (فقط نقش‌هایی که صفحهٔ اعضا را می‌بینند). پیکرسنجی: `Jp7EntryPanel` → `POST /assessments/jp7` (فقط coach/manager/admin/super_admin؛ سرور member/reception را ۴۰۳ می‌کند) و `SegmentalPanel` با prop `canEntry` فرم ثبت محیط را برای عضو پنهان می‌کند. `routes.json` بازتولید شد (۱۵۱ مسیر / ۱۷۳ عملیات)؛ `SetupChecklist` مقاوم شد به پاسخ ناقص. تست‌ها: `test_f10_12_attention_anthropometry.py` (۳ passed) و `tests/attentionPanel.test.tsx` (۴ passed). UI در مرورگر واقعی دیده نشد.

- **F10-09 تشخیص/ادغام عضو تکراری (۲۰۲۶-۱۲-۲۷):** `modules/membership/dedupe.py` + `GET /members/duplicates` (گروه‌بندی نام نرمال‌شدهٔ فارسی/عربی + جنسیت، شمارش پرداخت/حضور/اشتراک، پیشنهاد عضو اصلی) و `POST /members/merge` (فقط manager/admin/super_admin؛ انتقال همهٔ جدول‌های وابسته به `member_id`، حل تعارض یکتای رزرو کلاس/قالب چهره/کلید idempotency پرداخت، حذف کاربر تکراری با انتقال ارجاع‌های کاربر، حذف عضو تکراری، `AuditLog` با `member_merge`؛ تراکنش واحد). DENIES در `security/rbac.py` برای member روی duplicates/merge و coach/reception روی merge. UI: `components/DuplicateMembersPanel.tsx` در انتهای `pages/Members.tsx`. تست‌ها: `tests/integration/test_f10_09_member_dedupe.py` (۵ passed) و `tests/memberDedupe.test.tsx` (۲ passed)؛ `apiCoverage` سبز. `routes.json` بازتولید شد (۱۵۰ مسیر / ۱۷۲ عملیات) و knowledge_map/interaction_map بازتولید شدند. UI در مرورگر واقعی دیده نشد. پیش‌تر در همین شاخه: F10-04/F10-07/F10-10 (کامیت `3ff31215`).
- **گیت‌های شواهد/ممیوزی (۲۰۲۶-۱۲-۲۷):** `tool_sweep` اکنون **۲۱ PASS / ۰ FAIL** است. crosswalkهای INV-02/INV-03 بازتولید شدند، `contract-matrix-supplement-2026-12-27.json` برای ۵ endpoint تازه (setup-checklist، attention، finance/anomalies، members/duplicates، members/merge) ساخته شد، `acceptance-matrix` بازتولید شد (PAGE=79 STUDIO=59 NATIVE=6 OPS=5 API_ONLY=24)، و `Math.random` در `CheckIn.tsx` با `crypto.getRandomValues`/شمارندهٔ محلی جایگزین شد (INV-05).

- **بازطراحی «اعضا» به‌عنوان الگوی مرجع (۲۰۲۶-۱۲-۲۵):** `src/pages/Members.tsx` و `src/components/MemberTable.tsx` بازنویسی شدند: فهرست جدولی با ستون‌های هم‌راستا، پروندهٔ چسبان بدون کارت تودرتو، حذف رنگ HSL تصادفی و خط‌های تأکید توکنی، شعاع ۸px (`rounded-lg`) مطابق توکن ۱٫۳٫۰. جدول شعاع `mp-app/studio/DESIGN.md` از `8/12/16` به `4/6/8` اصلاح و الگو در §۱٫۹ ثبت شد. باندل `376.97/377 kB`؛ تست‌های `staffMemberDetail`/`staffMemberSearch`/`motion`/`a11y`/`rawPaletteGate`/`uiLibraryGate`/`dashboard` سبز.
- **رفع باقی‌ماندهٔ مرور (۲۰۲۶-۱۲-۲۵، کارنشده/uncommitted):** حذف `tracking-tight`/`tracking-[-0.02em]` از ۶ عنوان فارسی (`App.tsx`، `TopBar.tsx`، `Login.tsx`، `Landing.tsx`، `Members.tsx`)؛ حذف `opacity-70` از دکمهٔ غیرفعال `MemberTodayProgram.tsx` و `opacity-60` از شمارندهٔ `FoodLibrary.tsx`؛ `Badge.tsx` پیش‌فرض ۱۱px → ۱۲px؛ تبدیل h3 سطح‌بالا به h2 در `Settings`، `Nutrition`، `Assessment` و پنل‌های `Programs` (`OfflineCachePanel`، `RoleManager`، `AdminPermissions`، `AdaptiveNutritionPanel`، `Jp7TrendCard`، `SegmentalPanel`، `RemindersPanel`، `VolumePanel`، `ReadinessPanel`، `AutoregPanel`، `ExerciseLibrary`، `FoodLibrary`) تا در حالت خالی/بارگذاری هم پرش h1→h3 نباشد. تأیید: `tsc`، `eslint`، `npm run build`، ۲۴ فایل تست (۱۷۴ تست)، `bundle_budget` (376.62/377)، `contrast_audit`، `slop_scan`، `docs_gate`، `repo_hygiene_gate`، `tool_usage_gate`، `tool_sweep` همه PASS.
- **رفع P0های Impeccable (۲۰۲۶-۱۲-۲۵، کارنشده/uncommitted):** کنتراست دکمهٔ لیمویی (`StateView.tsx`، `SaveRow.tsx`: `text-ink` → `text-bg`)؛ کنتراست متن کمکی/placeholder (`text-ink-dim/70` → `text-ink-dim` در `Sidebar`، `TopBar`، `RemindersPanel`)؛ حذف `tracking` فارسی از برچسب بخش `TopBar` و گروه‌های `Sidebar`؛ همهٔ `text-[10px]`/`text-[11px]` در ۳۰ فایل `src` به `text-xs` (کف ۱۲px)؛ پرش عنوان در `Dashboard`، `CheckIn`، `Programs`، `Chat` با تبدیل h3 اولین به h2. اسکن دوبارهٔ Impeccable روی ۸ مسیر نمونه: بدون `wide-tracking`، `undersized-ui-text`، `tiny-text`، `low-contrast` و `skipped-heading`؛ باقی‌مانده P1 (هاله، `nested-cards`، `dark-glow`) و سرریز ستون `checkin`.
- **رفع P1های Impeccable (۲۰۲۶-۱۲-۲۶، کارنشده/uncommitted):** حذف هاله‌های شعاعی (`body`، `.mp-shell-bg`، `.mp-app`/`::after`، `.mp-auth-stage`)؛ حذف سایهٔ رنگی از `.btn-primary` و toast؛ `surface-inset` بدون مرز و `StateView` با `surface-inset` (خطا/آفلاین/خالی/اسکلت) + `p-5` در حالت خالی؛ حذف مرز از کاشی‌های ورود و ردیف‌های درونی عضو (`MemberAccount`، `MemberPayments`، `MemberWallet`، `MemberInbox`، `MemberChat`)؛ سقف `max-h-[26rem] overflow-y-auto` برای فهرست ورودهای `CheckIn`. اسکن زندهٔ دوبارهٔ ۲۳ مسیر (`--no-advisory`): **۰ یافته**؛ سپس ۲ `border-accent-on-rounded` در `CheckIn.tsx:47` (قاب اسکنر) با حذف `rounded-tr/tl/br/bl-[28px]` از گوشه‌های قاب رفع شد و پاس منبع روی ۱۱۲ فایل **۰ یافته** شد. `tsc`/`eslint`/۵ فایل تست (۳۴ تست)/`bundle_budget` (376.36/377)/`contrast_audit`/`slop_scan` PASS. `npm run build` و بازتولید `evidence/screens-baseline/` (۱۷ عکس + `profile.json`، سرریز افقی صفر) انجام شد.
- **بازتولید baseline پس از تایپوگرافی (۲۰۲۶-۱۲-۲۶):** پس از commit تایپوگرافی (`e1ca740b`)، استودیو دوباره ساخته شد و `evidence/screens-baseline/` با همان اسکریپت پین‌شده بازتولید شد (۱۷ عکس + `profile.json`، `studio_commit` = `e1ca740b`، سرریز افقی صفر؛ فقط `02-dashboard.png` و `05-checkin.png` تفاوت بایتی داشتند). کامیت baseline: `ad826bba`؛ `visualBaselineGate` ۵/۵ PASS.
- **بازتولید baseline + اسکن زنده (۲۰۲۶-۱۲-۲۵، کارنشده/uncommitted):** `evidence/screens-baseline/` با ۱۷ اسکرین‌شات + `profile.json` با build تازه بازتولید شد. اسکن زنده روی `settings`، `nutrition`، `assessment`، `programs`، `members`، `dashboard`، `checkin`، `login`، `member`، `member/today`: یافته‌های دور قبلی دیده نشدند؛ باقی‌مانده P1: `radial-spotlight-glow` (همهٔ صفحه‌ها)، `nested-cards` (`dashboard`/`member`/`login`)، `dark-glow`+`cramped-padding` (`programs`)، `first-viewport-column-overflow` (`checkin`).
- **صف اجرای کامل نشست ۲۰۲۶-۱۲-۲۶:** همهٔ کارهای افتاده (۳۳ قلم) در `PROJECT-TRUTH.md` §۹ به ترتیب اجرا ثبت شد تا فراموش نشود. تصمیم‌های باز از کاربر گرفته می‌شود، سپس بدون توقف اجرا می‌شود.
- **ممیزی Impeccable (`pbakaus/impeccable`):** پاس منبع روی ۱۱۲ فایل: ۲ `border-accent-on-rounded` در `CheckIn.tsx:47` + یک advisory شبکهٔ خطی در `index.css:174`. پاس صفحه روی ۲۷ مسیر: ۲۰۵ یافته (۵۶ `wide-tracking`، ۵۰ `undersized-ui-text`، ۳۵ `tiny-text`، ۲۵ `radial-spotlight-glow`، ۱۶ `low-contrast`، ۱۱ `nested-cards`، ۴ `skipped-heading`، ۴ `dark-glow`، ۳ `cramped-padding`، ۱ سرریز ستون در `checkin`). گزارش در `evidence/2026-12-25/impeccable-review.md`؛ رفع یافته‌ها کار نشست بعد است.

- baseline بصری `evidence/screens-baseline/` در ۲۰۲۶-۱۲-۲۵ با پالت Vantage و بدون hairline بازتولید شد (۱۷ عکس، همان پروفایل `mp-studio-pinned-v1`، سرریز افقی صفر، `screens_diff` ۰ رگرسیون، `visualBaselineGate` ۵/۵ PASS). `install_chromium.sh` اصلاح شد (نام فایل‌های `.tar.br`، `--remote-allow-origins=*`، و `fonts-usable.conf` با Vazirmatn برای جلوگیری از خالی‌ماندن متن فارسی).
- کار روی `main` یک‌دست شد: دو کامیت `d4752268` (UX-04/PER-05) و `45818a55` (PER) با fast-forward به `main` رسیدند و تغییرهای ثبت‌نشدهٔ پالت/چیدمان (۶۲ فایل) سالم روی `main` منتقل شد.
- تناقض‌های مستندات با کد رفع شد:
  - README: «هجده صفحه» (به‌جای شانزده) + فهرست کامل صفحه‌ها؛ رنگ نشان RTL از بنفش به زمرد.
  - AGENTS: `G1…G57` (به‌جای `G1…G49`).
  - `mp-app/studio/DESIGN.md` و `docs/MuscleParadise/design/DESIGN.md` و `design-system.md`: پالت نسخهٔ ۱٫۳٫۰ «Vantage: آبی-سیاه + لیمویی» (`#04090C`/`#BCF053`/`#CCFC76`/`#EBEFF2`)، شیم بومی کنترل‌ها (`antd` حذف شده)، یک امضای بصری در هر صفحه، نسبت‌های کنتراست تازه. وابستگی hairline حذف شد (~63 kB gzip)؛ بودجهٔ باندل به ۳۷۷ kB رسید.
  - `UI-CONTROLS-Q11.md`، `ARCHITECTURE-LAYERS-AND-STAGES.md`، `project-guide/03` (+ بازتولید `PROJECT_GUIDE.fa.md`)، دو سند `architecture/*2026-11-23*`: وضعیت antd و پالت تاریخی با یادداشت/اصلاح مشخص شد.
  - `GATES-INDEX`: سقف فعلی G54 = ۸؛ `TOOLING-MATRIX`: شمارش Vitest و غلط تایپی؛ `PROJECT-TRUTH`: ردیف Q11 و ردیف یک‌دست‌سازی شاخه‌ها؛ بستهٔ برند M103 «تاریخی» علامت خورد.
- کد هم‌راستا با پالت: `.mp-shell-bg` از هالهٔ بنفش/سیان به زمردی/طلایی؛ `.text-warning` از `#6f4a00` به `var(--m-warning-text)`؛ ۱۹ کلاس بی‌توکن `*-gold` در ۹ فایل TSX به `*-accent` تغییر کرد.
- شاخه‌های محلیِ اضافی حذف شدند: `fix/audit-accepted-pillow-cve`، `freebuff/c97621d2232973110ae83d6c`، `backup/pre-rebase-111fca9`، `local-main-backup`، `freebuff-base`. شاخهٔ `freebuff/a53d…` (worktree نشست دیگر) و شاخه‌های `origin/*` دست‌نخورده‌اند؛ `origin/main` هنوز پشت `main` محلی است و push نشده.
- `RELEASE = NO-GO`؛ `BUILD-SATURATED=yes`؛ `open_required=10`؛ G54 سقف ۸؛ نقش `member` در AuthContext و مسیرهای `/member/*` موجود است.

## نتیجه و شواهد آخرین کار (۲۰۲۶-۱۲-۲۴)

```text
python3 scripts/docs_gate.py                  PASS (41 فایل، 686 لینک)
python3 scripts/assemble_project_guide.py --check   PASS
python3 scripts/knowledge_map.py --check      PASS (168 عملیات · 36 سطح · 65 جدول · 57 گیت)
python3 scripts/interaction_map.py --check    PASS (36 سطح، 168 مسیر، رانش صفر)
python3 scripts/tool_usage_gate.py            PASS (23 بسته · 34 اسکریپت)
python3 scripts/repo_hygiene_gate.py          PASS
python3 scripts/quality/contrast_audit.py     PASS (0 شکست از 15)
python3 scripts/quality/slop_scan.py          PASS
cd mp-app/studio && npx tsc -b                exit 0
cd mp-app/studio && npx eslint .              exit 0
cd mp-app/studio && npx vitest run tests/{rawPaletteGate,brandGate,visualBaselineGate,motionRespectGate,uiLibraryGate,design-tokens,gateIndexGate}  → 7 فایل، 46 تست PASS
```

- اجرا نشد: build کامل Vitest/Vite و تست‌های backend در این نشست؛ مرورگر/پیش‌نمایش برای تغییر `.mp-shell-bg` دیده نشد (نیاز به بازبینی چشمی).
- محدودیت‌ها مثل قبل: Flutter SDK، semgrep، pip-audit، gitleaks، Docker و دستگاه واقعی در sandbox نیستند → `BLOCKED`/`UNKNOWN`. CI واقعی GitHub Actions از این محیط اجرا نشد.

## اقدام بعدی

1. صف کامل ۳۳ قلمی در `PROJECT-TRUTH.md` §۹ را اجرا کن (پس از گرفتن تصمیم‌های باز از مالک): PR #56، mypy، F10-01/04/06/07/09/10/12/13/14-16/17/18/20، سطح ۳ release/infra، سطح ۴ تصمیم‌ها، سطح ۵ debt/audit، سطح ۶ شواهد. قلم بعدی طبق ترتیب §۹: **WC-005** (تصمیم مالک دربارهٔ SMS و چک/قسط برای F10-15/16)، سپس F10-17.
2. فایل‌های untracked (`evidence/audit-2026-12-22-perf/`، `evidence/audit-2026-12-22-uxcheck/`، `mp-app/studio/preview-member-home.png`، `verify-screens/`) را stage نکن.
3. هر نشست را با `python3 scripts/tool_usage_gate.py` و `python3 scripts/quality/tool_sweep.py` شروع و تمام کن؛ پس از هر تغییر مستندات `docs_gate`، `assemble_project_guide --check`، `knowledge_map --check` و `interaction_map --check` را بزن.
4. برای endpoint تازه، زنجیرهٔ شواهد را دوباره بساز: `python3 scripts/crosswalk_v2.py --out evidence/2026-11-27/INV-0{2,3} --kind ...` (فقط روی درخت تمیز) ← commit؛ `.venv/bin/python scripts/contract_matrix_supplement.py --write` با `MP_ENVIRONMENT=development` (endpoint را در `ENDPOINTS` اضافه کن) ← `python3 scripts/inv09_acceptance.py --write` ← commit؛ اگر inv09 مسیر را API_ONLY دید، ردیفش را در `evidence/2026-11-27/INV-09/api-only.json` اضافه کن.

## قالب به‌روزرسانی برای نشست‌های بعد

```text
## Snapshot فعلی
تاریخ، شاخه، وضعیت کوتاه (ارجاع به PROJECT-TRUTH)

## نتیجه و شواهد آخرین کار
دستورها و خروجی واقعی؛ چه چیزی اجرا نشد و چرا

## اقدام بعدی
اقدام دقیق بعدی از صف PROJECT-TRUTH
```
