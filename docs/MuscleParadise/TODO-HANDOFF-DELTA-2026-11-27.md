# TODO دقیقِ دلتای دو بستهٔ MP-HANDOFF — ۲۰۲۶-۱۱-۲۷

> **این صفحه چه می‌کند:** هر چیزی که دو بستهٔ `MP-HANDOFF.zip` (شاخهٔ `handoff-v1` و شاخهٔ `arena/c1fb460b-chat2db`) به پروژه **اضافه می‌کنند** را به یک TODO قابل‌اجرا تبدیل می‌کند، با حکم «قابل انتقال به این شاخه / نیازمند تصمیم / غیرقابل‌انتقال» برای هر قلم.
>
> **وضعیت:** فقط تحلیل. هیچ آیتم اجرایی این صفحه هنوز اجرا نشده است. `RELEASE` = **NO-GO**.
> **شاهد خام:** [PACK-DIFF](../../evidence/2026-11-27-SKILLS/PACK-DIFF.md) · [LEDGER-AUDIT](../../evidence/2026-11-27-SKILLS/LEDGER-AUDIT.md) · [INVENTORY](../../evidence/2026-11-27-SKILLS/INVENTORY-OUTPUT.txt)
> **بازبینی مهارت‌ها:** [THIRD-PARTY-SKILLS-REVIEW-2026-11-27](THIRD-PARTY-SKILLS-REVIEW-2026-11-27.md)

## ۰) خلاصهٔ اجرایی در چهار خط

1. دو بسته **یکی نیستند**: v1 = ۵۴ فایل / ۱٬۰۳۲٬۱۶۳ بایت با ریشهٔ `mp-inv-redo/HANDOFF`، v2 = ۱۹ فایل / ۵۵٬۹۷۷ بایت با ریشهٔ `HANDOFF`. **v2 زیرمجموعهٔ اکید v1 است**: هیچ فایلی فقط در v2 نیست.
2. از ۶۷ ردیفِ دفتر وضعیت v1، تنها **۱۸ ردیف (A)** در این شاخه قابل اجراست؛ ۳۵ ردیف (C) به فایل‌ها/تبار دیگری اشاره می‌کند که اینجا وجود ندارند، ۱۱ ردیف (B) تصمیم مالک می‌خواهد، ۳ ردیف (D) سند/فرایند است.
3. بسته در سه جا **عددِ نادرست** دارد (جدول وضعیت، شمارش گیت‌ها، ادعای merge) و ۷ آیتم را بدون شاهد تازه از UNVERIFIED به DONE برده است. هیچ‌کدام از این‌ها مانع استفاده از محتوای فنی نیست، ولی دفتر وضعیت بسته را **نمی‌توان** به‌عنوان TODO بی‌بازبینی پذیرفت.
4. پیشنهاد: اجرای **موج ۰ (سنجش)** همین حالا ممکن است و صفر ریسک دارد؛ موج‌های ۱ و ۲ به تصمیم `D-1…D-4` گره خورده‌اند.

## ۱) روش: قابلیت انتقال با پروب سنجیده شد، نه با حدس

```bash
# آیا فایلی که بسته هدف گرفته در این شاخه هست؟
cd mp-app/studio
for f in src/audit/AuditMuscleMap.tsx src/pages/Members.tsx src/components/PhoneChangeDialog.tsx \
         electron/main.cjs tokens.html showcase.html; do
  printf '%-40s %s\n' "$f" "$([ -e "$f" ] && echo PRESENT || echo absent)"; done
```

خروجی کامل در [INVENTORY](../../evidence/2026-11-27-SKILLS/INVENTORY-OUTPUT.txt) بخش ۳. نتیجهٔ یک‌خطی: `AuditMuscleMap`، `MuscleMap`، `OtpInput`، `audit.html`، `showcase.html`، `tokens.html`، `backstop.json`، `stylelint.config.js` **وجود ندارند**؛ `Members.tsx`، `PhoneChangeDialog.tsx`، `electron/main.cjs`، `Dashboard.tsx`، `visual-concepts.html` وجود دارند.

علاوه بر آن، پنج commit که بسته ادعا می‌کند در تاریخچهٔ MP هست، **نیست**:

```bash
cd /home/user/MP && for c in b8f3785 557937f 0d0b62b 8875164 32b8c4f; do
  printf '%-10s ' $c; git cat-file -t $c 2>/dev/null || echo absent; done
# b8f3785 absent · 557937f absent · 0d0b62b absent · 8875164 absent · 32b8c4f absent
```

`b8f3785` همان «merge دو تبار» است که BUILD-STATE به آن شاهد می‌دهد؛ در این مخزن وجود ندارد. پس هر آیتمی که به «بعد از merge» وابسته است، در این شاخه پیش‌نیاز ندارد.

## ۲) ماتریس انتقال — تمام ۶۷ ردیف دفتر وضعیت v1

کلاس‌ها: **A** = در این شاخه قابل اجرا (با تطبیق مسیر) · **B** = نیازمند تصمیم مالک · **C** = غیرقابل‌انتقال (فایل/تبار دیگر) · **D** = سند/فرایند (ادغام در مستند موجود).

<!-- rows=67 A=18 B=11 C=35 D=3 -->
| ID | وضعیت در بسته | اقدام بعدیِ بسته | کلاس | حکم برای این شاخه |
|---|---|---|---|---|
| `B-1` | 🔴 BLOCKED | **مالک باید merge کند** — `MERGE-SCRIPT.sh` | **C** | محیط: push در این sandbox مجاز شد و شد؛ خودِ بلاکر دیگر وجود ندارد |
| `L-1` | 🔴 BLOCKED | `bash docs/mp-inv-redo/MERGE-SCRIPT.sh` | **C** | `:556/0d0b/` در MP نیست؛ تبار دوم orphaned است (MASTER-HANDOFF، F-6) |
| `P0-1` | TODO | `hint: \`G ${i+1}\`` را از `AuditMuscleMap.tsx:64` حذف کن | **C** | `AuditMuscleMap.tsx` در این شاخه نیست (probe: absent) |
| `P0-2` | TODO | `MuscleMap.tsx:258` → `toLocaleString("fa-IR")` | **C** | `MuscleMap.tsx` نیست |
| `P0-3` | TODO | کامنت «عمداً» کنار `fontVariantNumeric` در `OtpInput.tsx:172` | **C** | `OtpInput.tsx` نیست؛ `fontVariantNumeric` = ۰ مورد |
| `P0-4` | TODO | عکس نهایی بگیر، بعد `audit.html` + `src/audit/` را حذف کن | **C** | `audit.html`/`src/audit/` نیست |
| `P1-1` | TODO | CSP در `electron/main.cjs` با `onHeadersReceived` | **A** | `electron/main.cjs` هست → T-04 |
| `P1-2` | TODO | `vitest-axe` + `color2k` — **اول بشمار، بعد fix کن** | **A** | `axe-core`/`vitest-axe` نیست → T-01 (اندازه‌گیری قبل از سقف) |
| `P1-3` | TODO | `normalizeFa` به `src/lib/` منتقل کن | **C** | `normalizeFa` = ۰ مورد در این شاخه |
| `P1-4` | TODO | `style-dictionary` → `theme.dart` خودکار | **B** | تصمیم D-3 |
| `P2-1` | TODO | `MuscleMap` را در `Members.tsx` بگذار | **C** | وابسته به `MuscleMap` |
| `P2-2` | TODO | `OtpInput` در `PhoneChangeDialog` | **C** | `OtpInput` نیست؛ `PhoneChangeDialog` هست → بازطراحی، نه پورت |
| `P2-3` | TODO | `rollup-plugin-visualizer` | **A** | → T-10 |
| `P2-4` | TODO | `@tailwindcss/container-queries` | **B** | DEFER؛ نیاز اثبات‌نشده |
| `P2-5` | TODO | اعداد فارسی در ۱۴ از ۶۷ فایل | **A** | در این شاخه `toLocaleString("fa-IR")` = ۳۵ مورد → باید از نو سنجیده شود (T-23) |
| `P3-1..12` | TODO | ۱۲ فیچر تعاملی — `OWNER_DECISION` | **B** | ۱۲ فیچر تعاملی — تصمیم D-5 |
| `P4` | TODO | مسدود یا نیاز به تصمیم | **C** | عنوان مبهم، بدون فایل هدف |
| `P5` | 📄 UNVERIFIED | — | **D** | سند «نصب نکن» → ادغام در OWNER-DECISIONS |
| `P6-1` | TODO | اسکرین‌شات بعد از P0-1 و P0-2 | **C** | وابسته به P0 که در این شاخه نیست؛ اسکرین‌شات ما در `scripts/dev/sandbox/` هست |
| `P6-2` | TODO | پرامپت Flutter با پالت درست بازنویسی | **C** | مربوط به پرامپت Flutter تبار B |
| `P6-3` | TODO | `muscle-map/README.md` بعد از P0 | **C** | `muscle-map/README.md` وجود ندارد |
| `P6-4` | TODO | اسکریپت گزارش خودکار دروازه‌ها | **A** | ما `scripts/dev/sandbox/status.sh` داریم → T-17 ادغام گزارش خودکار |
| `P7-1` | 📄 UNVERIFIED | — | **C** | `dembrandt` نصب نیست و اجرا نشده |
| `P7-2` | 📄 UNVERIFIED | — | **C** | `tokens.html` در این شاخه نیست (probe: absent) |
| `P7-3` | 📄 UNVERIFIED | — | **C** | همان دلیل |
| `P7-4` | TODO | `npx backstop init` روی `tokens.html` | **B** | BackstopJS یا اسکریپت CDP خودمان؟ → D-4 |
| `P7-5` | 📄 UNVERIFIED | — | **B** | `NOTES.md` ۲۸۲ خطی همراه بسته نیست |
| `P7-6` | TODO | `primaryDark` روی کارت ۴٫۸۲ — قانون یا تغییر | **A** | کنتراست توکن‌ها باید در پالت خودمان سنجیده شود → T-18 |
| `P7-7` | TODO | `border` شفاف → `borderSolid` | **A** | اگر توکن `border` آلفادار داریم → T-19 (سنجش اول) |
| `P7-8` | TODO | `tokens.html` به baseline تبدیل | **B** | وابسته به baseline بصری → D-4 |
| `P8-1` | 📄 UNVERIFIED | — | **C** | `showcase.html` نیست |
| `P8-2` | 📄 UNVERIFIED | — | **C** | `BUILD-LOG.md` و ۵ باگ تبار B |
| `P8-3` | TODO | ۴ درس را به `NOTES.md` «تله‌ها» اضافه کن | **D** | ۴ درس → ادغام در TRAPS محلی (T-15) |
| `P8-4` | TODO | انتقال `showcase.html` به MP Studio؟ | **B** | انتقال showcase → D-5 |
| `P8-5` | TODO | سه کامپوننت نوا را به React پورت کن | **B** | پورت سه کامپوننت نوا → D-5 |
| `G50` | TODO | دروازهٔ بعدی | **B** | شمارهٔ گیت فقط با نام مالک؛ اولین شمارهٔ آزاد طبق GATES-INDEX = G50 |
| `M114` | TODO | mutation بعدی | **B** | شمارهٔ میوتیشن فقط با نام مالک؛ سقف فعلی M113 |
| `L6-2` | 🟡 ۳/۷۰ | ۶۷ FAIL محصول مانده (۳ مثبت کاذب) | **A** | اسکن رنگ inline (۲۴ مورد hex در tsx) → T-02؛ sloplint خودش → D-4 |
| `L6-2` | 📄 UNVERIFIED | — | **A** | اسکن رنگ inline (۲۴ مورد hex در tsx) → T-02؛ sloplint خودش → D-4 |
| `L6-3` | TODO | ۲۱ رنگ inline → توکن | **A** | ۱۲ ایموجی در ۹ فایل tsx → T-06 |
| `DB-1` | ✅ DONE | — | **C** | شاهد تبار B (`DecisionBox` در این شاخه نیست) |
| `DB-2` | ✅ DONE | — | **C** | همان |
| `A11Y-1` | 📄 UNVERIFIED | — | **C** | `VolumePanel`/`role=meter` در این شاخه نیست |
| `CRASH-1` | 📄 UNVERIFIED | — | **A** | الگوی ErrorBoundary قابل پورت است و در این شاخه ۰ مورد → T-05 |
| `HEAD-1` | 📄 UNVERIFIED | — | **A** | پرش سطح عنوان باید با تست خودمان سنجیده شود → T-20 |
| `FE-0` | TODO | **لندینگ** — منتظر `landing-audience` | **C** | لندینگ تبار B |
| `FE-1` | TODO | ۸۶ `glass-card` → ۵ سطح | **A** | `glass-card` در این شاخه ۳۷ فایل → سنجش سطوح ظرف (T-24) |
| `Q11-1` | 🔴 OWNER | تصمیم مالک | **A** | `tests/uiLibraryGate.test.ts` کامنت را strip نمی‌کند → T-22 (GAP، نه ضعیف‌کردن گیت) |
| `DB-3` | ✅ DONE | — | **C** | همان |
| `DB-4` | ✅ DONE | — | **C** | `/welcome` و لندینگ تبار B |
| `VC-1` | ✅ DONE | — | **C** | سه تم، تبار B |
| `MB-1` | ✅ DONE | — | **C** | حذف audit، تبار B |
| `CMDP-1` | 📄 UNVERIFIED | — | **C** | CommandPalette در این شاخه نیست |
| `HB-1` | 📄 UNVERIFIED | — | **C** | HairlineBarbell در این شاخه نیست |
| `PRC-1` | 🔴 OPEN | مالک جواب دهد | **B** | قیمت — سؤال باز مالک → D-6 |
| `MUSCLE-1` | ⏸ BACKLOG | `VolumePanel` | **C** | `MuscleMap` نیست |
| `OTP-1` | ⏸ BACKLOG | بررسی | **C** | `OtpInput` نیست |
| `SK-1` | ✅ DONE | — | **D** | ۲۱ مهارت → نصب شد در `docs/skills/`؛ ۱۹ قاعدهٔ DESIGN.md → T-25 ادغام |
| `DR-1` | 📄 UNVERIFIED | — | **C** | `designRules.test.ts` تبار B |
| `LN-1` | ✅ DONE | — | **C** | merge دو تبار تبار B |
| `AX-1` | ✅ DONE | — | **A** | axe و شمارش h3/h2 → T-01 + T-20 |
| `CRASH-2` | ✅ DONE | — | **A** | ۳ باگ صفحهٔ سفید → همان الگوی T-05 |
| `METER-1` | ✅ DONE | — | **C** | وابسته به VolumePanel |
| `L6-1` | ✅ DONE | — | **A** | sloplint (۷۰ FAIL) خودش نصب نشد؛ اما قاعده قابل‌سنجش است → T-02 |
| `F1-1` | ❓ **UNKNOWN** | اجرای seed | **C** | `mp.db` خالی، شاهد تبار B |
| `BRK-1` | ⏸ BACKLOG | بررسی‌شده، اجرا نشده | **C** | `breakinggood` بیرونی، نصب‌نشده |
| `RSP-1` | 🔴 OPEN | — | **A** | `getJson<T>` در این شاخه ۵۲ مورد (نه ۷۰) → T-21 |

## ۳) TODO اجرایی برای این شاخه — `T-01…T-25`

قاعده‌ها برای همه: هر آیتم (۱) قبل از تغییر، **عدد** را می‌سنجد و در evidence ثبت می‌کند؛ (۲) بعد از تغییر، اثبات می‌دهد رفتار عوض شده (`assert text != before` برای میوتیشن)؛ (۳) هیچ گیتی را ضعیف نمی‌کند؛ (۴) اگر سقف/آستانه لازم دارد، آستانه را **مالک** تعیین می‌کند.

### ۳.۱ فهرست

| ID | از بسته | اقدام دقیق | فایل هدف در این شاخه | پذیرش (چطور اثبات شود) | پیش‌نیاز |
|---|---|---|---|---|---|
| **T-01** | `P1-2`, `AX-1` | افزودن `axe-core` + `vitest-axe` به devDependencies و نوشتن یک تست «شمارش» که فقط نقض‌ها را می‌شمارد؛ **بدون آستانه** | `mp-app/studio/tests/a11yAxe.inventory.test.tsx` (جدید) | خروجی عددی در `evidence/<date>/AXE-BASELINE.md` + همهٔ ۸۹ فایل تست سبز | — |
| **T-02** | `L6-1`, `L6-2` | اسکریپت `scripts/quality/slop_scan.py` که چهار چیز را می‌شمارد: رنگ hex درون `tsx`، ایموجی به‌جای آیکون، `<select>/<input>` خام، `key` تکراری | `scripts/quality/slop_scan.py` (جدید) | اجرا روی `mp-app/studio/src` و ثبت چهار عدد (امروز: ۲۴ hex · ۱۲ ایموجی در ۹ فایل) | — |
| **T-03** | `P1-1` | طراحی و سپس اعمال CSP: `onHeadersReceived` در Electron + هدر در `nginx.conf` + تست حضور هدر | `mp-app/studio/electron/main.cjs`, `mp-app/studio/nginx.conf` | تست جدید + `curl -I` روی preview هدر را نشان دهد | تصمیم `D-1` برای گیت (اجرا نه) |
| **T-04** | `CRASH-1`, `CRASH-2` | `ErrorBoundary` در سطح ریشهٔ Studio + تستِ «خطای فرزند ⇒ UI جایگزین، نه صفحهٔ سفید» | `mp-app/studio/src/components/ErrorBoundary.tsx` (جدید), `src/App.tsx` | تست منفی: با پرتاب خطا، `screen` متن جایگزین را ببیند. امروز `ErrorBoundary` = **۰ مورد** | — |
| **T-05** | `L6-3` | جایگزینی ۱۲ ایموجی با آیکون SVG/antd (۹ فایل) | `src/components/Sidebar.tsx`، `src/pages/{Finance,Members,Nutrition}.tsx`، `src/components/{AdaptiveNutritionPanel,MemberCheckin}.tsx`، `src/App.tsx` | `slop_scan` شمارش ایموجی = ۰ + اسکرین‌شات قبل/بعد | T-02 |
| **T-06** | `HEAD-1` | سنجش پرش سطح عنوان (h1→h3) با تست؛ سپس اصلاح سلسله‌مراتب | `mp-app/studio/tests/a11y.test.tsx` گسترش | عدد پرش‌ها قبل/بعد + تست قفل | — |
| **T-07** | `FE-1` | سنجش «۳۷ فایل با `glass-card`» و تعریف پنج سطح ظرف | `src/styles/index.css` + مستند کوتاه | جدول سطح‌ها + تست بصری | تصمیم مالک برای تغییر ظاهر |
| **T-08** | `Q11-1` | رفع GAP گیت Q11: قبل از regex، کامنت و رشته‌ها strip شوند | `mp-app/studio/tests/uiLibraryGate.test.ts` | تست تازه: کنترل داخل کامنت شمرده نشود؛ تست فعلی بدون تغییر PASS بماند | ثبت GAP در `GATES-INDEX` |
| **T-09** | `RSP-1` | سنجش ادعای تایپ `getJson<T>` در ۵۲ نقطهٔ این شاخه؛ مستندسازی که generic کجا واقعاً parse می‌کند | `src/lib/api.ts` و مصرف‌کننده‌ها | یادداشت با عدد ۵۲ و فهرست ریسک | — |
| **T-10** | `P2-5` | سنجش ارقام فارسی: ۳۵ نقطهٔ `toLocaleString("fa-IR")` + متغیرهای عددی خام | `src/**` | عدد قبل/بعد در evidence | — |
| **T-11** | `P2-3` | `rollup-plugin-visualizer` (dev-only) و ثبت اندازهٔ باندل در evidence | `vite.config.ts` | خروجی `stats.html` + عدد KB در evidence، مرتبط با `G3` | — |
| **T-12** | `P7-6` | سنجش کنتراست همهٔ توکن‌های متن/پس‌زمینه در پالت خودمان | `src/styles/index.css`, `tailwind.config.js` | جدول کنتراست با نسبت‌ها؛ هر مورد < 4.5:1 → لیست اصلاح | — |
| **T-13** | `P7-7` | اگر توکن `border` آلفادار داریم، جایگزین `borderSolid` در جاهایی که کنتراست لازم است | `tailwind.config.js` | شمارش قبل/بعد + اسکرین‌شات | T-12 |
| **T-14** | `P6-4` | ادغام گزارش خودکار گیت‌ها در `status.sh` موجود (نه اسکریپت موازی) | `scripts/dev/sandbox/status.sh` | یک اجرا، همهٔ اعداد از جمله گیت‌ها و میوتیشن‌ها | — |
| **T-15** | `P8-3` | ادغام تله‌های قابل‌اعمال در `MASTER-HANDOFF.md` (نه کپی کل TRAPS): Tailwind class ساخته‌نشده، `IntersectionObserver` در اسکرین‌شات full-page، لینک `main/…` که فردا ۴۰۴ می‌شود | `docs/MuscleParadise/MASTER-HANDOFF.md` | بخش تازه + لینک به منبع | — |
| **T-16** | `LOOP`, `ANTI-WASTE` | دو قانون فرایندی: «دو چرخهٔ متوالی فقط-سند مجاز نیست» و «FETCH-ALL-BEFORE-ANY-CLAIM» (بررسی `remote.origin.fetch` قبل از ادعای همگامی) | `AGENTS.md` + `MASTER-HANDOFF.md` | متن قانون + یک نمونهٔ اجرا در evidence | — |
| **T-17** | `SK-1` | ادغام ۱۹ قاعدهٔ `DESIGN.md` (تبار B) به‌صورت چک‌لیست کوتاه کنار مهارت‌های نصب‌شده | `docs/skills/README.md` | فهرست قواعد با شماره | — |
| **T-18** | `TOOLS.md` | افزودن `stylelint` برای CSS (فقط `src/styles` و `visual-concepts.css`) | `mp-app/studio/.stylelintrc.json` + CI step | اجرا روی درخت فعلی: عدد خطاها قبل از فعال‌سازی | D-1 اگر گیت شود |
| **T-19** | `GATES-REFERENCE L1-3` | افزودن `import/no-cycle` به eslint و اندازه‌گیری چرخه‌های موجود | `mp-app/studio/eslint.config.mjs` | عدد چرخه‌ها قبل + لیست فایل‌های درگیر | — |
| **T-20** | `P7-4`, `P7-8` | baseline بصری: استفاده از `scripts/dev/sandbox/shoot_screens.py` + پوشهٔ baseline + diff درصدی | `scripts/dev/sandbox/`, `evidence/<date>/baseline/` | دو اجرا: بدون تغییر = ۰٪ diff؛ با تغییر عمدی = diff دیده شود | `D-4` (BackstopJS یا CDP؟) |
| **T-21** | `L3-4` | گیت reduced-motion: تستی که ثابت کند هر انیمیشن از `src/lib/motion.ts` عبور می‌کند | `mp-app/studio/tests/motionGate.test.ts` | تست با نمونهٔ منفی (انیمیشن خارج از helper) شکست بخورد | `D-1` |
| **T-22** | `GATES-REFERENCE L3-1` | تبدیل T-01 به گیت با آستانهٔ مصوب | `CI` | آستانه از مالک، سپس قفل | `D-1` |
| **T-23** | `P1-4` | `style-dictionary` → تولید `theme.dart` از توکن‌ها | `mp-app/client/`, `scripts/` | خروجی تولیدشده + diff نسبت به فایل دستی | `D-3` |
| **T-24** | `L6-1` | نصب `sloplint` از `nutlope/hallmark` (MIT) — یا رد آن | `scripts/quality/` | تصمیم + pin SHA در صورت پذیرش | `D-4` |
| **T-25** | `P2-4` | `@tailwindcss/container-queries` — فعلاً DEFER | — | — | `D-5` |

### ۳.۲ شش آیتمی که ارزش واقعی بسته در آن‌هاست

**T-04 (ErrorBoundary)** — تنها موردی که یک کلاس باگ واقعی را می‌بندد. در این شاخه `grep -rl ErrorBoundary mp-app/studio/src` **صفر** نتیجه دارد؛ یعنی هر استثنای رندر، کل SPA را سفید می‌کند. بستهٔ v1 یک پیاده‌سازی مرجع ۵٬۶۲۴ بایتی در `08-SESSION-2026-12-02/code/components/ErrorBoundary.tsx` دارد (به‌همراه تست ۳٬۴۷۹ بایتی). این تنها فایلی از پوشهٔ `code/` است که به درخت این شاخه می‌خورد.

**T-01 → T-22 (axe)** — تست a11y فعلی ما دست‌ساز است (`tests/a11y.test.tsx` خودش می‌گوید چه چیزهایی را می‌گیرد). axe-core استاندارد صنعتی است و بسته در `REAL-PROBLEM-FOUND.md` نشان می‌دهد همان ابزار، ۳۱ فایل با h3 بدون h2 را پیدا کرده که تست دست‌ساز ندیده بود. ترتیب درست: اول شمارش، بعد اصلاح، بعد آستانه.

**T-03 (CSP)** — در این شاخه **هیچ** هدر `Content-Security-Policy` نیست (`nginx.conf`، `index.html`، `electron/*.cjs` هر سه صفر). برای یک PWA+Electron با دادهٔ سلامت، این تنها شکاف امنیتیِ بی‌تصمیم در فهرست است؛ ولی CSP برای antd (style درون‌خطی) و framer-motion نیاز به `style-src 'unsafe-inline'` یا nonce دارد — بنابراین «سخت‌ترین و کم‌ریسک‌ترین» نسخه باید اول طراحی و در staging آزموده شود (`STAGING_REQUIRED` در خود بسته هم همین را می‌گوید).

**T-08 (Q11)** — بسته ادعا می‌کند گیت `uiLibraryGate` متن کامنت را هم می‌شمارد. در این شاخه هم همین است: `countHandmade()` فایل را خام می‌خواند و هر `<select` داخل کامنت را هم می‌شمارد. این «ضعف‌کردن گیت» نیست، رفع یک GAP است (تست باید دقیق‌تر شود، نه سهل‌گیرتر).

**T-02 + T-05 (اسلپ)** — عدد دقیق امروز: ۲۴ رنگ hex درون `tsx` و ۱۲ ایموجی در ۹ فایل. عدد بسته «۷۰ FAIL» و «۱۲ emoji» است؛ عدد ایموجی **می‌خواند**، عدد ۷۰ به نسخهٔ sloplint و دامنهٔ اسکن گره خورده و در این شاخه بازتولید نشده است.

**T-20 (baseline بصری)** — بسته این را با BackstopJS می‌خواست و نیمه‌کاره رها کرد (`P7-4` TODO، `P7-8` وابسته). ما همین حالا `shoot_screens.py` + `cdp.py` + ۱۹ اسکرین‌شات داریم؛ افزودن BackstopJS یک وابستگی سنگین جدید برای کاری است که ابزار موجود انجام می‌دهد. پیشنهاد: baseline با ابزار خودمان (تصمیم `D-4`).

## ۴) تصمیم‌هایی که فقط مالک می‌تواند بگیرد

| # | سؤال | چرا نمی‌توانم خودم تصمیم بگیرم | پیش‌فرض تا پاسخ |
|---|---|---|---|
| **D-1** | آیا T-01 (axe)، T-18 (stylelint) و T-21 (reduced-motion) به **گیت** تبدیل شوند؟ اگر بله، شماره‌ها از `GATES-INDEX` — اولین آزاد `G50` است | قانون: «گیت تازه فقط وقتی مالک نامش را ببرد» | فقط سنجش؛ هیچ گیت تازه‌ای اضافه نمی‌شود |
| **D-2** | میوتیشن برای T-03 و T-04 نام‌گذاری شود؟ (سقف فعلی `M113`؛ بسته `M114` را رزرو کرده) | شمارهٔ میوتیشن باید نام‌گذاری شود، نه حدس | تا نام‌گذاری، تغییرات با تست معمولی اثبات می‌شوند |
| **D-3** | `style-dictionary` → `theme.dart`؟ (T-23) | تولید کد برای کلاینت Flutter، تغییر زنجیرهٔ ساخت | DEFER |
| **D-4** | baseline بصری با CDP خودمان یا BackstopJS؟ و `sloplint` نصب شود؟ (T-20, T-24) | وابستگی سنگین/شخص ثالث، هزینهٔ نگهداری | ✅ اجرا شد: CDP + پروفایل پین‌شده؛ sloplint نه (جایگزین: `slop_scan.py`) — [SCREENS-PROFILE](../../evidence/2026-11-27-LOOP/SCREENS-PROFILE.md) |
| **D-5** | ۱۲ فیچر تعاملی (`P3-1..12`) و `container-queries` (`P2-4`) در دامنه‌اند؟ | تغییر دامنهٔ محصول | خارج از دامنه |
| **D-6** | منبع طراحی خارجی (پالت `Eminem.zip` در شاخهٔ `main` چت۲دی‌بی، `PRC-1` قیمت) پذیرفته می‌شود؟ | مالکیت برند | هیچ تغییری در پالت |

## ۵) نقص‌های خودِ بسته — با شاهد بازتولیدپذیر

| # | نقص | شاهد | اثر بر اجرا |
|---|---|---|---|
| **X-1** | شمارش وضعیت‌ها با جدول نمی‌خواند: ادعا `TODO 30 · BLOCKED 5 · جمع 66`، واقعیت `TODO 31 · BLOCKED 2 · 67 ردیف` | [LEDGER-AUDIT §۱](../../evidence/2026-11-27-SKILLS/LEDGER-AUDIT.md) | نمی‌توان «چقدر مانده» را از بسته گرفت |
| **X-2** | در v2 عدد داخل همان بلوک هم غلط است: `DONE: 8 (… = 7)` و `TODO 26` در حالی که جدول ۲۸ TODO و ۷ DONE دارد | همان | نسخهٔ دوم **بدتر** از اولی است |
| **X-3** | ۷ آیتم بین v1 و v2 از `UNVERIFIED` به `DONE` رفتند **بدون تغییر شاهد** (P5, P7-1, P7-2, P7-3, P7-5, P8-1, P8-2) | [LEDGER-AUDIT §۳](../../evidence/2026-11-27-SKILLS/LEDGER-AUDIT.md) | «DONE» های v2 ارزش شاهد ندارند |
| **X-4** | تیتر `GATES-REFERENCE` می‌گوید «۱۸ گیت» ولی v1 بیست‌ویک عنوان `### L` دارد؛ v2 همان ۱۸ را نگه داشته و سه گیت `L6-1…L6-3` را **حذف** کرده | [PACK-DIFF §۵](../../evidence/2026-11-27-SKILLS/PACK-DIFF.md) | لایهٔ ۶ (اسلپ/رنگ/آیکون) در v2 نیست |
| **X-5** | شناسهٔ تکراری: دو ردیف با ID `L6-2` (ردیف ۳۷ و ۳۸) | [LEDGER-AUDIT §۲](../../evidence/2026-11-27-SKILLS/LEDGER-AUDIT.md) | ارجاع به `L6-2` دوپهلو است |
| **X-6** | ارجاع به ابزاری که در بسته نیست: `script/todo-status.sh` و `docs/mp-inv-redo/MERGE-SCRIPT.sh` | [LEDGER-AUDIT §۴](../../evidence/2026-11-27-SKILLS/LEDGER-AUDIT.md) | دستور «خودت بسنج» قابل اجرا نیست |
| **X-7** | ادعای merge: `b8f3785` (v1) و `8875164` (v2) در تاریخچهٔ MP نیستند | `git cat-file -t` → absent برای هر پنج SHA | هر آیتم «بعد از merge» در این شاخه بی‌پیش‌نیاز است |
| **X-8** | دو عدد مختلف برای یک سنجش: `AX-1` می‌گوید ۳۱ فایل h3-بدون-h2، `HEAD-1` می‌گوید ۲۹ | دفتر وضعیت v1، ردیف‌های ۶۰ و ۴۴ | اندازه‌گیری باید در این شاخه تکرار شود (T-06) |
| **X-9** | اعداد بدون شاهد commit: `۵۹۸ تست`، `۱۲/۶۷ فایل`، `۸۶ glass-card` | مقایسه با این شاخه: ۵۶۰ PASS/۱۵ skip در CI، ۳۷ فایل `glass-card`، ۸۹ فایل تست | هر عدد باید از نو خوانده شود |
| **X-10** | تاریخ‌ها در آینده: بسته `2026-12-02` و `2026-12-03`؛ v2 در `2026-12-05` منتشر شده | `unzip -l` | گاهشمار بسته با گاهشمار این مخزن یکی نیست |

این‌ها **مانع استفادهٔ فنی** نیستند: متن گیت‌ها، تله‌ها و شواهد ارزش خواندن دارند. مانع این است که دفتر وضعیت بسته به‌عنوان «TODO تأییدشده» پذیرفته شود.

## ۶) ترتیب اجرا (موج‌ها) و معیار خروج

| موج | آیتم‌ها | ریسک | معیار خروج |
|---|---|---|---|
| **۰ — سنجش** | T-01, T-02, T-06, T-09, T-10, T-12, T-19 | صفر (هیچ رفتار محصولی عوض نمی‌شود) | یک فایل evidence با اعداد قبل، همهٔ تست‌های موجود سبز، CI سبز |
| **۱ — اصلاح کوچک** | T-04, T-05, T-08, T-14, T-15, T-16 | کم | تست منفی برای T-04 و T-08؛ diff قابل‌مشاهده برای T-05 |
| **۲ — امنیت/کیفیت** | T-03, T-11, T-13, T-18, T-20, T-21 | متوسط | CSP در staging سنجیده شود؛ baseline دو بار اجرا شود |
| **۳ — تصمیم‌محور** | T-07, T-17, T-22, T-23, T-24, T-25 | — | فقط پس از `D-1…D-6` |

قاعدهٔ توقف: هر موج که CI را قرمز کند، برمی‌گردد؛ هیچ موجی «نیمه‌سبز» تحویل نمی‌شود.

## ۷) چه چیزی از بسته **گرفته نمی‌شود** (و چرا)

| قلم | دلیل |
|---|---|
| کل درخت `mp-inv-redo/HANDOFF/` (۵۴ فایل) | یک سیستم عملیاتی موازی با `AGENTS.md` + `MASTER-HANDOFF.md` می‌سازد؛ دو منبع حقیقت = همان چیزی که پروژه از آن رنج برده |
| `code/App.tsx`, `Sidebar.tsx`, `VolumePanel.tsx`, `ScheduleTimeline.tsx`, `AttendanceChart.tsx`, `pages/Dashboard.tsx` | برای درخت تبار B نوشته شده‌اند؛ پورت کورکورانه، رگرسیون است. تنها `ErrorBoundary.tsx` ارزش پورت دارد (T-04) |
| ۱۴ فایل evidence تبار B (`DB-*`, `LN-1`, `VC-1`, `MB-1`, `METER-1`, `SK-1`, `F1-1`) | شاهد برای کدی است که در این شاخه نیست؛ در `evidence/2026-11-27-SKILLS/PACK-DIFF.md` فهرست شده تا روزی که لازم شد پیدا شود |
| دو تصویر PNG درشت (۶۳۹KB + ۲۵۵KB) | حجم بی‌فایده برای مخزن؛ در زیپ مرجع می‌مانند |
| `run-gates.sh` با `STUDIO=/tmp/mp` | مسیر مرده؛ معادلش در CI و `run_ui.sh` ما هست |
| `Eminem.zip` و توکن‌های «نوا» | منبع طراحی تبار B، تصمیم `D-6` |

## ۸) بازتولید کل این تحلیل

```bash
# ۱) هر دو بسته
git clone --depth 1 --filter=blob:none --sparse -b handoff-v1  https://github.com/yousefghorbanian98-create/Chat2DB.git /tmp/hv1
git clone --depth 1 --filter=blob:none --sparse -b arena/c1fb460b-chat2db https://github.com/yousefghorbanian98-create/Chat2DB.git /tmp/c2db
git -C /tmp/hv1  sparse-checkout set docs && git -C /tmp/c2db sparse-checkout set docs
unzip -q -o /tmp/hv1/docs/MP-HANDOFF.zip  -d /tmp/z1
unzip -q -o /tmp/c2db/docs/MP-HANDOFF.zip -d /tmp/z2

# ۲) اعداد همین مخزن
bash scripts/dev/sandbox/skills_inventory.sh

# ۳) مقایسهٔ دو زیپ
diff <(cd /tmp/z1/mp-inv-redo/HANDOFF && find . -type f | sort) <(cd /tmp/z2/HANDOFF && find . -type f | sort)
```

## ۹) قدم بعدی پیشنهادی

موج ۰ را اجرا کنم (T-01، T-02، T-06، T-09، T-10، T-12، T-19): هیچ‌کدام رفتار محصول را عوض نمی‌کند، همه عدد تولید می‌کنند و پایهٔ تصمیم `D-1` می‌شوند. بعد از آن، موج ۱ با T-04 (ErrorBoundary) که تنها باگ کلاس‌سفید-صفحه در این شاخه را می‌بندد.

## ۱۰) وضعیت اجرا — دور ۲۰۲۶-۱۱-۲۷ (بعد از نوشتن این TODO)

گزارش کامل با عدد قبل/بعد: [evidence/2026-11-27-LOOP/LOOP-LOG.md](../../evidence/2026-11-27-LOOP/LOOP-LOG.md)

| ID | وضعیت | چه چیزی واقعاً انجام شد |
|---|---|---|
| T-01 | ✅ DONE | `axe-core` نصب شد؛ سنجهٔ ratchet با «تستِ تست» (DOM خراب ⇒ ۳ نقض) |
| T-02 | ✅ DONE | `scripts/quality/slop_scan.py` (۵ کلاس، کامنت‌آگاه، نمونه‌ها خارج) |
| T-03 | ✅ DONE | `electron/csp.cjs` + nginx + ۵ تست؛ برابری دو سطح با میوتیشن اثبات شد؛ **باقی‌مانده هم بسته شد:** `location = /sw.js` با `Cache-Control: no-store` (و CSP تکرارشده، چون `add_header` در nginx ارثی نیست) + ۲ تست تازه (حذف no-store ⇒ تست قرمز) |
| T-04 | ✅ DONE | `ErrorBoundary` در ریشه + ۵ تست + تست اتصال در `main.tsx` |
| T-05 | ✅ DONE | ۱۲ ایموجی و ۳ کاراکتر آیکون ⇒ SVG؛ شمارش فعلی ۰ |
| T-06 | ✅ DONE | پرش `h2→h4` در Members رفع شد؛ شمارش ۰ |
| T-07 | ⛔ BLOCKED | ظاهر محصول؛ نیاز به `D-6` |
| T-08 | ✅ DONE | گیت Q11 کامنت‌آگاه شد، بودجهٔ ratchet دست‌نخورده |
| T-09 | 📄 MEASURED | ۵۲ نقطهٔ `getJson<T>`؛ `as T` بدون اعتبارسنجی ([AUDITS](../../evidence/2026-11-27-LOOP/AUDITS.md)) |
| T-10 | 📄 MEASURED | ۳۵ نقطهٔ نمایش فارسی، ۰ نقطهٔ نرمال‌سازی ورودی |
| T-11 | ⛔ WONTFIX | `vite build` خودش اندازهٔ chunkها را می‌دهد؛ وابستگی تازه لازم نیست |
| T-12 | ✅ DONE | `borderStrong` + کنتراست ۰ شکست از ۱۵ |
| T-13 | ✅ DONE | مرز کنترل ≥۳:۱ (۳٫۳۱ / ۳٫۲۲)؛ مرز تزئینی «بدون الزام» مستند شد |
| T-14 | ✅ DONE | گزارش کیفیت داخل `status.sh` |
| T-15 | ✅ DONE | §۸-الف در MASTER-HANDOFF |
| T-16 | ✅ DONE | سه قانون فرایندی (§۸ بندهای ۷–۹) |
| T-17 | ✅ DONE | جدول ۱۹ قاعده در `docs/skills/README.md` |
| T-18 | ⛔ BLOCKED | گیت/وابستگی تازه ⇒ `D-1` |
| T-19 | 📄 MEASURED | صفر چرخهٔ import ⇒ افزودن وابستگی توجیه ندارد |
| T-20 | ✅ DONE | پروفایل پین‌شده (`profile.json`) + baseline تازه + اثبات تکرارپذیری: ۱۳/۱۷ عکس بیت‌به‌بیت یکسان، کف نویز ≈۰٫۳۵٪ ([SCREENS-PROFILE](../../evidence/2026-11-27-LOOP/SCREENS-PROFILE.md)) |
| T-21 | ✅ DONE (تست) | `tests/motionRespect.test.ts` (۴ تست)؛ گیت رسمی ⇒ `D-1` |
| T-22 | ⛔ BLOCKED | آستانهٔ گیت ⇒ `D-1` |
| T-23 | ✅ DONE | `D-3` اجرا شد: تولید کد فلاتر از توکن‌ها + گیت کهنگی در CI |
| T-24 | ⛔ WONTFIX (پیشنهاد) | `D-4` گفت «sloplint نه»؛ جایگزین محلی (`slop_scan.py`) همان ۵ کلاس را می‌سنجد — نصب ابزار شخص ثالث چیزی اضافه نمی‌کند |
| T-25 | ⏸ DEFER | `D-5` |

**دستاورد جانبی (باگ واقعی):** `ScheduleTimeline` با پاسخ غیرآرایه کل SPA را می‌انداخت
(`undefined.toLocaleString`). رفع + تست + اثبات میوتیشن `ST-1`.

**تصمیم‌های باز:** `D-1` (گیت‌های تازه)، `D-2` (شمارهٔ میوتیشن)، `D-3` (تولید `theme.dart`)،
`D-4` (baseline بصری / sloplint)، `D-5` (دامنهٔ فیچر)، `D-6` (پالت و ظاهر).

## ۱۱) دو بدهیِ سنجیده‌شده — نه رها، نه «پاک‌شده با عدد»

هر دو عدد از `scripts/quality/slop_scan.py` می‌آید (منبع یکتا)، نه از فهرست دستی.

### ۱۱-۱) استایل درون‌خطی: ۸ ⇒ **۷**، و از این پس دو دسته

`style={{ … }}` دو جور است و یکی‌کردنشان عدد را بی‌معنا می‌کرد:

| دسته | تعداد امروز | مثال | حکم |
| --- | --- | --- | --- |
| **داده‌محور** (مقدار در زمان اجرا) | ۷ | `style={{ width: `${r.score}%` }}` · `linear-gradient(… hsl(${hue} …))` · `calc(${a} - ${b})` | بدون کلاس ممکن نیست (Tailwind رشتهٔ دینامیک نمی‌سازد) ⇒ **پذیرفته** |
| **ثابت** (انتخاب از میان چند مقدار معلوم) | ۰ | `style={{ right: f.enabled ? 4 : 34 }}` | باید کلاس باشد ⇒ **رفع شد** (`right-1` / `right-[34px]`) |

`slop_scan` حالا این تفکیک را چاپ می‌کند و `--self-test` آن را با ۶ نمونه قفل می‌کند.
توزیع فعلی: `MemberTable 1 · ReadinessPanel 3 · VolumePanel 2 · Members 1` — همه نمودار/آواتار.

### ۱۱-۲) کنترل خام HTML: ۲۲ در ۱۲ فایل — **WONTFIX با دلیل مکتوب**

`tests/uiControlBudget.json` سقف را نگه می‌دارد (نمی‌تواند رشد کند). هر ۲۲ مورد
`<input>`/`<textarea>` بومی است و **دلیل انتخابش a11y است، نه تنبلی**:

| گروه | تعداد | چرا بومی | جایگزین antd چه می‌شکند |
| --- | --- | --- | --- |
| OTP / تلفن (`inputMode`, `autoComplete="one-time-code"`, `maxLength`, `dir="ltr"`) | ۴ | پرکردن خودکار کد یک‌بارمصرف روی موبایل فقط با ورودی بومی مطمئن است | `Input` لایهٔ خودش را می‌گذارد؛ `one-time-code` و `dir` باید دوباره سیم‌کشی شوند |
| عددی (`inputMode="numeric"`) | ۱۰ | صفحه‌کلید عددی + جلوگیری از ورود غیررقم در سطح مرورگر | `InputNumber` رفتار RTL و جداکننده را عوض می‌کند |
| جست‌وجو (TopBar, ExerciseLibrary, FoodLibrary) | ۳ | استایل `glass` و `aria-label` دستی؛ دکمهٔ پاک‌کردن خودمان | `Input.Search` چارچوب و ارتفاع خودش را می‌آورد |
| متن/چندخطی (Chat, Nutrition) | ۵ | `textarea` برای شکستن خط و ارسال با Enter رفتار بومی دارد | `Input.TextArea` وزن و رفتار کلید را عوض می‌کند |

**تصمیم:** تبدیل به کامپوننت antd یک **تغییر ظاهر محصول** است (همان دستهٔ `D-6`)،
پس با `D-1`/`D-6` بازِ مالک گره می‌خورد؛ تا آن روز، عدد ۲۲ *بدهیِ پذیرفته‌شده با
سقف* است، نه «کارِ انجام‌نشده». اگر مالک بخواهد، موجِ بعدی همین ۲۲ مورد است و
باید با اسکرین‌شات قبل/بعد و تست کیبورد همراه باشد.

## ۱۲) گیتلکس در این دور: یک finding واقعی، یک استثنای دقیق، یک لرزش

**۱) finding واقعی بود.** تست تازهٔ `scheduleTimelineContract.test.tsx` یک رشتهٔ
شبه‌توکن در `localStorage.setItem` داشت و `secret-scan` آن را `generic-api-key`
دید (annotation: خط ۲۶، مقدار سانسور). رفتار درست: **رشته حذف شد** (تست به توکن
نیاز نداشت) — گیت ضعیف نشد و قاعده/مسیر/allowlist عمومی اضافه نشد.

**۲) ولی حذفِ رشته finding را نمی‌بندد.** اسکن بازهٔ `baseline..HEAD` را داوری
می‌کند؛ کامیتِ حاوی رشته همچنان در بازه است. پس یک fingerprint دقیق
(`<40-hex>:<path>:<rule>:<line>`) به `.gitleaksignore` اضافه شد — همان الگویی که
`CI-CVE-02` و `G45` تجویز می‌کنند. شمارش: ۵۰۱ ⇒ ۵۰۲ خط، بدون تکرار.

**۳) یک step بی‌پیام قرمز شد — و علتش «بی‌دلیل» نبود.** `scripts/test_retired_signing_scan.py`
در یک اجرا شکست و در اجرای بعدی با همان ورودی‌ها سبز شد. لاگ در این محیط قابل
دانلود نیست (هم لاگ run و هم artifact با EOF برمی‌گردند؛ فقط annotation کار می‌کند).
دو کار انجام شد:

- **قابل‌مشاهده:** `AssertionError`/`RuntimeError` حالا `::error::` هم منتشر می‌کند
  (بدون هیچ مقدار رمزی) — دفعهٔ بعد دلیل در check-run دیده می‌شود، نه در لاگ گم‌شده.
- **قابل‌تکرار:** متن fixture هر اجرا با `secrets.token_hex(32)` ساخته می‌شود و
  اسکریپت، finding را با **نام قاعده** مقایسه می‌کرد (`…:generic-api-key:2`). حالا
  مقایسه با «کجا» است `(commit, path, line)` و fingerprint از خودِ گزارش گرفته
  می‌شود. ادعا همان است (دقیقاً دو finding روی همان دو خط، و استثنای دقیق فقط یکی
  را خاموش می‌کند)، ولی به نامِ قاعده گره نمی‌خورد.

**۴) اسکن درخت، ۴۸۵ یافته گزارش می‌دهد — عمداً غیرمسدودکننده.** یافتهٔ درخت کامیت
ندارد و fingerprint نمی‌گیرد؛ اگر قرمز کند راه خاموش‌کردنی ندارد. منشأ عدد بررسی شد:
پروکسی محلی روی همان ۱٬۹۹۵ فایلِ ردیابی‌شده، ۵۳۲ خط «کلید-شکل» پیدا می‌کند که
**۵۱۶ تایش در `docs/MuscleParadise/audit/evidence/*.json`** است (خروجی bandit/semgrep
و fingerprintهای REA) و `docs/skills/` در آن سهم صفر دارد؛ یعنی عدد از بستهٔ تازه
نیامده. تصمیم: همین‌طور بماند (گزارش + artifact)، بازبینی انسانی — نه استثنا.

## ۱۳) دور ۲۶-ب — دو بدهیِ سنجیده رفع شد، یک لرزش ریشه‌یابی شد

گزارش کامل با اعداد: [evidence/2026-11-27-LOOP/FLAKE-HUNT.md](../../evidence/2026-11-27-LOOP/FLAKE-HUNT.md)

| ID | قبل | بعد | شاهد |
| --- | --- | --- | --- |
| `T-09` مرزِ پاسخ | ۲۲ endpoint فهرست‌دار با `as T[]` | `getJsonArray` برای **همهٔ** آن‌ها؛ ۰ مورد `getJson<…[]>` | `tests/responseShape.test.ts` (۹ تست، شامل گیت منبع) |
| `T-10` رقم فارسی | فقط صفحهٔ ورود | نرمال‌سازی در ۱۲ نقطه (پرداخت، مالی، اتورگولیشن، تغذیه، دفتر، جست‌وجو) | `tests/digits.test.ts` + تست رفتاری دفتر |
| لرزش تست | یک شکستِ بی‌نام، تکرارنشدنی | اندازه‌گیری شد: ۴ تست به‌طور عادی ۵٫۴–۵٫۷ ثانیه؛ سقف‌ها ۵s/۱s بود | `testTimeout 20s` + `asyncUtilTimeout 3s` |

**آنچه در `T-09` عمداً انجام نشد:** اعتبارسنجی فیلد‌به‌فیلد ۵۲ پاسخ. آن کار به یک
کتابخانهٔ schema و نوشتن دستیِ ۵۲ شکل نیاز دارد؛ ادعایش در تست هم نوشته شده تا
«انجام‌شده» پنداشته نشود.

**آنچه در `T-10` عمداً انجام نشد:** حذف حرف از ورودی‌هایی که قبلاً حذف نمی‌کردند؛
نگاشت رقم تغییرِ رفتار است، حذفِ حرف تغییرِ اعتبارسنجی. تستِ «شناسهٔ غیرعددی» و
پیام «عدد مثبت» دست‌نخورده ماند.

## ۱۴) تصمیم‌های مالک (۲۰۲۶-۱۲-۰۵) و کاری که هر کدام باز کرد

| تصمیم | پاسخ مالک | اثر |
| --- | --- | --- |
| `D-1` گیت تازه | **هر چهار گیت** | G50–G53 اجرا شد؛ هر کدام میوتیشن نام‌دار دارد ([GATES-50-53](../../evidence/2026-11-27-LOOP/GATES-50-53.md)) |
| `D-2` میوتیشن | **ادامه از ۱۱۴** | M114 (CSP) · M115 (ratchet دسترس‌پذیری) · M116 (کاهش حرکت) · M117 (baseline بصری) · M118 (رانش پالت) · M119 (سقف رنگ خام) · M120 (سرریز موبایل) — ۱۰ مورد در `prove_mutations.py` |
| `D-3` تم فلاتر | **بله، تولید از توکن‌ها** | ✅ اجرا شد: `scripts/gen_flutter_theme.py` + `design_tokens.g.dart` + گیت `--check` در CI + ۴ تست Dart ([FLUTTER-TOKENS](../../evidence/2026-11-27-LOOP/FLUTTER-TOKENS.md)) |
| `D-5` دامنه | **داخل دامنه** | ✅ برنامهٔ کار نوشته شد: ۱۲ قابلیت + کوئری کانتینر، ۳۳ میکرو-لوپ، ترتیب اجرا، اثر روی هر ۶ دروازه — [WORKPLAN-D5](WORKPLAN-D5-INTERACTIVE-2026-11-27.md) |
| `D-6` ظاهر | **پالت بیرونی پذیرفته شد** | ✅ اجرا شد: پالت بنفشِ بستهٔ `Eminem.zip` روی ۱۵ توکن، کنتراست ۰ شکست از ۱۵، پنج کپیِ رنگ به توکن وصل شد، G54 (سقف رنگ خام) اضافه شد، ۱۷ عکسِ baseline از نو. جزئیات: [PALETTE](../../evidence/2026-11-27-LOOP/PALETTE.md) |

### ۱۴-۱) چیزی که تغییر پالت رو کرد (و ارزشش از پالت بیشتر بود)

- **پنج عکسِ موبایلِ baseline خالی بودند** و کسی ندیده بود، چون G53 فقط وجود فایل را
  می‌سنجید. علت: نوار ناوبری اعضا (۱۱ آیتم، `flex` بدون `flex-wrap`) در ۳۹۰px به
  ۸۳۲px پهن می‌شد. اصلاح شد؛ G53 حالا `scroll_width ≤ width` هر عکس را می‌سنجد.
- **شبیه‌سازی موبایلِ ابزار بی‌اعتبار بود:** `mobile=True` در CDP چیدمان را روی
  ۸۳۳px نگه می‌داشت. `cdp.py` حالا پنجرهٔ واقعی + `hover:none/pointer:coarse` می‌دهد.
- **بدهی تازه ثبت‌شده:** ۱۲۲ کلاس رنگ خام (سقف G54) و گرادیان‌های دستی در
  `client/lib/features/home/home_page.dart` که به توکن وصل نیستند.
- عکس‌های موبایل از رسانهٔ لمسی می‌آیند نه UA گوشی ⇒ **بازبینی روی دستگاه واقعی** در
  چک‌لیست QA می‌مانَد.

قاعدهٔ ثابت: هیچ‌کدام از این پنج، مجوز «شل کردن گیت» نیست. `RELEASE` همچنان NO-GO
تا وقتی QA دستی و فهرست تعامل‌ها بسته شود.

