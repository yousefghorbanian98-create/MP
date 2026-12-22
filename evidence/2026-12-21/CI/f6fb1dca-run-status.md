# بررسی CI پوش آخر (`f6fb1dca`) — ۲۰۲۶-۱۲-۲۱

```text
SHA: f6fb1dca08854e287aac6bb9185a516760204f9c
BRANCH: freebuff/c97621d2232973110ae83d6c
```

- **نتیجه (GitHub API، `actions/runs?head_sha=...`):** فقط ۱ اجرا برای این SHA ثبت شده:
  - `pwa00-doc-quality` — event `push` — `completed` — **`success`** — https://github.com/yousefghorbanian98-create/MP/actions/runs/50761144126
- **اجراهای اجرا نشده:** `mp-ci` (شامل eslint/tsc/vitest/build/docs/semgrep/pip-audit/gitleaks/Flutter) برای این SHA اجرا نشد. دلیل: در `.github/workflows/ci.yml` رویداد `push` فقط روی `branches: [main, "arena/**"]` است و `pull_request` هم لازم دارد؛ شاخهٔ `freebuff/*` هیچ PR بازی هم ندارد (API: ۰ PR برای این head).
- **جمع‌بندی صادقانه:** برای پوش آخر فقط «کیفیت مستندات» در CI سبز شد؛ CI کامل نه اجرا شد و نه سبز است. راه‌حل: باز کردن PR به `main` (رویداد `pull_request`) یا افزودن trigger کنترل‌شده برای شاخه‌های کاری — هر دو تصمیم مالک/اقدام بعدی است.
