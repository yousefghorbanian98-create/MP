# BATCH E — ماتریس وضعیت (منبع یکتا برای REPORT)

> این فایل **ماشین‌خوان** است: `scripts/verify_status_matrix.py` (و گیت G33) هر ردیف را
> می‌سنجد. قاعده: هیچ ردیفی بدون شاهد، هیچ وضعیتِ خارج از واژه‌نامه، هیچ بندِ
> غیر-DONE بدون پیش‌نیازِ نام‌دار، و هیچ شناسه‌ای از TODO که در ماتریس نباشد.
>
> واژه‌نامه (بسته): `DONE` · `PARTIAL` · `BLOCKED` · `DEVICE_REQUIRED` ·
> `STAGING_REQUIRED` · `OWNER_DECISION`
>
MATRIX_ROUND: 25
MATRIX_COUNTS: DONE=22 PARTIAL=0 BLOCKED=0 DEVICE_REQUIRED=12 STAGING_REQUIRED=1 OWNER_DECISION=1

| شناسه | وضعیت | شاهد (فایل/فرمان) | پیش‌نیاز |
|---|---|---|---|
| WEB-01 | DONE | G26 `mp-app/studio/tests/webRuntimeBoundaryGate.test.ts` (M54) | — |
| WEB-02 | DONE | G27 `mp-app/studio/tests/deepLinkReturnGate.test.ts` (M55c) | — |
| WEB-03 | DEVICE_REQUIRED | shell نقش‌محور در `mp-app/studio/src` ساخته شد؛ پذیرش با نقش واقعی نیاز به نصب PWA دارد | مرورگر هدف + دو حساب عضو/کادر |
| WEB-04 | DONE | G10 `mp-app/studio/tests/a11yKeyboardGate.test.tsx` (focus/ARIA/RTL خودکار) — درک screen reader در QA-04 | — |
| WEB-05 | DONE | G35 `mp-app/studio/tests/webShellContractGate.test.ts` + `src/lib/format.ts` (پنج نسخهٔ `Intl.DateTimeFormat` یکی شد) | — |
| WEB-06 | DONE | G35 — `lib/motion.ts` + بلوک reduce در `src/styles/index.css` | — |
| WEB-07 | DONE | G3 `mp-app/studio/tests/uiLibraryGate.test.ts` (بودجه/کنترل‌ها) | — |
| WEB-08 | DONE | G35 — manifest + آیکن‌های موجود روی دیسک + `index.html` | — |
| WEB-09 | DONE | G20 + G28 `privacyNoSecretLoggingGate.test.ts` (M56) | — |
| WEB-10 | DEVICE_REQUIRED | چرخهٔ SW update در کد مشروط؛ دریافت update واقعی سوئیچ نشده | مرورگر هدف + نصب دو نسخه |
| WEB-11 | DEVICE_REQUIRED | `reverse proxy` در `mp-app/infra` نمونه است | topology مصوب (`OWNER_DECISION: OPS-01`) |
| QA-01 | STAGING_REQUIRED | سفرهای E2E فقط بخشی در `mp-app/backend/tests/integration` | backend واقعی + دادهٔ مصنوعی روی staging |
| QA-02 | DEVICE_REQUIRED | نصب/SW در این محیط قابل اجرا نیست (بدون مرورگر هدف) | مرورگر هدف + نصب PWA + دو عضو ثابت |
| QA-03 | DEVICE_REQUIRED | دستگاه/OS هدف pin نشده؛ emulation پذیرش نیست | انتخاب/pin نسخهٔ دستگاه و OS |
| QA-04 | DEVICE_REQUIRED | G10 خودکار است، پذیرش a11y نیست | keyboard-only + screen reader هدف |
| QA-05 | DEVICE_REQUIRED | G19/G20 + `evidence/2026-11-27/BATCH-C/adversarial.txt` (سه حمله؛ M53–M66) | بازبین امنیتی مستقل (`DEVICE_REQUIRED: SEC-10`) |
| QA-06 | DONE | staging واقعی: `docker compose up -d --wait` روی Actions · `evidence/2026-11-27/BATCH-G/staging-run.txt` | — |
| QA-07 | DEVICE_REQUIRED | وابسته به toolchain Android (در این محیط نیست) | toolchain Android + signing جدا |
| QA-08 | DONE | `evidence/2026-11-27/BATCH-E/manifest.json` (backend/studio/docs/gate-index روی یک SHA) | — |
| QA-09 | DONE | G31 `test_evidence_bundle_gate.py` + `scripts/evidence_bundle.py` | — |
| OPS-01 | OWNER_DECISION | DECIDED(2026-11-29): ابر خارج از ایران، دامنهٔ `.com` — `docs/MuscleParadise/RELEASE-READINESS.md` | نام دقیق دامنه + provider + مالک حساب (پیش از انتشار) |
| OPS-02 | DEVICE_REQUIRED | baseline SQLite؛ `db/` Alembic دارد | workload/همزمانی واقعی برای benchmark |
| OPS-03 | DONE | G30 `test_production_config_gate.py` (M60) — ۷ خانواده | — |
| OPS-04 | DONE | DECIDED(2026-11-29): کلید بازنشسته، کاربری آسیب ندیده، `NEVER_REUSE` — `docs/MuscleParadise/RELEASE-READINESS.md` + `.gitleaksignore` | — |
| OPS-05 | DONE | G37 `mp-app/backend/tests/integration/test_card_to_card_gate.py` + G30 — ثبت درگاه اینترنتی در دو لایه (۴۲۲/۴۰۹) بسته شد | — |
| OPS-06 | DONE | drill مهاجرت: محلی (۶۵ جدول) + staging (`alembic upgrade head` دوبار) · `evidence/2026-11-27/BATCH-G/staging-run.txt` | — |
| OPS-07 | DONE | G36 `mp-app/backend/tests/integration/test_receipt_privacy_gate.py` — نام تصادفی، `0600`، بیرون static، بدون مسیر در پاسخ/لاگ | — |
| OPS-08 | DEVICE_REQUIRED | جایی برای نگه‌داری نسخهٔ رمزگذاری‌شده خارج از host وجود ندارد | مقصد مستقل خارج از host + رمزگذاری |
| OPS-09 | DEVICE_REQUIRED | آستانهٔ `BackupTooOld` ۳۶h | زمان واقعی restore برای تصویب RPO/RTO |
| OPS-10 | DEVICE_REQUIRED | G29 + G32 `test_alert_metrics_gate.py`؛ ۱۱ rule، ۵ متریک در scrape زنده | receiver بیرونی + شاهد actor/time (OPS-10 دوم) |
| OPS-11 | DONE | rollback واقعی (down → up → `/health/ready`) در staging · `evidence/2026-11-27/BATCH-G/staging-run.txt` | — |
| OPS-12 | DONE | DECIDED(2026-11-29): مسؤول=مالک، ادمین‌ها پشتیبان، SLA همان روز کاری — `docs/MuscleParadise/runbooks/incident.md` | — |
| OPS-13 | DONE | DECIDED(2026-11-29): VAPID بدون FCM/Firebase؛ G41 `mp-app/backend/tests/integration/test_push_vapid_gate.py` (M83) | — |
| OPS-14 | DONE | سه ابزار در staging اجرا شد: pip-audit + gitleaks + syft · `evidence/2026-11-27/BATCH-G/staging-run.txt` | — |
| PRIV-01 | DONE | DECIDED(2026-11-29): ADR-008 **Accepted** (۳۰ روز) + G13 `mp-app/backend/tests/integration/test_retention_gate.py` (۷ تست، صفر skip، جهش days=9999/0) | — |
| PRIV-02 | DONE | G38 `mp-app/backend/tests/integration/test_telemetry_minimum_gate.py` + G28 + G31 | — |
