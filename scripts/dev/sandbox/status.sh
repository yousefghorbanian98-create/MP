#!/usr/bin/env bash
# اعداد زندهٔ پروژه — تا سند هرگز «منبع حقیقت» نشود.
#
# چرا: هر عدد دستی در سند، دیر یا زود کهنه می‌شود و بعد کسی به آن استناد می‌کند.
# این اسکریپت همان اعداد را از منبع می‌خواند (گیت، فهرست گیت‌ها، شاهدها).
#
# استفاده:
#   bash scripts/dev/sandbox/status.sh            # سریع
#   bash scripts/dev/sandbox/status.sh --tests    # + شمارش تست‌ها (کندتر)
set -uo pipefail

REPO="$(cd "$(dirname "$0")/../../.." && pwd)"
cd "$REPO" || exit 2

echo "== گیت"
echo "  branch : $(git rev-parse --abbrev-ref HEAD)"
echo "  tip    : $(git log --oneline -1)"
echo "  commits: $(git rev-list --count HEAD)"
echo "  dirty  : $(git status --porcelain | wc -l) فایل"

echo "== گیت‌ها"
index="docs/MuscleParadise/GATES-INDEX.md"
echo "  count  : $(grep -cE '^\| G[0-9]+ \|' "$index")"
echo "  last   : $(grep -oE '^\| G[0-9]+ \|' "$index" | tail -1 | tr -d '| ')"
echo "  max mut: M$(grep -rhoE '\bM[0-9]{1,3}\b' "$index" | sed 's/M//' | sort -n | tail -1)"

echo "== شاهدها"
echo "  dirs   : $(find evidence -type d -mindepth 2 -maxdepth 2 | wc -l)"
echo "  files  : $(find evidence -type f | wc -l)"
echo "  screens: $(ls evidence/2026-11-30/screens/*.png 2>/dev/null | wc -l)"
zip_file="evidence/2026-11-30/muscle-paradise-ui-screens-2026-11-30.zip"
if [ -f "$zip_file" ]; then
  echo "  zip    : $(stat -c%s "$zip_file") bytes · sha256 $(sha256sum "$zip_file" | cut -c1-16)…"
fi

echo "== کیفیت (اسکن‌های محلی، فقط شمارش)"
if command -v python3 >/dev/null 2>&1; then
  python3 - <<'PYSCAN'
import json, subprocess, sys
def run(script, extra=None):
    cmd = [sys.executable, script] + (extra or [])
    out = subprocess.run(cmd, capture_output=True, text=True).stdout
    return json.loads(out) if out.strip().startswith("{") else {}
slop = run("scripts/quality/slop_scan.py", ["--json"])
print(f"  slop   : hex={slop.get('totals',{}).get('inline_hex','?')}"
      f" emoji={slop.get('totals',{}).get('emoji','?')}"
      f" raw-control={slop.get('totals',{}).get('raw_control','?')}"
      f" heading-jump={slop.get('totals',{}).get('heading_jump','?')}")
cycles = run("scripts/quality/import_cycles.py", ["--json"])
print(f"  cycles : {len(cycles.get('cycles', []))} (ماژول {cycles.get('modules','?')})")
contrast = run("scripts/quality/contrast_audit.py", ["--json"])
print(f"  contrast: شکست {contrast.get('failures','?')} از {len(contrast.get('rows',[]))}")
PYSCAN
fi

echo "== مخزن"
echo "  tracked: $(git ls-files | wc -l) فایل"

if [ "${1:-}" = "--tests" ]; then
  echo "== تست بک‌اند (collect-only)"
  ( cd mp-app/backend && ../../.venv/bin/python -m pytest -q --collect-only 2>/dev/null | tail -1 )
fi
