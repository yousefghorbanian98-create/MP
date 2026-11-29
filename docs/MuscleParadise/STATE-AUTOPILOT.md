# STATE-AUTOPILOT — صف زندهٔ Muscle Paradise

آخرین به‌روزرسانی: ۲۰۲۶-۱۱-۲۷ · شاخهٔ کار: `arena/3c08bfbd-mp` · مرجع قاعده: [`AUTOPILOT.md`](AUTOPILOT.md)

مالک فقط این یک خط را می‌فرستد:

```text
CONTINUE(MP): از docs/MuscleParadise/STATE-AUTOPILOT.md ادامه بده
```

بندها از [`TODO-PWA-RELEASE-2026-11-23.fa.md`](TODO-PWA-RELEASE-2026-11-23.fa.md) خوانده می‌شوند؛ این‌جا فقط ترتیب و وضعیت است.
`BUILD-SATURATED: no` · `RELEASE: NO-GO` (تصمیم مالک)

---

## تعریف قفل‌شدهٔ متریک‌ها (سه عدد، هرگز جمع نمی‌شوند)

| متریک | تعریف | امروز |
|---|---|---|
| `STAFF_GATED` | تست HTTP با نقش غیرمجاز روی مسیر staff-only که ۴۰۳ می‌گیرد | ۶۶ (ثابت) |
| `SEC_GATED` | سلول (route × role) با **پاسخ HTTP واقعی** | ۹۷۸ |
| `CONTENT_SCANNED` | پاسخی که **بدنهٔ JSON آن** بازرسی شد | ۳۴۰ |
| `GATE_COVERAGE` | ردیف فهرست در هر دو ریشه با فایل موجود، ≥۲ تست و ستون جهش | ۴۰/۴۰ (+۰ رزرو) |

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
- [ ] STATE نهایی + `BUILD-SATURATED`: **سنجیده شد = no** — ۹۲ تیک باز در TODO و حسابرسی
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
- `BUILD-SATURATED = no` (یک بند ساختنی: INV-09) · `RELEASE = NO-GO`.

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
- **`BUILD-SATURATED = no`** طبق تعریف مالک: G40 سبز است ولی گروه ۱ خالی نیست؛ مانع، محیط است نه کد.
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
- `READINESS_COUNTS: total=23 group1=3 group2=6 group3=14 closed=4 group1_open=0` ⇒ **BUILD-SATURATED=yes**.
- `OWNER_DECISION: CI-CVE-01/02` باز: `pip-audit`/`gitleaks` فعلاً `|| true` — تصمیم مالک.

---

## بستن مسیر ساخت (دور ۲۳)

```
BUILD-SATURATED: yes
CLOSED_AT: e75f069 (commit خودِ همین سند؛ tip نهایی بعد از آن یکی جلوتر است)
OPEN: 20 بند بیرونی — همه در RELEASE-READINESS.md با سؤال دقیق
NEXT_OWNER: مالک
RELEASE: NO-GO
```

**کار ساختنی در این فضا تمام شد.** از این پس هر commit تازه یعنی یا یک بند در
`RELEASE-READINESS.md` ثبت شده، یا یک باگ واقعی رفع شده — نه گیت تازه. هر گیت تازه از
این به بعد بدهی است، نه دارایی (فایل + ردیف + جهش + نگهدارندهٔ آینده).

راهنمای تحویل: `docs/MuscleParadise/HANDOVER.md` (بخش الف: چه ساخته شد · بخش ب: سؤال
دقیقِ ۲۰ بند بیرونی · بخش ج: سه تلهٔ مسیر).
