# BATCH E — نتیجهٔ دور ۱۸ (آغاز بستن)

- شاخه: `arena/3c08bfbd-mp` · پایهٔ این دور: `f4d464e`
- ورودی: سه تصحیح مالک (متریک واقعی · شمارش گیت · ثبت `OWNER_DECISION` و عبور)

## ① متریک‌های واقعی (OPS-10)

پنج سری، همه در **scrape زنده** دیده می‌شوند:

```
mp_ready 1.0
mp_db_up 1.0
mp_jobs_pending 0.0
mp_jobs_processed_total 0.0
mp_storage_bytes_total 0.0
```

| متریک | منبع | چرا این‌طور |
|---|---|---|
| `mp_ready` | `readiness_snapshot()` — همان تابعی که `/health/ready` | دو محاسبهٔ جدا ⇒ هشدار سبز و کاربر ۵۰۳ (یا برعکس) |
| `mp_db_up` | `SELECT 1` همان snapshot | — |
| `mp_jobs_pending` | DB: `pending + sending` | worker فرآیند جداست؛ gauge درون‌فرآندی گم می‌شد |
| `mp_jobs_processed_total` | DB: تعداد `sent` | همان دلیل؛ `increase()` هم روی reset مقاوم است |
| `mp_storage_bytes_total` | مجموع حجم `receipts_dir` | پوشهٔ ناموجود = ۰ واقعی؛ خطای خواندن = **بدون نوشتن** (صفر جعلی هشدار رشد را خفه می‌کند) |

اصلاح expr: `StorageGrowthHigh` از `rate()` به `delta()` (gauge)، و `WorkerQueueStalled`
از `increase()` به تفاضل `offset` — چون این سری gauge است.

**۸ rule از ۱۱ واقعی شد:** CheckinSLO · BackendDown · High5xx · ValkeyDown ·
BackendReadinessFailing · DatabaseUnavailable · StorageGrowthHigh · WorkerQueueStalled.
سه باقی‌مانده صاحبِ بیرونی دارند: `BackupTooOld` (textfile — job بکاپ OPS-08)،
`DiskSpaceLow` (node_exporter)، `TLSCertExpiringSoon` (blackbox probe).

## ② شمارش گیت‌ها

اعداد ۳۰/۳۰ و ۲۷/۲۷ هر دو غلط بودند. واقعیت پیش از این دور: **۳۱ ردیف / ۳۱ فایل**.
با G32 و G33 امروز: `GATE_COVERAGE = 33/33 (+0 reserved)`.

## ③ تصمیم‌های مالک

`OPS-01` (topology) و `OPS-12` (on-call/severity) با تاریخ در
`docs/MuscleParadise/STATE-AUTOPILOT.md` §«ثبت تصمیم‌ها» ثبت شدند و لوپ متوقف نشد.
این‌ها در ماتریس `OWNER_DECISION` می‌مانند تا پاسخ برسد — «ثبت شد» یعنی تصمیم معلوم
است، نه این‌که کار انجام شده.

## بستهٔ E — وضعیت امروز

| بند | وضعیت | شاهد |
|---|---|---|
| ماتریس کامل وضعیت | ✅ | `evidence/2026-11-27/BATCH-E/status-matrix.md` (۳۶ ردیف، `MATRIX_COUNTS`) |
| اعتبارسنج ماتریس | ✅ | `scripts/verify_status_matrix.py` + G33 (M65/M66) |
| STATE نهایی | ⏳ PARTIAL | STATE به‌روز است ولی پیش‌نیازهای باز مانده‌اند (پایین) |
| `BUILD-SATURATED` | ⏳ نه هنوز | گیت‌سازی ادامه دارد: `PARTIAL`ها (`WEB-04/05/06/07/08`، `OPS-05/07/10`، `PRIV-02`) هنوز بند ساختنی دارند |
| release | **NO-GO** | تصمیم مالک؛ هیچ شاهد جدیدی این را تغییر نداد |

`MATRIX_COUNTS` امروز: `DONE=6 PARTIAL=10 BLOCKED=0 DEVICE_REQUIRED=10 STAGING_REQUIRED=5 OWNER_DECISION=5`.

## اجرا

```
backend   : 2528 passed, 3 skipped
studio    : 538 passed | 15 skipped (84 files)
gate index: 5 passed → 33/33
matrix    : 36 ردیف OK (verify_status_matrix.py)
docs      : 38 md / 635 links / 15 mermaid
ruff      : 439 files already formatted
manifest  : evidence/2026-11-27/BATCH-E/manifest.json (sha=f4d464e، pending[] شامل review/device)
```

## جهش‌ها

`M62` (تغییر نام gauge صف) · `M63` (`rate()` روی gauge) · `M64` (قفل صف روی صفر) ·
`M65` (`DONE` با پیش‌نیاز باز) · `M66` (حذف ردیف از ماتریس) — همه قرمز، restore با sha256 OK.
