# BATCH E — ماتریس وضعیت (منبع یکتا برای REPORT)

> این فایل **ماشین‌خوان** است: `scripts/verify_status_matrix.py` (و گیت G33) هر ردیف را
> می‌سنجد. قاعده: هیچ ردیفی بدون شاهد، هیچ وضعیتِ خارج از واژه‌نامه، هیچ بندِ
> غیر-DONE بدون پیش‌نیازِ نام‌دار، و هیچ شناسه‌ای از TODO که در ماتریس نباشد.
>
> واژه‌نامه (بسته): `DONE` · `PARTIAL` · `BLOCKED` · `DEVICE_REQUIRED` ·
> `STAGING_REQUIRED` · `OWNER_DECISION`
>
MATRIX_COUNTS: DONE=6 PARTIAL=10 BLOCKED=0 DEVICE_REQUIRED=10 STAGING_REQUIRED=5 OWNER_DECISION=5

| شناسه | وضعیت | شاهد (فایل/فرمان) | پیش‌نیاز |
|---|---|---|---|
| WEB-01 | DONE | G26 `mp-app/studio/tests/webRuntimeBoundaryGate.test.ts` (M54) | — |
| WEB-02 | DONE | G27 `mp-app/studio/tests/deepLinkReturnGate.test.ts` (M55c) | — |
| WEB-03 | DEVICE_REQUIRED | shell نقش‌محور در `mp-app/studio/src` ساخته شد؛ پذیرش با نقش واقعی نیاز به نصب PWA دارد | مرورگر هدف + دو حساب عضو/کادر |
| WEB-04 | PARTIAL | G10 `a11yKeyboardGate.test.tsx`؛ RTL/کنتراست در کد پوشش دارد | screen reader هدف (QA-04) |
| WEB-05 | PARTIAL | تقویم جلالی/ارقام در gateway سرور؛ تست‌های واحد سبز | تأیید انسانی روی دستگاه هدف |
| WEB-06 | PARTIAL | بازبینی motion در کد؛ `prefers-reduced-motion` رعایت می‌شود | اندازه‌گیری روی دستگاه |
| WEB-07 | PARTIAL | کنترل‌های Q11؛ `uiLibraryGate.test.ts` | بازبینی طراحی مالک |
| WEB-08 | PARTIAL | manifest + آیکن‌ها؛ G20 | نصب واقعی (QA-02) |
| WEB-09 | DONE | G20 + G28 `privacyNoSecretLoggingGate.test.ts` (M56) | — |
| WEB-10 | DEVICE_REQUIRED | چرخهٔ SW update در کد مشروط؛ دریافت update واقعی سوئیچ نشده | مرورگر هدف + نصب دو نسخه |
| WEB-11 | DEVICE_REQUIRED | `reverse proxy` در `mp-app/infra` نمونه است | topology مصوب (`OWNER_DECISION: OPS-01`) |
| QA-01 | STAGING_REQUIRED | سفرهای E2E فقط بخشی در `mp-app/backend/tests/integration` | backend واقعی + دادهٔ مصنوعی روی staging |
| QA-02 | DEVICE_REQUIRED | نصب/SW در این محیط قابل اجرا نیست (بدون مرورگر هدف) | مرورگر هدف + نصب PWA + دو عضو ثابت |
| QA-03 | DEVICE_REQUIRED | دستگاه/OS هدف pin نشده؛ emulation پذیرش نیست | انتخاب/pin نسخهٔ دستگاه و OS |
| QA-04 | DEVICE_REQUIRED | G10 خودکار است، پذیرش a11y نیست | keyboard-only + screen reader هدف |
| QA-05 | PARTIAL | `evidence/2026-11-27/BATCH-C/adversarial.txt` سه حمله؛ M53–M64 | بازبین مستقل (`DEVICE_REQUIRED: SEC-10`) |
| QA-06 | STAGING_REQUIRED | `docker` در محیط نیست | محیط staging + registry |
| QA-07 | DEVICE_REQUIRED | وابسته به toolchain Android (در این محیط نیست) | toolchain Android + signing جدا |
| QA-08 | DONE | `evidence/2026-11-27/BATCH-E/manifest.json` (backend/studio/docs/gate-index روی یک SHA) | — |
| QA-09 | DONE | G31 `test_evidence_bundle_gate.py` + `scripts/evidence_bundle.py` | — |
| OPS-01 | OWNER_DECISION | ثبت در `STATE-AUTOPILOT.md` §ثبت تصمیم‌ها | تصمیم مالک: host/DNS/TLS/مالک حساب |
| OPS-02 | DEVICE_REQUIRED | baseline SQLite؛ `db/` Alembic دارد | workload/همزمانی واقعی برای benchmark |
| OPS-03 | DONE | G30 `test_production_config_gate.py` (M60) — ۷ خانواده | — |
| OPS-04 | OWNER_DECISION | کلید امضای Android افشاشده در گزارش قبلی | گردش/ابطال کلید توسط مالک؛ `gitleaks` نصب نیست |
| OPS-05 | PARTIAL | `_payment_problems` زیر G30 + `deploy_gate.check_shop_purchase_guard` | متن سیاست/UI نهایی = مالک |
| OPS-06 | STAGING_REQUIRED | migration در `db/`؛ drill انجام نشده | clone امن backup + scratch DB |
| OPS-07 | PARTIAL | `modules/payments/receipts.py`: نام تصادفی، بیرون static، سقف حجم | retention + backup/restore فایل روی host |
| OPS-08 | DEVICE_REQUIRED | جایی برای نگه‌داری نسخهٔ رمزگذاری‌شده خارج از host وجود ندارد | مقصد مستقل خارج از host + رمزگذاری |
| OPS-09 | DEVICE_REQUIRED | آستانهٔ `BackupTooOld` ۳۶h | زمان واقعی restore برای تصویب RPO/RTO |
| OPS-10 | PARTIAL | G29 + G32؛ ۱۱ rule؛ ۵ متریک زنده در scrape | receiver بیرونی + شاهد actor/time |
| OPS-11 | STAGING_REQUIRED | `docker` نصب نیست؛ rollback واقعی بدون staging ادعا نمی‌شود | artifact/digest + rollback دستی روی staging |
| OPS-12 | OWNER_DECISION | runbookها در `docs/MuscleParadise/runbooks/` | تعهد on-call/severity توسط مالک |
| OPS-13 | OWNER_DECISION | inbox درون‌برنامه‌ای جدا از push است | انتخاب provider/permission توسط مالک |
| OPS-14 | STAGING_REQUIRED | `pip-audit`/`gitleaks`/`syft` نصب نیستند | registry + ابزار SBOM + digest تصویر |
| PRIV-01 | OWNER_DECISION | سیاست در `docs/MuscleParadise/`؛ ADR-008 Proposed | بازبین حقوقی مستقل |
| PRIV-02 | PARTIAL | G28 (`privacyNoSecretLoggingGate`) + redaction در G31 | تصمیم مالک برای telemetry مجاز |
