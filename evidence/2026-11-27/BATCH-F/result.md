# BATCH-F / دور ۲۱ — INV-09 و آمادگی انتشار

## INV-09 — ماتریس پذیرش operation‌ها

`scripts/inv09_acceptance.py` روی `mp-app/backend/api/routes.json` (۱۶۳ operation):

```
PAGE=67  STUDIO=62  NATIVE=6  OPS=5  API_ONLY=23
```

| سبد | سنجش ماشینی |
|---|---|
| `PAGE` | مسیر در `apis_used` یک ردیف crosswalk عضو/کارکنان |
| `STUDIO` | `/domain/` و `/tail` هر دو در `mp-app/studio/src/lib/api.ts` |
| `NATIVE` | توکن مسیر در فایل Dart (`mp-app/client/lib/**`) |
| `OPS` | پیشوند `auth/`, `health`, `metrics`, `updates` |
| `API_ONLY` | ورودی اجباری در `api-only.json` با دستهٔ بسته + دلیل ≥۲۰ نویسه |

۲۳ ردیف `API_ONLY`: `gateway-callback=۲` · `ops-endpoint=۶` · `no-client-callsite=۱۵`.
این‌ها **یافته** است، نه پنهان‌کاری: endpointهایی که هیچ صفحه/کلاینتی صدایشان نمی‌زند.

اثبات: M76 (حذف توجیه) و M77 (دستکاری سبد) ⇒ قرمز، restore=OK. گیت داخل G25 (۹ ادعا، ۱۴ تست).

## RELEASE-READINESS

`docs/MuscleParadise/RELEASE-READINESS.md` — ۲۳ بند (۲۲ ماتریس + MEM-16):

```
total=23 group1=3 group2=6 group3=14 closed=1
```

- گروه ۱ **بسته‌شده:** `OPS-06` — drill واقعی: `evidence/2026-11-27/BATCH-F/ops-06-migration-drill.txt`
  (کپی امن → `alembic upgrade head` از دو مسیر → ۶۵ جدول، `integrity=ok`، `head=a7c3d9e1f2b4`).
  محدودیت صادقانه: `mp.db` منبع خالی بود (۰ کاربر) ⇒ drill مهاجرت schema، نه دادهٔ واقعی.
- گروه ۱ **دلیل‌دار:** `OPS-14` (pip-audit اجرا شد: صفر آسیب‌پذیری؛ gitleaks/syft قابل نصب نبودند)
  و `QA-06` (docker نیست).

## BUILD-SATURATED

**no** — تعریف مالک: `G40` سبز **و** گروه ۱ خالی. G40 سبز است (M78/M79 قرمز می‌شوند) ولی
دو بند گروه ۱ به محیط نیاز دارند. کار ساختنیِ داخل کد صفر است.

`RELEASE = NO-GO`.
