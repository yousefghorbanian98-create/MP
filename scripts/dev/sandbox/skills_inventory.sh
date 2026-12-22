#!/usr/bin/env bash
# skills_inventory.sh — بازتولید اعدادِ نصب مهارت‌های بیرونی (۲۰۲۶-۱۱-۲۷).
#
# چرا: هر عددی که «تعداد چیزی» را ادعا می‌کند باید از منبع خوانده شود، نه از حافظه.
# این اسکریپت هیچ چیزی را تغییر نمی‌دهد؛ فقط چاپ می‌کند و exit 0 می‌دهد.
#
# استفاده:  bash scripts/dev/sandbox/skills_inventory.sh
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"
cd "$ROOT"

echo "=== 1) مخازن بیرونی — SHA و لایسنس (لحظهٔ نصب)"
for r in emilkowalski/skills nextlevelbuilder/ui-ux-pro-max-skill Flame-Code-VLM/Flame-Code-VLM \
         rohitg00/agentmemory morluto/rea microsoft/azure-skills supabase-community/supabase-plugin \
         bernard-ng/skills anthropics/claude-plugins-official cloudflare/security-audit-skill \
         JuliusBrussee/caveman nidhinjs/prompt-master blader/humanizer Leonxlnx/taste-skill \
         anthropics/skills vercel-labs/agent-skills mattpocock/skills addyosmani/agent-skills \
         obra/superpowers bestdeejay-design/agent-skills Jeffallan/claude-skills \
         K-Dense-AI/scientific-agent-skills wshobson/agents; do
  printf '%-42s ' "$r"
  if command -v gh >/dev/null 2>&1; then
    gh api "repos/$r" -q '"stars=\(.stargazers_count) license=\(.license.spdx_id // "none") branch=\(.default_branch) size_kb=\(.size)"' 2>/dev/null || echo "gh-unavailable"
    printf '%-42s ' ""
    gh api "repos/$r/commits?per_page=1" -q '.[0].sha + "  " + .[0].commit.author.date' 2>/dev/null || true
  else
    echo "gh-not-installed"
  fi
done

echo
echo "=== 2) فایل‌های نصب‌شده در همین مخزن (docs/skills)"
for d in docs/skills/*/; do d="${d%/}";
  [ -d "$d" ] || continue
  printf '%-22s files=%-4s bytes=%s\n' "$d" \
    "$(find "$d" -type f | wc -l)" \
    "$(find "$d" -type f -printf '%s\n' | awk '{s+=$1} END {print s+0}')"
done
printf '%-22s %s\n' "SKILL.md کل" "$(find docs/skills -name SKILL.md | wc -l)"
printf '%-22s %s\n' "اسکریپت‌های محلی" "$(find docs/skills -type f \( -name '*.cjs' -o -name '*.py' \) | wc -l)"
echo "-- اسکریپت‌هایی که به API ابری اشاره می‌کنند (نباید هیچ‌کدام باشد):"
grep -rl "GEMINI_API_KEY\|OPENAI_API_KEY\|api.atlascloud\|api.uberllm\|api.muapi" docs/skills 2>/dev/null || echo "   none"

echo
echo "=== 3) پروب‌های MP — آیا اقلام پکیج در این شاخه وجود دارند؟"
for f in src/audit/AuditMuscleMap.tsx src/components/PhoneChangeDialog.tsx \
         src/pages/Members.tsx src/pages/Dashboard.tsx electron/main.cjs \
         visual-concepts.html tokens.html backstop.json stylelint.config.js; do
  printf '%-42s %s\n' "$f" "$([ -e "mp-app/studio/$f" ] && echo PRESENT || echo absent)"
done
printf '%-42s %s\n' "tests/muscleMap.test.tsx" \
  "$([ -e mp-app/studio/tests/muscleMap.test.tsx ] && echo PRESENT || echo absent)"
printf '%-42s %s\n' "Number of studio tests" "$(ls mp-app/studio/tests | wc -l)"
printf '%-42s %s\n' "Number of gates in GATES-INDEX" \
  "$(grep -cE '^\| G[0-9]+ ' docs/MuscleParadise/GATES-INDEX.md)"
printf '%-42s %s\n' "Number of evidence dirs" \
  "$(find evidence -mindepth 1 -maxdepth 2 -type d | wc -l)"

echo
echo "=== 4) وابستگی‌هایی که پکیج پیشنهاد می‌دهد و در studio نیست"
node -e '
const p = require("./mp-app/studio/package.json");
const have = {...p.dependencies, ...p.devDependencies};
for (const d of ["axe-core","vitest-axe","color2k","backstopjs","stylelint","style-dictionary","rollup-plugin-visualizer","@tailwindcss/container-queries"]) {
  console.log(d.padEnd(34), have[d] ? "PRESENT " + have[d] : "absent");
}'

echo
echo "=== 5) گیت‌های فعلی CI (نام jobها)"
grep -n "name:" .github/workflows/*.yml | head -12 || true
