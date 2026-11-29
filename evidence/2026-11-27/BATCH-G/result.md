# BATCH-G / دور ۲۲ — بستن گروه ۱

## staging واقعی (GitHub Actions)

تعریف: `mp-app/infra/docker-compose.staging.yml` + `.env.staging.example` + `staging_probe.py`
و `.github/workflows/staging.yml` — که از `ci.yml` با `workflow_call` صدا زده می‌شود.

اجرای سبز: **run 46305704265** روی `335154e` · job `141480425674` · همهٔ ۱۳ گام `success`
(`evidence/2026-11-27/BATCH-G/staging-run.txt`).

| بند | نتیجه |
|---|---|
| QA-06 | `docker compose up -d --wait` روی runner ⇒ **DONE** |
| OPS-06 | `alembic upgrade head` دوبار + drill محلی ۶۵ جدول ⇒ **DONE** |
| OPS-07 | backup → verify → restore + مقایسهٔ شمارش هر جدول ⇒ drill سبز (بند قبلاً DONE بود) |
| OPS-11 | `down` سپس `up --wait` + بازگشت `/health/ready` ⇒ **DONE** |
| OPS-14 | pip-audit + gitleaks + syft ⇒ **DONE** |
| OPS-10 | ۱۱ rule با `query` غیرخالی ⇒ بخش سرور سبز؛ receiver واقعی باز |

## پنج باگ واقعی که فقط یک استک زنده نشان می‌داد

1. `mp-app/studio/Dockerfile` — `TS2307: Cannot find module '../../../shared/design-tokens.json'`
   (ایمیج layout مخزن را نداشت).
2. `mp-app/backend/pyproject.toml` — `Pillow` در `extras.[dev]` بود ولی `modules/payments/receipts.py`
   در **بارگذاری ماژول** `PIL` را import می‌کند ⇒ کانتینر با `ModuleNotFoundError: No module named 'PIL'` می‌مرد.
3. `docker-compose.staging.yml` — پرچم Prometheus `--config.expand-env` وجود ندارد
   (`--enable-feature=expand-external-labels` درست است).
4. `.github/workflows/staging.yml` — assert متریک `^mp_ready ` بود ولی exposition چندفرآیندی
   `mp_ready{pid="…"} 1.0` می‌دهد.
5. `staging_probe.py` — API پاسخی `query` برمی‌گرداند نه `expr`؛ هر ۱۱ rule «بدون expr» می‌شد.

## جهش‌های دور

```
M80-closed-without-evidence: exit=1 restore=OK
M81-group1-open-lies      : exit=1 restore=OK
M82-history-row-removed   : exit=1 restore=OK
```

## نتیجه

`READINESS_COUNTS: total=23 group1=3 group2=6 group3=14 closed=4 group1_open=0`
⇒ **BUILD-SATURATED = yes** (G40 سبز + گروه ۱ خالی از بند باز). `RELEASE = NO-GO` (تصمیم مالک).
