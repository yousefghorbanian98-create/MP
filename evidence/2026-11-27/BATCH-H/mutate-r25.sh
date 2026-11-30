#!/usr/bin/env bash
# جهش‌های دور ۲۵ — هر جهش باید گیت را قرمز کند، وگرنه تست «مُرده» است.
# الگو: تغییر کوچک در کد/دادهٔ واقعی ⇒ اجرای گیت ⇒ ثبت ⇒ بازگردانی ⇒ سبزِ دوباره.
set -uo pipefail
cd /home/user/MP
PY=./.venv/bin/python
RET=mp-app/backend/modules/privacy/retention.py
CACHE=mp-app/studio/src/lib/offlineCache.ts
REPORT=scripts/pip_audit_report.py
WF=.github/workflows/staging.yml
OUT=evidence/2026-11-27/BATCH-H/mutation-proof-r25.txt
BACKUP=$(mktemp -d)

cp "$RET" "$BACKUP/retention.py"; cp "$CACHE" "$BACKUP/offlineCache.ts"
cp "$REPORT" "$BACKUP/pip_audit_report.py"; cp "$WF" "$BACKUP/staging.yml"

restore() {
  cp "$BACKUP/retention.py" "$RET"; cp "$BACKUP/offlineCache.ts" "$CACHE"
  cp "$BACKUP/pip_audit_report.py" "$REPORT"; cp "$BACKUP/staging.yml" "$WF"
}
trap restore EXIT

{
  echo "date_utc=$(date -u +%Y-%m-%dT%H:%M:%SZ)"
  echo "sha_before=$(git rev-parse --short HEAD)"
  echo "dirty_before=$(git status --porcelain | wc -l)"
} > "$OUT"

backend_test() { ( cd mp-app/backend && ../../.venv/bin/python -m pytest "$@" -q 2>&1 | tail -6 ); }
studio_test() { ( cd mp-app/studio && ./node_modules/.bin/vitest run "$@" 2>&1 | grep -E "Tests  |×|FAIL" | head -6 ); }

# ── M86: پنجرهٔ نگهداری ۹۹۹۹ روز ⇒ ردیف کهنه دیگر redact نمی‌شود
echo "" >> "$OUT"; echo "== M86  retention days=9999 (پنجره به گذشته)  (گیت G13)" >> "$OUT"
python3 - "$RET" <<'PY'
import pathlib, sys
p = pathlib.Path(sys.argv[1]); t = p.read_text(encoding="utf-8")
t = t.replace('"days": 30,\n        "why": "ADR-008 Accepted', '"days": 9999,\n        "why": "ADR-008 Accepted', 1)
p.write_text(t, encoding="utf-8")
PY
backend_test tests/integration/test_retention_gate.py >> "$OUT" 2>&1
echo "M86 exit=$?" >> "$OUT"
restore
echo "-- restore:" >> "$OUT"; backend_test tests/integration/test_retention_gate.py >> "$OUT" 2>&1

# ── M87: پنجرهٔ صفر روز ⇒ ردیف تازه هم redact می‌شود
echo "" >> "$OUT"; echo "== M87  retention days=0 (پنجره صفر)  (گیت G13)" >> "$OUT"
python3 - "$RET" <<'PY'
import pathlib, sys
p = pathlib.Path(sys.argv[1]); t = p.read_text(encoding="utf-8")
t = t.replace('"days": 30,\n        "why": "ADR-008 Accepted', '"days": 0,\n        "why": "ADR-008 Accepted', 1)
p.write_text(t, encoding="utf-8")
PY
backend_test tests/integration/test_retention_gate.py >> "$OUT" 2>&1
echo "M87 exit=$?" >> "$OUT"
restore

# ── M88: کش آفلاین plaintext بنویسد (رمزنگاری حذف) ⇒ گیت G43
echo "" >> "$OUT"; echo "== M88  saveOffline بدون رمز (plaintext)  (گیت G43)" >> "$OUT"
python3 - "$CACHE" <<'PY'
import pathlib, re, sys
p = pathlib.Path(sys.argv[1]); t = p.read_text(encoding="utf-8")
start = t.index("  const iv = globalThis.crypto.getRandomValues")
end = t.index("  globalThis.localStorage.setItem(key, JSON.stringify(record));")
mutation = '''  const record = { v: 1, kdf: "none", salt: "", iv: "", ct: JSON.stringify(value) };
'''
t = t[:start] + mutation + t[end:]
p.write_text(t, encoding="utf-8")
PY
studio_test tests/offlineCacheGate.test.ts >> "$OUT" 2>&1
restore
echo "-- restore:" >> "$OUT"; studio_test tests/offlineCacheGate.test.ts >> "$OUT" 2>&1

# ── M89: گزارش pip-audit بدون هشدار (خروجی صفر، بی‌صدا) ⇒ گیت G44
echo "" >> "$OUT"; echo "== M89  pip_audit_report بی‌هشدار (یافته⇒سکوت)  (گیت G44)" >> "$OUT"
python3 - "$REPORT" <<'PY'
import pathlib, sys
p = pathlib.Path(sys.argv[1]); t = p.read_text(encoding="utf-8")
t = t.replace('    print(\n        f"::warning::pip-audit: {len(rows)} ورودی — ردیف‌ها را در "',
              '    print(\n        f"pip-audit: {len(rows)} ورودی — ردیف‌ها را در "')
# و هشدار هر ردیف را هم خاموش کن (جهشِ «سکوت» باید کامل باشد)
t = t.replace('f"::warning::{row[\'package\']} {row[\'id\']} ({row[\'severity\']})"',
              'f"note {row[\'package\']} {row[\'id\']}"')
p.write_text(t, encoding="utf-8")
PY
backend_test tests/integration/test_security_signals_gate.py >> "$OUT" 2>&1
restore

# ── M90: checkout بدون fetch-depth ⇒ تاریخچه برای گیتلکس نیست ⇒ گیت G44
echo "" >> "$OUT"; echo "== M90  حذف fetch-depth: 0 از staging.yml  (گیت G44)" >> "$OUT"
python3 - "$WF" <<'PY'
import pathlib, sys
p = pathlib.Path(sys.argv[1]); t = p.read_text(encoding="utf-8")
t = t.replace("          fetch-depth: 0\n", "", 1)
p.write_text(t, encoding="utf-8")
PY
backend_test tests/integration/test_security_signals_gate.py >> "$OUT" 2>&1
restore

echo "" >> "$OUT"
{
  echo "sha_after=$(git rev-parse --short HEAD)"
  echo "dirty_after=$(git status --porcelain | wc -l)"
  echo "residue_check:"
  git status --porcelain | sed 's/^/  /'
} >> "$OUT"
