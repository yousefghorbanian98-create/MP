<div align="center">
  <img src="docs/MuscleParadise/assets/readme-hero.svg" alt="Muscle Paradise — سامانهٔ عملیات باشگاه" width="100%" />
  <h1>Muscle Paradise</h1>
  <p dir="rtl"><strong>سامانهٔ فارسی‌محور عملیات باشگاه — از تجربهٔ عضو تا کار روزانهٔ تیم</strong></p>
  <p dir="rtl">یک API دامنه، یک پنل وب برای کادر، یک اپ برای عضو؛ همه با یک قرارداد و یک پالت.</p>
  <p>
    <a href="https://github.com/yousefghorbanian98-create/MP/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/yousefghorbanian98-create/MP/actions/workflows/ci.yml/badge.svg?branch=main"></a>
    <a href="LICENSE"><img alt="License: Proprietary" src="https://img.shields.io/badge/License-Proprietary-D6B650?style=for-the-badge"></a>
  </p>
  <p>
    <img alt="Python 3.11+" src="https://img.shields.io/badge/Python-3.11%2B-3776AB?style=flat-square&logo=python&logoColor=white">
    <img alt="FastAPI" src="https://img.shields.io/badge/API-FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white">
    <img alt="Flutter" src="https://img.shields.io/badge/Client-Flutter-02569B?style=flat-square&logo=flutter&logoColor=white">
    <img alt="React and TypeScript" src="https://img.shields.io/badge/Studio-React%20%2B%20TypeScript-149ECA?style=flat-square&logo=react&logoColor=white">
    <img alt="Persian RTL" src="https://img.shields.io/badge/UI-Persian%20%7C%20RTL-10B981?style=flat-square">
  </p>
</div>

<p align="center" dir="rtl">
  <a href="#tour"><strong>۶۰ ثانیه تا شناخت</strong></a> ·
  <a href="#wiring"><strong>سیم‌کشی: از دکمه تا جدول</strong></a> ·
  <a href="#surfaces"><strong>فهرست کامل صفحه‌ها و کنترل‌ها</strong></a> ·
  <a href="#verify"><strong>خودت بسنج</strong></a> ·
  <a href="#maps"><strong>نقشهٔ نقشه‌ها</strong></a> ·
  <a href="#quickstart"><strong>شروع توسعه</strong></a> ·
  <a href="#glossary"><strong>واژه‌نامه</strong></a>
</p>

> 🚧 **وضعیت:** توسعه فعال است و این صفحه ادعای آمادگی انتشار ندارد. سبز بودن CI فقط همان اجرا را ثابت می‌کند؛ جایگزین QA دستگاه، سرویس‌های بیرونی، بازیابی پشتیبان یا تأیید انتشار نیست. `RELEASE = NO-GO` تا بستهٔ QA و فهرست تعامل‌ها بسته شود.
>
> 🧭 **baseline انتشار:** طبق [ADR-007](docs/MuscleParadise/adr/007-pwa-primary-release.md)، PWA مشترک React بر پایهٔ `mp-app/studio/` رابط اصلی انتشار اول است؛ Flutter/Android و Electron حفظ می‌شوند. این تصمیم به‌تنهایی پیاده‌سازی، parity یا انتشار را ثابت نمی‌کند. [ADR-006](docs/MuscleParadise/adr/006-shared-react-pwa.md) جهت را ثبت می‌کند و [تحلیل شواهد](docs/MuscleParadise/architecture/analysis-2026-11-23.md) فاصله‌ها را.
>
> 🔒 **مجوز:** مخزن عمومی است، نرم‌افزار اختصاصی؛ مشاهدهٔ کد مجوز استفاده، کپی یا بازتوزیع نمی‌دهد. [LICENSE](LICENSE).

<a id="tour"></a>
## 🎯 ۶۰ ثانیه تا شناخت

این مخزن یک محصول است، نه مجموعه‌ای از نمونه‌کد. سه لایه دارد و هر لایه یک مصرف‌کننده:

<table>
<tr>
<td width="50%" valign="top" dir="rtl">

### برای عضو
اپ عضو (Flutter + مسیر PWA) مسیر تمرین، تغذیه، حضور، کیف پول و ارتباط با مربی را می‌دهد. دادهٔ نمایشی گمراه‌کننده ندارد؛ هر صفحه یا دادهٔ واقعی دارد یا صریح می‌گوید ندارد.

</td>
<td width="50%" valign="top" dir="rtl">

### برای کادر باشگاه
استودیو (React + TypeScript) هجده صفحه دارد (عملیاتی، عضو و عمومی): داشبورد، اعضا، برنامه، تغذیه، ارزیابی، کلاس و ظرفیت، حضور، چت، تاریخچه، مالی، هزینه، فروشگاه، تحلیل، مرکز کنترل، حساب عضو، تنظیمات، ورود و صفحهٔ عمومی (`/welcome`). کنترل‌هایش بومی‌اند (`src/lib/antdShim.tsx`) و کتابخانهٔ UI خارجی در باندل نیست. نقش‌ها در UI و در سرور جدا بررسی می‌شوند.

</td>
</tr>
<tr>
<td valign="top" dir="rtl">

### برای مهندس
یک API نسخه‌دار (FastAPI) با قرارداد ماشین‌خوان: هر عملیات، نگهبان و نقش‌هایش در `routes.json` است. منطق در ماژول‌های دامنه و داده در مدل‌های SQLAlchemy؛ مهاجرت‌ها نسخه‌دار.

</td>
<td valign="top" dir="rtl">

### برای بازبین
هر ادعا یک دروازه دارد: تست، میوتیشن نام‌دار، و سند شاهد. عددها از کد ساخته می‌شوند، نه از حافظه. جای شک، [فهرست دروازه‌ها](docs/MuscleParadise/GATES-INDEX.md) است.

</td>
</tr>
</table>

<a id="architecture"></a>
## 🗺️ نقشهٔ سامانه

<div align="center">
  <a href="docs/MuscleParadise/architecture/system-integrated-flow-v1-2026-11-23.svg">
    <img src="docs/MuscleParadise/architecture/system-integrated-flow-v1-2026-11-23.svg" alt="فلوچارت یکپارچه: نقش‌ها، اپ‌ها، صفحه‌ها، API، سرویس‌ها و داده" width="100%">
  </a>
</div>

<p align="center" dir="rtl"><sub>خط پیوسته یعنی اتصال قابل‌ردیابی در کد؛ خط‌چین کهربایی یعنی هدف یا تصمیم باز. برای نسخهٔ لایه‌به‌لایه و راهنمای خواندن،
<a href="docs/MuscleParadise/architecture/wiring-layers-2026-11-30.svg">سیم‌کشی لایه‌ها</a> و
<a href="docs/MuscleParadise/KNOWLEDGE-MAP.fa.md">نقشهٔ دانش</a> را ببینید.</sub></p>

| لایه | جایش در مخزن | چه چیزی را تعیین می‌کند |
|---|---|---|
| رابط کاربری | `mp-app/studio/src`, `mp-app/client/lib` | صفحه‌ها، کنترل‌ها، حالت‌های بارگذاری/خطا، نقش‌های قابل‌دیدن |
| قرارداد | `mp-app/backend/api/routes.json` | مسیر، متد، نگهبان، نقش‌های مجاز هر عملیات |
| دامنه | `mp-app/backend/modules/*` | قاعده‌های کسب‌وکار: ظرفیت، پرداخت، عضویت، ارزیابی |
| داده | `mp-app/backend/db/models`, `db/migrations` | جدول‌ها و تاریخ نسخه‌هایشان |

<a id="wiring"></a>
## 🔌 سیم‌کشی: از یک دکمه تا یک جدول

این نمونه واقعی است؛ هر پله قابل کلیک و قابل اجراست. کاربر در صفحهٔ اعضا تایپ می‌کند:

```text
۱. Members.tsx  →  <MemberTable>                  [mp-app/studio/src/pages/Members.tsx](mp-app/studio/src/pages/Members.tsx#L1-L18)
۲. MemberTable  →  fetchMembersSummary(q)          [mp-app/studio/src/components/MemberTable.tsx](mp-app/studio/src/components/MemberTable.tsx#L30-L34)
۳. api.ts       →  GET /admin/members-summary?q=   [mp-app/studio/src/lib/api.ts](mp-app/studio/src/lib/api.ts#L174-L193)
۴. قرارداد      →  guard: permission · نقش‌ها      [routes.json](mp-app/backend/api/routes.json)
۵. روتر         →  modules/admin/router.py         [router.py](mp-app/backend/modules/admin/router.py#L112)
۶. سرویس        →  modules/admin/analytics.py      [analytics.py](mp-app/backend/modules/admin/analytics.py#L295)
۷. داده         →  جدول members                     [db/models/membership.py](mp-app/backend/db/models/membership.py)
۸. تست‌ها       →  استودیو + یکپارچهٔ بک‌اند        [tests](mp-app/studio/tests) · [integration](mp-app/backend/tests/integration/test_m45_admin_attendance.py)
```

سه قاعدهٔ ثابت که در همین مسیر دیده می‌شوند:

1. **پنهان‌کردن دکمه امنیت نیست.** نقش در UI (`roleNav.ts`) و در سرور (`rbac.py`) جدا بررسی می‌شود.
2. **سرور منبع نتیجه است.** جست‌وجو در سرور انجام می‌شود؛ فیلتر مرورگری عضوی را که در صفحهٔ اول نیست پیدا نمی‌کند.
3. **هر پله تست دارد.** اگر یکی نباشد، در بخش ۹ نقشهٔ دانش به‌عنوان شکاف ثبت می‌شود.

<a id="surfaces"></a>
## 📋 فهرست کامل صفحه‌ها، کنترل‌ها و اتصال‌ها

این جدول با `python3 scripts/knowledge_map.py` از کد ساخته می‌شود و گیت `G55` کهنگی‌اش را می‌گیرد؛ دستی ویرایش نمی‌شود.

<!-- BEGIN:WIRING-TABLE (generated by scripts/knowledge_map.py) -->

| صفحهٔ استودیو | نقش‌ها | کنترل | endpoint | تست | جزئیات |
|---|---|---|---|---|---|
| Analytics | ۴ | ۲ | ۲ | ۰ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-analytics) |
| Assessment | ۵ | ۸ | ۵ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-assessment) |
| Chat | ۶ | ۸ | ۴ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-chat) |
| CheckIn | ۶ | ۶ | ۲ | ۲ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-checkin) |
| Classes | ۵ | ۳ | ۴ | ۲ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-classes) |
| ControlCenter | ۰ | ۱۰ | ۱۴ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-controlcenter) |
| Dashboard | ۶ | ۶ | ۵ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-dashboard) |
| Expenses | ۳ | ۱۱ | ۴ | ۳ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-expenses) |
| Finance | ۳ | ۲۴ | ۱۳ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-finance) |
| History | ۵ | ۶ | ۱ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-history) |
| Landing | ۰ | ۰ | ۰ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-landing) |
| Login | ۰ | ۳ | ۰ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-login) |
| MemberAccount | ۰ | ۴ | ۱ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-memberaccount) |
| Members | ۵ | ۱۷ | ۵ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-members) |
| Nutrition | ۵ | ۱۱ | ۴ | ۲ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-nutrition) |
| Programs | ۵ | ۱۱ | ۶ | ۲ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-programs) |
| Settings | ۲ | ۱۵ | ۱۱ | ۲ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-settings) |
| Shop | ۶ | ۴۱ | ۰ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-studio-page-shop) |

| ویژگی کلاینت | endpoint | تست | جزئیات |
|---|---|---|---|
| assessment14 | ۳ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-assessment14) |
| auth | ۱ | ۰ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-auth) |
| bodycomp | ۱ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-bodycomp) |
| chat | ۴ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-chat) |
| checkin | ۵ | ۳ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-checkin) |
| classes | ۰ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-classes) |
| feedback | ۱ | ۲ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-feedback) |
| home | ۰ | ۲ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-home) |
| intake | ۵ | ۰ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-intake) |
| notifications | ۰ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-notifications) |
| nutrition | ۰ | ۲ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-nutrition) |
| profile | ۵ | ۲ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-profile) |
| progress | ۱ | ۰ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-progress) |
| shell | ۰ | ۰ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-shell) |
| shop | ۳ | ۲ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-shop) |
| today | ۰ | ۴ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-today) |
| wallet | ۱ | ۱ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-wallet) |
| core | ۱۹ | ۰ | [نقشه](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md#surf-client-feature-core) |

<sub>ساخته‌شده از کد: ۱۷۶ عملیات API · ۶۵ جدول · ۵۷ دروازه. بازتولید: `python3 scripts/knowledge_map.py` · گیت کهنگی: G55.</sub>

<!-- END:WIRING-TABLE -->

هر ردیف به بخش خودش در [نقشهٔ دانش مهندسی](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md) وصل است: نقش‌های مجاز و دلیلشان، کنترل‌های واقعی، endpointها با نگهبان، و تست‌هایی که آن سطح را import می‌کنند.

<a id="verify"></a>
## ✅ خودت بسنج (۶۰ ثانیه)

هیچ عددی در این صفحه از حافظه نمی‌آید. این‌ها را در ریشهٔ مخزن اجرا کن:

```bash
python3 scripts/knowledge_map.py --check        # نقشهٔ دانش با کد می‌خواند؟ (G55)
python3 scripts/interaction_map.py --check      # هر endpoint مصرف‌شده در قرارداد هست؟
python3 scripts/docs_gate.py                    # همهٔ اسناد، لینک‌ها، بلوک‌های Mermaid
python3 scripts/quality/contrast_audit.py       # کنتراست WCAG پالت واقعی
python3 scripts/gen_flutter_theme.py --check    # توکن‌های فلاتر از JSON ساخته شده‌اند؟
python3 scripts/quality/prove_mutations.py      # هر دروازه با میوتیشن قرمز می‌شود؟
cd mp-app/studio && npx vitest run              # تست‌های رابط
cd mp-app/backend && ../..//.venv/bin/python -m pytest -q   # تست‌های API
```

| اگر … | این را ببین |
|---|---|
| دنبال «این دکمه چه می‌کند» هستی | [نقشهٔ دانش — بخش ۳ و ۴](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md) |
| می‌خواهی بدانی چه چیزی هنوز آزموده نشده | [نقشهٔ دانش — بخش ۹](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md) و [فاصله تا انتشار](docs/MuscleParadise/RELEASE-READINESS.md) |
| شک داری یک دروازه واقعاً کار می‌کند | `scripts/quality/prove_mutations.py` و [فهرست دروازه‌ها](docs/MuscleParadise/GATES-INDEX.md) |
| دنبال تصمیم‌ها و دلیل‌ها هستی | [ADR](docs/MuscleParadise/adr/README.md) · [تصمیم‌های قطعی](docs/MuscleParadise/PROJECT-TRUTH.md) |

<a id="maps"></a>
## 📚 نقشهٔ نقشه‌ها

| سؤال تو | سند |
|---|---|
| کل دانش مهندسی در یک صفحه (هر دکمه، هر مسیر، هر جدول) | [نقشهٔ دانش مهندسی](docs/MuscleParadise/KNOWLEDGE-MAP.fa.md) |
| راهنمای جامع فارسی از صفر تا عملیات | [PROJECT_GUIDE](docs/MuscleParadise/PROJECT_GUIDE.fa.md) · [فصل‌ها](docs/MuscleParadise/project-guide/README.md) |
| معماری، لایه‌ها و مرزها | [Architecture Atlas](docs/MuscleParadise/architecture/README.md) · [لایه‌ها و مرحله‌ها](docs/MuscleParadise/ARCHITECTURE-LAYERS-AND-STAGES.md) |
| قرارداد API و کاتالوگ مسیرها | [routes.json](mp-app/backend/api/routes.json) · [کاتالوگ](docs/MuscleParadise/architecture/session-decisions-2026-11-23/API-ROUTE-CATALOG.md) |
| فهرست دروازه‌ها و میوتیشن‌ها | [GATES-INDEX](docs/MuscleParadise/GATES-INDEX.md) |
| کنترل‌های UI از کجا می‌آیند (Q11) | [UI-CONTROLS-Q11](docs/MuscleParadise/UI-CONTROLS-Q11.md) |
| وضعیت کار، تصمیم‌ها و صف فعال | [PROJECT-TRUTH](docs/MuscleParadise/PROJECT-TRUTH.md) |
| فاصله تا انتشار و هزینهٔ هر بند | [RELEASE-READINESS](docs/MuscleParadise/RELEASE-READINESS.md) · [PROJECT-TRUTH](docs/MuscleParadise/PROJECT-TRUTH.md) |
| استقرار و عملیات | [DEPLOYMENT](docs/MuscleParadise/DEPLOYMENT.md) · [OPS-RUNBOOK](docs/MuscleParadise/OPS-RUNBOOK.md) |
| حریم خصوصی و نگهداری داده | [DATA-RETENTION](docs/MuscleParadise/DATA-RETENTION.md) · [ADR-008](docs/MuscleParadise/adr/008-phone-change-challenge-retention.md) |
| دستور کار نشست بعد | [SESSION_HANDOFF](docs/MuscleParadise/SESSION_HANDOFF.md) · [منبع حقیقت](docs/MuscleParadise/PROJECT-TRUTH.md) |
| راهنمای مخزن و قواعد کار | [AGENTS.md](AGENTS.md) · [نقشهٔ مستندات](docs/README.md) |

<a id="quality"></a>
## 🧪 کیفیت: دروازه، نه قول

قاعدهٔ این مخزن: هر دروازه باید بتواند **قرمز شود**. چهار نمونه از چیزهایی که خودکار گرفته می‌شوند:

| دروازه | چه چیزی را می‌گیرد | اثبات |
|---|---|---|
| `G55 KNOWLEDGE_MAP_CURRENT` | نقشهٔ دانش کهنه شود (کد عوض شود، سند نه) | میوتیشن M121 |
| `G54 RAW_PALETTE_RATCHET` | زیادشدن رنگ خام در UI (پالت دوتکه شود) | M119 |
| `G53 VISUAL_BASELINE_PINNED` | سرریز افقی و baseline بصری کهنه | M117، M120 |
| `G50 CONTENT_SECURITY_POLICY` | ضعیف‌شدن CSP در وب و Electron | M114 |

فهرست کامل: [GATES-INDEX](docs/MuscleParadise/GATES-INDEX.md). اجرای همهٔ میوتیشن‌ها: `python3 scripts/quality/prove_mutations.py`.

**باندل استودیو (build ۲۰۲۶-۱۲-۲۲، `npm run build` = 0، نسخهٔ ۱٫۱٫۰):** `vendor-charts` ۳۹۶٫۶۳ KB (gzip ۱۰۸٫۸۲) · `vendor-react` ۱۴۲٫۴۲ KB (۴۵٫۶۱) · `vendor-motion` ۱۱۴٫۳۸ KB (۳۷٫۷۶) · `vendor-dates` ۸۱٫۸۷ KB (۲۸٫۴۳) · `index` ۱۰۳٫۹۳ KB (۳۲٫۰۶) · `css` ۶۲٫۲۰ KB (۱۲٫۵۵). جمع گزیپ JS+CSS: **۳۶۴٫۴۴ / ۳۸۰ KB** طبق `scripts/quality/bundle_budget.py` (گیت G57، گام CI پس از build)؛ chunk `vendor-antd` حذف شده و antd از باندل خارج است. `robots.txt` هم در `public/` اضافه شد.

<a id="quickstart"></a>
## 🚀 شروع توسعه

### پیش‌نیازها
- Python **3.11+** · Node.js **22** · Flutter SDK مطابق نسخهٔ pin‌شدهٔ CI

### ۱. API
```bash
cd mp-app/backend
python3.11 -m venv .venv && source .venv/bin/activate
pip install -e ".[dev]"
MP_ENVIRONMENT=development uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### ۲. استودیو
```bash
cd mp-app/studio
npm ci && npm test
MP_API_TARGET=http://127.0.0.1:8000 npm run dev -- --host 0.0.0.0
```

### ۳. کلاینت
```bash
cd mp-app/client
flutter pub get && flutter test
flutter run --dart-define=MP_API=http://10.0.2.2:8000/api/v1
```

### ۴. همه‌چیز با هم، با دادهٔ نمونه
```bash
bash scripts/dev/sandbox/run_ui.sh      # migrate + seed + API + Studio
python3 scripts/dev/sandbox/shoot_screens.py   # عکس‌های baseline بصری
```

<a id="glossary"></a>
## 📖 واژه‌نامه

| واژه | معنی در این مخزن |
|---|---|
| **استودیو** | پنل وب React برای کادر؛ مسیرهای `/staff/*` و `/member/*` |
| **کلاینت** | اپ Flutter عضو (Android/Web) |
| **قرارداد** | `routes.json`؛ مسیر، متد، نگهبان و نقش‌های هر عملیات |
| **نگهبان (guard)** | شرطی که سرور با آن درخواست را رد می‌کند (`permission`، `grant:*`) |
| **سطح (surface)** | یک صفحهٔ استودیو یا یک ویژگی کلاینت که کنترل و endpoint دارد |
| **دروازه (gate)** | تستی که باید بتواند قرمز شود؛ بی آن، ادعا نیست |
| **میوتیشن** | خراب‌کردن عمدی کد برای اثبات اینکه دروازه واقعاً می‌گیرد |
| **baseline پین‌شده** | پروفایل ثابت عکس‌گیری (عرض/DPR/زبان) تا مقایسه معنا داشته باشد |
| **پالت تک‌منبع** | `mp-app/shared/design-tokens.json`؛ تنها جای رنگ، فاصله و حرکت |
| **NO-GO** | وضعیت انتشار: تا بستن QA و فهرست تعامل‌ها، انتشار ادعا نمی‌شود |

<a id="license"></a>
## 📄 مجوز و قدردانی

Muscle Paradise نرم‌افزار اختصاصی است؛ [LICENSE](LICENSE) و [NOTICE-THIRD-PARTY.md](NOTICE-THIRD-PARTY.md).

ساختار این صفحه از دو پروژهٔ متن‌باز الگو گرفته است — ایده، نه کد:
[repowise](https://github.com/repowise-dev/repowise) برای «نقشهٔ دانشِ قابل‌پیداکردن و ادعاهای برچسب‌دار»
و [diagram-design](https://github.com/cathrynlavery/diagram-design) برای «دیاگرام تمیز با پالت خودِ محصول، بدون سایه و بدون شلوغی».
هر دو MIT/AGPL مستقل‌اند و هیچ کدی از آن‌ها در این مخزن نیست.

<details>
  <summary><strong>English overview</strong></summary>
  <br />
  Muscle Paradise is a Persian-first gym operations platform: a versioned FastAPI backend, a React + TypeScript staff/member Studio (the primary first-release client per ADR-007) with native UI controls (`src/lib/antdShim.tsx`, no external UI framework in the bundle), and a Flutter member client that is preserved alongside it. Everything a newcomer needs is reachable from this page: the
  <a href="docs/MuscleParadise/KNOWLEDGE-MAP.fa.md">engineering knowledge map</a> is generated from the code (every Studio page, member route, Flutter feature, API operation, database table and quality gate) and verified by gate G55, so it cannot silently drift. Release readiness is <strong>NO-GO</strong>; see <a href="docs/MuscleParadise/RELEASE-READINESS.md">RELEASE-READINESS</a> and <a href="LICENSE">LICENSE</a>.
</details>
