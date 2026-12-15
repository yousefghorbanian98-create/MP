# اجزای شخص ثالث (NOTICE) — MuscleParadise

اجزای فهرست‌شده با مجوز upstream/PyPI و releaseهای قفل‌شده در این مخزن تطبیق داده شده‌اند (E12 — فقط رایگان واقعی). این NOTICE جای SBOM کامل imageهای پایه یا ممیزی همهٔ مجوزهای transitively نصب‌شده را نمی‌گیرد؛ آن بازبینی هنوز باقی است.

## بک‌اند (mp-app/backend)
| جزء | مجوز | کاربرد |
|---|---|---|
| FastAPI | MIT | چارچوب API |
| Uvicorn | BSD-3 | سرور ASGI |
| SQLAlchemy 2 | MIT | ORM |
| Alembic | MIT | مهاجرت دیتابیس |
| Pydantic 2 | MIT | اعتبارسنجی |
| PyJWT | MIT | توکن JWT |
| pyotp | BSD-3 | OTP |
| python-casbin | Apache-2.0 | RBAC |
| structlog | Apache-2.0/Apache-2.0 | لاگ |
| APScheduler | MIT | زمان‌بند وظایف |
| slowapi | MIT | لیمیتر نرخ |
| limits | MIT | storage/الگوریتم rate-limit مشترک |
| redis-py | MIT | اتصال به Valkey از طریق Redis protocol |
| prometheus-client | Apache-2.0 | exposition استاندارد + multiprocess metrics |
| asgi-correlation-id | MIT | request ID برای ASGI و لاگ |
| PyNaCl | Apache-2.0 | رمزنگاری قالب چهره |
| httpx | BSD-3 | کلاینت HTTP |
| python-multipart | Apache-2.0 | آپلود فایل |

## استقرار و امنیت
| جزء | مجوز | کاربرد |
|---|---|---|
| Valkey 9.1.3 | BSD-3-Clause | cache و storage مشترک rate-limit در هر دو Compose |
| Prometheus 3.16.0 | Apache-2.0 | جمع‌آوری و ارزیابی ruleها |
| redis_exporter 1.97.0 | MIT | export کردن وضعیت Valkey به Prometheus |
| Caddy 2.11.9 | Apache-2.0 | TLS/reverse proxy و Studio در stack `infra` |
| Ollama 0.40.16 | MIT | runtime محلی اختیاری؛ هیچ وزن مدلی در image/repo قفل نیست |
| Gitleaks CLI 8.30.1 | MIT | اسکن secret در کل Git history؛ binary رسمی با checksum، بدون GitHub Action نامشخص |
| Repowise 0.61.0 | **AGPL-3.0-or-later** | ابزار توسعهٔ محلی برای مدل معماری مخزن؛ **نه در محصول، نه لینک‌شده، نه توزیع‌شده**. خروجی (`architecture/repowise-model-*.dsl`) مدل کد خودمان است. تلمتری پیش‌فرض روشن است و همیشه با `DO_NOT_TRACK=1` و `REPOWISE_OFFLINE=1` اجرا می‌شود؛ ایندکس ۵۷MB در `.repowise/` است و gitignore شده. بازبینی: `scripts/repo_hygiene_gate.py` |

ثبت مجوز از upstream: [Valkey](https://github.com/valkey-io/valkey), [Prometheus](https://github.com/prometheus/prometheus), [redis_exporter](https://github.com/oliver006/redis_exporter), [Caddy](https://github.com/caddyserver/caddy), [Ollama](https://github.com/ollama/ollama), [Gitleaks](https://github.com/gitleaks/gitleaks). نسخه‌های Compose و CI باید با همین جدول هماهنگ بمانند.

## ابزار توسعه/کیفیت
| جزء | مجوز | کاربرد |
|---|---|---|
| pytest | MIT | تست |
| ruff | MIT | لینت/فرمت |
| Locust | BSD-3 | تست بار با کاربران فیک |
| Semgrep (OSS) | LGPL-2.1 | اسکن امنیتی |

## استودیو (mp-app/studio) و کلاینت (mp-app/client)
- React + Vite (MIT) — استودیوی ادمین
- Flutter/Dart (BSD-3) — کلاینت اندروید
- فونت وزیرمتن (Vazirmatn) — SIL OFL 1.1

### کنترل‌های UI استودیو — گیت Q11 (۲۰۲۶-۱۱-۱۹)
| جزء | نسخهٔ قفل‌شده | مجوز | کاربرد |
|---|---|---|---|
| antd | 5.29.3 | MIT | Select، Modal، Switch، Checkbox، Table، Upload، Tooltip، Steps و locale رسمی `fa_IR`؛ RTL با `ConfigProvider direction="rtl"` |
| @ant-design/cssinjs | 1.24.0 | MIT | `StyleProvider layer` — هم‌زیستی استایل antd با Tailwind v3 |
| @ant-design/icons | 5.6.1 | MIT | آیکون‌های آماده با `aria-hidden`/اندازهٔ استاندارد |
| react-multi-date-picker | 4.5.2 | MIT | تقویم/دیت‌پیکر جلالی راست‌به‌چپ (`persian` + `persian_fa`) |
| react-date-object | 2.1.9 (transitive) | MIT | تبدیل تاریخ میلادی↔جلالی زیر همان دیت‌پیکر |
| dayjs | 1.11.x (transitive antd) | MIT | موتور تاریخ antd؛ هیچ درخواست شبکه‌ای ندارد |

سیاست: فقط مجوز OSI، بدون نسخهٔ پولی/کلید لایسنس، بدون تلمتری. کتابخانه‌هایی که نسخهٔ Pro دارند (Mantine، AG Grid، MUI X) به‌عنوان «هستهٔ کنترل» انتخاب نشدند تا مرز رایگان/پولی مبهم نماند. `@base-ui-components/react` (نسخهٔ `1.0.0-rc.0`) رد شد: ناشر آن را به `@base-ui/react` تغییر نام داده و نسخهٔ منتشرشده deprecated است.

بازبینی نکرده (باقی‌مانده): SBOM کامل dependencyهای transitive استودیو؛ جدول بالا فقط زنجیرهٔ مستقیم و سهٔ پرریسک را قفل می‌کند.

### وردمارک برند (T-30، ۲۰۲۶-۱۲-۱۵)

`TechText` از `DavidHDev/react-bits` **وارد نشد**. طرح اولیه مجوز آن را MIT فرض کرده بود،
اما بررسی upstream (commit `c58b18c20c0ef0e22a22b01fec3ae2ff59f5d5e3`) نشان داد مجوز واقعی
«MIT + Commons Clause License Condition v1.0» است. Commons Clause مجوز OSI نیست و
سیاست این جدول فقط مجوز OSI را می‌پذیرد. `mp-app/studio/src/components/brand/BrandWordmark.tsx`
کد داخلی همین مخزن است و هیچ کدی از react-bits توزیع نمی‌شود؛ پس attribution لازم نیست.

## ابزارهای ایجنت توسعه
| جزء | مجوز | منشأ/ردیابی |
|---|---|---|
| — (حذف شد) | MIT | ECC (`affaan-m/ECC`، کامیت `d2ef2680…`) در ۲۰۲۶-۱۱-۱۹ از مخزن حذف شد؛ هیچ فایل ECC در این پروژه توزیع نمی‌شود و attribution آن لازم نیست. سابقه در گزارش‌های تاریخی است. |
| REA skill | MIT | کپی محلی در `tools/rea-skill/reverse-engineer-anything/`; متن upstream license در `tools/rea-skill/reverse-engineer-anything/LICENSE-REA` (کامیت مجوز: `bb5278c7e2d5b0a423a63858c8b3c9682232e2d2`; نسخهٔ دقیق منبع محتوای محلی ثبت نشده) |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | MIT | ۱۹ مهارت متنی (انیمیشن، ژست، پرش چیدمان، a11y، انتخاب کتابخانه) در `docs/skills/emil/`؛ commit `f2a50de0df80919bea4a498af1c7d2b38bce5ebf`، متن مجوز در `docs/skills/emil/LICENSE`. فقط متن — هیچ runtime/plugin و هیچ وابستگی محصول. |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | MIT | فقط `design-system` و `brand` در `docs/skills/uiux/`؛ commit `81926e821c58e2fd2072db285ff21ae68c19d01f`، متن مجوز در `docs/skills/uiux/LICENSE`. اسکریپت‌های ابری (`design`) و دادهٔ سنگین (`ui-styling`، `ui-ux-pro-max`) عمداً حذف شدند. |
| [Flame-Code-VLM](https://github.com/Flame-Code-VLM/Flame-Code-VLM) | Apache-2.0 | **نصب نشد** (چارچوب پژوهشی VLM با نیاز به GPU و DeepSeek API). فقط گزارش بازبینی: `docs/skills/flame/NOT-INSTALLED.md` — هیچ کدی از آن توزیع نمی‌شود. |

## مدل‌های هوش مصنوعی
هیچ مدل وزن‌داری در مخزن موجود نیست (سیاست `model_lock` — D-008). پیش از استقرار، مجوز هر مدل جداگانه تأمین و در همین فایل اضافه می‌شود.

## داده‌ها و کاتالوگ‌های ورودی

| منبع | مجوز | کاربرد | ردیابی |
|---|---|---|---|
| [yuhonas/free-exercise-db](https://github.com/yuhonas/free-exercise-db) | **The Unlicense** (مالکیت عمومی) | کاتالوگ ۸۷۶ حرکتی سامانهٔ ۱۴ توانایی (M33) | `mp-app/backend/data/external/free_exercise_db/SOURCE.md` — commit `f00c92c` + sha256. **G9:** ۱۷ حرکت × ۲ فریم (۳۰۰×۳۰۰، بازفشرده از همان commit) در `mp-app/backend/static/exercises/` — همان Unlicense |

## Studio (mp-app/studio) — وابستگی‌های مستقیم npm

این جدول در ۲۰۲۶-۱۲-۱۱ از `mp-app/studio/package.json` و فیلد `license` هر بستهٔ نصب‌شده در `node_modules` ساخته شد (نام و نسخهٔ نصب‌شده و متن مجوز از خود بسته، نه از حافظه). دلیل: `COM-02` نشان داد ۲۴ وابستگی مستقیم در این فایل نبودند.

### وابستگی زمان اجرا

| جزء | نسخه | مجوز |
|---|---|---|
| `@ant-design/cssinjs` | 1.24.0 | MIT |
| `@ant-design/icons` | 5.6.1 | MIT |
| `@fontsource-variable/vazirmatn` | 5.3.0 | OFL-1.1 |
| `antd` | 5.29.3 | MIT |
| `framer-motion` | 11.18.2 | MIT |
| `react` | 18.3.1 | MIT |
| `react-dom` | 18.3.1 | MIT |
| `react-multi-date-picker` | 4.5.2 | MIT |
| `recharts` | 2.15.4 | MIT |
| `zustand` | 5.1.0 | MIT |

### وابستگی توسعه/ابزار

| جزء | نسخه | مجوز |
|---|---|---|
| `@eslint/js` | 9.39.5 | MIT |
| `@testing-library/react` | 16.3.3 | MIT |
| `@testing-library/user-event` | 14.6.10 | MIT |
| `@types/react` | 18.3.31 | MIT |
| `@types/react-dom` | 18.3.7 | MIT |
| `@vitejs/plugin-react` | 4.7.0 | MIT |
| `autoprefixer` | 10.6.2 | MIT |
| `axe-core` | 4.14.1 | MPL-2.0 |
| `eslint` | 9.39.5 | MIT |
| `eslint-plugin-jsx-a11y` | 6.10.2 | MIT |
| `eslint-plugin-react-hooks` | 5.2.0 | MIT |
| `globals` | 15.15.0 | MIT |
| `jsdom` | 25.0.1 | MIT |
| `postcss` | 8.5.33 | MIT |
| `tailwindcss` | 3.4.19 | MIT |
| `typescript` | 5.9.3 | Apache-2.0 |
| `typescript-eslint` | 8.73.0 | MIT |
| `vite` | 5.4.21 | MIT |
| `vitest` | 3.2.7 | MIT |
