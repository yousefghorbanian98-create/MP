# مهارت‌های بیرونی نصب‌شده (docs/skills)

این پوشه مهارت‌های متنیِ مخزن‌های بیرونی است که به‌صورت **قفل‌شده روی commit** درون مخزن کپی شده‌اند (اولین بار ۲۰۲۶-۱۱-۲۷؛ بستهٔ دوم ۲۰۲۶-۱۲-19). این‌ها **متنِ راهنما** هستند، نه runtime:

- هیچ `.claude/`، هیچ plugin، هیچ `marketplace.json` و هیچ subagent نصب نشده است (قانون حذف ECC در [AGENTS.md](../../AGENTS.md) و [NOTICE](../../NOTICE-THIRD-PARTY.md)).
- هیچ اسکریپتی در CI یا در اجرای محصول استفاده نمی‌شود.
- مهارت‌ها جای `AGENTS.md` و گیت‌های `G1…G49` را نمی‌گیرند؛ منبع حقیقت همان است.

## چه چیزی نصب شده

| # | منبع | commit | نسخهٔ محلی | فایل | مجوز |
|---|---|---|---|---|---|
| 1 | [emilkowalski/skills](https://github.com/emilkowalski/skills) | `f2a50de0df80919bea4a498af1c7d2b38bce5ebf` | `docs/skills/emil/skills/` (۱۹ مهارت) | [UPSTREAM](emil/UPSTREAM.md) | MIT |
| 2 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | `81926e821c58e2fd2072db285ff21ae68c19d01f` | `docs/skills/uiux/` (۲ مهارت) | [UPSTREAM](uiux/UPSTREAM.md) | MIT |
| — | [Flame-Code-VLM/Flame-Code-VLM](https://github.com/Flame-Code-VLM/Flame-Code-VLM) | `02af2b33e5e1ace916a52899c5e6cce482fbab4b` | نصب **نشد** | [چرا](flame/NOT-INSTALLED.md) | Apache-2.0 |

بازبینی کامل و معیار انتخاب: [THIRD-PARTY-SKILLS-REVIEW-2026-11-27](../MuscleParadise/THIRD-PARTY-SKILLS-REVIEW-2026-11-27.md).

پیشنهاد ۲۰۲۶-۱۲-۱۱ در [REVIEW-2026-12-11](REVIEW-2026-12-11.md) ثبت است. ECC طبق
AGENTS.md همچنان حذف‌شده می‌ماند و نصب نمی‌شود. `rea` و `superpowers` در ۲۰۲۶-۱۲-۱۹
به‌درخواست صریح مالک فقط به‌صورت **متن مرجع** در همین پوشه اضافه شدند (بخش بعد).

## بستهٔ ۲۰۲۶-۱۲-۱۹ — پلاگین‌های کاتالوگ FreeAI

درخواست مالک: تمام پلاگین‌های دیده‌شده در کاتالوگ `freeai.com/plugins` از GitHub پیدا و
نصب شوند، به‌همراه `rohitg00/agentmemory` و `morluto/rea`. طبق `AGENTS.md` همهٔ این‌ها
فقط **متن مرجع** در `docs/skills/<نام>/` هستند؛ هیچ plugin، `.claude/`، `plugin.json`،
`marketplace.json`، MCP یا subagent نصب نشد و هیچ‌کدام در CI/محصول اجرا نمی‌شوند.

| # | پلاگین کاتالوگ | منبع | commit | نسخهٔ محلی | مجوز |
|---|---|---|---|---|---|
| 1 | — (درخواست مالک) | [rohitg00/agentmemory](https://github.com/rohitg00/agentmemory) | `4fa5287` | `agentmemory/` (۱۷ `SKILL.md` + `_shared`) | Apache-2.0 |
| 2 | — (درخواست مالک) | [morluto/rea](https://github.com/morluto/rea) | `e6a5848` | `rea/skills/` (۷ مهارت + references) | MIT |
| 3 | Azure (18) | [microsoft/azure-skills](https://github.com/microsoft/azure-skills) | `c41c3ad` | `azure/skills/` (۳۵ مهارت) | MIT |
| 4 | Supabase (2) | [supabase-community/supabase-plugin](https://github.com/supabase-community/supabase-plugin) | `016bf5b` | `supabase/skills/` (۲ مهارت) | MIT (در ۷ manifest اعلام شده؛ فایل LICENSE ندارد) |
| 5 | Engineering patterns (26) | [bernard-ng/skills](https://github.com/bernard-ng/skills) | `fff7955` | `engineering-patterns/skills/` (۲۶ مهارت) | MIT |
| 6 | Build MCP servers (3) + Commit commands | [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | `c9308d8` | `claude-official/plugins/` (mcp-server-dev، commit-commands) | Apache-2.0 |
| 7 | Security audit (1) | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | `ff8913c` | `security-audit/skills/security-audit/` | MIT |
| 8 | Caveman (9) | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | `c5fea1e` | `caveman/skills/` (۲۱ `SKILL.md`) | Apache-2.0 |
| 9 | Prompt Master (1) | [nidhinjs/prompt-master](https://github.com/nidhinjs/prompt-master) | `b9f82f6` | `prompt-master/` (`SKILL.md` + `references/`) | MIT |
| 10 | Humanizer (1) | [blader/humanizer](https://github.com/blader/humanizer) | `a7d8ee0` | `humanizer/skills/humanizer/` | MIT |
| 11 | Taste (1) | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | `bada7b7` | `taste/skills/` (taste-skill + ۱۵ subskill، taste-copywriting) | MIT |
| 12 | Frontend design (1) + Algorithmic art and themes (3) | [anthropics/skills](https://github.com/anthropics/skills) | `c82f95b` | `anthropic/skills/` (frontend-design، algorithmic-art، theme-factory، canvas-design) | Apache-2.0 |
| 13 | Vercel agent skills (6) | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | `18e8440` | `vercel/skills/` (۹ مهارت) | MIT (در README؛ فایل LICENSE ندارد) |
| 14 | Matt Pocock's skills (21) | [mattpocock/skills](https://github.com/mattpocock/skills) | `349eb10` | `mattpocock/skills/` (۳۹ `SKILL.md`) | MIT |
| 15 | Agent Skills by Addy Osmani (25) | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `57d90c8` | `addyosmani/skills/` (۲۶ مهارت) | MIT |
| 16 | Superpowers (11) | [obra/superpowers](https://github.com/obra/superpowers) | `522986d` | `superpowers/skills/` (۱۵ مهارت) | MIT |
| 17 | SQL helper (1) | [bestdeejay-design/agent-skills](https://github.com/bestdeejay-design/agent-skills) | `92ecd77` | `sql-helper/skills/sql-helper/` | MIT |
| 18 | Design engineering by Emil Kowalski (18) | [emilkowalski/skills](https://github.com/emilkowalski/skills) | `f2a50de` (از قبل) | `emil/skills/` (۱۹ مهارت) | MIT |
| 19 | Full-stack specialists (۳۰ در کاتالوگ) | [Jeffallan/claude-skills](https://github.com/Jeffallan/claude-skills) (`plugin/`) | `423e1cf` | `fullstack-specialists/skills/` (۷۱ مهارت) + `commands/` + `references/` | MIT |
| 20 | Scientific skills (۱۴ در کاتالوگ) | [K-Dense-AI/scientific-agent-skills](https://github.com/K-Dense-AI/scientific-agent-skills) | `157fc7b` | `scientific-skills/skills/` (۱۷۷ پوشه؛ ۱۷۴ `SKILL.md` + مراجع/اسکریپت) | MIT |
| 21 | Python patterns (16) | [wshobson/agents](https://github.com/wshobson/agents) (`plugins/python-development`) | `ec7a90c` | `python-patterns/skills/` (۱۶ مهارت) | MIT |

فایل منبع/commit/مجوز هر پوشه در `UPSTREAM.md` همان پوشه است. ردیف‌های ۱۹–۲۱ در ۲۰۲۶-۱۲-۱۹ با لینک‌های مالک اضافه شدند؛ سه مورد «پیدا نشد» قبلی حالا نصب شده‌اند. تعداد واقعی مخزن‌ها با عدد برچسب کاتالوگ یکی نیست (Jeffallan ۷۱ مهارت دارد، K-Dense ۱۷۷).

### پیدا نشد یا نصب نشد

| مورد | وضعیت | دلیل |
|---|---|---|
| Commit messages (`/commit`, `/pr`) | **پیدا نشد** | نامزد `sunsided/commit-skills` سه مهارت دارد و با کاتالوگ یکی نیست |
| Explain a codebase، Write tests، Code review | **پیدا نشد** | در کاتالوگ زیر «From FreeAI» هستند (ساختهٔ خود FreeAI، نه مخزن GitHub) |
| Learning opportunities (2) | **نصب نشد** | [DrCatHicks/learning-opportunities](https://github.com/DrCatHicks/learning-opportunities) — مجوز CC-BY-4.0، غیر OSI |
| Unslop (1) | **نصب نشد** | [heydamir/unslop](https://github.com/heydamir/unslop) — مجوز CC BY 4.0، غیر OSI |

**مجوز Supabase و Vercel (بازبینی ۲۰۲۶-۱۲-۱۹):** هر دو MIT را در خود مخزن اعلام کرده‌اند و MIT مجوز OSI است، پس هر دو **نصب‌شده ماندند**. با این حال هیچ‌کدام فایل `LICENSE` جداگانه و متن کامل مجوز ندارند؛ GitHub API مجوز را تشخیص نمی‌دهد. Supabase در ۷ manifest (`"license": "MIT"`) و frontmatter یک `SKILL.md`، و Vercel در بخش `## License` فایل README فقط «MIT» نوشته است. جزئیات در [UPSTREAM](supabase/UPSTREAM.md) و [UPSTREAM](vercel/UPSTREAM.md).

⚠ **سه مهارت ناقص در Scientific skills:** `autoskill`، `hypogenic` و `neuropixels-analysis` `SKILL.md` ندارند، چون فایل‌شان نام کلید ابری داشت و طبق قاعده کپی نشد؛ فقط مراجع/اسکریپت‌هایشان هست.

⚠ **پیدا نشد:** Commit messages (`/commit`, `/pr`) هنوز منبع تأییدشده ندارد؛ «Explain a codebase / Write tests / Code review» ساخت خود FreeAI هستند نه مخزن GitHub.

⚠ **agentmemory به‌عنوان حافظهٔ زنده:** فقط متن مهارت‌ها کپی شد. سرور عامل (`npx -y @agentmemory/agentmemory@latest`،
پورت ۳۱۱۱) و MCP در این محیط راه‌اندازی نشدند چون Freebuff اتصال MCP/hook محلی ندارد.
حافظهٔ پایدارِ این پروژه همان `docs/` و `SESSION_HANDOFF.md` است.

⚠ **rea به‌عنوان ابزار اجرا:** فقط متن مهارت‌ها کپی شد. ابزار `rea-agents` یک MCP/CLI با
باینری‌های بومی و ~۱۸۶MB حجم است و در محیط ابری Freebuff قابل اتصال به ایجنت نیست.

## کدام مهارت برای کدام کار در MP

| کار | مهارت | چرا برای MP |
|---|---|---|
| افزودن/اصلاح انیمیشن در Studio (framer-motion) | `emil/skills/animate` | قاعدهٔ «اول بپرس آیا باید انیمیت شود»، توکن‌های easing، احترام به reduced-motion |
| نقد انیمیشن موجود در یک PR | `emil/skills/review-animations` | چک‌لیست کوتاه، خروجی قابل‌ثبت در evidence |
| جاروی کل کد برای انیمیشن‌های بد | `emil/skills/improve-animations` | مناسب برای آیتم T-08 در TODO |
| پرش چیدمان (CLS) | `emil/skills/fix-layout-shift` + `scripts/shifts.cjs` | اسکریپت محلی و بدون شبکه؛ هم‌راستا با گیت سرعت PWA |
| انتخاب کتابخانهٔ UI | `emil/skills/pick-ui-library` | نگهبان انسانیِ `G3 UI_LIBRARY_BUDGET` |
| دسترسی‌پذیری و لمس | `emil/skills/apple-design`، `gestures`، `mobile-native` | برای کلاینت Flutter و PWA |
| توکن سه‌لایه (primitive→semantic→component) | `uiux/design-system` | مرجع آیتم T-12 (style-dictionary → `theme.dart`) |
| انتقال برند به توکن | `uiux/brand` | اسکریپت‌های `.cjs` محلی برای sync برند→توکن |

## چطور استفاده شود (و چطور نشود)

درست:

```bash
# فقط خواندن — مهارت را مثل یک چک‌لیست باز کن و طبق آن کد بزن
sed -n '1,80p' docs/skills/emil/skills/review-animations/SKILL.md
```

نادرست:

- نصب اسکریپت‌های این پوشه در CI یا در `package.json` (هیچ‌کدام dependency محصول نیستند).
- فعال‌کردن plugin/marketplace یا ساختن `.claude/` — این مخزن runtime مهارت ندارد.
- اجرای هر اسکریپتی که کلید ابری می‌خواهد؛ عمداً حذف شده‌اند (پایین).

## آنچه عمداً حذف شد

| قلم | دلیل حذف |
|---|---|
| `emil/skills/write-swift` | Swift/iOS — موبایل MP با Flutter است |
| `emil/skills/animate-expo` | React Native — همان دلیل |
| `emil/skills/fix-layout-shift/Untitled` | فایل ناخواستهٔ ۴۶ بایتی در upstream، بدون محتوا |
| `uiux/design` | اسکریپت‌هایش (`logo/icon/cip`) به APIهای ابری Gemini/Atlas/MuAPI/UberLLM وصل می‌شوند و کلید می‌خواهند — خلاف قانون AGENTS.md |
| `uiux/ui-styling` (۵.۷MB)، `uiux/ui-ux-pro-max` (۳.۸MB) | دادهٔ جست‌وجوی سنگین (CSV/JSON فونت و آیکون)؛ ارزش آن از طریق CLI خودشان است، نه کپی در مخزن |
| `uiux/banner-design`، `uiux/slides` | خروجی بازاریابی/اسلاید؛ خارج از دامنهٔ MP |
| `.claude-plugin/`، `.claude/`، `.agents/`، `README*.md` چندزبانه | زیرساخت runtime و تبلیغات upstream، نه محتوا |

## به‌روزرسانی

```bash
# ۱) SHA جدید upstream را بگیر، ۲) فقط پوشه‌های فهرست‌شده را کپی کن، ۳) جدول بالا را با SHA تازه به‌روز کن
gh api repos/emilkowalski/skills/commits?per_page=1 -q '.[0].sha'
```

هر بار که این پوشه عوض می‌شود، `bash scripts/dev/sandbox/skills_inventory.sh` باید بدون خطا اجرا شود و شمارش‌های [evidence](../../evidence/2026-11-27-SKILLS/INVENTORY-OUTPUT.txt) باید بازتولید شوند.

## قواعد سلیقه — R-0…R-18 (از بستهٔ handoff، تأییدشده با کد این شاخه)

بستهٔ v1 یک فایل `SK-1/DESIGN.md` دارد که ۱۹ قاعدهٔ سلیقهٔ مالک را از حرف‌های خودش
استخراج کرده. قاعده‌ها طبق قانون پروژه بی‌نام نمی‌مانند؛ این جدول نشان می‌دهد کدام‌شان
**امروز در کد اجرا می‌شود** و کدام فقط توصیه است.

| ID | قاعده (خلاصه) | وضعیت در این شاخه |
|---|---|---|
| R-0 | کلاس جهانی، نه کلیشه | توصیه |
| R-1 | انیمیشن بدون علت حذف می‌شود | توصیه + بازبینی `review-animations` |
| R-2 | `ease-in` روی UI ممنوع | **اجرا**: `EASE` در `src/lib/motion.ts` و تست `motionRespect` |
| R-3 | مدت زیر ۳۰۰ms جز استثنای مستند | **اجرا**: `DURATION` در همان فایل (تست بازه را می‌سنجد) |
| R-4 | hover روی لمسی گیت می‌شود | توصیه (`gestures`) |
| R-5 | reduced-motion یعنی ملایم‌تر، نه صفر | **اجرا**: `buildPreset(true)` + تست |
| R-6 | هرگز از `scale(0)` شروع نکن | **اجرا**: پریست `press` فقط `0.97` |
| R-7 | فشردن دکمه بازخورد دارد | **اجرا**: `motionPreset.press` |
| R-8 | ویژگی ساخته‌شده ولی نصب‌نشده = وجود ندارد | **قانون دور** (بند ۸-الف MASTER-HANDOFF) |
| R-9 | `??` جای پنهان‌شدن باگ است | توصیه |
| R-10 | فهرست دست‌ساز از منبع حقیقت جدا نمی‌ماند | **اجرا**: `uiControlBudget.json` + تست ratchet |
| R-11 | لندینگ مستقل از خانه | توصیه |
| R-12 | Tailwind: `tsc`/`jsdom` کلاس نامعتبر را نمی‌گیرند | **اجرا**: تله ۱ در MASTER-HANDOFF §۸-الف |
| R-13 | `jsdom` انیمیشن را اجرا نمی‌کند | **اجرا**: تست‌ها روی پریست، نه روی حرکت واقعی |
| R-14 | اسکرین‌شات به‌تنهایی اثبات نیست | **اجرا**: baseline + `screens_diff.py` |
| R-15 | آیکون SVG، نه ایموجی | **اجرا**: `scripts/quality/slop_scan.py` (امروز شمارش = ۰) |
| R-16 | گیت را وقتی بشکن که حق با تو باشد | قانون دور |
| R-17 | سؤال را از مالک بپرس، نه از خودت | قانون دور (`OWNER-DECISIONS`) |
| R-18 | مخالفت، بعد سازش — نه سکوت | قانون دور |
