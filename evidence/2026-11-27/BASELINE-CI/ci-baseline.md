# Baseline CI — INV-07

تاریخ: ۲۰۲۶-۱۱-۲۷ (UTC) · شاخهٔ ارزیابی: `arena/3c08bfbd-mp` · PR #40

```text
SHA=6557ed2
run=https://github.com/yousefghorbanian98-create/MP/actions/runs/46249551535
checks=24/24 SUCCESS  ($ gh pr view 40 --json statusCheckRollup → group_by conclusion)
backend=2459 passed, 3 skipped  ($ pytest -q، cwd=mp-app/backend، 223.9s، SHA=6557ed2)
studio=522 passed | 15 skipped (537)  ($ npx tsc -b && npx eslint . && npx vitest run، 270s)
docs=pass  ($ python scripts/docs_gate.py → 38 فایل، 635 لینک، 15 Mermaid)
python=3.11.2 · node=v22.22.3 · npm=10.9.8 · git=2.39.5
```

## jobهای لازم (بدون این‌ها baseline بی‌معناست)

`secret-scan` · `docs` · `backend` · `studio` · `client-flutter` · `live-contract` · `client-pinned`

هر هفت job در `ci.yml` حاضرند، هیچ‌کدام `if: false` یا `continue-on-error: true` در سطح job ندارند
(تنها step غیرمسدودکننده، اجرای کامل `ruff check .` است که عمداً blocking نیست).

## skipها (چرا)

- `tests/regression/test_dart_gate.py` — `tree-sitter` در این محیط نصب نیست.
- `tests/regression/test_apk_deep_audit.py` — `java/apktool` نیست (`DEVICE_REQUIRED`).
- `tests/integration/test_retention_gate.py` — ADR-008 در وضعیت `Proposed` (`OWNER_DECISION`).
- studio: سه فایل `liveContract*` (۱۴ تست) نیازمند backend زندهٔ میزبان، `driver/cli` (۱) نیازمند شبیه‌ساز.
