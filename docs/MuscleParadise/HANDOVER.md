# HANDOVER — تحویل Muscle Paradise

> این فایل برای کسی است که **فردا** می‌آید. سه بخش دارد: چه ساخته شد، چه ساخته نشد و
> چرا، و پنج تله‌ای که در این مسیر خوردیم.
>
> **دور ۲۴:** دو قرارداد ساختنی که تصمیم‌های مالک باز کردند (`OPS-13` پوش، `MEM-16` آفلاین)
> ساخته و با گیت بسته شدند — `G41` و `G42`. کار ساختنیِ داخل این فضا **تمام نیست**:
> خودِ کش آفلاین (برنامه + حضور، رمزشده، با کلید محلیِ قابل‌ابطال) هنوز ساخته نشده و
> تنها ردیف بازِ گروه ۱ است. از این پس هر commit تازه یعنی یا همان بند، یا یک باگ واقعی.

- **وضعیت:** `BUILD-SATURATED = yes` (بند ساختنی گروه ۱ بسته شد؛ MEM-16) · `RELEASE = NO-GO` (تصمیم مالک)
- **ماتریس:** `DONE=22 PARTIAL=0 BLOCKED=0 DEVICE_REQUIRED=12 STAGING_REQUIRED=1 OWNER_DECISION=1`
- **حسابرسی خانواده:** `DONE=32 DEVICE_REQUIRED=1 OWNER_DECISION=0`
- **گیت‌ها:** ۴۹/۴۹، بدون شکاف، `RESERVED = 0` · **هیچ گیت اسکیپ‌شده‌ای نمانده** (`G13` فعال شد)
- **بیرونیِ باز:** ۱۶ بند (۲۳ ردیف سند، ۷ ردیف بسته‌شدهٔ تاریخی) — همه با «چه / چقدر / کی»

---

## بخش الف — چه ساخته شد

### ۱. چهل‌و‌نُه گیت

هر گیت یک فایل، یک ردیف در `docs/MuscleParadise/GATES-INDEX.md`، و یک ستون جهش دارد.
ستون «تست» در فهرست با **شمارش واقعی فایل** مقایسه می‌شود (G11) — عدد دستی در آن ستون
جایز نیست.
| گیت | نام | چه چیزی را می‌گیرد | فایل | تست |
|---|---|---|---|---|
| G1 | `STAFF_WRITES_403` | STAFF-01(ب) — گیتِ اجراییِ نقش/مالکیت روی همان ماتریس SEC-01. | `mp-app/backend/tests/integration/test_staff_ownership_gate.py` | ۷۰ |
| G2 | `STAFF_ROUTE_COMPLETENESS` | STAFF-01 (الف) — گیت کامل‌بودن نقشهٔ مسیر کارکنان. | `mp-app/studio/tests/staffRouteCompletenessGate.test.ts` | ۴ |
| G3 | `UI_LIBRARY_BUDGET` | Q11 — «هیچ کنترل تعاملی از صفر کد نمی‌شود». | `mp-app/studio/tests/uiLibraryGate.test.ts` | ۵ |
| G4 | `MEMBER_CHAT_NO_OPTIMISTIC` | MEM-14 / PWA-3D — چت عضو. | `mp-app/studio/tests/memberChatGate.test.tsx` | ۷ |
| G5 | `PAYMENT_NO_APPROVE` | PAYMENT_NO_APPROVE — دروازهٔ برداری «رسید هرگز ادعای پرداخت نیست» (ROUND 4/9). | `mp-app/studio/tests/paymentNoApproveGate.test.tsx` | ۳ |
| G6 | `BOOKING_STATUS_FROM_SERVER` | STAFF-04 (PWA-43) — کلاس/حضور برای کارکنان: اعداد و وضعیت از سرور. | `mp-app/studio/tests/staffClassesGate.test.tsx` | ۹ |
| G7 | `RECEIPT_REVIEW_CONTRACT` | RECEIPT_REVIEW_CONTRACT (دور ۵/۹، STAFF-05/PWA-44) — دروازهٔ برداری. | `mp-app/studio/tests/receiptReviewGate.test.tsx` | ۴ |
| G8 | `PROGRAM_REVIEW_SERVER_TRUTH` | PROGRAM_REVIEW_SERVER_TRUTH — G10 (دور ۶/۹، STAFF-03 / PWA-42). | `mp-app/studio/tests/programReviewGate.test.tsx` | ۴ |
| G9 | `MONEY_SERVER_SOURCE` | MONEY_SERVER_SOURCE — G11 (دور ۷/۹، STAFF-06 / PWA-45). | `mp-app/studio/tests/moneySourceGate.test.tsx` | ۵ |
| G10 | `A11Y_KEYBOARD_AND_RTL` | A11Y_KEYBOARD_AND_RTL — G12 (دور ۸/۹، STAFF-08 / PWA-47). | `mp-app/studio/tests/a11yKeyboardGate.test.tsx` | ۴ |
| G11 | `GATE_INDEX_COMPLETE` | GATE_INDEX_COMPLETE — G11 (دور ۹) + بازنویسی P0 دور ۱۰. | `mp-app/studio/tests/gateIndexGate.test.tsx` | ۷ |
| G12 | `SEC09_ROLE_MATRIX` | SEC-09 — منفی‌تست اجراییِ همهٔ سلول‌های (route × role) روی ماتریس SEC-01. | `mp-app/backend/tests/integration/test_sec09_role_matrix_gate.py` | ۹۷۹ |
| G13 | `RETENTION_POLICY_HONOURED` (ACTIVE از دور ۲۵) | RETENTION_POLICY_HONOURED — G13 (دور ۱۰/۹، PRIV). | `mp-app/backend/tests/integration/test_retention_gate.py` | ۳ |
| G14 | `SEC09_POLICY_DENIED` | G14 — SEC09_POLICY_DENIED: لایهٔ سیاست برای همهٔ ۹۷۸ سلول، بدون HTTP. | `mp-app/backend/tests/integration/test_sec09_policy_gate.py` | ۶ |
| G15 | `SENSITIVE_FIELD_SCOPING` | G15 — SENSITIVE_FIELD_SCOPING: نشت محتوا در پاسخ ۲۰۰ (نه فقط کد وضعیت). | `mp-app/backend/tests/integration/test_sensitive_field_gate.py` | ۴ |
| G16 | `COVERAGE_THRESHOLDS_PINNED` | WP 0.4 / F‑07 — آستانه‌های پوشش هر دایرکتوری (scripts/coverage_gate.py). | `mp-app/backend/tests/integration/test_coverage_gate.py` | ۶ |
| G17 | `SAFETY_SCREEN_GATE` | Q7 — دروازهٔ ایمنی هنگام ساخت برنامه. | `mp-app/backend/tests/integration/test_m56_safety_gate.py` | ۸ |
| G18 | `FACE_SELF_ENROLL` | M61/D1 — «ثبت چهره» در اپ عضو همیشه ۴۰۳ می‌گرفت. | `mp-app/backend/tests/integration/test_m61_face_member_gate.py` | ۵ |
| G19 | `FINANCE_GRANT_MATRIX` | G19 — FINANCE_GRANT_MATRIX (SEC-02) + OWNER_ONLY_ROLES (SEC-03). | `mp-app/backend/tests/integration/test_sec02_grants_gate.py` | ۲۲ |
| G20 | `SESSION_POLICY_AND_REVOCATION` | G20 — SESSION_POLICY_AND_REVOCATION (SEC-04 + SEC-06). | `mp-app/backend/tests/integration/test_sec04_session_gate.py` | ۶ |
| G21 | `OTP_LOGIN_CONTRACT` | G21 — OTP_LOGIN_CONTRACT (SEC-05). | `mp-app/backend/tests/integration/test_sec05_otp_gate.py` | ۸ |
| G22 | `IDENTITY_FROM_SERVER` | G22 — IDENTITY_FROM_SERVER (SEC-07). | `mp-app/backend/tests/integration/test_sec07_identity_gate.py` | ۵ |
| G23 | `STUDIO_ROUTE_GUARD` | G23 — STUDIO_ROUTE_GUARD (SEC-08 · PWA-23). | `mp-app/studio/tests/staffAuthGuardGate.test.ts` | ۵ |
| G24 | `VERIFY_AUDIT_COMPLETENESS` | G24 VERIFY_AUDIT_COMPLETENESS — هر عمل پولی باید actor واقعی داشته باشد. | `mp-app/backend/tests/integration/test_audit_actor_gate.py` | ۳ |
| G26 | `WEB_RUNTIME_BOUNDARY` | G26 WEB_RUNTIME_BOUNDARY — WEB-01: مرز اجرای کلاینت. | `mp-app/studio/tests/webRuntimeBoundaryGate.test.ts` | ۴ |
| G27 | `DEEP_LINK_AND_RETURN` | G27 DEEP_LINK_AND_RETURN — WEB-02: deep link، returnTo و مسیر ناشناخته. | `mp-app/studio/tests/deepLinkReturnGate.test.ts` | ۴ |
| G28 | `PRIVACY_NO_SECRET_LOGGING` | G28 PRIVACY_NO_SECRET_LOGGING — PRIV-02 (گیت‌فقط) + WEB-09. | `mp-app/studio/tests/privacyNoSecretLoggingGate.test.ts` | ۴ |
| G25 | `INV_CROSSWALK_ACCEPTANCE` | G25 INV_CROSSWALK_ACCEPTANCE — بستهٔ B: پذیرش ادعاهای INV-01…08. | `mp-app/backend/tests/integration/test_inv_acceptance_gate.py` | ۱۴ |
| G29 | `OPS_ALERT_COVERAGE` | G29 OPS_ALERT_COVERAGE — OPS-10: هر سیگنال لازم هشدار و runbook دارد. | `mp-app/backend/tests/integration/test_ops_alert_gate.py` | ۱۱ |
| G30 | `PRODUCTION_CONFIG_VALIDATOR` | G30 PRODUCTION_CONFIG_VALIDATOR — OPS-03: تنظیمات production باید خودش را رد کند. | `mp-app/backend/tests/integration/test_production_config_gate.py` | ۱۶ |
| G31 | `EVIDENCE_BUNDLE_MANIFEST` | G31 EVIDENCE_BUNDLE_MANIFEST — QA-09: بستهٔ شاهد، ماشین‌ساخته و پالایش‌شده. | `mp-app/backend/tests/integration/test_evidence_bundle_gate.py` | ۸ |
| G32 | `ALERT_METRICS_EXPORTED` | G32 ALERT_METRICS_EXPORTED — OPS-10: هر rule روی متریکِ موجود سوار باشد. | `mp-app/backend/tests/integration/test_alert_metrics_gate.py` | ۱۰ |
| G33 | `STATUS_MATRIX_HONEST` | G33 STATUS_MATRIX_HONEST — بستهٔ E: گزارش پایانی از حافظه نوشته نمی‌شود. | `mp-app/backend/tests/integration/test_status_matrix_gate.py` | ۹ |
| G34 | `PARTIAL_HONESTY` | G34 PARTIAL_HONESTY — «PARTIAL» وضعیت نیست، بدهی است. | `mp-app/backend/tests/integration/test_partial_honesty_gate.py` | ۷ |
| G35 | `WEB_SHELL_CONTRACT` | G35 WEB_SHELL_CONTRACT — پوستهٔ PWA: manifest، SW، مسیر آفلاین و ثبت. | `mp-app/studio/tests/webShellContractGate.test.ts` | ۹ |
| G36 | `RECEIPT_PRIVACY` | G36 RECEIPT_PRIVACY — OPS-07: فیش عضو، فایل خصوصی است نه دارایی عمومی. | `mp-app/backend/tests/integration/test_receipt_privacy_gate.py` | ۶ |
| G37 | `CARD_TO_CARD_ONLY` | G37 CARD_TO_CARD_ONLY — OPS-05: پول فقط کارت‌به‌کارت، و «درگاه» فقط یک کلمه نباشد. | `mp-app/backend/tests/integration/test_card_to_card_gate.py` | ۷ |
| G38 | `TELEMETRY_MINIMUM` | G38 TELEMETRY_MINIMUM — PRIV-02: حداقل‌سازی، نه «بی‌نهایت داده». | `mp-app/backend/tests/integration/test_telemetry_minimum_gate.py` | ۴ |
| G39 | `FAMILY_AUDIT_COMPLETE` | G39 FAMILY_AUDIT_COMPLETE — MEM/STAFF/INV هم باید شاهدِ روی دیسک داشته باشند. | `mp-app/backend/tests/integration/test_family_audit_gate.py` | ۱۰ |
| G40 | `RELEASE_READINESS_HONEST` | G40 RELEASE_READINESS_HONEST — آمادگی انتشار باید بگوید «چه، چقدر، کی». | `mp-app/backend/tests/integration/test_release_readiness_gate.py` | ۱۲ |
| G41 | `PUSH_VAPID_BINDING` | OPS-13 — کلید VAPID از env، سه endpoint، `member_id` از نشست؛ کلید خصوصی در هیچ پاسخی نیست. | `mp-app/backend/tests/integration/test_push_vapid_gate.py` | ۶ |
| G42 | `OFFLINE_SCOPE_HONOURED` | MEM-16 — نشست فقط در `sessionStorage`، فهرست مجاز آفلاین، مرز کش سرویس‌ورکر. | `mp-app/studio/tests/offlineScopeGate.test.ts` | ۷ |
| G43 | `OFFLINE_CACHE_ENCRYPTED` | MEM-16 — کش واقعی: کلید از رمز کاربر (PBKDF2) و فقط در حافظه؛ رکورد `{v,kdf,salt,iv,ct}`. | `mp-app/studio/tests/offlineCacheGate.test.ts` | ۵ |
| G44 | `SECURITY_SIGNALS_VISIBLE` | CI-CVE-01/02 — CVE گزارش می‌شود نه پنهان؛ ورودیِ >۹۰ روز باز قرمز؛ گیتلکس تاریخچه را از baseline می‌پیماید. | `mp-app/backend/tests/integration/test_security_signals_gate.py` | ۶ |
| G45 | `GITLEAKS_IGNORE_WELL_FORMED` | CI-CVE-02 — هر خط `.gitleaksignore` دقیقاً `<40-hex>:<path>:<rule>:<line>` است؛ یک خط ناقص کل اسکن را می‌شکند، نه یک finding را خاموش می‌کند. | `mp-app/backend/tests/integration/test_gitleaks_ignore_gate.py` | ۳ |
| G46 | `TREE_SCAN_SEPARATE_FROM_HISTORY` | CI-CVE-02 — هر اسکنی که می‌تواند قرمز کند بازهٔ `baseline..HEAD` دارد؛ اسکن درخت جدا و فقط گزارش؛ ابزارِ `workflow_dispatch` اجازهٔ اسکن نامحدود دارد ولی هرگز نمی‌تواند قرمز کند. | `mp-app/backend/tests/integration/test_gitleaks_scan_topology_gate.py` | ۴ |
| G47 | `BACKUP_ENCRYPTED_AT_REST` | OPS-08 معوق شد ⇒ بکاپ روی همان هاست رمز می‌شود: PBKDF2-HMAC-SHA256 ۶۰۰k + SecretBox؛ بدون `MP_BACKUP_PASSPHRASE` بکاپ ساخته نمی‌شود؛ plaintext حذف؛ بازیابی محتوای دقیق و کف تکرار KDF. | `mp-app/backend/tests/integration/test_backup_encryption_gate.py` | ۸ |
| G48 | `DEPLOYMENT_PROFILE` | «گوشهٔ برنامه»: `small`/`chain` از پرچم `chain_mode`؛ `small` شعبهٔ ۲ را ۴۰۳ می‌کند؛ `chain` سه بند آپشنال را اجباری می‌کند و `ready=false` می‌دهد. | `mp-app/backend/tests/integration/test_deployment_profile_gate.py` | ۵ |
| G49 | `MUTATION_SCORE_READER_IS_HONEST` | عدد جهش از SQLite خوانده می‌شود نه از خروجی متنی؛ `untested` در مخرج نیست؛ آستانه واقعاً `exit 1` می‌دهد. | `mp-app/backend/tests/integration/test_mutation_score_gate.py` | ۵ |

### ۱-ب. نمرهٔ جهش — اولین اندازه‌گیری، و چرا خودِ ابزار هم گیت شد

در ۲۶ دور، ۲۸۳ فایل تست ساخته شد و **هیچ‌کس نپرسید چند تایشان چیزی را قرمز می‌کنند**.
اولین اندازه‌گیری (mutmut روی چهار ماژول پرریسک) این را پرسید و جواب داد: **۲۰۵ کشته از ۴۱۰
(۵۰٪)**.

| ماژول | کشته / کل | نمره |
|---|---|---|
| `readiness.py` | ۱۱۰ / ۲۰۷ | ۵۳٪ |
| `manual_transfer_policy.py` | ۴۷ / ۹۲ | ۵۱٪ |
| `membership/service.py` | ۱۰ / ۲۱ | ۴۷٪ |
| `ledger.py` | ۳۸ / ۹۰ | ۴۲٪ |

سه قاعده که از همین عدد بیرون آمد:

1. **عدد از SQLite، نه از خروجی متنی.** قرائت اول از متن `mutmut results` عدد را «۰ از ۳۲۰»
   خواند. حالا `scripts/mutation_score.py` جدول `Mutant` را مستقیم می‌خواند (`G49`).
2. **`untested` در مخرج نمی‌آید** و `bad_timeout`/`ok_suspicious` جدا چاپ می‌شوند — وگرنه یک
   timeout با یک تستِ نجیب یکی حساب می‌شود.
3. **آستانه ۶۰٪، نه ۱۰۰٪.** `return None` جهش‌پذیر نیست؛ ۱۰۰٪ یعنی حذف جهش‌ها (تقلب).
   هدف جلوگیری از **افت** است، و اجرا **شبانه** است — نه روی هر PR.

> **صداقتِ این جدول:** اعداد بالا در `3f6fa2f` اندازه‌گیری شدند. در دور ۲۶-ج یک ردیفشان
> **بازتولید شد**: `manual_transfer_policy.py` با mutmut 2.5.1 و runner هدفمند ⇒ ۹۲ جهش،
> ۴۷ کشته / ۴۵ زنده = **۵۱٪**، `untested=0`، ۱۰۱ ثانیه. سه ردیف دیگر بازتولید نشدند
> (اجرای کامل ساعت‌ها طول می‌کشد) و به عهدهٔ اجرای شبانه‌اند.
>
> **اجرای شبانه:** `.github/workflows/mutation-nightly.yml` نوشته شد (فقط `schedule` +
> `workflow_dispatch`، فقط همان چهار ماژول، شکست ⇒ artifact). **هنوز در CI اجرا نشده**،
> چون GitHub این رویدادها را فقط برای فایلی فعال می‌کند که روی شاخهٔ پیش‌فرض باشد —
> یعنی تا merge مالک، «نوشته‌شده» است نه «اجراشده». کف نمره عمداً ۰ است
> (`vars.MUTATION_FLOOR`)؛ قفلِ فعلی «کامل‌بودن اجرا» است، نه عدد ۶۰٪.

### ۲. سطح API و پذیرش

| عدد | معنی | از کجا خوانده می‌شود |
|---|---|---|
| **۱۶۶** | operation (متد × مسیر) در بک‌اند | `mp-app/backend/api/routes.json` |
| **PAGE=68 · STUDIO=61 · NATIVE=6 · OPS=5 · API_ONLY=26** | سبدهای INV-09 برای همان ۱۶۶ | `python3 scripts/inv09_acceptance.py` |
| **۵۳** | مسیر API که crosswalkها ادعا می‌کنند | `evidence/2026-11-27/INV-02|INV-03/*.json` |
| **۳۰** | ردیف crosswalk (۱۷ عضو + ۱۳ کارکنان) | همان دو فایل |
| **۹۹۶** | سلول (route × role) با پاسخ HTTP واقعی (`G12`) | `۱۰۰۰+` تست `test_sec09_role_matrix_gate.py` |
| **۲۶** | ردیف `API_ONLY` — endpoint بدون هیچ صفحه/کلاینت | `evidence/2026-11-27/INV-09/api-only.json` |

> **دور ۲۴ — عددهای دستی که کهنه شدند:** با افزودن سه مسیر پوش، «۱۶۳/۹۷۸/۲۳/۵۲» همه غلط
> شدند و **سه جا** به‌صورت assert یا سند، عدد دستی داشتند (`test_sec09_policy_gate`,
> `test_wp06_*`, همین جدول). assertها حالا از `routes.json`/اپ زنده محاسبه می‌شوند.
>
> تصحیح عدد رایج: «۲۳ crosswalk» درست نیست؛ **۳۰ ردیف crosswalk** داریم. عدد ۲۳/۲۶ مربوط
> به سبد `API_ONLY` است. این‌ها را از منبع بشمارید، نه از حافظه.

### ۳. متریک‌ها — تعریف یخ‌زده

یک scrape زندهٔ staging (run `46305704265`) این ۱۷ خانواده را برگرداند؛ هر خانواده
قرارداد ثابت دارد و تغییرش یعنی تغییر rule و runbook:

| متریک | معنی |
|---|---|
| `mp_ready` | ۱ اگر `/health/ready` همین لحظه ۲۰۰ می‌دهد — از **همان** `readiness_snapshot()` |
| `mp_db_up` | ۱ اگر پرس‌وجوی واقعی DB موفق شد |
| `mp_db_pool_size` / `_checkedout` / `_overflow` | وضعیت pool |
| `mp_db_connection_held_seconds_*` | هیستوگرام زمان نگه‌داشتن اتصال |
| `mp_http_requests_total` / `mp_http_request_duration_seconds_*` | ترافیک و تأخیر |
| `mp_jobs_pending` / `mp_jobs_processed_total` | عمق صف و شمار پردازش |
| `mp_outbox_pending` / `_sending` / `_dead` / `_dead_letters` | وضعیت outbox |
| `mp_outbox_oldest_pending_seconds` / `_worker_stale` | کهنگی و سلامت worker |
| `mp_storage_bytes_total` | حجم فایل‌های رسید |
| `mp_last_backup_timestamp_seconds` | آخرین backup موفق (job جدا) |

سه دستور بازتولید:

```
curl -fsS -H "Authorization: Bearer $MP_METRICS_TOKEN" localhost:8000/api/v1/metrics
curl -fsS localhost:9090/api/v1/rules            # ۱۱ rule بار شده
python3 mp-app/infra/staging_probe.py rules /tmp/rules.json
```

**نکتهٔ حیاتی:** در حالت چندفرآیندی، نمونه‌ها لیبل `pid` دارند:
`mp_ready{pid="17"} 1.0`. هر assertی که `^mp_ready ` بنویسد همیشه قرمز می‌شود.

### ۴. چهار فایلِ «منبع حقیقت»

| فایل | چه چیزی را تعیین می‌کند | دستور سنجش |
|---|---|---|
| `docs/MuscleParadise/GATES-INDEX.md` | کدام گیت‌ها وجود دارند و چه چیزی را می‌گیرند | `npx vitest run tests/gateIndexGate.test.tsx` |
| `docs/MuscleParadise/STATE-AUTOPILOT.md` | وضعیت فعلی، تصمیم‌ها، شمارش‌های یخ‌زده | `G32`/`G33` + همین فایل |
| `docs/MuscleParadise/RELEASE-READINESS.md` | هر بند بیرونی: چه، چقدر، کی | `python3 scripts/verify_release_readiness.py` |
| `evidence/2026-11-27/BATCH-E/status-matrix.md` | وضعیت هر بند TODO | `MATRIX_ROUND=24 python3 scripts/verify_status_matrix.py` |

شمارش‌ها **دستی نوشته نمی‌شوند**؛ هر سه verifier فلگ `--sync` دارند:

```
python3 scripts/verify_status_matrix.py --sync
python3 scripts/verify_family_audit.py  --sync
python3 scripts/verify_release_readiness.py --sync
```

> **دور ۲۴ — `--sync` یک درِ عقب بود:** نسخهٔ دور ۲۳ پیش از `check()` بی‌قید `return 0`
> می‌داد؛ یعنی «عدد را همگام کن» می‌توانست گیت را خاموش کند. حالا `--sync` فقط خط شمارش را
> می‌نویسد و **همان** مسیر اعتبارسنجی را طی می‌کند؛ هر سه verifier یک تست رگرسیون دارند
> (`--sync` روی ورودی شکسته ⇒ `EXIT=1`) و جهش `M85` همین را قرمز می‌کند.

### ۵. اجرا در یک نگاه

```
# بک‌اند
python3 -m pytest mp-app/backend/tests -q          # 2600 passed / 3 skipped
# استودیو
cd mp-app/studio && ./node_modules/.bin/tsc -b && ./node_modules/.bin/vitest run
# گیت‌های سند و ماتریس
python3 scripts/docs_gate.py && python3 scripts/verify_inv_crosswalks.py
python3 scripts/verify_release_readiness.py && python3 scripts/inv09_acceptance.py
# استک واقعی (روی Actions؛ محلی docker ندارد)
gh workflow run staging.yml      # یا: از ci.yml با workflow_call
```

---

## بخش ب — چه چیزی ساخته نشد، و **سؤال دقیقِ** هر بند

جدول کامل با ستون‌های «لازم است / هزینه / مالک» در `RELEASE-READINESS.md` است؛ این‌جا
تکرار نمی‌شود. آن‌چه آن جدول ندارد، **سؤال دقیق** است: «تصمیم مالک» یک برچسب است، نه
چیزی که کسی بتواند جوابش را بدهد. هر سؤالِ زیر باید جواب بگیرد تا بندش بسته شود.

### گروه ۲ — نُه تصمیم **گرفته شد** (۲۰۲۶-۱۱-۲۹)

متن تصمیم عیناً در `RELEASE-READINESS.md` است؛ این‌جا فقط اثرش روی کد/بندها:

| بند | تصمیم | اثر |
|---|---|---|
| `OPS-13` | وب‌پوش VAPID، بدون FCM/Firebase | `G41` ساخته شد؛ `member_id` از نشست و کلید خصوصی در هیچ پاسخی نیست. **ارسال به دستگاه** هنوز `DEVICE_REQUIRED` است. |
| `MEM-16` | آفلاین فقط برنامه + حضور، رمزشده، پاک پس از logout | `G42` + `G43`: مرز، رمزنگاری (کلید مشتق‌شده، هرگز ذخیره‌نشده) و پاک‌سازی ساختند. باقی: **سیم‌کشی صفحه**. |
| `PRIV-01` | سیاست نگهداری ADR-008 پذیرفته؛ پنجره ۳۰ روز | `G13` از `SKIPPED` به **ACTIVE**: `retention.run` ردیف کهنه را redact می‌کند، ردیف تازه را نه؛ جهش `days=9999`/`days=0` قرمز. بازبین حقوقی مستقل بیرونی باقی است. |
| `CI-CVE-01` | CVE: گزارش، نه قرمز — ۹۰ روز پادزهر | `G44`: ورودیِ >۹۰ روز باز قرمز می‌کند؛ `scripts/pip_audit_report.py` هشدار و ردیف می‌سازد. |
| `CI-CVE-02` | گیتلکس فقط کامیت‌های تازه | `G44`: `GITLEAKS_BASELINE_AT` + `--log-opts` + اجرای جدا درخت + `fetch-depth: 0`. `G45`: هر خط `.gitleaksignore` باید fingerprint کامل باشد (خط بی‌کامیت = اسکن نمی‌دود). |
| `OPS-04` | کلید بازنشسته، `NEVER_REUSE`، کاربری آسیب ندیده | ردیف ماتریس `DONE` شد؛ ادعای «افشا» به «بازنشسته» تصحیح شد. |
| `OPS-12` | مسؤول=مالک، ادمین‌ها پشتیبان، SLA همان روز کاری | ردیف `DONE` شد؛ فهرست نام‌ها سند ثابت نیست. |
| `OPS-01` | ابر خارج از ایران، دامنهٔ `.com` | تصمیم ثبت شد ولی **سه نام** هنوز نیامده؛ `WEB-11`/`OPS-09` باز می‌مانند. |

### گروه ۲ — سؤال‌هایی که هنوز **باز** است

| بند | سؤال دقیق |
|---|---|
| `OPS-01` | نام دقیق دامنهٔ `.com`، provider ابر و نام مالک حساب سرور چیست؟ (بدون این سه، `WEB-11`/`OPS-09` بسته نمی‌شود) |
| `PRIV-01` | بازبین حقوقی **مستقل** برای سیاست نگهداری کیست و چه زمانی؟ (سیاست تصمیم‌گیری و پیاده شد؛ تأیید مستقل نه) |
| `CI-CVE-01` | هیچ سؤالی باز نیست: تصمیم گرفته شد و `G44` اجرایش را قفل کرد (`docs/MuscleParadise/SECURITY-REVIEW-QUEUE.md`) |
| `CI-CVE-02` | هیچ سؤالی باز نیست: `GITLEAKS_BASELINE_AT` و دو اجرای جدا در `G44` قفل شدند |

### گروه ۱ — بند ساختنی (بسته شد)

| بند | وضعیت |
|---|---|
| `MEM-16` | **بسته شد (۲۰۲۶-۱۲-۱۶ و ۲۰۲۶-۱۲-۲۱):** کش رمزشدهٔ `program` در `Programs.tsx` و `MemberTodayProgram.tsx` (`offlinePrograms.ts`) + ورودی رمز در `Settings.tsx` (`OfflineCachePanel`)؛ کش رمزشدهٔ `attendance` در `MemberCheckin.tsx` (`offlineAttendance.ts`) — شاهد: `evidence/2026-12-16/MEM-16/` و `evidence/2026-12-21/MEM-16/offline-attendance-wiring.md`. |

### گروه ۳ — سخت‌افزار/حساب واقعی

| بند | دقیقاً چه چیزی لازم است |
|---|---|
| `WEB-03` · `WEB-10` | یک مرورگر هدف (کدام؟) + نصب PWA + دو نسخهٔ متوالی برای دیدن چرخهٔ SW |
| `WEB-11` | پس از `OPS-01`: استقرار `reverse proxy` واقعی و تست TLS/redirect |
| `QA-01` | دادهٔ مصنوعی روی staging + اجرای سفرهای E2E خارج از pytest |
| `QA-02` · `QA-03` · `QA-04` · `QA-07` | دستگاه/OS pin‌شده، screen reader واقعی، toolchain Android و کلید امضای جدا |
| `QA-05` | بازبین امنیتی **مستقل** برای سه حملهٔ `evidence/2026-11-27/BATCH-C/adversarial.txt` |
| `OPS-02` | workload/همزمانی واقعی برای benchmark (SQLite جواب این سؤال نیست) |
| `OPS-08` · `OPS-09` | مقصد رمزگذاری‌شده خارج از host + زمان واقعی restore برای تصویب RPO/RTO |
| `OPS-10` | receiver واقعی (Slack/webhook) + شاهد actor/time؛ قاعده‌ها در staging بار می‌شوند ولی کسی alert را تحویل نمی‌گیرد |
| پوش (باقی‌ماندهٔ `OPS-13`) | ارسال واقعی روی دستگاه: کلید VAPID تولیدی، `pywebpush`، تحویل نوتیفیکیشن روی مرورگر/OS واقعی — قرارداد سرور (`G41`) آماده است |

---

## بخش ج — پنج تله‌ای که در این مسیر خوردیم

### ۱. تست را شل نکن تا سبز شود — گیت/کد را اصلاح کن

سه بار وسوسه شد و سه بار غلط بود:

- **`M59`**: تست شکست، ساده‌ترین راه «assert را نرم کن» بود؛ راه درست این بود که رفتار
  واقعی را در `security/rbac.py` درست کنیم.
- **`M38`**: به‌جای اصلاح مسیر تجویز، تست را روی خروجی فعلی قفل می‌کردیم — یعنی باگ را
  «قرارداد» می‌کردیم.
- **`_FakeDB`** در `test_attach_exercise_media.py`: دیتابیس تقلبی کاری را آسان می‌کرد ولی
  رفتار واقعی SQLAlchemy را پنهان می‌کرد؛ نتیجه: تست سبز و مسیر واقعی شکسته.

قاعده: **اگر تست به‌خاطر رفتار برنامه شکست، رفتار را درست کن.** شل‌کردن assert فقط
باگ را از «قرمز» به «سبزِ دروغ» تبدیل می‌کند.

### ۲. هشدار سبز + کاربر ۵۰۳ = دو منبع حقیقت

`mp_ready` و `/health/ready` باید از **یک** تابع بیایند (`readiness_snapshot()`). اگر
هشدار از یک مسیر محاسبه شود و بازتاب به کاربر از مسیر دیگر، روزی می‌رسد که داشبورد سبز
است و کاربر ۵۰۳ می‌گیرد. این دقیقاً همان چیزی است که در `publish_service_gauges()` قفل شد.

### ۳. تستی که فیکسچرش را از همان سیاست می‌سازد، مُرده است

دور ۲۵: تست نگهداری، «ردیف کهنه» را `days + 1` روز قبل می‌ساخت و `days` را از همان
`POLICIES` می‌خواند. نتیجه: جهش «پنجره را ۹۹۹۹ روز کن» **سبز** ماند، چون فیکسچر هم
با پنجره جابه‌جا شد. راه درست: سنِ فیکسچر **مطلق** (۱۲۰ روز / ۲ روز) و پنجرهٔ ADR هم
در تست ثابت (`== 30`). سه بار در این پروژه همین کلاس را دیدیم: `mode:"cors"` (G42)،
`it.skipIf` (شمارش)، و این.

### ۴. `?? 0` روی عددِ سرور = دروغ روی صفحه

هرجا عدد نامعلوم است، باید «نامعلوم» بماند. `?? 0` نامعلوم را به صفر تبدیل می‌کند و
صفر یک **ادعا** است: «موجودی صفر است»، «برنامه ندارید»، «یادآوری ندارید». سه جا این را
گرفتیم: `MemberWallet`، `ReadinessPanel`، `RemindersPanel`. قاعده: عدد سرور یا می‌آید،
یا حالت خطا/نامعلوم نشان داده می‌شود؛ حدسِ صفر ممنوع.

### ۵. جهش معادل — «فایل عوض شد» با «رفتار عوض شد» یکی نیست

دور ۲۶-ج: جهشی که یک بایت به انتهای آرشیو `tar.gz` اضافه می‌کرد سبز ماند و **شکاف
نامیده شد**. غلط بود: tar و gzip هر دو بایتِ بعد از پایان آرشیو را نادیده می‌گیرند، پس
محتوای بازیابی همان است و گیت **نباید** قرمز شود. این یک **جهش معادل** بود.

```
assert file_changed       ← لازم است
assert behavior_differs   ← لازم‌تر است
```

قاعده: **قبل از گفتن «گیت زنده ماند»، ثابت کن جهش رفتار قابل‌مشاهده را عوض می‌کند.**
اگر عوض نمی‌کند، نتیجه بی‌ارزش است — نه شکاف، نه شاهد. تشخیص این کلاس، به «فایل عوض
شد» (همان درسِ `mutmut results`) وابسته نیست؛ **یک لایه بالاتر** است: باید خروجیِ
قابل‌مشاهده سنجیده شود، نه اثر انگشتِ فایل.

جایگزین درست همان شکاف را سنجید: `M112b` یک ردیف **میانی** را در snapshot عوض می‌کند —
شمارش ردیف و ردیف اول دست‌نخورده می‌مانند، فقط محتوا فرق دارد. گیت قبلی (۶ تست) سبز
می‌داد، گیت فعلی قرمز می‌شود.

شاهد: `evidence/2026-11-27/BATCH-I/lesson-9-equivalent-mutants.txt`

---

## اگر فردا یک کار انجام می‌دهید

1. یکی از **چهار** سؤال بازِ گروه ۲ را جواب دهید؛ سند را با همان جواب به‌روز کنید و
   `--sync` را اجرا کنید.
2. یا بند ساختنیِ گروه ۱ را ببندید (کش آفلاین `MEM-16`) و شاهدش را در `evidence/` بگذارید.
3. یا یک بند گروه ۳ را با دستگاه/حساب واقعی ببندید.
4. هیچ گیت تازه‌ای نسازید. اگر مجبور شدید، اول بگویید کدام باگ واقعی را می‌گیرد که ۴۲
   گیتِ موجود نمی‌گیرند. **و بعد بپرسید: آیا ابزاری که اضافه می‌کنید می‌تواند خودِ گیت را
   دور بزند؟** (`--sync` دور ۲۳ همین دام بود.)
