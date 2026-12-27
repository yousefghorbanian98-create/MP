# ماتریس ابزارها — TOOLING-MATRIX

> **قاعدهٔ تضمین استفاده (L8):** از ۲۰۲۶-۱۲-۲۱ هر نشست و پایان هر میکرو-لوپ باید
> `python3 scripts/tool_usage_gate.py` و `python3 scripts/quality/tool_sweep.py` اجرا شوند
> و خروجی‌شان در evidence ثبت شود. این سند تنها فهرست مرجع است: هر بستهٔ نصب‌شده در
> `docs/skills/` و هر اسکریپت ابزار در `scripts/` باید دقیقاً یک ردیف این‌جا داشته باشد؛
> `scripts/tool_usage_gate.py` نبودِ هیچ ردیفی را قرمز می‌کند و در CI (`docs` job) اجرا می‌شود.
>
> **محدودیت قانونی (AGENTS.md):** مهارت‌های `docs/skills/` فقط **متن مرجع**اند. «استفاده»
> یعنی بازکردن آن‌ها به‌عنوان چک‌لیست و ثبت یافته؛ نه نصب runtime، نه plugin، نه `.claude/`.
> ابزارهایی که در این محیط اجرا نمی‌شوند با وضعیت صریح `BLOCKED` می‌مانند و سبز جا زده نمی‌شوند.

## ۱. ابزارهای اجرایی — اسکریپت‌های مخزن

| ابزار | فرمان | چه می‌سنجد | اجرا در |
|---|---|---|---|
| `scripts/tool_usage_gate.py` | `python3 scripts/tool_usage_gate.py` | پوشش کامل این ماتریس: هر بستهٔ `docs/skills/` و هر اسکریپت ابزار ردیف دارد | CI docs + شروع نشست + `tool_sweep` |
| `scripts/quality/tool_sweep.py` | `python3 scripts/quality/tool_sweep.py` | اجرای تک‌به‌تک همهٔ دروازه‌های محلی و جدول PASS/FAIL/SKIP | شروع نشست + پایان میکرو-لوپ (L8) |
| `scripts/docs_gate.py` | `python3 scripts/docs_gate.py` | لینک‌های محلی، اسکلت handoff، بلوک‌های Mermaid، SVG | CI docs + sweep |
| `scripts/knowledge_map.py` | `python3 scripts/knowledge_map.py --check` | G55 — نقشهٔ دانش و بلوک README از کد ساخته شده‌اند | CI docs + sweep + `knowledgeMapGate` |
| `scripts/interaction_map.py` | `python3 scripts/interaction_map.py --check` | رانش قرارداد سطح←endpoint و سطح بی‌تست | CI docs + sweep |
| `scripts/assemble_project_guide.py` | `python3 scripts/assemble_project_guide.py --check` | راهنمای یکپارچهٔ پروژه کهنه نیست | CI docs + sweep |
| `scripts/repo_hygiene_gate.py` | `python3 scripts/repo_hygiene_gate.py` | نبود index ابزار، `.claude/` و git hook عامل | CI docs + sweep |
| `scripts/verify_crosswalk_digests.py` | `python3 scripts/verify_crosswalk_digests.py` | digest منابع crosswalk با checkout برابر و `tracked_dirty=false` | CI docs + sweep |
| `scripts/verify_inv_crosswalks.py` | `python3 scripts/verify_inv_crosswalks.py` | INV-01…INV-09 — سازگاری crosswalkها با کد/نقش‌ها | backend integration gate + sweep |
| `scripts/inv09_acceptance.py` | `python3 scripts/inv09_acceptance.py` | هر operation دقیقاً یک سبد پذیرش با شاهد دارد | sweep |
| `scripts/crosswalk_v2.py` | `python3 scripts/crosswalk_v2.py --repo . --kind <member\|staff> --out evidence/2026-11-27/INV-0<2\|3>` | بازتولید crosswalk روی درخت تمیز | هنگام تغییر `api.ts`/`rbac.py`/`roleNav.ts`/`routes.json` |
| `scripts/contract_matrix_supplement.py` | `MP_ENVIRONMENT=development MP_ALLOW_IMPLICIT_DEV=true /tmp/mpvenv/bin/python scripts/contract_matrix_supplement.py --write` | اثبات زندهٔ نقش غیرمجاز برای endpointهای تازه (TestClient، بدون mock) | هنگام افزودن endpoint |
| `scripts/verify_status_matrix.py` | `python3 scripts/verify_status_matrix.py` | ۳۶ ردیف وضعیت با شاهد/پیش‌نیاز سازگار | sweep |
| `scripts/verify_release_readiness.py` | `python3 scripts/verify_release_readiness.py` | ۲۳ بند آماده‌سازی انتشار | sweep |
| `scripts/verify_family_audit.py` | `python3 scripts/verify_family_audit.py` | ۳۳ ردیف MEM/STAFF/INV و واژه‌نامهٔ بسته | sweep |
| `scripts/gen_flutter_theme.py` | `python3 scripts/gen_flutter_theme.py --check` | توکن‌های Flutter از JSON واحد تولید شده‌اند | CI client-flutter + sweep |
| `scripts/build_audit_inventory.py` | `python3 scripts/build_audit_inventory.py` | تولید موقت فهرست فایل/مسیرهای tracked؛ خروجی audit دیگر در repo نگه داشته نمی‌شود | در صورت نیاز |
| `scripts/evidence_bundle.py` | `python3 scripts/evidence_bundle.py --results <json> --out <manifest>` | مانیفست QA-09 از نتایج خام | QA |
| `scripts/pip_audit_report.py` | `python3 scripts/pip_audit_report.py` | گزارش pip-audit برای زنجیرهٔ تأمین | CI staging/امنیت |
| `scripts/mutation_score.py` | `python3 scripts/mutation_score.py` | نمرهٔ جهش از `.mutmut-cache` | nightly mutation |
| `scripts/repowise_handoff.py` | `python3 scripts/repowise_handoff.py` | خلاصهٔ repowise برای handoff | اختیاری |
| `scripts/stage_slice.py` | `python3 scripts/stage_slice.py` | برش stage برای بازبینی | کمکی |
| `scripts/test_stage_slice.py` | `python3 scripts/test_stage_slice.py` | تست خودِ stage_slice | sweep |
| `scripts/test_retired_signing_scan.py` | `python3 scripts/test_retired_signing_scan.py` | تست سیاست امضای بازنشسته (نیازمند `GITLEAKS`) | CI secret-scan |
| `scripts/tests/test_digest_gate.py` | `python3 scripts/tests/test_digest_gate.py` | رگرسیون گیت digest (STALE کور نباشد) | CI docs + sweep |
| `scripts/quality/slop_scan.py` | `python3 scripts/quality/slop_scan.py` (+ `--self-test`) | اسلپ: hex درون‌خطی، ایموجی، کنترل خام، پرش عنوان، استایل درون‌خطی | sweep |
| `scripts/quality/contrast_audit.py` | `python3 scripts/quality/contrast_audit.py` | کنتراست WCAG AA توکن‌های واقعی | sweep |
| `scripts/quality/import_cycles.py` | `python3 scripts/quality/import_cycles.py` | چرخهٔ import نسبی در استودیو | sweep |
| `scripts/quality/bundle_budget.py` | `python3 scripts/quality/bundle_budget.py` (پس از `npm run build`) | بودجهٔ ratchet حجم باندل JS/CSS gzip؛ ردیف کهنه = قرمز (F10-11) | CI studio + perf-budget |
| `scripts/quality/screens_diff.py` | `python3 scripts/quality/screens_diff.py --self-test` | مقایسهٔ بصری baseline/جاری با پروفایل پین‌شده | sweep (self-test) |
| `scripts/quality/prove_mutations.py` | `python3 scripts/quality/prove_mutations.py` | اثبات قرمزشدن تست‌ها با میوتیشن و سبزشدن پس از بازگردانی | sweep `--slow` |
| `scripts/dev/sandbox/skills_inventory.sh` | `bash scripts/dev/sandbox/skills_inventory.sh` | بازتولید شمارش نصب مهارت‌ها و نبود API ابری | sweep |
| `scripts/dev/sandbox/shoot_screens.py` | `python3 scripts/dev/sandbox/shoot_screens.py` | اسکرین‌شات پین‌شده با CDP + `profile.json` | بازبینی بصری (G53) |
| `scripts/dev/sandbox/install_chromium.sh` | `bash scripts/dev/sandbox/install_chromium.sh` | نصب Chromium از npm برای محیط بدون مرورگر | راه‌اندازی بازبینی بصری |
| `scripts/dev/sandbox/run_ui.sh` | `bash scripts/dev/sandbox/run_ui.sh` | بالا آوردن کل اپ (venv، migrate، seed، backend+studio) روی ماشین تازه | راه‌اندازی محیط محلی |
| `scripts/dev/sandbox/status.sh` | `bash scripts/dev/sandbox/status.sh` | خواندن اعداد زندهٔ پروژه (گیت‌ها، شاهدها، slop) | بازبینی وضعیت |
| `tools/mermaid-check/check.mjs` | `cd tools/mermaid-check && npm ci && node check.mjs` | سینتکس واقعی بلوک‌های Mermaid | CI docs |

### ۱.۱ زنجیره‌های ابزار (خارج از `scripts/`)

| ابزار | فرمان | وضعیت در این محیط (آخرین به‌روزرسانی: ۲۰۲۶-۱۲-۲۲) |
|---|---|---|
| ESLint 9 | `cd mp-app/studio && npm run lint` | اجرا شد — ۰ خطا، ۰ هشدار |
| TypeScript | `cd mp-app/studio && npx tsc -b` | اجرا شد — exit 0 |
| Vitest | `cd mp-app/studio && npx vitest run` | اجرا شد (۲۰۲۶-۱۲-۲۲) — ۶۸۴ pass / ۲ fail / ۱۵ skip از ۷۰۱؛ هر دو fail پس از اصلاح هدفمند سبز شدند |
| Vite build | `cd mp-app/studio && npm run build` | اجرا شد — exit 0 |
| axe-core | داخل `tests/a11yRatchetGate.test.tsx` | اجرا شد — baseline total ۰ |
| ruff | `cd mp-app/backend && /tmp/mpvenv/bin/ruff check --select E,F,W,I,N,UP,B,SIM,DTZ,TRY400,S --ignore E501 .` و `ruff format --check .` | اجرا شد — ۰ |
| pytest | `/tmp/mpvenv/bin/python -m pytest …` | اجرا شد (History + sensitive gate ۹ pass) |
| bandit | `/tmp/mpvenv/bin/bandit -r . -ll -q` | اجرا شد — ۰ |
| semgrep | نصب/اجرا در CI (`ci.yml`) | `BLOCKED` محلی (نصب نیست؛ venv جدا می‌خواهد) |
| pip-audit | در `ci.yml` | `BLOCKED` محلی (نصب نیست) |
| gitleaks | در `ci.yml` secret-scan | `BLOCKED` محلی (باینری نیست) |
| Flutter SDK | CI job `client-flutter`/`client-pinned` | `BLOCKED` محلی (SDK نیست) |
| Playwright (مرورگر واقعی) | ابزار preview + تب token | اجرا شد در فاز History/صفحات (۱۵ صفحه، ۱۴۴۰px) |

## ۲. بسته‌های مهارت نصب‌شده (`docs/skills/`)

«استفاده در این بازبینی» یعنی چک‌لیست آن بسته روی تغییرهای تاییدشده اعمال و یافته ثبت شد.
اگر بسته‌ای به محصول مربوط نیست، دلیل صریح آمده است؛ ردیف حذف نمی‌شود.

| بسته | مسیر | نسخه/commit | کاربرد در MP | استفاده در بازبینی ۲۰۲۶-۱۲-۲۱ |
|---|---|---|---|---|
| addyosmani | `docs/skills/addyosmani/` | `57d90c8` | مهندسی، عملکرد، دسترس‌پذیری، تست | چک‌لیست a11y/performance/code-simplification روی گیت‌ها: axe baseline ۰، contrast ۰/۱۵، import_cycles ۰، slop_scan اجرا و ثبت شد |
| agentmemory | `docs/skills/agentmemory/` | `4fa5287` | حافظهٔ عامل (فقط مرجع) | اجرا نشد چون MCP/runtime در این محیط نیست (طبق README)؛ حافظهٔ پایدار = `docs/` + Git |
| anthropic | `docs/skills/anthropic/` | `c82f95b` | طراحی فرانت‌اند، تم، هنر الگوریتمی | چک‌لیست frontend-design روی RTL/توکن/سلسله‌مراتب صفحات؛ کنتراست و design-tokens تست شد |
| azure | `docs/skills/azure/` | `c41c3ad` | مهارت‌های Azure | نامرتبط: استقرار هدف GitHub + Cloudflare است (TODO §۲)؛ هیچ Azure در محصول نیست |
| caveman | `docs/skills/caveman/` | `c5fea1e` | ساده‌سازی و بازبینی فشرده | `caveman-review` روی diff: حذف متغیر مرده، یکدست‌سازی خطا، کشف return شرطی قبل از hook و اصلاح آن |
| claude-official | `docs/skills/claude-official/` | `c9308d8` | MCP server و commit commands | فقط مرجع قالب پیام commit؛ نصب plugin/MCP طبق AGENTS ممنوع است |
| emil | `docs/skills/emil/` | `f2a50de` | انیمیشن و حرکت | `review-animations/improve-animations`: easing/duration/reduced-motion در `lib/motion.ts` و تست‌های motion؛ ۰ یافتهٔ تازه |
| engineering-patterns | `docs/skills/engineering-patterns/` | `fff7955` | الگوهای طراحی/دامنه | مرور مرز ماژول‌ها و سرویس history (`_event_row/_scoped`)؛ تغییری لازم نشد |
| flame | `docs/skills/flame/` | نصب‌نشده | — (NOT-INSTALLED) | فایل ندارد؛ `NOT-INSTALLED.md` دلیل (مجوز/دامنه) را دارد |
| fullstack-specialists | `docs/skills/fullstack-specialists/` | `423e1cf` | ۷۱ نقش تخصصی (react، تست، امنیت…) | چک‌لیست React/test-master روی صفحات ویرایش‌شده (Assessment/Shop/History)؛ خطای hook پیدا و رفع شد |
| humanizer | `docs/skills/humanizer/` | `a7d8ee0` | لحن و متن پیام‌ها | پیام‌های فارسی صفحات (History/Finance/StateView) مرور شد؛ متن ساده و کنشی بود، تغییری لازم نبود |
| mattpocock | `docs/skills/mattpocock/` | `349eb10` | مهندسی و code-review | چک‌لیست code-review روی diff: return قبل از hook، تست‌های گیت کهنه در `prove_mutations` کشف و ترمیم شد |
| prompt-master | `docs/skills/prompt-master/` | `b9f82f6` | طراحی پرامپت | محصول در زمان اجرا پرامپت LLM ندارد (طبق AGENTS/README)؛ فقط مرجع آینده |
| python-patterns | `docs/skills/python-patterns/` | `ec7a90c` | الگو/تست/خطای پایتون | ruff (blocking) و bandit ۰؛ pytest تاریخچه ۹ pass؛ مرور `history/service.py` برای پارامتری‌بودن کوئری‌ها |
| rea | `docs/skills/rea/` | `e6a5848` | ابزار REA | runtime/MCP ندارد (README)؛ فقط واژگان `BLOCKED/UNKNOWN` برای ثبت صادقانه به‌کار رفت |
| scientific-skills | `docs/skills/scientific-skills/` | `157fc7b` | علوم پایه/زیست‌پزشکی | نامرتبط با باشگاه؛ هیچ محاسبهٔ علمی بیرونی استفاده نمی‌شود |
| security-audit | `docs/skills/security-audit/` | `ff8913c` | چک‌لیست امنیت | مرور RBAC تاریخچه (۴۰۳/۴۰۰/۴۲۲)، تست sensitive-field، bandit ۰؛ semgrep/gitleaks در CI (`BLOCKED` محلی) |
| sql-helper | `docs/skills/sql-helper/` | `92ecd77` | کمک SQL | کوئری‌های `history/service.py` (SQLAlchemy پارامتری، `coalesce`) مرور شد؛ تست integration سبز |
| supabase | `docs/skills/supabase/` | `016bf5b` | پلاگین Supabase | نامرتبط: پایگاه داده SQLite/PostgreSQL محلی با SQLAlchemy است؛ Supabase در محصول نیست |
| superpowers | `docs/skills/superpowers/` | `522986d` | کیفیت، TDD، دیباگ، بازبینی | `verification-before-completion` (اجرای تازهٔ همهٔ چک‌ها)، `requesting-code-review` (مرور دستی عامل اصلی؛ subagent مستقل `BLOCKED`) |
| taste | `docs/skills/taste/` | `bada7b7` | سلیقهٔ طراحی و کپی | بازبینی R-0…R-18 و متن‌های صفحات؛ بدون کلیشه/اغراق، توکن‌ها یکدست |
| uiux | `docs/skills/uiux/` | `81926e8` | design-system و برند | بررسی منبع واحد توکن (`design-tokens.json`) + `gen_flutter_theme --check` + کنتراست ۰/۱۵ |
| vercel | `docs/skills/vercel/` | `18e8440` | راهنمای وب/React | `react-best-practices` روی hook-order و وابستگی‌ها (ESLint صفر)؛ استقرار Vercel استفاده نمی‌شود |

## ۳. قاعدهٔ اجرا (خلاصه)

1. **شروع نشست:** `python3 scripts/tool_usage_gate.py` سپس `python3 scripts/quality/tool_sweep.py`.
2. **پایان هر میکرو-لوپ (L8):** همان دو فرمان + چک‌لیست مهارت‌های مرتبط از بخش ۲ و ثبت یافته‌ها در `SESSION_HANDOFF`.
3. **بدون شاهد تازه ادعای سبز ممنوع** (superpowers: verification-before-completion).
4. **ابزار ناموجود = `BLOCKED` صریح**، نه سبز؛ loopهای مستقل ادامه دارند (D-033).
5. **CI:** `tool_usage_gate.py` در job `docs` اجرا می‌شود؛ ESLint/Vitest/Build/ruff/pytest/bandit/semgrep/gitleaks در jobهای موجود.
