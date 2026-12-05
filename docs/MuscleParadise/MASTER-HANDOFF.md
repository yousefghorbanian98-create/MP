# MASTER HANDOFF — کل مسیر، یک‌جا (۲۰۲۶-۱۱-۳۰)

> **قانون اول این سند:** هر عددی که این‌جا می‌بینی، **یک فرمان** دارد که دوباره تولیدش
> می‌کند. هیچ عددی از حافظه نوشته نشده. اگر سند و منبع اختلاف داشتند، **منبع درست است**
> و سند باید اصلاح شود.
>
> **قانون دوم:** هر چیزی که فقط در حافظهٔ سندباکس باشد، وجود ندارد. سندباکس نابود
> می‌شود؛ دستور می‌ماند. برای همین همهٔ ابزارهای محیطی در
> `scripts/dev/sandbox/` **commit** شده‌اند.

---

## ۰. اگر فقط ۶۰ ثانیه داری

```bash
git clone https://github.com/yousefghorbanian98-create/MP.git && cd MP
git checkout arena/3c08bfbd-mp

bash scripts/dev/sandbox/run_ui.sh        # venv + migrate + seed + backend + studio
# → استودیو: http://127.0.0.1:5173/login   ورود: 09120000001 (کد OTP در پاسخ/UI می‌آید)

cd mp-app/backend && ../../.venv/bin/python -m pytest -q    # همهٔ تست‌ها
```

وضعیت لحظه‌ای را همیشه با این بخوانید، نه از این سند:

```bash
bash scripts/dev/sandbox/status.sh
```

---

## ۱. نقشهٔ مسیر — ۲۶ دور، ۴ زیردور، ۴۹ گیت

پروژه در ۲۶ دور ساخته شد؛ از دور ۲۴ به بعد هر دور یک «گیت» با یک جهشِ قرمز بست.
از دور ۲۶، دور به زیردور شکست (چون هر زیردور یک کلاس خطای مستقل داشت):

| دور | چه چیزی بسته شد | گیت | جهش |
|---|---|---|---|
| ۱–۲۳ | ساخت هسته: auth/OTP، نقش‌ها، پول، برنامه، چت، آفلاین، PWA، استودیو | G1…G40 | M1…M82 + M85…M108 |
| ۲۴ | پوش (VAPID) + مرز آفلاین | G41، G42 | M83، M84 |
| ۲۵ | کش آفلاین رمزشده + سیگنال‌های امنیتی | G43، G44 | M88، M89، M90 |
| ۲۶-الف | `.gitleaksignore` درست‌شکل | G45 | M91…M94 |
| ۲۶-ب | جدا کردن اسکن درخت از تاریخچه | G46 | M95…M99 |
| ۲۶ (اصلی) | بکاپ رمزشده + پروفایل استقرار | G47، G48 | M100…M108 |
| ۲۶-ج | خوانندهٔ نمرهٔ جهش + دو شکاف G47 | G49 | M109…M113 |

**گیت‌ها فقط با نام مالک ساخته می‌شوند** — نه چون بیلدر لازم دید. هر گیت یک فایل تست،
یک ردیف در `docs/MuscleParadise/GATES-INDEX.md`، و یک ستون جهش دارد.

### جدول گیت‌ها (شناسه + جهش)

| گیت | شناسه | جهش |
|---|---|---|
| G1 | `STAFF_WRITES_403` | M1, M2, M16 |
| G2 | `STAFF_ROUTE_COMPLETENESS` | M7 |
| G3 | `UI_LIBRARY_BUDGET` | Q11-budget |
| G4 | `MEMBER_CHAT_NO_OPTIMISTIC` | M12b |
| G5 | `PAYMENT_NO_APPROVE` | M13a, M13b |
| G6 | `BOOKING_STATUS_FROM_SERVER` | M14, M15b |
| G7 | `RECEIPT_REVIEW_CONTRACT` | M17, M18b |
| G8 | `PROGRAM_REVIEW_SERVER_TRUTH` | M19, M20 |
| G9 | `MONEY_SERVER_SOURCE` | M21, M22 |
| G10 | `A11Y_KEYBOARD_AND_RTL` | M23, M24 |
| G11 | `GATE_INDEX_COMPLETE` | M25, M26, M27 |
| G12 | `SEC09_ROLE_MATRIX` | M28 |
| G13 | `RETENTION_POLICY_HONOURED` | M29, M86, M87 |
| G14 | `SEC09_POLICY_DENIED` | M31, M32 |
| G15 | `SENSITIVE_FIELD_SCOPING` | M33, M34 |
| G16 | `COVERAGE_THRESHOLDS_PINNED` | M35 |
| G17 | `SAFETY_SCREEN_GATE` | M36 |
| G18 | `FACE_SELF_ENROLL` | M37 |
| G19 | `FINANCE_GRANT_MATRIX` | M38 |
| G20 | `SESSION_POLICY_AND_REVOCATION` | M39 |
| G21 | `OTP_LOGIN_CONTRACT` | M40 |
| G22 | `IDENTITY_FROM_SERVER` | M41 |
| G23 | `STUDIO_ROUTE_GUARD` | M42 |
| G24 | `VERIFY_AUDIT_COMPLETENESS` | M53 |
| G25 | `INV_CROSSWALK_ACCEPTANCE` | M43…M50, M76, M77 |
| G26 | `WEB_RUNTIME_BOUNDARY` | M54 |
| G27 | `DEEP_LINK_AND_RETURN` | M55 |
| G28 | `PRIVACY_NO_SECRET_LOGGING` | M56 |
| G29 | `OPS_ALERT_COVERAGE` | M58, M59 |
| G30 | `PRODUCTION_CONFIG_VALIDATOR` | M60 |
| G31 | `EVIDENCE_BUNDLE_MANIFEST` | M61 |
| G32 | `ALERT_METRICS_EXPORTED` | M62, M63, M64 |
| G33 | `STATUS_MATRIX_HONEST` | M65, M66 |
| G34 | `PARTIAL_HONESTY` | M67 |
| G35 | `WEB_SHELL_CONTRACT` | M68 |
| G36 | `RECEIPT_PRIVACY` | M69 |
| G37 | `CARD_TO_CARD_ONLY` | M70, M72, M73 |
| G38 | `TELEMETRY_MINIMUM` | M71 |
| G39 | `FAMILY_AUDIT_COMPLETE` | M74, M75 |
| G40 | `RELEASE_READINESS_HONEST` | M78…M82, M107, M108 |
| G41 | `PUSH_VAPID_BINDING` | M83 |
| G42 | `OFFLINE_SCOPE_HONOURED` | M84 |
| G43 | `OFFLINE_CACHE_ENCRYPTED` | M88 |
| G44 | `SECURITY_SIGNALS_VISIBLE` | M89, M90 |
| G45 | `GITLEAKS_IGNORE_WELL_FORMED` | M91, M92, M93 (M94 عمداً سبز) |
| G46 | `TREE_SCAN_SEPARATE_FROM_HISTORY` | M95…M98 (+M99 کنترلی) |
| G47 | `BACKUP_ENCRYPTED_AT_REST` | M100…M103, M112b, M113 |
| G48 | `DEPLOYMENT_PROFILE` | M104, M105, M106 |
| G49 | `MUTATION_SCORE_READER_IS_HONEST` | M109, M110, M111 |

> شمارش تست هر گیت **در `GATES-INDEX.md`** است و با شمارش واقعی فایل مقایسه می‌شود
> (`gateIndexGate.test.tsx`)؛ این‌جا عمداً تکرار نشده تا دو عدد از هم جدا نشوند.

---

## ۲. اعداد لحظه‌ای (هر کدام با فرمانش)

| عدد | مقدار | چطور دوباره شمرده می‌شود |
|---|---|---|
| گیت‌ها | ۴۹ (`G1…G49`) | `grep -cE '^\| G[0-9]+ \|' docs/MuscleParadise/GATES-INDEX.md` |
| آخرین شناسهٔ جهش | `M113` | `grep -rhoE '\bM[0-9]{1,3}\b' docs/MuscleParadise/GATES-INDEX.md \| sed 's/M//' \| sort -n \| tail -1` |
| تست بک‌اند | **۲۶۴۶ passed / ۲ skipped** | `cd mp-app/backend && ../../.venv/bin/python -m pytest -q` |
| تست استودیو | **۵۶۰ passed / ۱۵ skipped** (۸۳ فایل pass، ۴ skip) | `cd mp-app/studio && npx vitest run` |
| پوشش per-directory | همه بالای آستانه (`modules 92.9٪`, `app 97.1٪`, …) | `cd mp-app/backend && bash scripts/coverage_run.sh` |
| نمرهٔ جهش (یک ماژول، واقعی) | ۴۷ از ۹۲ = **۵۱٪** روی `manual_transfer_policy.py` | `mutmut run --paths-to-mutate modules/payments/manual_transfer_policy.py …` |
| شاهدها | ۷۶ پوشه · ۳۰۳ فایل | `find evidence -type d -mindepth 2 -maxdepth 2 \| wc -l` |
| اسکرین‌شات | ۱۹ PNG (+ زیپ) | `ls evidence/2026-11-30/screens/*.png \| wc -l` |
| فایل‌های ردگیری‌شده | ۱۸۸۰ | `git ls-files \| wc -l` |

وضعیت محصول: `BUILD-SATURATED = no` · **`RELEASE = NO-GO`** (تصمیم مالک) ·
`CVE_QUEUE = 13 (1 high, 10 moderate, 2 low)`.

---

## ۳. شاهدها — کجا چیست

```
evidence/
  2026-11-23/   پایه‌های INV/DOC (crosswalk، baseline)
  2026-11-27/   ۶۳ پوشه — بدنهٔ اصلی: BATCH-A…I، G41، GATE-INDEX، MEM-01…، INV-01…، SEC-…
  2026-11-29/   …
  2026-11-30/   SCREENS.md + screens/*.png + zip اسکرین‌شات‌ها
  m60/          شاهد M60 (کدهای خطای یکدست)
```

هر ادعای یک دور، یک فایل متنی در همان پوشه دارد. نمونه‌های تازه:

| فایل | چه چیزی را اثبات می‌کند |
|---|---|
| `evidence/2026-11-27/BATCH-I/round-26j.txt` | دور ۲۶-ج: G49 + دو شکاف G47 + وضعیت CI |
| `…/round-26j-mutations.txt` | M109–M111 با `assert t != before` |
| `…/round-26j-g47-gaps.txt` | M112 (معادل)، M112b، M113 روی گیت قبلی/جدید |
| `…/lesson-9-equivalent-mutants.txt` | درس ۹ + اجرای مستقل tar.gz/پارچه |
| `evidence/2026-11-30/SCREENS.md` | اپ اجراشده، حساب‌ها، ادعای هر عکس، ضعف‌ها |
| `evidence/2026-11-27-SKILLS/` | نصب مهارت‌های بیرونی + تحلیل دلتای دو بستهٔ handoff ([README](../../evidence/2026-11-27-SKILLS/README.md)) |

---

## ۴. دو تبار — و چیزی که در خطر است

این پروژه **دو خط موازی** دارد؛ اشتباه گرفتنشان گران است:

```text
تبار A (این مخزن، تبار رسمی)              تبار B (پکیج Chat2DB v2.0)
────────────────────────────────           ─────────────────────────────
شاخه: arena/3c08bfbd-mp                    شاخه: arena/c1fb460b-chat2db
نوک:  24b4442                              docs/MP-HANDOFF.zip (۱۸ فایل، ۳٬۳۶۷ خط)
گیت‌ها: G1…G49                              تاریخ: ۲۰۲۶-۱۲-۰۲
تست: 2646/2 بک‌اند · 560/15 استودیو         ادعا: HEAD 557937f، ۴۰۳ روی push، NEXT=P0-1
وضعیت: push شده، CI سبز                     وضعیت: کامیت‌هایش **در این مخزن نیست**
```

### آنچه واقعاً در خطر است (بررسی‌شده، نه حدس)

| ادعای تبار B | بررسی من |
|---|---|
| `git push origin arena/3c08bfbd-mp` ⇒ ۴۰۳ | در این سندباکس push **کار می‌کند** (دسترسی متفاوت است) |
| کامیت‌های `0d0b62b`, `557937f`, `8875164`, `ac42e1f`, `57639b6` | `git cat-file -t` ⇒ **همه «نیست»** در این مخزن |
| فایل‌های `AuditMuscleMap.tsx`, `showcase.html`, `tokens.html`, `NOTES.md`, `BUILD-LOG.md`, `MuscleMap.tsx` | در MP **صفر** فایل؛ اما در Chat2DB تحت `docs/mp-inv-redo/` **موجودند** |
| «۱۸ گیت در ۵ لایه» در `GATES-REFERENCE.md` | نام‌گذاری تبار B است، نه G1…G49 این مخزن — دو شمارش مختلف |

**آرشیو:** خودِ آن بستهٔ ۱۸ فایلی در همین مخزن نگه داشته شد تا اگر شاخهٔ Chat2DB هم برود از دست نرود — `docs/MuscleParadise/archive/MP-HANDOFF-2026-12-02.zip` (۵۵٬۹۷۷ بایت).

**نتیجه:** خروجی‌های تبار B (HTMLها، طراحی، لاگ‌ها) در **Chat2DB** سالم‌اند، ولی
**تغییرات کد MP** آن تبار (چه چیزی در `mp-app/studio` عوض شد) فقط در همان سندباکس
است. اگر آن سندباکس برود، تفاوت کد باید از `docs/mp-inv-redo/builder-kit/code/` و
`muscle-map/` بازسازی شود، نه از گیت.

### کاری که باید بکند (مالک یا بیلدر بعد)
1. از سندباکس تبار B: `git format-patch origin/arena/3c08bfbd-mp..HEAD -o /tmp/patches`
   و همان پچ‌ها را به این شاخه بیاورید (یا مستقیماً push با دسترسی درست).
2. `docs/mp-inv-redo/` را با `GATES-INDEX` این مخزن **one-to-one** نکنید؛ دو سیستم
   شمارش‌اند. تبار B باید بگوید «G50/M114» یعنی ادامهٔ G49/M113 **این** شاخه.

---

## ۵. موجودی سندباکس — چه چیزی فقط محلی بود (و حالا دستور شد)

| مسیر | ماهیت | اگر سندباکس برود | راه بازگشت (commit شده) |
|---|---|---|---|
| `.venv/` | محیط پایتون | می‌رود | `bash scripts/dev/sandbox/run_ui.sh` |
| `mp-app/backend/mp.db` | SQLite + دادهٔ نمایشی | می‌رود | `alembic upgrade head` + دو seed |
| `mp-app/backend/.mutmut-cache` | cache جهش | می‌رود | `mutmut run` (شبانه) |
| `mp-app/backend/mutants/` | کپی جهش‌ها | می‌رود | خودکار ساخته می‌شود |
| `/tmp/mp-chromium` | مرورگر ۱۸۳MB | می‌رود | `install_chromium.sh` |
| `/tmp/chrom/cdp.py`, `shoot.py` | رانندهٔ مرورگر | می‌رود | **حالا در `scripts/dev/sandbox/`** |
| `/tmp/seed_demo.py`, `seed_ops.py` | دادهٔ نمایشی | می‌رود | **حالا در `scripts/dev/sandbox/`** |
| `evidence/**` | شاهدها | **می‌ماند** (گیت) | `git clone` |
| اسکرین‌شات‌ها | ۱۹ PNG | **می‌ماند** (گیت + زیپ) | لینک در `SCREENS.md` |

---

## ۶. یافته‌های تازهٔ همین مسیر (با شاهد، بدون ادعای بیش از حد)

### F-1 — ورود کارکنان، پروفایل «عضو» می‌سازد 🔴 واقعی

`mp-app/studio/src/auth/AuthContext.tsx:65` بعد از هر ورود `GET /members/me` صدا می‌زند،
و `mp-app/backend/modules/membership/router.py` در همان مسیر می‌نویسد «ساخت خودکار در
اولین ورود» و **بدون بررسی نقش** یک ردیف `members` می‌سازد.

شاهد مشاهده‌شده در همین دور (SQL روی `mp.db` بعد از سه ورود):

```
09120000001 manager     member_id=13 goal=      ← سارا محمدی (کارکنان!)
09120000003 super_admin member_id=14 goal=      ← مالک باشگاه (کارکنان!)
```

اثر: فهرست «اعضا» و شمارش داشبورد باد می‌کند (در اسکرین‌شات `02-dashboard.png`، ۱۳ عضو
دیده می‌شود در حالی که فقط ۱۲ عضو واقعی seed شده بود).
**اصلاح پیشنهادی:** در `/members/me` فقط برای `role == "member"` بساز؛ برای کارکنان
`404`/`403` بده و UI به `admin/profile` تکیه کند. (اصلاح انجام **نشده** — تغییر رفتار
محصول است و تصمیم/گیت خودش را می‌خواهد.)

### F-2 — پروفایل عضو، مقادیر خام موتور را نشان می‌دهد 🟡 UI

`12a-member-home.png`: «هدف ثبت‌شده: hypertrophy»، «جنسیت: male». برچسب فارسی ندارد.

### F-3 — بنر «نسخهٔ جدید» روی همهٔ صفحه‌ها 🟡 UI

در ۱۹ عکس، بنر PWA پایین وسط است و بخشی از فهرست را می‌پوشاند (مثلاً ردیف آخر «اعضا»).

### F-4 — `HANDOVER.md` عدد کهنه داشت 🟢 بسته شد

«۴۴/۴۴ گیت» می‌گفت در حالی که فهرست ۴۸ بود؛ با G49 شد ۴۹. اصلاح شد (این دور).

### F-6 — پکیج تبار B خودش ناقص است 🟡 سند

`00-START-HERE/START.md` سه فایل را آدرس می‌دهد که **در زیپ نیستند**:

```
02-STATE/CONTINUE-CARD.md      ← «اگر نشست قطع شد، از اینجا ادامه بده»
04-REVIEW-SYSTEM/SELF-AUDIT.md ← «۱۲ سؤال قبل از DONE»
07-APPENDIX/HISTORY.md         ← «چه چیزی ساخته شد، با چه شاهد»
```

و `INDEX.txt` می‌گوید «۱۸ فایل»، در حالی که زیپ ۱۹ فایل دارد (شمارش با
`unzip -Z1 | grep -v '/$' | wc -l`). یعنی همان سه فایلِ گم‌شده، ستون «ادامه بده» و
«خودبازرسی» و «تاریخچه» را می‌بردند.
**درس:** «هیچ چیز گم نشود» را نمی‌شود به یک پکیج سپرد؛ باید **فرمان بازتولید** باشد.

### F-5 — اجرای `mutmut` قطع‌شده، سورس را جهش‌خورده می‌گذارد 🟢 ثبت شد

`timeout` روی mutmut ⇒ `service.py` یک خط تغییرکرده + `service.py.bak`. همیشه بعدش
`git status`. `*.py.bak` به `.gitignore` رفت.

---

## ۷. بازها و مسدودها (صادقانه)

| مورد | وضعیت | چه چیزی لازم است |
|---|---|---|
| اجرای شبانهٔ mutmut | **نوشته شد، اجرا نشده** | GitHub رویداد `schedule`/`workflow_dispatch` را فقط برای فایلِ روی `main` فعال می‌کند ⇒ تا merge مالک |
| کف نمرهٔ جهش | `vars.MUTATION_FLOOR = 0` | بعد از چند شب عدد واقعی، مالک بالا ببرد (امروز ۴۲–۵۳٪) |
| تبار B (کامیت‌های ۴۰۳) | **در خطر** | پچ‌ها از آن سندباکس یا دسترسی push |
| `RELEASE` | **NO-GO** | تصمیم مالک |
| `Secret MP_BACKUP_PASSPHRASE` | در انتظار مالک | دو نسخه کاغذ/گوشی |
| F-1 (عضوِ جعلی کارکنان) | **باز** | تصمیم: اصلاح + تست + گیت تازه (نام مالک) |

---

## ۸. چک‌لیست پایان هر نوبت (قانون‌ها)

1. **PUSH-OR-IT-DIDN'T-HAPPEN** — اگر push نشده، انجام نشده.
2. `claimed_sha == tested_sha`؛ در غیر این صورت `NOT_RUN` نه `PASS`.
3. هر جهش اول `assert t != before`، و **قبل از گفتن «گیت کور است»** ثابت کن جهش
   **رفتار** را عوض می‌کند، نه فقط فایل را (درس ۹).
4. عدد دستی = باگ. عدد از منبع، یا حالت «نامعلوم».
5. گیت تازه فقط با نام مالک؛ شماره از `GATES-INDEX`، نه از حافظه.
6. `RELEASE = NO-GO`، هیچ merge‌ای توسط بیلدر.
7. **FETCH-ALL-BEFORE-ANY-CLAIM** — پیش از هر ادعای «همگامم»، مطمئن شو fetch واقعاً
   شاخه را می‌آورد: اگر `git config --get remote.origin.fetch` برابر
   `+refs/heads/main:refs/remotes/origin/main` باشد، فقط `main` می‌آید و بقیهٔ شاخه‌ها
   کهنه می‌مانند. اصلاح: `git config remote.origin.fetch "+refs/heads/*:refs/remotes/origin/*"`.
8. **دو چرخهٔ متوالیِ فقط-سند مجاز نیست** — هر چرخه باید یک تغییر واقعی در محصول،
   تست، یا ابزار داشته باشد. اگر چرخه صرفاً سند بود، چرخهٔ بعد باید کد باشد.
9. **میوتیشن تازه = اثبات قرمز شدن** — هر تست تازه یک بار با تغییر عمدی باید قرمز شود
   (`python3 scripts/quality/prove_mutations.py`). تستی که هرگز قرمز نشده، چیزی را قفل
   نمی‌کند.

---

## ۸-الف. سه تلهٔ عملی (از بستهٔ handoff، با تأیید محلی)

از ۱۲ تلهٔ `07-APPENDIX/TRAPS.md` فقط سه‌تا در این شاخه قابل‌اعمال‌اند؛ بقیه مخصوص
درخت تبار دیگر بودند (جزئیات در [TODO](TODO-HANDOFF-DELTA-2026-11-27.md)).

1. **کلاس Tailwind که ساخته نمی‌شود.** کلاس ساخته‌شده از رشتهٔ پویا
   (`` `h-${n}` ``) در بیلد وجود ندارد و بی‌صدا بی‌اثر است. تشخیص:
   `grep -n 'className={\`' src` و سپس بررسی دستی. `tsc` و `jsdom` هیچ‌کدام این را
   نمی‌گیرند — فقط عکس واقعی نشان می‌دهد.
2. **`IntersectionObserver` در اسکرین‌شات full-page.** محتوایی که با اسکرول lazy
   می‌شود، در عکسِ کل صفحه دیده نمی‌شود و «صفحهٔ خالی» به‌نظر می‌رسد. قاعده:
   پیش از عکس، `IO` را با `unobserve`/تایم‌اوت بی‌اثر کن یا صفحه را تا ته اسکرول کن.
   این تله روی `scripts/dev/sandbox/shoot_screens.py` اثر دارد.
3. **لینک `raw.githubusercontent.com/.../main/...` فردا ۴۰۴ می‌شود.** هر لینک خام در
   شاهد باید به **SHA** قفل شود، نه به نام شاخه. نمونهٔ درست در
   [MASTER-HANDOFF §۳](#۳-شاهدها--کجا-چیست) و [evidence README](../../evidence/2026-11-27-SKILLS/README.md).

---

## ۹. مسیر بازگشت کامل — ۵ فرمان

```bash
git clone https://github.com/yousefghorbanian98-create/MP.git && cd MP
git checkout arena/3c08bfbd-mp                       # ۱) کد و شاهدها
bash scripts/dev/sandbox/run_ui.sh                   # ۲) .venv + DB + seed + سرورها
bash scripts/dev/sandbox/install_chromium.sh         # ۳) مرورگر (۶۶MB از npm)
python scripts/dev/sandbox/shoot_screens.py          # ۴) همان ۱۹ عکس
cd mp-app/backend && ../../.venv/bin/python -m pytest -q   # ۵) ۲۶۴۶ تست
```

هر پنج فرمان از صفر کار می‌کنند. اگر یکی کار نکرد، **همان لحظه** سند را اصلاح کنید؛
سندباکس بعدی حافظهٔ این یکی را ندارد.
