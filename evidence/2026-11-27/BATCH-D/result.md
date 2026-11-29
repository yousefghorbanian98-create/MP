# BATCH D — نتیجهٔ QA/OPS (دور ۱۷)

- تاریخ: 2026-11-27
- شاخه: `arena/3c08bfbd-mp`
- ورودی‌ها: `TODO-PWA-RELEASE-2026-11-23.fa.md` خطوط ۲۶۸–۳۰۹ (QA/OPS/PRIV)
- قاعده: هر بند یا **ساختنی و ساخته‌شده با گیت** است، یا با نامِ پیش‌نیاز **BLOCKED**؛ هیچ بندی
  «انجام‌شده» جا زده نشده. `RELEASE=NO-GO` بدون تغییر.

## گیت‌های تازهٔ این دور

| گیت | فایل | تست | جهش | چه چیزی را می‌گیرد |
|---|---|---|---|---|
| G29 `OPS_ALERT_COVERAGE` | `mp-app/backend/tests/integration/test_ops_alert_gate.py` | ۱۱ | M58, M59 | alert بدون `expr`/`for`/severity/runbook؛ runbook مرده؛ rule‌ای که Prometheus بار نمی‌کند؛ گم‌شدن یکی از ۸ سیگنال OPS-10 |
| G30 `PRODUCTION_CONFIG_VALIDATOR` | `mp-app/backend/tests/integration/test_production_config_gate.py` | ۱۶ | M60 | حذف یک خانواده از `validate_production_configuration`؛ برگشت mock/sandbox/payment_sandbox؛ CORS/TLS/SMS/Valkey/proxy ناامن؛ «همه را رد کن» (پیکربندی خوب باید قبول شود) |
| G31 `EVIDENCE_BUNDLE_MANIFEST` | `mp-app/backend/tests/integration/test_evidence_bundle_gate.py` | ۸ | M61 | SHA دستی؛ نشت secret/Bearer/هکس/شمارهٔ کامل در log؛ ادعای review/device در بستهٔ شاهد |

`GATE_COVERAGE` در `GATES-INDEX.md` و `STATE-AUTOPILOT.md`: **۳۰/۳۰** (+۰ رزرو).

> **تصحیح (دور ۱۸):** شمارش من غلط بود — فهرست ۳۱ ردیف و ۳۱ فایل گیت داشت
> (۲۸ + سه گیت این دور). عدد بعد از افزودن G32 در دور ۱۸: **۳۲/۳۲**.

## OPS

| بند | وضعیت | شاهد / پیش‌نیازِ نام‌دار |
|---|---|---|
| OPS-01 topology | **BLOCKED — OWNER_DECISION** | host/شبکه/DNS/دامنه/پروکسی/مالک حساب تصمیم مالک است؛ کد نمی‌سازدش. `mp-app/infra/*` و `deploy_gate.check_ports/check_build_paths` فقط ایستا را می‌سنجد |
| OPS-02 انتخاب DB | **BLOCKED — DEVICE_REQUIRED** | SQLite baseline باید با workload/همزمانی واقعی benchmark شود؛ در این محیط بار واقعی نیست. تصمیم فعلی (SQLite) در config الزام Valkey را برای production نگه می‌دارد و G30 آن را قفل می‌کند |
| OPS-03 config/secrets | **DONE (validator+gate) · DEVICE_REQUIRED (مقادیر واقعی)** | هفت خانواده توسط G30 قفل شد؛ `dev_code`/mock/debug با `_sms_problems`/`_payment_problems` رد می‌شود. تولید secret واقعی = secret manager + اپراتور |
| OPS-04 کلید افشاشده | **BLOCKED — OWNER_DECISION + DEVICE_REQUIRED** | گردش کلید امضا تصمیم مالک است؛ `gitleaks` در این محیط **نصب نیست** ⇒ scan تاریخچه انجام نشد و ادعا نمی‌شود |
| OPS-05 پرداخت بدون gateway | **PARTIAL** | `_payment_problems` (mock/sandbox/`payment_sandbox` با manual) زیر G30 قرمز می‌شود؛ `deploy_gate.check_shop_purchase_guard` دکمهٔ خرید را پشت `purchaseOpen` نگه می‌دارد؛ متن سیاست/دکمه‌های UI = تصمیم مالک |
| OPS-06 migration واقعی‌نما | **BLOCKED — STAGING_REQUIRED** | نیاز به clone امنِ backup دارد؛ اجرای روی DB واقعی از این TODO ممنوع است |
| OPS-07 receipt خصوصی | **PARTIAL** | `secrets.token_hex(16)` برای نام، `receipts_dir` بیرون از هر مسیر static، سقف `receipt_max_bytes`، TTL بازبینی؛ retention و backup+restore فایل = DEVICE_REQUIRED؛ گیت اختصاصی این دور ساخته نشد (اعلام می‌شود، نه ادعا) |
| OPS-08 backup خارج‌میزبان | **BLOCKED — DEVICE_REQUIRED** | محل مستقل از host + رمزگذاری + restore روی host جدا |
| OPS-09 RPO/RTO | **BLOCKED — DEVICE_REQUIRED/OWNER_DECISION** | عدد واقعی فقط پس از مانور restore؛ عدد سند قدیمی وعده داده نمی‌شود. alert `BackupTooOld` آستانهٔ ۳۶ ساعت دارد و پس از تصویب باید به‌روز شود |
| OPS-10 مانیتورینگ | **CONFIG+GATE DONE · RECEIVER DEVICE_REQUIRED** | ۱۱ rule با `for`/severity/runbook؛ G29 هشت سیگنال را الزام می‌کند. **هشدار صادقانه:** expr‌های تازه به متریک‌هایی اشاره می‌کنند که app هنوز صادر نمی‌کند (`mp_ready`, `mp_db_up`, `mp_storage_bytes_total`, `mp_last_backup_timestamp_seconds`, `mp_jobs_*`, `node_filesystem_*`, `probe_ssl_earliest_cert_expiry`) ⇒ rule آماده است، شلیک واقعی نه. receiver بیرونی + شاهد actor/time = OPS-10 باقی‌مانده |
| OPS-11 deploy/rollback staging | **BLOCKED — STAGING_REQUIRED** | `docker` در محیط نیست؛ artifact/digest/rollback دستی نیاز به staging دارد |
| OPS-12 incident/support | **BLOCKED — OWNER_DECISION** | on-call، راه تماس، severity و تعهد مالک؛ runbook هست، مانور نشده |
| OPS-13 اعلان‌ها | **BLOCKED — OWNER_DECISION** | انتخاب provider/permission؛ بدون آن قول تحویل push داده نمی‌شود |
| OPS-14 supply chain | **BLOCKED — STAGING_REQUIRED** | `pip-audit`/`gitleaks`/`syft` نصب نیستند و digest تصویر بدون registry/staging معنا ندارد؛ هیچ SBOM جعلی ساخته نشد |

## QA

| بند | وضعیت | پیش‌نیاز |
|---|---|---|
| QA-01 پنج سفر E2E | **BLOCKED — STAGING_REQUIRED** | سفرها روی backend واقعی با داده مصنوعی؛ در این محیط فقط تست‌های جزئی وجود دارند. ادعای E2E نمی‌شود |
| QA-02 نصب/SW/مرورگر | **BLOCKED — DEVICE_REQUIRED** | مرورگر هدف + دو عضو ثابت |
| QA-03 هدف دستگاه | **BLOCKED — DEVICE_REQUIRED** | pin نسخه/مدل/OS؛ emulation پذیرش نیست |
| QA-04 a11y/RTL | **BLOCKED — DEVICE_REQUIRED** | screen reader هدف و keyboard-only واقعی |
| QA-05 adversarial | **PARTIAL** | حمله‌های خودکار در `BATCH-C/adversarial.txt` انجام شد؛ بازبینی **مستقل** = OWNER_DECISION |
| QA-06 build/staging package | **BLOCKED — STAGING_REQUIRED** | بدون داکر/staging، digest و deep link واقعی سنجیده نمی‌شود |
| QA-07 رگرسیون Android/Flutter | **BLOCKED — DEVICE_REQUIRED** | toolchain Android و signing جدا |
| QA-08 گیت‌ها روی همان SHA | **PARTIAL — ساخته‌شده در همین دور** | backend `2510 passed, 3 skipped`، studio `538 passed / 15 skipped`، `docs_gate` ۳۸ فایل/۶۳۵ لینک، gate index ۵/۵ روی یک درخت واحد؛ E2E/Flutter روی همان SHA هنوز نیست |
| QA-09 evidence bundle | **DONE (سازنده+گیت) · PARTIAL (ورودی‌ها)** | `scripts/evidence_bundle.py` + G31؛ نسخهٔ device/browser و review مستقل در `pending[]` می‌مانند |

## PRIV

| بند | وضعیت | یادداشت |
|---|---|---|
| PRIV-01 اطلاع‌رسانی/نگهداری/حذف | **BLOCKED — OWNER_DECISION** | متن سیاست و review حقوقی |
| PRIV-02 حداقل‌سازی/telemetry | **PARTIAL** | G28 (`privacyNoSecretLoggingGate`) + redaction بستهٔ شاهد (G31)؛ ورود PII به metrics/analytics نیازمند تصمیم مالک |

## اجراهای این دور

```
backend   : /home/user/MP/.venv/bin/python -m pytest -q      → 2510 passed, 3 skipped (216s)
studio    : npx vitest run                                   → 538 passed | 15 skipped (84 files)
gate index: npx vitest run tests/gateIndexGate.test.tsx       → 5 passed (30/30 active, 0 reserved)
docs      : python scripts/docs_gate.py                       → 38 md, 635 links, 15 mermaid
ruff      : ruff format --check .                             → 437 files already formatted
```

## ریسک‌های باز

1. rule‌های OPS-10 بدون متریک/textfile-collector شلیک نمی‌شوند (بالا).
2. OPS-04: کلید امضای Android افشاشده — تا گردش، هیچ release build امضاشده مجاز نیست.
3. QA-05 بدون بازبین مستقل، «security review» نیست.
4. `PRIV-01` و `OPS-12` وابسته به انسان‌اند؛ گیت کد نمی‌تواند جای آن‌ها را بگیرد.
