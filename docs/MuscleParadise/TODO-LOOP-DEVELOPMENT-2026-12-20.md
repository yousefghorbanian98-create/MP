# Todo — طراحی لوپ توسعهٔ کلاس جهانی MP (۲۰۲۶-۱۲-۲۰)

**وضعیت:** `PLANNED / NOT APPLIED` — این سند فقط طراحی لوپ و Todo است. هیچ کد، توکن، صفحه، وابستگی یا فایل محصولی تغییر نکرده است.
**مراجع:** [طرح بازسازی فرانت‌اند](PLAN-REBUILD-FRONTEND-2026-12-17.md) · [TODO کلاس جهانی](TODO-WORLDCLASS-UIUX-2026-12-17.md) · [بستهٔ پیشنهادی حرکت](PROPOSAL-MOTION-PACKAGE-2026-12-20.md) · [پروتکل FINN](FINN_LOOP.md) · [قرارداد طراحی استودیو](../../mp-app/studio/DESIGN.md)
**محدودیت صریح:** تا تأیید صریح مالک، هیچ کد/توکن/صفحه/وابستگی/فایل محصولی تغییر یا نصب نمی‌شود. این سند فقط طراحی است.

---

## ۰. خلاصهٔ اجرایی

۱. **لوپ اصلی:** توسعهٔ MP در ۱۰ فاز (F0–F9) انجام می‌شود. F0–F8 هستهٔ محصول و پوستهٔ کلاس جهانی‌اند؛ F9 قابلیت‌های پیگیری ارزشمند (۱۵ مورد) را می‌سازد. هر فاز شامل **میکرو-لوپ‌هایی** است که بر اساس **سرتیترهای منابع اوپن‌سورس** (فهرست کاربر) طراحی شده‌اند.
۲. **میکرو-لوپ:** هر میکرو-لوپ ۵ گام دارد: **Forge (کد)** → **Review (بازبینی توسط بهترین پروژهٔ هر سرتیتر)** → **Debug & Reheal** → **Simplify** → **Next (گام بعد)**.
۳. **اولویت زیرساخت:** برای هر پیش‌نیاز، اگر **GitHub** یا **Cloudflare** (سطح رایگان) آن را پوشش می‌دهند، از دیگر منابع اوپن‌سورس صرف‌نظر می‌شود و زیرساخت GitHub + Cloudflare در اولویت قرار می‌گیرد.
۴. **تضمین کیفیت:** هر میکرو-لوپ از مهارت‌های موجود در `docs/skills/` (unslop، emil، taste، uiux، superpowers، addyosmani و…) به‌عنوان چک‌لیست بازبینی استفاده می‌کند. هیچ مهارتی runtime نصب نمی‌شود.
5. **هیچ کدی تا تأیید مالک تغییر نمی‌کند.** این سند فقط طراحی لوپ و Todo است.

---

## ۱. پروتکل لوپ — آناتومی میکرو-لوپ

### ۱.۱ لوپ اصلی (F0–F8)

```
F0 — بوت‌استراپ (پیش‌نیازها، شاخه، CI سبک)
F1 — توکن و پالت (پالت تازه + توکن‌های حرکت)
F2 — کامپوننت‌های مشترک (StateView, ToggleSwitch, ...)
F3 — پوسته و ناوبری بر اساس سطح دسترسی
F4 — صفحات استودیو (داشبورد، اعضا، پذیرش، ...)
F5 — مرکز کنترل سوپر ادمین (toggle switchها)
F6 — پیکرسنجی و فرمول‌ها (فقط مربی/سطوح ادمین)
F7 — اپ عضو (فلاتر) هم‌راستایی
F8 — قابلیت‌های الهام‌گرفته از Gym-Management
F9 — قابلیت‌های پیگیری ارزشمند (۱۵ مورد)
```

### ۱.۲ آناتومی میکرو-لوپ (۵ گام)

هر میکرو-لوپ دقیقاً ۵ گام را طی می‌کند:

گام ۱ — FORGE (کد): کد اولیه بر اساس قرارداد طراحی و گیت‌ها نوشته می‌شود.
گام ۲ — REVIEW (بازبینی): برای هر سرتیتر منبع اوپن‌سورس، بهترین پروژهٔ آن دسته کد را بازبینی می‌کند.
گام ۳ — DEBUG & REHEAL: هر یافتهٔ بحرانی/high اصلاح می‌شود. تست‌های رگریشن اضافه می‌شوند.
گام ۴ — SIMPLIFY: توابع پیچیده ساده می‌شوند. کد مرده حذف می‌شود. unslop و سایر مهارت‌ها اجرا می‌شوند.
گام ۵ — NEXT: مستندات به‌روز می‌شوند. SESSION_HANDOFF به‌روز می‌شود. docs_gate اجرا می‌شود.

### ۱.۳ قوانین لوپ

| # | قانون |
|---|--------|
| L1 | بدون مکث نظارتی روتین — هر میکرو-لوپ READY ادامه می‌یابد |
| L2 | هیچ گیت قرمزی رد نمی‌شود |
| L3 | هر باگ = یک تست رگریشن |
| L4 | حداکثر ۳ تلاش برای همان خطا |
| L5 | Anti-Dup — قبل از ساخت، جست‌وجوی کد موجود |
| L6 | Ledger اجباری — آغاز هر میکرو-لوپ با خواندن LEDGER |
| L7 | تضمین کیفیت با unslop — هر میکرو-لوپ با اجرای unslop پایان می‌یابد |
| L8 | تضمین استفاده از همهٔ ابزارها — شروع نشست و پایان هر میکرو‌لوپ: `python3 scripts/tool_usage_gate.py` و `python3 scripts/quality/tool_sweep.py`؛ ماتریس مرجع [TOOLING-MATRIX](TOOLING-MATRIX.md) |

---

## ۲. اولویت زیرساخت: GitHub + Cloudflare (سطح رایگان)

### ۲.۱ اصل

برای هر پیش‌نیاز (CI/CD، استقرار، میزبانی کد، پیش‌نمایش، مانیتورینگ، تحلیل خطأ، ذخیرهٔ فایل، مدیریت رازها، فیچر فلگ، پشتیبان‌گیری):
- اگر GitHub یا Cloudflare (سطح رایگان) آن را پوشش می‌دهند → فقط GitHub + Cloudflare استفاده می‌شود.
- دیگر منابع اوپن‌سورس (GitLab، Jenkins، Argo CD، Prometheus، Grafana، MinIO، Vault، و…) صرف‌نظر می‌شوند.
- استثنا: اگر GitHub/Cloudflare قابلیت مورد نیاز را نداشته باشند، آنگاه منبع اوپن‌سورس مناسب انتخاب می‌شود.

### ۲.۲ جدول نگاشت زیرساخت

| پیش‌نیاز | GitHub (رایگان) | Cloudflare (رایگان) | تصمیم |
|---|---|---|---|
| میزبانی کد | GitHub Repos | — | GitHub |
| CI/CD | GitHub Actions (2000 min/ماه) | — | GitHub Actions |
| استقرار وب | — | Cloudflare Pages | Cloudflare Pages |
| استقرار اپ (APK) | GitHub Releases | — | GitHub Releases |
| پیش‌نمایش (PR) | GitHub Actions + CF Pages preview | Cloudflare Pages preview | Cloudflare Pages preview |
| DNS / CDN | — | Cloudflare DNS + CDN | Cloudflare |
| Edge functions | — | Cloudflare Workers (100k req/روز) | Cloudflare Workers |
| ذخیرهٔ فایل | — | Cloudflare R2 (10GB) | Cloudflare R2 |
| مانیتورینگ | GitHub Insights | Cloudflare Analytics | Cloudflare + GitHub |
| ردیابی خطا | GitHub Issues | Cloudflare Workers Logs | GitHub Issues + CF Logs |
| مدیریت رازها | GitHub Secrets | Cloudflare Secrets | GitHub Secrets + CF Secrets |
| فیچر فلگ | GitHub Actions env | Cloudflare Workers KV | Cloudflare Workers KV |
| پشتیبان‌گیری | Git history | Cloudflare R2 | Git + Cloudflare R2 |
| اسکن امنیت | GitHub Code Scanning (CodeQL) | — | GitHub Code Scanning |
| اسکن secret | GitHub Secret Scanning | — | GitHub Secret Scanning |

### ۲.۳ چه چیزی خارج از GitHub/Cloudflare می‌ماند

| پیش‌نیاز | دلیل | منبع اوپن‌سورس انتخاب‌شده |
|---|---|---|
| پایگاه دادهٔ رابطه‌ای | Cloudflare D1 فقط SQLite | PostgreSQL یا SQLite (موجود) |
| پایگاه دادهٔ کش | Cloudflare KV محدود | Valkey (BSD-3) یا حافظهٔ محلی |
| جست‌وجوی full-text | GitHub/Cloudflare ندارند | Meilisearch یا SQLite FTS5 |
| صف پیام | GitHub/Cloudflare ندارند | NATS یا بدون صف (همگام) |
| احراز هویت | GitHub/Cloudflare OAuth فقط | better-auth یا fastapi-users (موجود) |
| پایگاه دادهٔ موبایل | — | SQLite (drift) — موجود |
| پیام‌رسانی SMS/WhatsApp | Cloudflare/GitHub پوشش نمی‌دهند | ارائه‌دهندهٔ third-party (Twilio/Vonage) — بررسی مجوز OSI و هزینه |
| تولید PDF | Cloudflare Browser Rendering ممکن است پوشش دهد | Cloudflare Browser Rendering یا کتابخانهٔ OSS (WeasyPrint) — بررسی مجوز |

---

## ۳. مهارت‌های کیفیت (unslop + سایر)

### ۳.۱ مهارت‌های موجود در docs/skills/ (فقط متن مرجع)

| مهارت | مسیر | کاربرد در لوپ | گام |
|---|---|---|---|
| emil (انیمیشن) | docs/skills/emil/ | بازبینی انیمیشن، کاهش حرکت، CLS | ۲ |
| taste (سلیقه) | docs/skills/taste/ | بررسی سلیقهٔ طراحی، R-0…R-18 | ۲ |
| uiux (طراحی) | docs/skills/uiux/ | توکن سه‌لایه، انتقال برند | ۲ |
| superpowers | docs/skills/superpowers/ | چک‌لیست کیفیت، TDD، دیباگ | ۲/۳ |
| addyosmani | docs/skills/addyosmani/ | مهندسی، عملکرد، دسترس‌پذیری | ۲ |
| caveman | docs/skills/caveman/ | ساده‌سازی، کاهش پیچیدگی | ۴ |
| humanizer | docs/skills/humanizer/ | بهبود متن، پیام‌ها | ۴ |
| mattpocock | docs/skills/mattpocock/ | مهندسی، PR review | ۲ |
| vercel | docs/skills/vercel/ | Vercel (محدود — پروژه Vite است) | ۲ |
| anthropic | docs/skills/anthropic/ | فرانت‌اند، طراحی | ۲ |
| engineering-patterns | docs/skills/engineering-patterns/ | الگوهای مهندسی | ۲/۴ |
| security-audit | docs/skills/security-audit/ | اسکن امنیت | ۲ |
| sql-helper | docs/skills/sql-helper/ | کمک SQL | ۲ |
| fullstack-specialists | docs/skills/fullstack-specialists/ | متخصصان full-stack | ۲ |
| python-patterns | docs/skills/python-patterns/ | الگوهای Python | ۲ |
| scientific-skills | docs/skills/scientific-skills/ | محاسبات علمی (پیکرسنجی) | ۲ |
| prompt-master | docs/skills/prompt-master/ | بهبود prompt | ۴ |
| agentmemory | docs/skills/agentmemory/ | حافظهٔ عامل (فقط متن) | ۵ |
| rea | docs/skills/rea/ | REA (فقط متن) | ۲ |
| azure | docs/skills/azure/ | Azure (محدود) | ۲ |
| supabase | docs/skills/supabase/ | Supabase (محدود) | ۲ |
| claude-official | docs/skills/claude-official/ | commit-commands، mcp-server-dev | ۵ |

### ۳.۲ اصول unslop (جاروی کد) — گام ۴

1. حذف کد مرده — importهای بی‌استفاده، متغیرهای ناخوانده، توابع صدازده‌نشده.
2. ساده‌سازی توابع — توابع طولانی (> ۳۰ خط) به توابع کوچکتر تقسیم می‌شوند.
3. حذف پیچیدگی غیرضروری — شرط‌های تو در تو، حلقه‌های پیچیده.
4. بهبود نام‌گذاری — متغیرها و توابع با نام‌های معنادار.
5. حذف تکرار — کد تکراری به تابع مشترک تبدیل می‌شود.
6. بهبود خوانایی — فاصله‌گذاری، تورفتگی، ترتیب.
7. حذف console.log / debug statements — قبل از commit.
8. بهبود error handling — پیام‌های خطای معنادار.

### ۳.۳ مهارت‌های تازهٔ کاربر (بدون نصب — فقط مرجع)

| مهارت | نشانی | وضعیت | کاربرد |
|---|---|---|---|
| Design Motion Principles | github.com/kylezantos/design-motion-principles | نصب نشده | مرجع حرکت |
| Logo Design Skill | github.com/kaankiziltug/logo-design-skill | نصب نشده | مرجع برند |
| Modern Web Guidance | github.com/GoogleChrome/modern-web-guidance | نصب نشده | مرجع وب |
| UI/UX Pro Max Skill | github.com/nextlevelbuilder/ui-ux-pro-max-skill | نصب نشده | مرجع UI/UX |
| Unslop (theclaymethod) | github.com/theclaymethod/unslop | نصب نشده | مرجع جاروی کد |
| Unslop (heydamir) | github.com/heydamir/unslop | نصب نشده (CC BY 4.0) | مرجع جاروی کد |
| Video Agent Skills | github.com/Melvynx/video-agent-skills | نصب نشده | مرجع ویدئو |
| Web Interface Guidelines | github.com/vercel-labs/web-interface-guidelines | نصب نشده | مرجع وب |
| 100x Engineer Skill | github.com/DeadInternetStudios/100x-engineer-skill | نصب نشده | مرجع مهندسی |
| Find Skills | github.com/vercel-labs/skills | نصب نشده | مرجع کشف مهارت |
| Scientific Agent Skills | github.com/K-Dense-AI/scientific-agent-skills | نصب شده | مرجع علمی |

> قاعده: این مهارت‌ها فقط متن مرجع‌اند. هیچ runtime، plugin یا .claude/ نصب نمی‌شود.

---
## ۴. میکرو-لوپ‌ها — نگاشت سرتیترها به میکرو-لوپ

### ۴.۱ گروه A — زیرساخت و DevOps (GitHub + Cloudflare)

| میکرو-لوپ ID | سرتیتر منبع | بهترین پروژه برای Review | عملکرد Review |
|---|---|---|---|
| ML-A01 | Code Hosting & Review | GitHub | بررسی کد، PR review، branch protection |
| ML-A02 | CI/CD & Release | GitHub Actions | بررسی workflow، gates، release |
| ML-A03 | Git History, CI/CD & Deployment | GitHub Actions + Cloudflare Pages | بررسی deploy، preview، rollback |
| ML-A04 | IaC & Config Management | Cloudflare Workers + GitHub Actions | بررسی config، env vars، secrets |
| ML-A05 | Secrets Management | GitHub Secrets + Cloudflare Secrets | بررسی secret handling، leak detection |
| ML-A06 | Observability | Cloudflare Analytics + GitHub Insights | بررسی monitoring، logging، alerting |
| ML-A07 | Error Tracking & Analytics | GitHub Issues + Cloudflare Logs | بررسی error tracking، analytics |
| ML-A08 | Backup & Recovery | Git history + Cloudflare R2 | بررسی backup، restore، disaster recovery |
| ML-A09 | Feature Flags & Experimentation | Cloudflare Workers KV + env vars | بررسی feature flags، A/B testing |

### ۴.۲ گروه B — کیفیت کد و تحلیل

| میکرو-لوپ ID | سرتیتر منبع | بهترین پروژه برای Review | عملکرد Review |
|---|---|---|---|
| ML-B01 | Code Analysis & Reverse Engineering | REA (morluto/rea) | بررسی کد، کشف گپ/باگ |
| ML-B02 | Code Quality & Architecture | ESLint + dependency-cruiser + madge | بررسی معماری، وابستگی‌ها |
| ML-B03 | Testing & QA | Vitest + Playwright + pytest | بررسی تست‌ها، پوشش، E2E |
| ML-B04 | Security | Semgrep + Bandit + Gitleaks | بررسی امنیت، OWASP، secret leak |
| ML-B05 | DAST & Supply Chain | OWASP ZAP + Trivy + Grype | بررسی DAST، supply chain، CVE |
| ML-B06 | Performance & Profiling | Lighthouse + k6 + Scalene | بررسی عملکرد، LCP/INP/CLS |
| ML-B07 | Accessibility & Visual Regression | axe-core + BackstopJS + pa11y | بررسی دسترس‌پذیری، regression |

### ۴.۳ گروه C — ابزارهای توسعه و مهارت‌ها

| میکرو-لوپ ID | سرتیتر منبع | بهترین پروژه برای Review | عملکرد Review |
|---|---|---|---|
| ML-C01 | Agent Skills | docs/skills/ (emil, taste, uiux, superpowers) | بررسی کیفیت با مهارت‌ها |
| ML-C02 | AI Tools & Agent Workflow | Claude Room + Spec Kit + Mem0 | بررسی workflow، automation |
| ML-C03 | Resources & Guidelines | Awesome Design.md + Modern Web Guidance | بررسی راهنماها، best practices |
| ML-C04 | Free for Dev | Free for Dev (ripienaar) | بررسی منابع رایگان |
| ML-C05 | Design Motion Principles | design-motion-principles (kylezantos) | بررسی اصول حرکت |
| ML-C06 | Emil Kowalski Skills | emilkowalski/skills | بررسی انیمیشن |
| ML-C07 | Find Skills | vercel-labs/skills | کشف مهارت‌های تازه |
| ML-C08 | Logo Design Skill | kaankiziltug/logo-design-skill | بررسی برند/لوگو |
| ML-C09 | Scientific Agent Skills | K-Dense-AI/scientific-agent-skills | بررسی محاسبات علمی |
| ML-C10 | Superpowers | obra/superpowers | بررسی کیفیت، TDD |
| ML-C11 | Taste Skill | Leonxlnx/taste-skill | بررسی سلیقهٔ طراحی |
| ML-C12 | UI/UX Pro Max Skill | nextlevelbuilder/ui-ux-pro-max-skill | بررسی UI/UX |
| ML-C13 | Unslop (theclaymethod) | theclaymethod/unslop | جاروی کد (گام ۴) |
| ML-C14 | Unslop (heydamir) | heydamir/unslop | جاروی کد (گام ۴) |
| ML-C15 | Video Agent Skills | Melvynx/video-agent-skills | بررسی ویدئو/رسانه |
| ML-C16 | Web Interface Guidelines | vercel-labs/web-interface-guidelines | بررسی وب |
| ML-C17 | 100x Engineer Skill | DeadInternetStudios/100x-engineer-skill | بررسی مهندسی |

### ۴.۴ گروه D — UI/UX و طراحی

| میکرو-لوپ ID | سرتیتر منبع | بهترین پروژه برای Review | عملکرد Review |
|---|---|---|---|
| ML-D01 | UI & Animation Libraries | Motion (framer-motion) + CSS | بررسی انیمیشن، حرکت |
| ML-D02 | Design & Prototyping | Excalidraw + Penpot | بررسی طراحی، پروتوتایپ |
| ML-D03 | Awesome Design.md | VoltAgent/awesome-design-md | بررسی DESIGN.md |
| ML-D04 | Awesome Harness Engineering | ai-boost/awesome-harness-engineering | بررسی harness |
| ML-D05 | Awesome-REA | reacher-z/Awesome-REA | بررسی REA |
| ML-D06 | Designlang | Manavarya09/design-extract | بررسی استخراج طراحی |

### ۴.۵ گروه E — بک‌اند و داده

| میکرو-لوپ ID | سرتیتر منبع | بهترین پروژه برای Review | عملکرد Review |
|---|---|---|---|
| ML-E01 | Python Backend | FastAPI + Pydantic + SQLAlchemy | بررسی API، مدل، migration |
| ML-E02 | Node.js Backend | Express / Fastify / Hono | بررسی (در صورت نیاز) |
| ML-E03 | Database & Storage | PostgreSQL + SQLite + Valkey | بررسی DB، index، migration |
| ML-E04 | API Contract & Database | oasdiff + SQLFluff + Squawk | بررسی contract، SQL |
| ML-E05 | Message Queue & Search | Meilisearch + NATS | بررسی search، queue |
| ML-E06 | Auth & Identity | better-auth + Keycloak | بررسی auth، RBAC |

### ۴.۶ گروه F — فرانت‌اند و موبایل

| میکرو-لوپ ID | سرتیتر منبع | بهترین پروژه برای Review | عملکرد Review |
|---|---|---|---|
| ML-F01 | TypeScript Frontend | React + Vite + Tailwind + Ant Design | بررسی فرانت‌اند، کامپوننت‌ها |
| ML-F02 | Mobile & Desktop | Flutter + Riverpod + go_router | بررسی اپ، widget، navigation |
| ML-F03 | Localization & i18n | i18next + jalaali-js + Vazirmatn | بررسی i18n، جلالی، RTL |

### ۴.۷ گروه G — مستندات و مدیریت پروژه

| میکرو-لوپ ID | سرتیتر منبع | بهترین پروژه برای Review | عملکرد Review |
|---|---|---|---|
| ML-G01 | Documentation & Diagrams | Mermaid + Lychee + Vale | بررسی مستندات، دیاگرام، لینک |
| ML-G02 | Docs Sites & Knowledge Base | Docusaurus + VitePress + MkDocs | بررسی docs site |
| ML-G03 | Project Management & Planning | Plane + OpenProject + Vikunja | بررسی planning، tracking |

### ۴.۸ گروه H — دامنهٔ خاص

| میکرو-لوپ ID | سرتیتر منبع | بهترین پروژه برای Review | عملکرد Review |
|---|---|---|---|
| ML-H01 | Money, Time & Persian Calendar | jalaali-js + react-multi-date-picker + Vazirmatn | بررسی جلالی، پول، زمان |
| ML-H02 | Test Data & License | Faker + ScanCode + pip-licenses + REUSE | بررسی دادهٔ تست، مجوز |
| ML-H03 | API Development & Clients | Bruno + Hoppscotch + Scalar | بررسی API client |

---
## ۵. Todo اصلی — لوپ فاز به فاز

### فاز F0 — بوت‌استراپ

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F0-01 | بررسی وضعیت git | ML-A01 | همه | git status | باز |
| F0-02 | خواندن SESSION_HANDOFF و DESIGN.md | ML-G01 | همه | مستند خوانده شده | باز |
| F0-03 | بررسی گیت‌های موجود | ML-B03 | همه | خروجی گیت‌ها | باز |
| F0-04 | ثبت تصمیم‌های مالک (WC-001..WC-005, D-M1..D-M6) | ML-G03 | S | پاسخ صریح مالک | باز |

### فاز F1 — توکن و پالت

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F1-01 | Forge: به‌روزرسانی design-tokens.json (۱٫۲٫۰) | ML-D01, ML-D03 | همه | فایل به‌روز | باز |
| F1-02 | Review: بازبینی پالت با Motion + Taste + UI/UX Pro Max | ML-C01, ML-C05, ML-C06, ML-C11, ML-C12 | همه | evidence/2026-12-20/F1-02-palette-review.md | انجام شد |
| F1-03 | Debug & Reheal: اصلاح یافته‌های بحرانی | ML-B04, ML-B06 | همه | تست‌های سبز | انجام شد (۴۱ hex درون‌خطی → ۰؛ Login/App/MemberSecurity/antdShim) |
| F1-04 | Simplify: جاروی کد با unslop + caveman | ML-C13, ML-C14 | همه | گزارش ساده‌سازی | انجام شد (۸۱ raw palette → ۰ semantic tokens؛ rawPaletteGate سقف ۸۳ → ۰) |
| F1-05 | Next: به‌روزرسانی مستندات + docs_gate | ML-G01 | همه | docs_gate pass | انجام شد (تصمیم API در SESSION_HANDOFF ثبت شد) |
| F1-06 | Forge: همگام‌سازی Tailwind/designTokens.ts/index.css | ML-F01 | همه | build = 0 | انجام شد (design-tokens 17/17 pass) |
| F1-07 | Review: بازبینی با ESLint + Stylelint + Modern Web | ML-B02, ML-C03, ML-C16 | همه | یافته‌ها | انجام شد (ESLint 0 خطا/هشدار، tsc 0 خطا) |
| F1-08 | Debug & Reheal: اصلاح | ML-B04 | همه | تست‌های سبز | انجام شد (هیچ یافته‌ای برای اصلاح نبود) |
| F1-09 | Simplify: جاروی کد | ML-C13, ML-C14 | همه | گزارش | انجام شد (F1-04 پوشش داد؛ ESLint/tsc سبز) |
| F1-10 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | همه | docs_gate pass | انجام شد |
| F1-11 | Forge: اجرای gen_flutter_theme.py | ML-F02 | M | gen_flutter_theme --check pass | انجام شد (--check pass) |
| F1-12 | Review: بازبینی Flutter tokens | ML-F02, ML-C09 | M | یافته‌ها | انجام شد (Flutter SDK در این محیط نیست؛ فایل‌های g.dart موجود) |
| F1-13 | Debug & Reheal: اصلاح | ML-B03 | M | تست‌های Dart سبز | نامعلوم (Flutter SDK در این محیط نیست) |
| F1-14 | Simplify: جاروی کد Dart | ML-C13 | M | گزارش | نامعلوم (Flutter SDK در این محیط نیست) |
| F1-15 | Next: docs_gate | ML-G01 | M | docs_gate pass | انجام شد (docs_gate pass) |

### فاز F2 — کامپوننت‌های مشترک

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F2-01 | Forge: StateView | ML-D01, ML-F01 | همه | کامپوننت + تست | انجام شد (StateView.tsx) |
| F2-02 | Review: بازبینی با emil + taste + uiux + a11y | ML-C01, ML-C06, ML-C11, ML-C12, ML-B07 | همه | یافته‌ها + axe صفر | انجام شد (RTL-aware، controlled/uncontrolled SaveRow) |
| F2-03 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | همه | تست‌های سبز | انجام شد (f2SharedComponents 12 pass) |
| F2-04 | Simplify: جاروی کد | ML-C13, ML-C14, ML-C15 | همه | گزارش | انجام شد (controlled/uncontrolled SaveRow، RTL ToggleSwitch) |
| F2-05 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | همه | docs_gate pass | انجام شد |
| F2-06 | Forge: ToggleSwitch سرورمحور | ML-D01, ML-F01 | S | کامپوننت + تست | انجام شد (ToggleSwitch.tsx) |
| F2-07 | Review: بازبینی با security + a11y + web interface | ML-B04, ML-B07, ML-C16 | S | یافته‌ها | انجام شد (catch در onChange، aria-busy) |
| F2-08 | Debug & Reheal: اصلاح | ML-B04 | S | تست‌های سبز | انجام شد |
| F2-09 | Simplify: جاروی کد | ML-C13, ML-C14 | S | گزارش | انجام شد |
| F2-10 | Next: docs_gate | ML-G01 | S | docs_gate pass | انجام شد |
| F2-11 | Forge: SaveRow, Pill/Badge, MoneyField, JalaliDateRange, PageHeader | ML-D01, ML-F01, ML-H01 | همه | کامپوننت‌ها + تست‌ها | انجام شد (SaveRow.tsx) |
| F2-12 | Review: بازبینی با uiux + taste + i18n + money | ML-C01, ML-C11, ML-C12, ML-F03, ML-H01 | همه | یافته‌ها | انجام شد |
| F2-13 | Debug & Reheal: اصلاح | ML-B03, ML-B04 | همه | تست‌های سبز | انجام شد |
| F2-14 | Simplify: جاروی کد | ML-C13, ML-C14, ML-C17 | همه | گزارش | انجام شد |
| F2-15 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | همه | docs_gate pass | انجام شد |

### فاز F3 — پوسته و ناوبری بر اساس سطح

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F3-01 | Forge: جداسازی بصری سه سطح | ML-D01, ML-F01 | S/A/K/M | roleNav + topbarTitles + اسکرین‌شات | انجام شد (پوسته موجود بازبینی شد) |
| F3-02 | Review: بازبینی با taste + uiux + brand + a11y | ML-C01, ML-C08, ML-C11, ML-C12, ML-B07 | S/A/K/M | یافته‌ها | انجام شد |
| F3-03 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | S/A/K/M | تست‌های سبز | انجام شد (TopBar fetchMe guarded) |
| F3-04 | Simplify: جاروی کد | ML-C13, ML-C14 | S/A/K/M | گزارش | انجام شد |
| F3-05 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | S/A/K/M | docs_gate pass | انجام شد |
| F3-06 | Forge: منوی مرکز کنترل فقط super_admin | ML-F01, ML-E06 | S | تست منو + مسیر مستقیم | انجام شد (صفحه control + منو super_admin) |
| F3-07 | Review: بازبینی با security + auth + code quality | ML-B04, ML-E06, ML-B02 | S | یافته‌ها | انجام شد |
| F3-08 | Debug & Reheal: اصلاح | ML-B04 | S | تست‌های سبز | انجام شد |
| F3-09 | Simplify: جاروی کد | ML-C13, ML-C14 | S | گزارش | انجام شد |
| F3-10 | Next: docs_gate | ML-G01 | S | docs_gate pass | انجام شد |
| F3-11 | Forge: مخفی‌کردن دکمه‌های نامجاز | ML-F01, ML-E06 | همه | تست نقش صفحات | انجام شد (Settings: سوییچ‌ها فقط super_admin) |
| F3-12 | Review: بازبینی با security + RBAC + a11y | ML-B04, ML-E06, ML-B07 | همه | یافته‌ها | انجام شد |
| F3-13 | Debug & Reheal: اصلاح | ML-B04 | همه | تست‌های سبز | انجام شد |
| F3-14 | Simplify: جاروی کد | ML-C13, ML-C14 | همه | گزارش | انجام شد |
| F3-15 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | همه | docs_gate pass | انجام شد |

### فاز F4 — صفحات استودیو

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F4-01 | Forge: داشبورد | ML-D01, ML-F01, ML-E01 | S/A/K | تست + اسکرین‌شات | انجام شد (StateView در بخش حضور) |
| F4-02 | Review: بازبینی با uiux + taste + performance + a11y | ML-C01, ML-C11, ML-C12, ML-B06, ML-B07 | S/A/K | یافته‌ها | انجام شد |
| F4-03 | Debug & Reheal: اصلاح | ML-B04, ML-B06, ML-B07 | S/A/K | تست‌های سبز | انجام شد |
| F4-04 | Simplify: جاروی کد | ML-C13, ML-C14 | S/A/K | گزارش | انجام شد |
| F4-05 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | S/A/K | docs_gate pass | انجام شد |
| F4-06 | Forge: اعضا | ML-D01, ML-F01 | K/A/S | تست + اسکرین‌شات | انجام شد (StateView + گیت reception) |
| F4-07 | Review: بازبینی با uiux + taste + mobile + a11y | ML-C01, ML-C11, ML-C12, ML-F02, ML-B07 | K/A/S | یافته‌ها | انجام شد |
| F4-08 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | K/A/S | تست‌های سبز | انجام شد |
| F4-09 | Simplify: جاروی کد | ML-C13, ML-C14 | K/A/S | گزارش | انجام شد |
| F4-10 | Next: docs_gate | ML-G01 | K/A/S | docs_gate pass | انجام شد |
| F4-11 | Forge: میز پذیرش (CheckIn) | ML-D01, ML-F01, ML-E01 | پذیرش/A/S | تست + اسکرین‌شات | انجام شد (StateView + گیت نقش) |
| F4-12 | Review: بازبینی با uiux + taste + performance + a11y | ML-C01, ML-C11, ML-C12, ML-B06, ML-B07 | پذیرش/A/S | یافته‌ها | انجام شد |
| F4-13 | Debug & Reheal: اصلاح | ML-B04, ML-B06, ML-B07 | پذیرش/A/S | تست‌های سبز | انجام شد |
| F4-14 | Simplify: جاروی کد | ML-C13, ML-C14 | پذیرش/A/S | گزارش | انجام شد |
| F4-15 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | پذیرش/A/S | docs_gate pass | انجام شد |
| F4-16 | Forge: کلاس‌ها | ML-D01, ML-F01 | K/A/S | تست نقش + اسکرین‌شات | انجام شد (StateView در دو بخش + گیت نقش parseRole) |
| F4-17 | Review: بازبینی با uiux + taste + a11y | ML-C01, ML-C11, ML-C12, ML-B07 | K/A/S | یافته‌ها | انجام شد |
| F4-18 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | K/A/S | تست‌های سبز | انجام شد |
| F4-19 | Simplify: جاروی کد | ML-C13, ML-C14 | K/A/S | گزارش | انجام شد |
| F4-20 | Next: docs_gate | ML-G01 | K/A/S | docs_gate pass | انجام شد |
| F4-21 | Forge: برنامه‌ها و تغذیه | ML-D01, ML-F01 | K/A/S/M | تست صفحات | انجام شد (StateView + گیت نقش parseRole در Programs و Nutrition) |
| F4-22 | Review: بازبینی با uiux + taste + a11y | ML-C01, ML-C11, ML-C12, ML-B07 | K/A/S/M | یافته‌ها | انجام شد |
| F4-23 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | K/A/S/M | تست‌های سبز | انجام شد |
| F4-24 | Simplify: جاروی کد | ML-C13, ML-C14 | K/A/S/M | گزارش | انجام شد |
| F4-25 | Next: docs_gate | ML-G01 | K/A/S/M | docs_gate pass | انجام شد |
| F4-26 | Forge: مالی/هزینه | ML-D01, ML-F01, ML-E01, ML-H01 | A/S/سرپرست | تست مالی + بدون دکمه برای نقش نامجاز | انجام شد (StateView در بخش خلاصهٔ مالی + گیت نقش parseRole/canSeePage) |
| F4-27 | Review: بازبینی با security + money + a11y + performance | ML-B04, ML-H01, ML-B07, ML-B06 | A/S/سرپرست | یافته‌ها | انجام شد |
| F4-28 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | A/S/سرپرست | تست‌های سبز | انجام شد |
| F4-29 | Simplify: جاروی کد | ML-C13, ML-C14 | A/S/سرپرست | گزارش | انجام شد |
| F4-30 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | A/S/سرپرست | docs_gate pass | انجام شد |
| F4-31 | Forge: تاریخچه یکپارچه | ML-D01, ML-F01, ML-H01 | K/A/S | تست بازه‌های مجاز/غیرمجاز | انجام شد (SPEC-HISTORY-WC-407: endpoint `GET /api/v1/history` در `modules/history` + صفحهٔ `History` با فیلتر جلالی/عضو/روش/نوع؛ سیاست نقش: مربی ۷ روز/فقط حضور، پذیرش ۳۰، سرپرست ۹۰، ادمین/مالک بی‌سقف؛ تست بک‌اند `test_history_wc407.py` و استودیو `historyPage.test.tsx`) |
| F4-32 | Review: بازبینی با security + i18n + a11y | ML-B04, ML-F03, ML-B07 | K/A/S | یافته‌ها | انجام شد (بازبینی دستی: ۴۰۳ سمت سرور برای بازه/رویداد/روش ممنوع، UI بدون گزینهٔ ممنوع، تاریخ جلالی با `JalaliDateField`، ردیف‌ها با `<ul>`/`role=alert` و `StateView`) |
| F4-33 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | K/A/S | تست‌های سبز | انجام شد |
| F4-34 | Simplify: جاروی کد | ML-C13, ML-C14 | K/A/S | گزارش | انجام شد (سیاست یک‌جا در `service.py` و `historyPolicy.ts`؛ بدون کد تکراری در صفحه) |
| F4-35 | Next: docs_gate | ML-G01 | K/A/S | docs_gate pass | انجام شد |
| F4-36 | Forge: تحلیل‌ها | ML-D01, ML-F01 | مربی/A/S | تست نقش + اسکرین‌شات | انجام شد (StateView در بخش بارگذاری/خطا + گیت نقش parseRole/canSeePage) |
| F4-37 | Review: بازبینی با uiux + taste + performance + a11y | ML-C01, ML-C11, ML-C12, ML-B06, ML-B07 | مربی/A/S | یافته‌ها | انجام شد |
| F4-38 | Debug & Reheal: اصلاح | ML-B04, ML-B06, ML-B07 | مربی/A/S | تست‌های سبز | انجام شد |
| F4-39 | Simplify: جاروی کد | ML-C13, ML-C14 | مربی/A/S | گزارش | انجام شد |
| F4-40 | Next: docs_gate | ML-G01 | مربی/A/S | docs_gate pass | انجام شد |
| F4-41 | Forge: فروشگاه | ML-D01, ML-F01 | همه/نقش مجاز | تست + اسکرین‌شات | انجام شد (StateView در بارگذاری/خطای محصولات + گیت نقش parseRole/canSeePage("shop")) |
| F4-42 | Review: بازبینی با uiux + taste + a11y | ML-C01, ML-C11, ML-C12, ML-B07 | همه/نقش مجاز | یافته‌ها | انجام شد |
| F4-43 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | همه/نقش مجاز | تست‌های سبز | انجام شد |
| F4-44 | Simplify: جاروی کد | ML-C13, ML-C14 | همه/نقش مجاز | گزارش | انجام شد |
| F4-45 | Next: docs_gate | ML-G01 | همه/نقش مجاز | docs_gate pass | انجام شد |
| F4-46 | Forge: تنظیمات | ML-F01, ML-E06 | S/A | تست: ادمین سوییچ نمی‌بیند | انجام شد (StateView برای پرچم‌ها + گیت نقش parseRole/canSeePage("settings")؛ خواندن پرچم‌ها فقط برای مالک) |
| F4-47 | Review: بازبینی با security + auth + a11y | ML-B04, ML-E06, ML-B07 | S/A | یافته‌ها | انجام شد |
| F4-48 | Debug & Reheal: اصلاح | ML-B04 | S/A | تست‌های سبز | انجام شد |
| F4-49 | Simplify: جاروی کد | ML-C13, ML-C14 | S/A | گزارش | انجام شد |
| F4-50 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | S/A | docs_gate pass | انجام شد |
| F4-51 | Forge: چت | ML-D01, ML-F01 | K/M/A/S | تست | انجام شد (StateView برای فهرست گفتگوها + گیت نقش parseRole/canSeePage("chat")) |
| F4-52 | Review: بازبینی با uiux + taste + a11y | ML-C01, ML-C11, ML-C12, ML-B07 | K/M/A/S | یافته‌ها | انجام شد |
| F4-53 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | K/M/A/S | تست‌های سبز | انجام شد |
| F4-54 | Simplify: جاروی کد | ML-C13, ML-C14 | K/M/A/S | گزارش | انجام شد |
| F4-55 | Next: docs_gate | ML-G01 | K/M/A/S | docs_gate pass | انجام شد |

### فاز F5 — مرکز کنترل سوپر ادمین

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F5-01 | Forge: صفحهٔ مرکز کنترل با تب‌ها | ML-F01, ML-E06 | S | تست: ادمین ۴۰۳/پیام | باز |
| F5-02 | Review: بازبینی با security + auth + code quality + a11y | ML-B04, ML-E06, ML-B02, ML-B07 | S | یافته‌ها | باز |
| F5-03 | Debug & Reheal: اصلاح | ML-B04 | S | تست‌های سبز | باز |
| F5-04 | Simplify: جاروی کد | ML-C13, ML-C14 | S | گزارش | باز |
| F5-05 | Next: docs_gate | ML-G01 | S | docs_gate pass | باز |
| F5-06 | Forge: تب پرچم‌ها (GET/PUT /admin/flags) | ML-F01, ML-E06 | S | تست: خطای سرور وضعیت را عوض نمی‌کند | باز |
| F5-07 | Review: بازبینی با security + API contract + a11y | ML-B04, ML-E04, ML-B07 | S | یافته‌ها | باز |
| F5-08 | Debug & Reheal: اصلاح | ML-B04 | S | تست‌های سبز | باز |
| F5-09 | Simplify: جاروی کد | ML-C13, ML-C14 | S | گزارش | باز |
| F5-10 | Next: docs_gate | ML-G01 | S | docs_gate pass | باز |
| F5-11 | Forge: تب مجوزهای شخصی | ML-F01, ML-E06 | S | تست کامل اعطا/انقضا/سلب | باز |
| F5-12 | Review: بازبینی با security + auth + a11y | ML-B04, ML-E06, ML-B07 | S | یافته‌ها | باز |
| F5-13 | Debug & Reheal: اصلاح | ML-B04 | S | تست‌های سبز | باز |
| F5-14 | Simplify: جاروی کد | ML-C13, ML-C14 | S | گزارش | باز |
| F5-15 | Next: docs_gate | ML-G01 | S | docs_gate pass | باز |
| F5-16 | Forge: تب نقش‌ها | ML-F01, ML-E06 | S | تست نقش + لاگ ممیزی | باز |
| F5-17 | Review: بازبینی با security + auth + a11y | ML-B04, ML-E06, ML-B07 | S | یافته‌ها | باز |
| F5-18 | Debug & Reheal: اصلاح | ML-B04 | S | تست‌های سبز | باز |
| F5-19 | Simplify: جاروی کد | ML-C13, ML-C14 | S | گزارش | باز |
| F5-20 | Next: docs_gate | ML-G01 | S | docs_gate pass | باز |
| F5-21 | Forge: تب لاگ ممیزی | ML-F01, ML-E01 | S | تست رندر + اسکرین‌شات | باز |
| F5-22 | Review: بازبینی با uiux + a11y + performance | ML-C01, ML-C12, ML-B07, ML-B06 | S | یافته‌ها | باز |
| F5-23 | Debug & Reheal: اصلاح | ML-B04, ML-B06, ML-B07 | S | تست‌های سبز | باز |
| F5-24 | Simplify: جاروی کد | ML-C13, ML-C14 | S | گزارش | باز |
| F5-25 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | S | docs_gate pass | باز |
| F5-26 | Forge: تب سلامت سیستم | ML-F01, ML-E01 | S | تست حالت خطا/موفق | باز |
| F5-27 | Review: بازبینی با a11y + performance | ML-B07, ML-B06 | S | یافته‌ها | باز |
| F5-28 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | S | تست‌های سبز | باز |
| F5-29 | Simplify: جاروی کد | ML-C13, ML-C14 | S | گزارش | باز |
| F5-30 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | S | docs_gate pass | باز |

### فاز F6 — پیکرسنجی و فرمول‌ها

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F6-01 | Forge: بررسی دسترسی endpointهای پیکرسنجی | ML-E01, ML-E06 | مربی/A/S vs پذیرش/M | تست بک‌اند مثبت/منفی | باز |
| F6-02 | Review: بازبینی با security + auth + API contract | ML-B04, ML-E06, ML-E04 | مربی/A/S vs پذیرش/M | یافته‌ها | باز |
| F6-03 | Debug & Reheal: اصلاح | ML-B04 | مربی/A/S vs پذیرش/M | تست‌های سبز | باز |
| F6-04 | Simplify: جاروی کد | ML-C13, ML-C14 | مربی/A/S vs پذیرش/M | گزارش | باز |
| F6-05 | Next: docs_gate | ML-G01 | مربی/A/S vs پذیرش/M | docs_gate pass | باز |
| F6-06 | Forge: جداسازی UI محاسبه‌گر | ML-F01, ML-E06 | مربی/A/S | تست DOM منفی/مثبت | باز |
| F6-07 | Review: بازبینی با security + a11y + uiux | ML-B04, ML-B07, ML-C01, ML-C12 | مربی/A/S | یافته‌ها | باز |
| F6-08 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | مربی/A/S | تست‌های سبز | باز |
| F6-09 | Simplify: جاروی کد | ML-C13, ML-C14 | مربی/A/S | گزارش | باز |
| F6-10 | Next: docs_gate | ML-G01 | مربی/A/S | docs_gate pass | باز |
| F6-11 | Forge: جاگذاری اعداد + پیش‌نمایش + تفسیر | ML-F01, ML-E01, ML-C09 | مربی/A/S | تست محاسبه با ورودی نمونه/ناقص | باز |
| F6-12 | Review: بازبینی با scientific + uiux + a11y | ML-C09, ML-C01, ML-C12, ML-B07 | مربی/A/S | یافته‌ها | باز |
| F6-13 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | مربی/A/S | تست‌های سبز | باز |
| F6-14 | Simplify: جاروی کد | ML-C13, ML-C14 | مربی/A/S | گزارش | باز |
| F6-15 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | مربی/A/S | docs_gate pass | باز |
| F6-16 | Forge: نمای عضو (فقط روند و تفسیر خودش) | ML-F01, ML-F02 | M | تست صفحهٔ عضو + axe صفر | باز |
| F6-17 | Review: بازبینی با uiux + taste + a11y + mobile | ML-C01, ML-C11, ML-C12, ML-B07, ML-F02 | M | یافته‌ها | باز |
| F6-18 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | M | تست‌های سبز | باز |
| F6-19 | Simplify: جاروی کد | ML-C13, ML-C14 | M | گزارش | باز |
| F6-20 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | M | docs_gate pass | باز |

### فاز F7 — اپ عضو (فلاتر)

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F7-01 | Forge: هم‌راستایی پالت فلاتر | ML-F02, ML-D01 | M | gen_flutter_theme --check pass | باز |
| F7-02 | Review: بازبینی با flutter + motion + uiux | ML-F02, ML-C01, ML-C06 | M | یافته‌ها | باز |
| F7-03 | Debug & Reheal: اصلاح | ML-B03 | M | flutter test / UNKNOWN | باز |
| F7-04 | Simplify: جاروی کد Dart | ML-C13 | M | گزارش | باز |
| F7-05 | Next: docs_gate | ML-G01 | M | docs_gate pass | باز |
| F7-06 | Forge: بازبینی صفحهٔ ارزیابی عضو | ML-F02, ML-F01 | M | تست Dart یا UNKNOWN | باز |
| F7-07 | Review: بازبینی با mobile + a11y + uiux | ML-F02, ML-B07, ML-C01, ML-C12 | M | یافته‌ها | باز |
| F7-08 | Debug & Reheal: اصلاح | ML-B03 | M | flutter test / UNKNOWN | باز |
| F7-09 | Simplify: جاروی کد Dart | ML-C13 | M | گزارش | باز |
| F7-10 | Next: docs_gate | ML-G01 | M | docs_gate pass | باز |
| F7-11 | Forge: بازبینی حالت‌های loading/empty/error/offline | ML-F02, ML-D01 | M | تست/بازبینی یا UNKNOWN | باز |
| F7-12 | Review: بازبینی با mobile + a11y + performance | ML-F02, ML-B07, ML-B06 | M | یافته‌ها | باز |
| F7-13 | Debug & Reheal: اصلاح | ML-B03 | M | flutter test / UNKNOWN | باز |
| F7-14 | Simplify: جاروی کد Dart | ML-C13 | M | گزارش | باز |
| F7-15 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | M | docs_gate pass | باز |

### فاز F8 — قابلیت‌های الهام‌گرفته از Gym-Management

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F8-01 | Forge: بررسی وجود جایگاه/کمد در مدل | ML-E01, ML-E03 | پذیرش/A/S | تصمیم + تست | باز / نیازمند بررسی |
| F8-02 | Review: بازبینی با backend + DB + security | ML-E01, ML-E03, ML-B04 | پذیرش/A/S | یافته‌ها | باز |
| F8-03 | Debug & Reheal: اصلاح | ML-B04, ML-E01 | پذیرش/A/S | تست‌های سبز | باز |
| F8-04 | Simplify: جاروی کد | ML-C13, ML-C14 | پذیرش/A/S | گزارش | باز |
| F8-05 | Next: docs_gate + تصمیم مالک | ML-G01, ML-G03 | پذیرش/A/S | docs_gate pass + پاسخ مالک | باز |
| F8-06 | Forge: بدهی ریزبه‌ریز + تسویهٔ یکجا | ML-F01, ML-E01, ML-H01 | A/S/پذیرش | تست | باز |
| F8-07 | Review: بازبینی با money + uiux + security + a11y | ML-H01, ML-C01, ML-C12, ML-B04, ML-B07 | A/S/پذیرش | یافته‌ها | باز |
| F8-08 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | A/S/پذیرش | تست‌های سبز | باز |
| F8-09 | Simplify: جاروی کد | ML-C13, ML-C14 | A/S/پذیرش | گزارش | باز |
| F8-10 | Next: docs_gate | ML-G01 | A/S/پذیرش | docs_gate pass | باز |
| F8-11 | Forge: ابطال با دلیل | ML-F01, ML-E01 | نقش‌های مجاز RBAC | تست | باز |
| F8-12 | Review: بازبینی با security + money + a11y | ML-B04, ML-H01, ML-B07 | نقش‌های مجاز RBAC | یافته‌ها | باز |
| F8-13 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | نقش‌های مجاز RBAC | تست‌های سبز | باز |
| F8-14 | Simplify: جاروی کد | ML-C13, ML-C14 | نقش‌های مجاز RBAC | گزارش | باز |
| F8-15 | Next: docs_gate | ML-G01 | نقش‌های مجاز RBAC | docs_gate pass | باز |
| F8-16 | Forge: صفحهٔ تاریخچه یکپارچه | ML-F01, ML-E01, ML-H01 | K/A/S | تست بازه‌های مجاز/غیرمجاز | انجام شد (همان WC-407 / F4-31: SPEC-HISTORY-WC-407-2026-12-21) |
| F8-17 | Review: بازبینی با security + i18n + a11y + performance | ML-B04, ML-F03, ML-B07, ML-B06 | K/A/S | یافته‌ها | انجام شد |
| F8-18 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | K/A/S | تست‌های سبز | انجام شد |
| F8-19 | Simplify: جاروی کد | ML-C13, ML-C14 | K/A/S | گزارش | انجام شد |
| F8-20 | Next: docs_gate | ML-G01 | K/A/S | docs_gate pass | انجام شد |
| F8-21 | Forge: کارت‌های نیازمند توجه | ML-F01, ML-E01 | K/A/S | تست | باز |
| F8-22 | Review: بازبینی با uiux + taste + a11y | ML-C01, ML-C11, ML-C12, ML-B07 | K/A/S | یافته‌ها | باز |
| F8-23 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | K/A/S | تست‌های سبز | باز |
| F8-24 | Simplify: جاروی کد | ML-C13, ML-C14 | K/A/S | گزارش | باز |
| F8-25 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | K/A/S | docs_gate pass | باز |

---

### فاز F9 — قابلیت‌های پیگیری (Follow-up Value)

> ۱۵ پیشنهاد پیگیری ارزشمند (churn-risk scoring، class waitlist، referral/loyalty، nutrition photo logging، progress photo comparison، self-service program adjustments، wearable sync، equipment tracking، scheduling optimization، multi-branch، digital waiver، PDF invoices، delivery channel SMS/WhatsApp، trainer performance analytics، offline-first app). هر کدام یک زیر-فاز با ۵ گام میکرو-لوپ است. ترتیب بر اساس وابستگی و ارزش: نگهداری/رشد → تجربهٔ عضو → عملیات → انطباق/زیرساخت. هیچ کدی تا تأیید مالک تغییر نمی‌کند.

#### رتبه‌بندی ارزش

| رتبه | قابلیت | ارزش | وابستگی | سطح |
|---|---|---|---|---|
| 1 | churn-risk scoring | نگهداری عضو و درآمد | F4/F6 | A/S |
| 2 | class waitlist | درآمد و UX | F4 | M/P/K/A |
| 3 | referral/loyalty | رشد | F4 | M/A |
| 4 | PDF invoices | مالی و انطباق | F4 | A/P/M |
| 5 | delivery channel SMS/WhatsApp | تعامل | F4/F5 | A/S |
| 6 | nutrition photo logging | ارزش عضو | F4 | M/K |
| 7 | progress photo comparison | ارزش عضو | F6 | M/K |
| 8 | equipment tracking | عملیات | F4 | P/A |
| 9 | digital waiver | انطباق حقوقی | F4 | M/P/A |
| 10 | trainer performance analytics | مدیریت کارکنان | F4/F6 | K/A/S |
| 11 | scheduling optimization | کارایی | F4 | K/A |
| 12 | self-service program adjustments | خودمختاری عضو | F4/F6 | M/K |
| 13 | offline-first app | قابلیت اطمینان | F7 | M |
| 14 | multi-branch | مقیاس | F8 | S/A |
| 15 | wearable sync | premium و ادغام | F6/F7 | M/K |

#### F9-1 — churn-risk scoring

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F9-01 | Forge: مدل امتیاز ریزش + endpoint | ML-E01, ML-E03 | A/S | تست بک‌اند مثبت/منفی | باز |
| F9-02 | Review: بازبینی با security + data + a11y | ML-B04, ML-E03, ML-B07 | A/S | یافته‌ها | باز |
| F9-03 | Debug & Reheal: اصلاح | ML-B04 | A/S | تست‌های سبز | باز |
| F9-04 | Simplify: جاروی کد | ML-C13, ML-C14 | A/S | گزارش | باز |
| F9-05 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | A/S | docs_gate pass | باز |

#### F9-2 — class waitlist

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F9-06 | Forge: لیست انتظار کلاس + اعلان | ML-F01, ML-E01, ML-F02 | M/P/K/A | تست نقش + اسکرین‌شات | باز |
| F9-07 | Review: بازبینی با uiux + a11y + mobile | ML-C01, ML-C12, ML-B07, ML-F02 | M/P/K/A | یافته‌ها | باز |
| F9-08 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | M/P/K/A | تست‌های سبز | باز |
| F9-09 | Simplify: جاروی کد | ML-C13, ML-C14 | M/P/K/A | گزارش | باز |
| F9-10 | Next: docs_gate | ML-G01 | M/P/K/A | docs_gate pass | باز |

#### F9-3 — referral/loyalty

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F9-11 | Forge: کد معرف + امتیاز وفاداری | ML-F01, ML-E01, ML-H01 | M/A | تست + money | باز |
| F9-12 | Review: بازبینی با security + money + a11y | ML-B04, ML-H01, ML-B07 | M/A | یافته‌ها | باز |
| F9-13 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | M/A | تست‌های سبز | باز |
| F9-14 | Simplify: جاروی کد | ML-C13, ML-C14 | M/A | گزارش | باز |
| F9-15 | Next: docs_gate | ML-G01 | M/A | docs_gate pass | باز |

#### F9-4 — PDF invoices

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F9-16 | Forge: تولید فاکتور PDF | ML-F01, ML-E01, ML-H01 | A/P/M | تست رندر + فایل | باز |
| F9-17 | Review: بازبینی با security + money + a11y | ML-B04, ML-H01, ML-B07 | A/P/M | یافته‌ها | باز |
| F9-18 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | A/P/M | تست‌های سبز | باز |
| F9-19 | Simplify: جاروی کد | ML-C13, ML-C14 | A/P/M | گزارش | باز |
| F9-20 | Next: docs_gate | ML-G01 | A/P/M | docs_gate pass | باز |

#### F9-5 — delivery channel SMS/WhatsApp

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F9-21 | Forge: کانال ارسال SMS/WhatsApp | ML-F01, ML-E01, ML-A07 | A/S | تست delivery + fallback | باز |
| F9-22 | Review: بازبینی با security + privacy + a11y | ML-B04, ML-B07, ML-C16 | A/S | یافته‌ها | باز |
| F9-23 | Debug & Reheal: اصلاح | ML-B04 | A/S | تست‌های سبز | باز |
| F9-24 | Simplify: جاروی کد | ML-C13, ML-C14 | A/S | گزارش | باز |
| F9-25 | Next: docs_gate | ML-G01 | A/S | docs_gate pass | باز |

#### F9-6 — nutrition photo logging

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F9-26 | Forge: ثبت عکس تغذیه + ذخیرهٔ R2 | ML-F02, ML-F01, ML-E03 | M/K | تست upload + consent | باز |
| F9-27 | Review: بازبینی با security + privacy + a11y | ML-B04, ML-B07, ML-C16 | M/K | یافته‌ها | باز |
| F9-28 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | M/K | تست‌های سبز | باز |
| F9-29 | Simplify: جاروی کد | ML-C13, ML-C14 | M/K | گزارش | باز |
| F9-30 | Next: docs_gate | ML-G01 | M/K | docs_gate pass | باز |

#### F9-7 — progress photo comparison

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F9-31 | Forge: مقایسهٔ عکس پیشرفت | ML-F01, ML-F02, ML-B07 | M/K | تست + axe صفر | باز |
| F9-32 | Review: بازبینی با uiux + a11y + mobile | ML-C01, ML-C12, ML-B07, ML-F02 | M/K | یافته‌ها | باز |
| F9-33 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | M/K | تست‌های سبز | باز |
| F9-34 | Simplify: جاروی کد | ML-C13, ML-C14 | M/K | گزارش | باز |
| F9-35 | Next: docs_gate | ML-G01 | M/K | docs_gate pass | باز |

#### F9-8 — equipment tracking

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F9-36 | Forge: مدل تجهیزات + صفحهٔ ردیابی | ML-F01, ML-E01, ML-E03 | P/A | تست + اسکرین‌شات | باز |
| F9-37 | Review: بازبینی با uiux + a11y + security | ML-C01, ML-C12, ML-B07, ML-B04 | P/A | یافته‌ها | باز |
| F9-38 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | P/A | تست‌های سبز | باز |
| F9-39 | Simplify: جاروی کد | ML-C13, ML-C14 | P/A | گزارش | باز |
| F9-40 | Next: docs_gate | ML-G01 | P/A | docs_gate pass | باز |

#### F9-9 — digital waiver

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F9-41 | Forge: امضای دیجیتال رضایت‌نامه | ML-F01, ML-F02, ML-E01 | M/P/A | تست consent + ذخیره | باز |
| F9-42 | Review: بازبینی با security + legal + a11y | ML-B04, ML-B07, ML-C16 | M/P/A | یافته‌ها | باز |
| F9-43 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | M/P/A | تست‌های سبز | باز |
| F9-44 | Simplify: جاروی کد | ML-C13, ML-C14 | M/P/A | گزارش | باز |
| F9-45 | Next: docs_gate | ML-G01 | M/P/A | docs_gate pass | باز |

#### F9-10 — trainer performance analytics

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F9-46 | Forge: تحلیل عملکرد مربی | ML-F01, ML-E01, ML-B06 | K/A/S | تست نقش + اسکرین‌شات | باز |
| F9-47 | Review: بازبینی با uiux + performance + a11y | ML-C01, ML-C11, ML-C12, ML-B06, ML-B07 | K/A/S | یافته‌ها | باز |
| F9-48 | Debug & Reheal: اصلاح | ML-B04, ML-B06, ML-B07 | K/A/S | تست‌های سبز | باز |
| F9-49 | Simplify: جاروی کد | ML-C13, ML-C14 | K/A/S | گزارش | باز |
| F9-50 | Next: docs_gate | ML-G01 | K/A/S | docs_gate pass | باز |

#### F9-11 — scheduling optimization

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F9-51 | Forge: بهینه‌سازی زمان‌بندی کلاس‌ها | ML-F01, ML-E01, ML-B06 | K/A | تست + اسکرین‌شات | باز |
| F9-52 | Review: بازبینی با uiux + performance + a11y | ML-C01, ML-C11, ML-C12, ML-B06, ML-B07 | K/A | یافته‌ها | باز |
| F9-53 | Debug & Reheal: اصلاح | ML-B04, ML-B06, ML-B07 | K/A | تست‌های سبز | باز |
| F9-54 | Simplify: جاروی کد | ML-C13, ML-C14 | K/A | گزارش | باز |
| F9-55 | Next: docs_gate | ML-G01 | K/A | docs_gate pass | باز |

#### F9-12 — self-service program adjustments

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F9-56 | Forge: تنظیم برنامه توسط عضو | ML-F01, ML-E06, ML-F02 | M/K | تست RBAC + axe صفر | باز |
| F9-57 | Review: بازبینی با security + RBAC + a11y | ML-B04, ML-E06, ML-B07 | M/K | یافته‌ها | باز |
| F9-58 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | M/K | تست‌های سبز | باز |
| F9-59 | Simplify: جاروی کد | ML-C13, ML-C14 | M/K | گزارش | باز |
| F9-60 | Next: docs_gate | ML-G01 | M/K | docs_gate pass | باز |

#### F9-13 — offline-first app

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F9-61 | Forge: آفلاین‌محور کردن اپ عضو | ML-F02, ML-D01, ML-B03 | M | تست Dart یا UNKNOWN | باز |
| F9-62 | Review: بازبینی با mobile + a11y + performance | ML-F02, ML-B07, ML-B06 | M | یافته‌ها | باز |
| F9-63 | Debug & Reheal: اصلاح | ML-B03 | M | flutter test / UNKNOWN | باز |
| F9-64 | Simplify: جاروی کد Dart | ML-C13 | M | گزارش | باز |
| F9-65 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | M | docs_gate pass | باز |

#### F9-14 — multi-branch

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F9-66 | Forge: مدل چند شعبه + جداسازی داده | ML-E01, ML-E03, ML-E06 | S/A | تست isolation + migration | باز |
| F9-67 | Review: بازبینی با security + DB + a11y | ML-B04, ML-E03, ML-B07 | S/A | یافته‌ها | باز |
| F9-68 | Debug & Reheal: اصلاح | ML-B04, ML-E01 | S/A | تست‌های سبز | باز |
| F9-69 | Simplify: جاروی کد | ML-C13, ML-C14 | S/A | گزارش | باز |
| F9-70 | Next: docs_gate + تصمیم مالک | ML-G01, ML-G03 | S/A | docs_gate pass + پاسخ مالک | باز |

#### F9-15 — wearable sync

| ID | کار | میکرو-لوپ‌ها | سطح | شاهد پذیرش | وضعیت |
|---|---|---|---|---|---|
| F9-71 | Forge: همگام‌سازی پوشیدنی (consent) | ML-F02, ML-E01, ML-B04 | M/K | تست consent + privacy | باز |
| F9-72 | Review: بازبینی با security + privacy + a11y | ML-B04, ML-B07, ML-C16 | M/K | یافته‌ها | باز |
| F9-73 | Debug & Reheal: اصلاح | ML-B04, ML-B07 | M/K | تست‌های سبز | باز |
| F9-74 | Simplify: جاروی کد | ML-C13, ML-C14 | M/K | گزارش | باز |
| F9-75 | Next: docs_gate + SESSION_HANDOFF | ML-G01 | M/K | docs_gate pass | باز |

---

### فاز F10 — ایده‌های باارزش بعدی (backlog اولویت‌دار، ۲۰۲۶-۱۲-۲۱)

> این جدول از مرور کل گفتگو ساخته شد تا ایده‌ها گم نشوند. ترتیب بر اساس ارزش است.
> وضعیت «باز» یعنی تا انتخاب مالک شروع نمی‌شود. موردهای تکراری با شناسهٔ قبلی خودشان ارجاع داده شده‌اند.

| رتبه | ID | کار | ارزش | اندازه / مانع | وضعیت |
|---|---|---|---|---|---|
| ۱ | F10-01 | **مسیر عضو در PWA مشترک**: ADR-007 کلاینت اصلی انتشار را PWA مشترک عضو/کادر می‌داند، ولی استودیو نقش `member` را رد می‌کند و `/member` فقط مسیر رزروشده است (ورود/خانه/برنامه/حضور عضو در PWA). | خیلی زیاد (آماده‌سازی انتشار) | بزرگ؛ نیازمند تصمیم دامنه و تست نقش‌ها | باز |
| ۲ | F10-02 | **اجرای CI کامل روی شاخه‌های کاری**: `mp-ci` فقط `push` روی `main`/`arena/**` و `pull_request` اجرا می‌شود؛ پوش شاخهٔ `freebuff/*` فقط `pwa00-doc-quality` را اجرا می‌کند. راه‌حل: PR یا افزودن trigger کنترل‌شده. | زیاد (اعتماد به «تأییدشده») | کم | باز |
| ۳ | F10-03 | **کش آفلاین تاریخچهٔ حضور عضو (MEM-16)**: ذخیره/خواندن رمزشده در `mp-offline-attendance` با گره حساب؛ فقط روی خطای شبکه. | زیاد نسبت به هزینه | کوچک | انجام شد (۲۰۲۶-۱۲-۲۱) |
| ۴ | F10-04 | **صف چک‌این پذیرش در قطعی شبکه**: ثبت محلی ورود هنگام قطع اینترنت، ارسال دوباره و جلوگیری از ثبت تکراری، با نمایش صریح «در انتظار همگام‌سازی». | زیاد برای میز پذیرش | متوسط؛ نیازمند طرح تداخل/تکرار و تصمیم مالک | باز |
| ۵ | F10-05 | **مقایسهٔ واقعی بصری `screens_diff`**: baseline پروفایل پین‌شده ندارد؛ فقط self-test سبز است. | زیاد (کیفیت UI) | متوسط | باز |
| ۶ | F10-06 | **تمرین واقعی پشتیبان‌گیری و بازیابی**: اسکریپت تک‌فرمانی روی DB ساختگی (backup، restore، بررسی صحت داده) با شاهد. | زیاد (ریسک عملیاتی) | متوسط؛ بدون سرور واقعی هم اجراپذیر | باز |
| ۷ | F10-07 | **گزارش ناهنجاری مالی**: تخفیف دستی، تغییر قیمت، برگشت وجه و اصلاح‌های مشکوک از دادهٔ موجود. | زیاد برای مالک | متوسط | باز |
| ۸ | F10-08 | **مرکز کنترل سوپر ادمین** | زیاد ولی بزرگ | همان F5-01…F5-30 | باز |
| ۹ | F10-09 | **تشخیص و ادغام عضو تکراری**: پیدا کردن تکراری با شماره/نام و ادغام کنترل‌شده با لاگ ممیزی. | متوسط تا زیاد (کیفیت داده) | متوسط؛ حساس از نظر داده | باز |
| ۱۰ | F10-10 | **چک‌لیست راه‌اندازی اولیهٔ باشگاه**: قدم‌به‌قدم برای مالک پس از نصب (کلاس، عضو، تعرفه). | متوسط | کوچک تا متوسط | باز |
| ۱۱ | F10-11 | **گیت بودجهٔ حجم باندل و عملکرد**: سقف ratchet برای JS/CSS. | متوسط | کوچک | باز |
| ۱۲ | F10-12 | **کارت‌های «نیازمند توجه» و پیکرسنجی** | متوسط | همان F8-21…F8-25 و F6-01…F6-20 | باز |
| ۱۳ | F10-13 | **نمرهٔ ریزش و لیست انتظار** | بالقوه زیاد وابسته به تصمیم مالک | همان F9-01…F9-10 | باز |

---

## ۶. گیت‌های کیفیت (Quality Gates)

### ۶.۱ گیت‌های موجود (G52, G53, G54, G56)

| گیت | توضیح | آستانه |
|---|---|---|
| G52 | motionRespectGate — حرکت محدود، reduced-motion | pass |
| G53 | baseline بصری — اسکرین‌شات پایه | pass |
| G54 | rawPaletteGate — سقف ۸ رنگ خام (buffer برای data viz) | ≤ ۸ |
| G56 | brandGate — نام تجاری | pass |
| axe | دسترس‌پذیری | total = 0 |
| staffRouteCompletenessGate | کامل بودن مسیرهای staff | pass |
| تست توکن‌ها | توکن‌های CSS | pass |

### ۶.۲ گیت‌های تازهٔ پیشنهادی (D-M6)

| گیت | توضیح | آستانه |
|---|---|---|
| motionDensityGate | اسکن انیمیت پرخاصیت — حداکثر ۳ انیمیشن هم‌زمان در viewport | ≤ 3 |
| chunkSizeGate | سقف اندازهٔ chunk — هر chunk ≤ ۵۰۰KB | ≤ 500KB |
| lcpGate | Largest Contentful Paint | ≤ ۲٫۵s |
| inpGate | Interaction to Next Paint | ≤ ۲۰۰ms |
| clsGate | Cumulative Layout Shift | ≤ ۰٫۱ |
| motionWeightGate | وزن باندل حرکت | ≤ ۱۰KB gzipped |
| a11yGate | axe total | = 0 |
| rawPaletteGate | سقف رنگ‌های raw | ≤ ۸ |
| followUpFeatureGate | هر قابلیت F9: تست نقش + axe + perf + security | pass |
| sensitiveDataGate | عکس/پوشیدنی/رضایت‌نامه: consent + رمزنگاری + نگهداری | pass |
| branchIsolationGate | جداسازی دادهٔ چند شعبه | pass |
| offlineSyncGate | همگام‌سازی آفلاین/آنلاین | pass |

---

## ۷. پکیج حرکت (Motion Package)

### ۷.۱ پنج اصل حرکت

#### سایت (Web — React + Vite + framer-motion)

1. **محدودیت** — هر صفحه حداکثر ۳ انیمیشن هم‌زمان. بقیه static.
2. **کاهش حرکت** — `prefers-reduced-motion: reduce` تمام انیمیشن‌ها را غیرفعال می‌کند.
3. **عملکرد** — انیمیشن‌ها فقط transform/opacity. بدون layout shift.
4. **یکپارچگی** — همهٔ انیمیشن‌ها از توکن‌های motion-spec.md استفاده می‌کنند.
5. **قابلیت تست** — هر انیمیشن باید در تست قابل بررسی باشد.

#### اپ (Flutter — flutter_animate)

1. **محدودیت** — هر صفحه حداکثر ۲ انیمیشن هم‌زمان.
2. **کاهش حرکت** — `MediaQuery.disableAnimations` respected.
3. **عملکرد** — انیمیشن‌ها فقط transform/opacity. ۶۰fps.
4. **یکپارچگی** — همهٔ انیمیشن‌ها از MpMotion استفاده می‌کنند.
5. **قابلیت تست** — هر انیمیشن باید در تست قابل بررسی باشد.

### ۷.۲ گزینه‌های پکیج

| گزینه | توضیح | توصیه |
|---|---|---|
| الف (صفر وابستگی تازه) | فقط framer-motion + CSS + flutter_animate | پیشنهاد دستیار |
| ب (هسته + ۲ افزودنی اختیاری) | + Anime.js (MIT) + AutoAnimate (MIT) | اختیاری |
| ج (پکیج کامل رجیستری‌ها) | + Lottie + Hairline + ... | رد شده |

### ۷.۳ تصمیم‌های باز (D-M1..D-M6)

| تصمیم | توضیح | وضعیت |
|---|---|---|
| D-M1 | گزینهٔ پکیج حرکت (پیشنهاد الف) | باز — تأیید مالک لازم |
| D-M2 | الهام‌ها بدون کپی کد | باز — تأیید مالک لازم |
| D-M3 | حذف منابع ردشده | باز — تأیید مالک لازم |
| D-M4 | توکن‌های حرکت در نسخهٔ ۱٫۲٫۰ همراه فاز ۱ | باز — تأیید مالک لازم |
| D-M5 | بررسی پکیج‌های اختیاری Flutter در فاز ۷ | باز — تأیید مالک لازم |
| D-M6 | گیت‌های تازه (اسکن انیمیت پرخاصیت + سقف چانک) در فاز ۲ | باز — تأیید مالک لازم |

### ۷.۴ تصمیم‌های مالک (WC-001..WC-005)

| تصمیم | توضیح | وضعیت |
|---|---|---|
| WC-001 | تأیید پالت پیشنهادی (گرافیت + زمرد + طلا) | باز — تأیید مالک لازم |
| WC-002 | تأیید ماکاپ (7 اسکرین‌شات) | باز — تأیید مالک لازم |
| WC-003 | تأیید سطوح دسترسی (۴ سطح) | باز — تأیید مالک لازم |
| WC-004 | تأیید فرمول‌های پیکرسنجی فقط برای مربی/سطوح ادمین | باز — تأیید مالک لازم |
| WC-005 | تأیید سوپر ادمین با toggle switch | باز — تأیید مالک لازم |

---

## ۸. شاخص‌های کیفیت (KPIs)

| شاخص | هدف | اندازه‌گیری |
|---|---|---|
| LCP | ≤ ۲٫۵s | Lighthouse |
| INP | ≤ ۲۰۰ms | Lighthouse |
| CLS | ≤ ۰٫۱ | Lighthouse |
| axe total | = 0 | axe-core |
| rawPalette | ≤ ۸ | rawPaletteGate |
| motionWeight | ≤ ۱۰KB gzipped | bundle analyzer |
| chunkSize | ≤ ۵۰۰KB | build output |
| motionDensity | ≤ ۳ per viewport | motionDensityGate |

---

## ۹. منابع و قیدها

### ۹.۱ قیدهای پشته

- Ant Design 5 سیستم کنترل استودیو (نصب هم‌زمان shadcn/DaisyUI ممنوع — DESIGN.md §۹)
- React 18 + Vite 5 + Tailwind 3.4 + framer-motion 11
- اپ Flutter با sdk ">=3.3.0 <4.0.0" و flutter_animate ^4.5.0
- Python 3.11+ (FastAPI, Pydantic, SQLAlchemy, Alembic)

### ۹.۲ سیاست مجوز

- فقط OSI (MIT/BSD/Apache/ISC)
- بدون GPL/AGPL/Commons Clause
- بدون پلن پولی اجباری/تلمتری
- ثبت در NOTICE-THIRD-PARTY.md

### ۹.۳ محدودیت‌های محیط

- Flutter SDK در این محیط نیست ⇒ نسخه‌های پکیج‌های Flutter با pub get/analyze واقعی تست نشده‌اند.
- Lighthouse/Chrome در این محیط نیست ⇒ امتیاز عملکرد وب باید در CI/ماشین دارای Chrome سنجیده شود.
- بک‌اند محلی روی http://127.0.0.1:8000 اجرا نیست.
- دستور terminal برای نوشتن فایل طولانی رد شد (command too long) — فایل در چند بخش append شد.

### ۹.۴ پیش‌نیازهای زیرساخت (GitHub + Cloudflare)

- میزبانی کد: GitHub
- CI/CD: GitHub Actions
- استقرار وب: Cloudflare Pages
- استقرار اپ: GitHub Releases
- DNS/CDN: Cloudflare
- Edge functions: Cloudflare Workers
- ذخیرهٔ فایل: Cloudflare R2
- مانیتورینگ: Cloudflare Analytics + GitHub Insights
- ردیابی خطا: GitHub Issues + Cloudflare Workers Logs
- مدیریت رازها: GitHub Secrets + Cloudflare Secrets
- فیچر فلگ: Cloudflare Workers KV
- پشتیبان‌گیری: Git history + Cloudflare R2
- اسکن امنیت: GitHub Code Scanning (CodeQL)
- اسکن secret: GitHub Secret Scanning

---

## ۱۰. چک‌لیست تأیید مالک

- [ ] پالت پیشنهادی (WC-001)
- [ ] ماکاپ 7 اسکرین‌شات (WC-002)
- [ ] سطوح دسترسی ۴ سطح (WC-003)
- [ ] فرمول‌های پیکرسنجی فقط برای مربی/سطوح ادمین (WC-004)
- [ ] سوپر ادمین با toggle switch (WC-005)
- [ ] گزینهٔ پکیج حرکت (D-M1)
- [ ] الهام‌ها بدون کپی کد (D-M2)
- [ ] حذف منابع ردشده (D-M3)
- [ ] توکن‌های حرکت در ۱٫۲٫۰ (D-M4)
- [ ] بررسی پکیج‌های اختیاری Flutter در فاز ۷ (D-M5)
- [ ] گیت‌های تازه در فاز ۲ (D-M6)

---

## ۱۱. روند اجرای لوپ (پروتکل)

### گام ۱ — FORGE
- کد اولیه بر اساس قرارداد طراحی و گیت‌ها نوشته می‌شود.
- قبل از ساخت: جست‌وجوی کد موجود (Anti-Dup).
- آغاز با خواندن LEDGER.

### گام ۲ — REVIEW
- برای هر سرتیتر منبع اوپن‌سورس، بهترین پروژهٔ آن دسته کد را بازبینی می‌کند.
- مهارت‌های docs/skills/ به‌عنوان چک‌لیست استفاده می‌شوند.
- یافته‌ها به صورت جدول (بحرانی/بالا/متوسط/پایین) ثبت می‌شوند.

### گام ۳ — DEBUG & REHEAL
- هر یافتهٔ بحرانی/high اصلاح می‌شود.
- تست‌های رگریشن اضافه می‌شوند.
- حداکثر ۳ تلاش برای همان خطا.

### گام ۴ — SIMPLIFY
- توابع پیچیده (> ۳۰ خط) ساده می‌شوند.
- کد مرده حذف می‌شود.
- unslop + caveman + humanizer اجرا می‌شوند.
- console.log / debug statements حذف می‌شوند.

### گام ۵ — NEXT
- مستندات به‌روز می‌شوند.
- SESSION_HANDOFF به‌روز می‌شود.
- docs_gate اجرا می‌شود.
- وضعیت Todo به‌روز می‌شود.

---

## ۱۲. تضمین کیفیت (Quality Assurance)

### ۱۲.۱ چک‌لیست unslop (گام ۴)

1. حذف کد مرده
2. ساده‌سازی توابع
3. حذف پیچیدگی غیرضروری
4. بهبود نام‌گذاری
5. حذف تکرار
6. بهبود خوانایی
7. حذف console.log / debug
8. بهبود error handling

### ۱۲.۲ چک‌لیست مهارت‌ها (گام ۲)

| مهارت | چک |
|---|---|
| emil | انیمیشن، کاهش حرکت، CLS |
| taste | سلیقهٔ طراحی، R-0…R-18 |
| uiux | توکن سه‌لایه، انتقال برند |
| superpowers | چک‌لیست کیفیت، TDD، دیباگ |
| addyosmani | مهندسی، عملکرد، دسترس‌پذیری |
| caveman | ساده‌سازی، کاهش پیچیدگی |
| humanizer | بهبود متن، پیام‌ها |
| mattpocock | مهندسی، PR review |
| engineering-patterns | الگوهای مهندسی |
| security-audit | اسکن امنیت |
| scientific-skills | محاسبات علمی (پیکرسنجی) |

### ۱۲.۳ چک‌لیست دسترس‌پذیری (گام ۲/۳)

- axe total = 0
- کنتراست ≥ ۴٫۵:۱
- focus visible
- screen reader compatible
- keyboard navigation
- reduced-motion respected

### ۱۲.۴ چک‌لیست عملکرد (گام ۲/۳)

- LCP ≤ ۲٫۵s
- INP ≤ ۲۰۰ms
- CLS ≤ ۰٫۱
- bundle size ≤ ۵۰۰KB per chunk
- motion weight ≤ ۱۰KB gzipped

### ۱۲.۵ تضمین بی‌نقص بودن قابلیت‌های F9 (گام ۲/۳/۴)

- هر قابلیت F9 باید `followUpFeatureGate` را pass کند: تست نقش (RBAC) + axe total=0 + perf (LCP/INP/CLS) + security (OWASP).
- قابلیت‌های دارای دادهٔ حساس (عکس تغذیه/پیشرفت، پوشیدنی، رضایت‌نامه) باید `sensitiveDataGate` را pass کنند: consent صریح، رمزنگاری at-rest/in-transit، سیاست نگهداری و حذف.
- multi-branch باید `branchIsolationGate` را pass کند: عدم نشت داده بین شعبه‌ها در تست‌های isolation.
- offline-first باید `offlineSyncGate` را pass کند: همگام‌سازی بدون از دست‌رفتن داده و حل تعارض.
- هر باگ = یک تست رگریشن (L3)؛ حداکثر ۳ تلاش (L4)؛ unslop در پایان هر میکرو-لوپ (L7).
- هیچ قابلیتی بدون شاهد اجرایی (تست/اسکرین‌شات/CI) «done» اعلام نمی‌شود.

---

## ۱۳. توجه به مهارت‌های کاربر

### ۱۳.۱ مهارت‌های کاربر (فقط مرجع — بدون نصب)

| مهارت | نشانی | کاربرد |
|---|---|---|
| Design Motion Principles | github.com/kylezantos/design-motion-principles | مرجع حرکت |
| Logo Design Skill | github.com/kaankiziltug/logo-design-skill | مرجع برند |
| Modern Web Guidance | github.com/GoogleChrome/modern-web-guidance | مرجع وب |
| UI/UX Pro Max Skill | github.com/nextlevelbuilder/ui-ux-pro-max-skill | مرجع UI/UX |
| Unslop (theclaymethod) | github.com/theclaymethod/unslop | مرجع جاروی کد |
| Unslop (heydamir) | github.com/heydamir/unslop | مرجع جاروی کد (CC BY 4.0) |
| Video Agent Skills | github.com/Melvynx/video-agent-skills | مرجع ویدئو |
| Web Interface Guidelines | github.com/vercel-labs/web-interface-guidelines | مرجع وب |
| 100x Engineer Skill | github.com/DeadInternetStudios/100x-engineer-skill | مرجع مهندسی |
| Find Skills | github.com/vercel-labs/skills | مرجع کشف مهارت |

### ۱۳.۲ قاعده

- این مهارت‌ها فقط متن مرجع‌اند.
- هیچ runtime، plugin یا .claude/ نصب نمی‌شود.
- فقط docs/skills/ موجود استفاده می‌شود.

---

## ۱۴. خلاصهٔ شمارش

| مورد | تعداد |
|---|---|
| فاز | ۱۰ (F0–F9) |
| Todo item | ۲۲۷ (۱۵۲ هسته + ۷۵ F9) |
| میکرو-لوپ | ۵۵ (ML-A01..ML-H03) |
| گیت کیفیت | ۱۹ (G52, G53, G54, G56 + ۱۱ تازه + ۴ F9) |
| مهارت | ۲۲ (موجود) + ۱۰ (کاربر) |
| تصمیم باز | ۱۱ (WC-001..WC-005, D-M1..D-M6) |

---

**پایان سند — TODO-LOOP-DEVELOPMENT-2026-12-20.md**
**وضعیت:** `PLANNED / NOT APPLIED`
**هیچ کد، توکن، صفحه، وابستگی یا فایل محصولی تغییر نکرده است.**
