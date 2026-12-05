# STATE-AUTOPILOT — صف زندهٔ Muscle Paradise

آخرین به‌روزرسانی: ۲۰۲۶-۱۱-۲۷ · شاخهٔ کار: `arena/3c08bfbd-mp` · مرجع قاعده: [`AUTOPILOT.md`](AUTOPILOT.md)

مالک فقط این یک خط را می‌فرستد:

```text
CONTINUE(MP): از docs/MuscleParadise/STATE-AUTOPILOT.md ادامه بده
```

بندها از [`TODO-PWA-RELEASE-2026-11-23.fa.md`](TODO-PWA-RELEASE-2026-11-23.fa.md) خوانده می‌شوند؛ این‌جا فقط ترتیب و وضعیت است.
> **دور ۲۴ — یک خط برای وضعیت:** `BUILD-SATURATED`/`RELEASE` فقط **یک بار** در این سند
> نوشته میشوند و آن هم در بخش پایانی («بستن مسیر ساخت — دور ۲۴»). نسخهٔ قبلی پنج بار
> تکرار شده بود (`no` و `yes` با هم)؛ سریع‌خوان گمراه می‌شد.

---

## تعریف قفل‌شدهٔ متریک‌ها (سه عدد، هرگز جمع نمی‌شوند)

| متریک | تعریف | امروز |
|---|---|---|
| `STAFF_GATED` | تست HTTP با نقش غیرمجاز روی مسیر staff-only که ۴۰۳ می‌گیرد | ۶۶ (ثابت) |
| `SEC_GATED` | سلول (route × role) با **پاسخ HTTP واقعی** — از `routes.json` (۱۶۶ × ۶) | ۹۹۶ |
| `CONTENT_SCANNED` | پاسخی که **بدنهٔ JSON آن** بازرسی شد | ۳۴۰ |
| `GATE_COVERAGE` | ردیف فهرست در هر دو ریشه با فایل موجود، ≥۲ تست و ستون جهش | ۴۲/۴۲ (+۰ رزرو) |

---

## بستهٔ A — بستن لایهٔ سیاست (دور ۱۱–۱۳)

### دور ۱۱ — G14 `SEC09_POLICY_DENIED`

- [x] گیت سیاست روی هر ۹۷۸ سلول: `rbac.enforce(role, path, method)` بدون HTTP
      (`mp-app/backend/tests/integration/test_sec09_policy_gate.py`)
- [x] رگرسیون: ۵ ردیف `DENIES` روی `/members/me/checkins` قفل شد
- [x] `ALLOWED_STATUS = {200, 201, 204, 400, 404, 409, 422}` در `SEC-09` + قفل تعریف در G14
- [x] یافتهٔ G14: ۴۳ واگرایی سیاست↔artifact ⇒ ۲۸ سلول `super_admin_only` با `DENIES` بسته شد، ۱۵ سلول تنگ‌تر با allow هم‌داستان شد
- [x] mutation: M31 (حذف DENY عضو‌محور) و M32 (حذف بلوک `_DENY_TAIL`) قرمز
- [x] G11 دو-ریشه: کشف `backend/tests/integration/test_*_gate.py` + سه گیت تازه ثبت‌شده (G16–G18، M35–M37)
- [x] تست M59 دقیق شد (نام نقش + operation، نه «مجاز نیست» عمومی)
- [x] evidence: `evidence/2026-11-27/SEC-09-POLICY/`

### دور ۱۲ — G15 `SENSITIVE_FIELD_SCOPING` + SEC-02…08

- [x] G15: نشت محتوای پاسخ ۲۰۰ — ۳۴۰ GET، `FORBIDDEN_KEYS` + `PII_SCOPE` (`test_sensitive_field_gate.py`)
- [x] SEC-02 — ماتریس grant مالی و حساس (تست: grant نبود ⇒ ۴۰۳، با fixture)
- [x] SEC-03 — owner-only نقش/grant (`/admin/permissions`, `/admin/users/*/role`)
- [x] SEC-04 — policy نشست (چرخه، ابطال، `ver`)
- [x] SEC-05 — OTP مشترک (نرخ، مصرف یک‌بار)
- [x] SEC-06 — چرخهٔ نشست (refresh/reuse detection)
- [x] SEC-07 — هویت از سرور (`/members/me` منبع واحد)
- [x] SEC-08 — route guard سمت PWA
- [x] SEC-10 — بازبین مستقل ⇒ `DEVICE_REQUIRED` (بسته شد، ادعا نمی‌شود)

## درس‌های همین نشست (برای دور بعد)

- **خروجی را نپوشان:** `python script.py | tail -1; echo $?` خروجی `tail` را می‌دهد، نه اسکریپت را.
  crosswalk digest روی CI قرمز شد در حالی که اجرای محلی «exit=0» نشان می‌داد — دقیقاً همین اشتباه.
- **crosswalk را فقط روی درخت تمیز بساز:** اول commit، بعد regen، بعد commit دوم
  (`scripts/crosswalk_v2.py` روی درخت کثیف کار نمی‌کند). تغییر `security/rbac.py` هم digest را کهنه می‌کند.
- **قرمزِ تست را طبقه‌بندی کن:** `test_m59_shop` قرمز شد چون پیام ۴۰۳ را به لایهٔ روت گره زده بود؛
  ۴۰۳ برقرار بود ⇒ تست غلط بود، نه کد.
- **`vite`/`vitest` سبز محلی کافی نیست:** استودیو ۵۱۷ تست در ۲۷۸ ثانیه؛ کل backend ۲۴۱۸ تست در ۲۳۶ ثانیه.
  این دو را فقط در مرز بسته اجرا کن.

## بستهٔ A — تمام شد (`BATCH-A: DONE`) · بستهٔ B — تمام شد (`BATCH-B: DONE`، دور ۱۵)

- [x] INV-01 — snapshot غیرمخرب + شاهد baseline
- [x] INV-02 — پذیرش crosswalk عضو (تست رانش)
- [x] INV-03 — پذیرش crosswalk کارکنان (تست رانش)
- [x] INV-04 — وضعیت چهارگانه در crosswalk
- [x] INV-05 — mock/خروجی ساختگی (اسکن ایستا)
- [x] INV-06 — نقشهٔ actor و داده
- [x] INV-07 — baseline CI (`PWA-04`)
- [x] INV-08 — حفاظت از مسیر native (`PWA-05`)
- [x] INV-09 — acceptance matrix (`scripts/inv09_acceptance.py`، ۱۶۳ operation / ۵ سبد، گیت G25)

> **دامنهٔ تیک‌ها:** تیک یعنی «ادعا ماشینی و واگرایی‌پذیر شد»، نه «inventory کامل شد». crosswalk هم‌چنان ۵۲ مسیر از ۱۴۱ مسیر را می‌پوشاند؛ کامل‌کردن پوشش کار `PWA-01`/بستهٔ D است.

## بستهٔ C — WEB + PRIV (دور ۱۴–۱۵)

**افزودهٔ مالک (دور ۱۵):**

- [x] **G24 `VERIFY_AUDIT_COMPLETENESS`** — برای هر endpoint پولی، `audit_log` باید actor واقعی
      (user_id از نشست، نه از بدنه) را ثبت کند؛ جهش: حذف actor یا پذیرش actor از payload.
- [x] گزارش‌ها دو بلوک جدا دارند: `CARRIED:` (بازسنجی‌نشده، با دور مبدأ) و `FRESH:` (با فرمان).
      هیچ عددی بین این دو جابه‌جا نمی‌شود.

- [x] WEB-01 runtime واحد · [ ] WEB-02 URL/deep link · [ ] WEB-03 shell نقش‌محور
- [ ] WEB-04 زبان/RTL/a11y · [ ] WEB-05 تقویم و عدد · [ ] WEB-06 motion
- [ ] WEB-07 کنترل‌ها/Q11 · [ ] WEB-08 manifest · [ ] WEB-09 SW امن
- [ ] WEB-10 چرخهٔ update · [ ] WEB-11 reverse proxy/SPA
- [ ] PRIV-01 — `PARTIAL`: متن سیاست بدون reviewer مستقل (`OWNER_DECISION`)
- [ ] PRIV-02 — redaction در log/metrics (گیت؛ ADR-008 Proposed ⇒ پیاده‌سازی نه)

## بستهٔ D — QA + OPS (دور ۱۶–۱۷)

- [ ] QA-01…QA-09 سه‌دسته: BUILDABLE / `DEVICE_REQUIRED` / `OWNER_DECISION`
- [ ] OPS-01…OPS-06 (تصمیم/سند/config؛ staging/TLS = `DEVICE_REQUIRED`)
- [ ] OPS-07…OPS-09 (receipt خصوصی قابل تست؛ backup/restore drill = `DEVICE_REQUIRED`)
- [x] OPS-10 config+gate (G29/G32، ۵ متریک زنده در scrape) · receiver = `DEVICE_REQUIRED`
- [ ] OPS-01/12 → `OWNER_DECISION` ثبت‌شده (دور ۱۸) · OPS-13 `OWNER_DECISION` · OPS-14 `STAGING_REQUIRED`

## بستهٔ E — بستن (دور ۱۸)

- [x] ماتریس وضعیت ماشین‌خوان: `evidence/2026-11-27/BATCH-E/status-matrix.md` (۳۶ ردیف) +
      اعتبارسنج `scripts/verify_status_matrix.py` + گیت G33 (M65/M66)
- [x] جدول کامل: `DONE=14` / `PARTIAL=0` / `DEVICE_REQUIRED=12` / `STAGING_REQUIRED=5` /
      `OWNER_DECISION=5` (دور ۱۹ — `evidence/2026-11-27/BATCH-E/status-matrix.md`)
- [x] `STAGING_REQUIRED` به‌عنوان دستهٔ چهارم رسمی در `AUTOPILOT.md` §③٫۵ ثبت شد
- [x] `PARTIAL`ها یک‌جا بسته شدند (G34–G38؛ M67–M71)
- [ ] ~~STATE نهایی + `BUILD-SATURATED` = no~~ (دور ۱۸ — کهنه شد؛ دور ۲۴ جایش را گرفت) — ۹۲ تیک باز در TODO و حسابرسی
      MEM/STAFF/INV باقی است (گام بعد)
- [x] release = **NO-GO** (تصمیم مالک)

---

## ثبت تصمیم‌ها و مسدودها

> **قاعدهٔ ①AUTOPILOT (دور ۱۸، تصمیم مالک):** «مالک تصمیم می‌خواهد؟ ثبت کن و برو بند بعد.»
> هیچ بندی لوپ را متوقف نمی‌کند؛ فقط برچسب `OWNER_DECISION` می‌گیرد و در همین جدول
> با آنچه لازم است ثبت می‌شود.

- `OWNER_DECISION: OPS-01` — topology مصوب (host/شبکه، DNS/دامنه، TLS، پروکسی معتمد،
  CORS، مالک حساب، اپراتور، ساعات پاسخ). **ثبت‌شده ۲۰۲۶-۱۱-۲۷ دور ۱۸**، بدون توقف لوپ.
  تا تصمیم: `mp-app/infra` فعلی محلی/نمونه فرض می‌شود و هیچ deploy واقعی ادعا نمی‌شود.
- `OWNER_DECISION: PRIV-02 telemetry allowlist` — چه دسته‌ای از telemetry مجاز است (فقط شمارش/سن
  یا بیشتر)؟ **ثبت‌شده ۲۰۲۶-۱۱-۲۷ دور ۱۹.** تا پاسخ: حداقل‌سازی با گیت G38 قفل است.
- `DEVICE_REQUIRED: OPS-07 (فایل)` — retention واقعی رسیدها و backup/restore فایل روی host.
  **ثبت‌شده دور ۱۹**؛ گیت G36 سمت کد را بسته است.
- `OWNER_DECISION: payment_sandbox default` — `payment_sandbox=True` پیش‌فرض توسعه در حالی که
  `payment_gateway=manual` است (production اعتبارسنج این ترکیب را رد می‌کند). **دور ۱۹.**
- `OWNER_DECISION: WEB-07 design review` — بازبینی طراحی/کنترل‌ها با چشم مالک؛ قرارداد خودکار در G3 است.
- `OWNER_DECISION: OPS-12` — on-call، راه تماس، severity، توقف feature، حفظ شواهد و
  روند رویداد مالی/حریم. **ثبت‌شده ۲۰۲۶-۱۱-۲۷ دور ۱۸.** تا تصمیم: runbookها
  (`docs/MuscleParadise/runbooks/*`) وجود دارند ولی **مانور و تعهد انسانی** ادعا نمی‌شود.

- `OWNER_DECISION: PII scope` — آیا مربی باید تلفن اعضا را در `admin/members-summary` ببیند؟ (فعلاً می‌بیند و قفل شده)
- `OWNER_DECISION: ADR-008` — retention برای `phone_change_challenges` تا تصویب ADR پیاده نمی‌شود (گیت `RETENTION_POLICY_HONOURED` فعال است).
- `OWNER_DECISION: POST /payments/{id}/verify` — ثبت actor/reason و برنامهٔ cross-branch.
- `DEVICE_REQUIRED: SEC-10` بازبین امنیتی مستقل.
- `BLOCKED: MEM-16` — outbox آفلاین مشروط به policy نشست/offline.
- `GAP: SEC-09/G14` فقط کد وضعیت و تصمیم سیاست را می‌سنجند، نه محتوای پاسخ (⇒ G15 در دور ۱۲).
- `PREEXISTING_CONFIRMED: no` — تنها قرمزیِ ادعاشدهٔ دور ۹ روی `main` سبز بود (نقشهٔ تعامل کهنه).

### دور ۲۰ — حسابرسی MEM/STAFF/INV (تصحیح‌های مالک ① ②)

- `AUDIT_ROUND: 20` · `AUDIT_COUNTS: DONE=31 PARTIAL=1 BLOCKED=0 DEVICE_REQUIRED=0 STAGING_REQUIRED=0 OWNER_DECISION=1`
  (`evidence/2026-11-27/BATCH-E/mem-staff-inv-audit.md`، اعتبارسنج `scripts/verify_family_audit.py`).
- `MEM-16` → `OWNER_DECISION`: policy نشست/آفلاین؛ تصمیم به مالک سپرده شد و **باز** است.
- `INV-09` → `PARTIAL_SINCE=20`: باقی‌مانده ماتریس پذیرش ماشین‌ساز از `routes.json`.
- `G37` همهٔ `src/**/*.{ts,tsx}` را با توکن می‌گردد (اثبات: الگوی قدیمی هر دو شکل را رد می‌کرد).
- `G36` ۶ تست (قبلاً ۵ نوشته شده بود) · `G37` ۷ تست · `G39` ۹ تست ⇒ `GATE_COVERAGE=39/39`.
- ~~`BUILD-SATURATED = no`~~ (دور ۲۰ — کهنه شد؛ دور ۲۴ جایش را گرفت) · `RELEASE = NO-GO`.

### دور ۲۱ — INV-09 + RELEASE-READINESS (گروه‌بندی عملی)

- **INV-09 بسته شد:** `scripts/inv09_acceptance.py` هر ۱۶۳ operation را در پنج سبد می‌گذارد و
  شاهد هر سبد را از خود مخزن دوباره می‌سنجد:
  `PAGE=67` (crosswalk) · `STUDIO=62` (`src/lib/api.ts`) · `NATIVE=6` (Dart) · `OPS=5` · `API_ONLY=23`
  (هر ۲۳ ردیف با دستهٔ بسته و دلیل ≥۲۰ نویسه در `evidence/2026-11-27/INV-09/api-only.json`).
  گیتِ آن داخل **G25** است (۹ ادعا، ۱۴ تست) — جهش M76 (حذف توجیه) و M77 (دستکاری سبد) قرمز.
- **`RELEASE-READINESS.md`:** ۲۳ بند بیرونی (۲۲ ماتریس + `MEM-16`) با «لازم است / هزینه / مالک»
  و سه گروه عملی: **گروه۱=۳ · گروه۲=۶ · گروه۳=۱۴**؛ یک بند گروه ۱ **بسته شد**.
- **G40 `RELEASE_READINESS_HONEST`** (۱۱ تست): دو-طرفه با ماتریس+حسابرسی، ستون‌های اجباری،
  واژگان هزینه، و قاعدهٔ «گروه ۱ = بسته یا دلیل». جهش M78/M79 قرمز، restore=OK.
  `GATE_COVERAGE=40/40`.
- **گروه ۱:** `OPS-06` بسته شد (drill مهاجرت روی SQLite: ۶۵ جدول، integrity=ok، head=a7c3d9e1f2b4؛
  محدودیت: DB منبع خالی بود). `OPS-14` نیمه‌بسته: `pip-audit` **اجرا شد** (صفر آسیب‌پذیری) ولی
  `gitleaks`/`syft` نصب نشدند (asset میزبان دیگر). `QA-06` بسته نشد (docker نیست).
- ~~**`BUILD-SATURATED = no`**~~ (دور ۲۱ — کهنه شد؛ دور ۲۴ جایش را گرفت): G40 سبز بود ولی گروه ۱ خالی نبود؛ مانع، محیط بود نه کد.
  `RELEASE = NO-GO`.

### دور ۲۲ — بستن گروه ۱ با staging واقعی

- `mp-app/infra/{docker-compose.staging.yml,.env.staging.example,staging_probe.py}` +
  `.github/workflows/staging.yml`؛ چون GitHub یک workflow تازه را تا روی `main` نباشد برای
  PR شاخه‌ها اجرا نمی‌کند، تعریف با `workflow_call` از `mp-app:ci.yml` صدا زده می‌شود.
- اجرای سبز: run `46305704265` روی `335154e` — ۱۳ گام (compose up · health · metrics · ۱۱ rule ·
  alembic×۲ · backup→verify→restore · rollback · pip-audit · gitleaks · syft).
- **پنج باگ واقعی که staging پیدا کرد و بسته شد:** design-tokens در ایمیج استودیو (TS2307) ·
  Pillow فقط در extras.[dev] بود ولی receipts.py در import می‌خواهدش · `--config.expand-env`
  وجود ندارد · assert گیت `^mp_ready ` با لیبل `pid` می‌شکست · probe فیلد `query` را نمی‌خواند.
- `MATRIX_ROUND=22`: `DONE=18 PARTIAL=0 BLOCKED=0 DEVICE_REQUIRED=12 STAGING_REQUIRED=1 OWNER_DECISION=5`.
- ~~`READINESS_COUNTS: total=23 group1=3 group2=6 group3=14 closed=4 group1_open=0` ⇒ `BUILD-SATURATED=yes`~~ (دور ۲۲ — کهنه شد؛ ورودی تازه دارد).
- `OWNER_DECISION: CI-CVE-01/02` باز: `pip-audit`/`gitleaks` فعلاً `|| true` — تصمیم مالک.

---

## بستن مسیر ساخت (دور ۲۳ — کهنه شد؛ دور ۲۴ جایش را گرفت)

```
~~BUILD-SATURATED: yes~~ → کهنه شد در دور ۲۴ (تصمیم‌های مالک دو قرارداد ساختنی تازه باز کردند)
CLOSED_AT: e75f069 (دور ۲۳)
OPEN: 20 بند بیرونی (دور ۲۳)
```

**کار ساختنی در این فضا تمام شد.** از این پس هر commit تازه یعنی یا یک بند در
`RELEASE-READINESS.md` ثبت شده، یا یک باگ واقعی رفع شده — نه گیت تازه. هر گیت تازه از
این به بعد بدهی است، نه دارایی (فایل + ردیف + جهش + نگهدارندهٔ آینده).

---

## دور ۲۴ — VAPID + دامنهٔ آفلاین (پنج تصمیم مالک)

### ① درِ عقبِ `--sync` بسته شد

دور ۲۳ `--sync` را برای حذف عدد دستی اضافه کرد، ولی پیاده‌سازی پیش از `check()`
بی‌قید `return 0` می‌داد: یک دستور «بی‌خطر» می‌توانست گیت را خاموش کند. هر سه
verifier حالا بعد از همگام‌سازی **همان** مسیر اعتبارسنجی را طی می‌کنند و یک تست
رگرسیون دارند:

```
--sync روی ماتریس شکسته (PARTIAL بدون پیش‌نیاز)  ⇒ EXIT=1
--sync روی حسابرسی شکسته (وضعیت ناشناس)          ⇒ EXIT=1
--sync روی آمادگی شکسته (گروه۱ بدون بسته/دلیل)   ⇒ EXIT=1
```

جهش `M85` (بازگرداندن `return 0`) همین تست‌ها را قرمز کرد. شاهد:
`evidence/2026-11-27/BATCH-H/mutation-proof.txt`.

### ② پنج تصمیم مالک — ثبت شد، دو تایشان کار ساختنی باز کرد

`OPS-01` (ابر خارج از ایران، دامنهٔ `.com`؛ سه نام هنوز نیامده) · `OPS-04` (کلید
**بازنشسته** با رمز عمومی‌شده، `NEVER_REUSE`، کاربری آسیب ندیده) · `OPS-12` (مسؤول=مالک،
ادمین‌ها پشتیبان، SLA همان روز کاری) · `OPS-13` (VAPID، بدون FCM/Firebase) ·
`MEM-16` (آفلاین فقط برنامهٔ تمرین + تاریخچهٔ حضور، رمزشده، پاک پس از logout).

### ③ `G41 PUSH_VAPID_BINDING`

`MP_VAPID_PUBLIC_KEY`/`MP_VAPID_PRIVATE_KEY` از env؛ نبودشان ⇒ **۵۰۳** نه crash.
سه endpoint: `GET /push/public-key` (عمومی) · `POST /push/subscribe` · `POST /push/unsubscribe`.
`member_id` همیشه از نشست (بدنهٔ درخواست حتی اگر `member_id` بفرستد، نادیده گرفته
می‌شود)؛ ابطال اشتراک عضو دیگر ۴۰۴. مدل `push_subscriptions` + مهاجرت `b8d4e0f2a3c5`.
شش تست؛ جهش `M83` (کلید خصوصی در پاسخ کلید عمومی) قرمز شد.

### ④ `G42 OFFLINE_SCOPE_HONOURED`

- **نشست از `localStorage` بیرون رفت** (`session.ts`: `sessionStorage` + مهاجرت یک‌بارهٔ
  نشست قدیمی). این کار «دادهٔ رمزشده» نیست؛ فقط **ماندگاری** را حذف می‌کند و در برابر
  XSS همان لحظه دفاعی نمی‌کند — همین در سند گیت نوشته شده.
- **فهرست مجاز آفلاین** (`offlinePolicy.ts`): فقط `mp-offline-program` و
  `mp-offline-attendance`؛ هر کلید `mp-*` تازه در `src/**` بدون ثبت در رجیستری = قرمز.
- **مرز کش سرویس‌ورکر**: `/api/` در هیچ حالتی (حتی `mode=navigate`) از کش نمی‌آید؛
  جهش `M84` (حذف گارد `isApiPath`) قرمز شد.
- **logout** همهٔ کلیدهای `mp-*` را در هر دو انبار پاک می‌کند.

### ⑤ عددهای دستی که با سه مسیر تازه کهنه شدند

`routes.json` از ۱۶۳ به **۱۶۶** operation رسید (۱۴۴ مسیر، ۹۹۶ سلول). سه جا عدد دستی
داشت و هر سه به منبع وصل شد: `test_sec09_policy_gate` (۱۶۳/۹۷۸/۲۴۸)،
`test_wp06_deprecations_and_counts` (۱۴۱/۱۶۳) و جدول شمارش `HANDOVER.md`.
گیت `G12` هم یک بررسی تازگی artifact↔اپ زنده گرفت.

## بستن مسیر ساخت — دور ۲۴ (کهنه شد؛ دور ۲۵ جایش را گرفت)

```
~~BUILD-SATURATED: no~~ → کهنه شد در دور ۲۵ (G13 فعال شد و G43 ساخته شد)
CLOSED_AT: 39fb00d (دور ۲۴)
OPEN: 16 بند بیرونی + 1 بند ساختنی (MEM-16: خودِ کش آفلاین)
```

**شاهد آن روز:** `READINESS_COUNTS: total=23 group1=4 group2=5 group3=14 closed=7 group1_open=1`.


---

## دور ۲۵ — retention فعال + کش رمزشده + سیاست CVE

### ① چهار تصمیم مالک — ثبت شد، و یکی‌شان یک گیت خاموش را روشن کرد

`OPS-01` (ابر خارج از ایران، `.com`؛ سه نام باقی) · `PRIV-01` (**ADR-008 = Accepted**،
پنجره ۳۰ روز) · `CI-CVE-01` (CVE: گزارش نه قرمز، ۹۰ روز پادزهر) · `CI-CVE-02`
(گیتلکس فقط کامیت‌های تازه). متن عیناً در `RELEASE-READINESS.md`.

### ② `G13` از `SKIPPED` به ACTIVE

`ADR-008` تا دور ۲۴ `Proposed` بود و قاعدهٔ پروژه می‌گفت تا تصویب، policy ساخته نشود؛
پس یک تست `SKIPPED (OWNER_DECISION)` داشتیم — یعنی **گیت خاموش با برچسب مؤدبانه**.
با `Accepted`:

- `POLICIES["phone_change_challenges"]` با پنجرهٔ ۳۰ روز (از «زمان پایان»، نه ساخت).
- `retention.run` ردیف‌های پایان‌یافتهٔ کهنه را **redact** می‌کند (شماره + هش‌ها ⇒ `REDACTED`)،
  ردیف تازه و ردیف در جریان را نه؛ اجرای دوم صفر برمی‌گرداند (idempotent).
- audit همان مسیر `retention_run` با شمارش `deleted`/`redacted` — بدون شماره، بدون هش.
- **۷ تست، صفر skip.** جهش‌ها: `days=9999` ⇒ ۴ تست قرمز؛ `days=0` ⇒ ۲ تست قرمز.

### ③ `G43 OFFLINE_CACHE_ENCRYPTED`

`mp-app/studio/src/lib/offlineCache.ts`: کلید AES-GCM از رمز کاربر با `PBKDF2-SHA256`
(۲۱۰٬۰۰۰ دور) مشتق می‌شود و **فقط در حافظه** می‌ماند؛ رکورد `{v,kdf,salt,iv,ct}` در
همان دو کلید مجاز. `logout` کلید حافظه و هر دو رکورد را می‌برد. ۵ تست؛ جهش `M88`
(نوشتن plaintext) ۲ تست را قرمز کرد.

**باقی‌ماندهٔ صادقانه:** سیم‌کشی به `Programs.tsx` و ورودی رمز در Settings (≈۲ ساعت) —
کتابخانه بی‌مصرف‌کننده، «ساخته‌شده» نیست.

### ④ `G44 SECURITY_SIGNALS_VISIBLE` — پادزهر تصمیم `CI-CVE-01`

`CI-CVE-01` خودش یک ابزار پنهان‌کننده است: «قرمز نکن، گزارش بده» بعد از سه هفته می‌شود
«فراموش کن». پادزهر در همان تصمیم بود و گیت آن را اجرا می‌کند:

- `docs/MuscleParadise/SECURITY-REVIEW-QUEUE.md` — هر ورودی با تاریخ؛ **هر ردیفِ بیش از
  ۹۰ روز باز ⇒ قرمز**.
- `staging.yml`: `pip-audit` از `|| true` به `continue-on-error` + artifact + `::warning::`
  (تفاوتشان «دیده شدن» است).
- `gitleaks`: `GITLEAKS_BASELINE_AT` + `--log-opts` برای تاریخچه، و `--no-git` جدا برای
  درخت؛ `fetch-depth: 0` تا تاریخچه واقعاً موجود باشد (بدونش «bad revision» و سبزِ دروغ).
- جهش‌ها: `M89` (هشدار خاموش) و `M90` (حذف `fetch-depth`) قرمز شدند.

### ⑤ درس تازه — تستی که فیکسچرش را از همان سیاست می‌سازد، مُرده است

جهش `M86` (`days=9999`) اول **سبز** ماند، چون تست «ردیف کهنه» را `days + 1` روز قبل
می‌ساخت؛ پنجره و فیکسچر با هم جابه‌جا می‌شدند. اصلاح: سن مطلق (۱۲۰ / ۲ روز) + پنجرهٔ
ADR ثابت در تست. چهارمین نمونهٔ «ابزاری که خودش را از دیده‌ها پنهان می‌کند» — این بار
در خودِ تست.

## بستن مسیر ساخت — دور ۲۵

```
BUILD-SATURATED: no
CLOSED_AT: d2831d2
OPEN: 11 بند لازم (گروه۳=9 · گروه۲=1 · گروه۱=1) + 4 بند DEFERRED
NEXT_OWNER: مالک (بندهای بیرونی گروه ۲/۳) / عامل ساخت (MEM-16: سیم‌کشی کش آفلاین)
RELEASE: NO-GO
```

**شاهد `no`:** `READINESS_COUNTS: total=23 group1=4 group2=5 group3=14 closed=8 deferred=4 open_required=11 open_required_group3=9 group1_open=1`
— تنها ردیف بازِ گروه ۱ همان `MEM-16` است: کتابخانه و گیت آماده، **مصرف‌کننده نه**.
عدد از `python3 scripts/verify_release_readiness.py --sync` می‌آید، نه از حافظه.

**دور ۲۶ — دو چیز عوض شد (تصمیم مالک ۲۰۲۶-۱۱-۲۹):**
۱. چهار بند `DEFERRED` شدند (`OPS-08/09/10`, `QA-07`) با شرط بازگشت، پس عدد
   «لازم برای انتشار» از ۱۵ به **۱۱** آمد — عددِ صادق، نه ترسناک.
۲. `OPS-08` با `G47` جبران شد: بکاپ روی همان هاست **رمزگذاری‌شده** است (بدون ابر،
   بدون فایل کلید). ریسک باقی‌مانده در `SECURITY-REVIEW-QUEUE.md` ثبت است.

**چه چیزی `yes` را برمی‌گرداند:** اتصال `offlineCache` به `Programs.tsx` + ورودی رمز.

**و اگر `yes` شد:** فقط یعنی «کار ساختنی در کد صفر»؛ بندهای بیرونی (بازبین مستقل،
دستگاه، زیرساخت، receiver) سر جایشان‌اند. `yes` با `RELEASE=GO` یکی نیست.

راهنمای تحویل: `docs/MuscleParadise/HANDOVER.md` (بخش الف: فهرست گیت‌ها · بخش ب: سه سؤال باز
+ یک بند ساختنی · بخش ج: چهار تلهٔ مسیر).
