# System Atlas — نقشهٔ خواندنی معماری

> **وضعیت:** نقشهٔ مفهومی از ساختار موجود در این checkout، نه تأیید همهٔ مسیرهای E2E یا استقرار production. خط‌چین نشان‌دهندهٔ مسیر ناقص، وابسته به تنظیمات یا نیازمند اثبات است؛ وضعیت این موارد یکسان نیست. برای وضعیت و هدف پرداخت، [PROJECT-TRUTH](../PROJECT-TRUTH.md) و تست همان مسیر را بررسی کنید. هدف کارت‌به‌کارت و تأیید انسانی با مسیر موجود متفاوت است و اتصال کامل آن هنوز اثبات نشده است.

[نمودار تصویری قابل‌ویرایش در README](../assets/system-architecture.svg) با پالت جاری Vantage (آبی-سیاه و لیمویی) ساخته شده است؛ [سیم‌کشی لایه‌ها](wiring-layers-2026-11-30.svg) هم محلی و مستقل از شاخه است. SVGها منبع قابل‌ویرایش و versioned هستند؛ فونت، تصویر یا اسکریپت خارجی ندارند. متن داخل نمودار انگلیسی است تا نمایش در GitHub به فونت فارسی محیط وابسته نباشد؛ شرح فارسی و مسیرهای کد در این صفحه آمده است. گیت `G55` نقشهٔ دانش تولیدشده را بررسی می‌کند، نه خود این تصاویر را.

## گراف متنی

این گراف برای بازبینی و diff است؛ فلش‌ها ارتباط مفهومی را نشان می‌دهند، نه اثبات عملکرد کامل. گروه‌بندی دامنه‌ها به‌معنای وجود یک رابطهٔ مستقیم بین تک‌تک ماژول‌های هر گروه نیست.

```mermaid
flowchart LR
    subgraph experience[تجربه‌ها]
        pwa[PWA مشترک · React / Vite · عضو و کادر]
        flutter[اپ عضو · Flutter / Android · حفظ‌شده]
        electron[پوستهٔ Electron · حفظ‌شده]
        kiosk[کیوسک · مسیر ناقص]
    end
    subgraph core[هستهٔ مونولیت ماژولار]
        api[FastAPI · REST /api/v1]
        domains[ماژول‌های دامنه]
        api --> domains
        subgraph modules[گروه‌های دامنه]
            access[auth · membership]
            coaching[assessment · programs]
            food[nutrition · content · exercises]
            attendance[face_id · classes]
            commerce[payments · shop]
            services[ai_engine · notification · admin]
        end
        domains --- modules
    end
    subgraph support[داده و خدمات پشتیبان]
        db[(SQLAlchemy · SQLite پیش‌فرض)]
        cache[(Valkey · fallback حافظه)]
        jobs[APScheduler · اجرای runtime نیازمند بررسی]
        integration[پرداخت / AI · وابسته به تنظیمات و بررسی]
    end
    pwa --> api
    flutter --> api
    electron --> api
    kiosk -. ناقص .-> api
    core --> db
    core --> cache
    core -. نیازمند بررسی .-> jobs
    core -. وابسته به تنظیمات .-> integration

    classDef client fill:#111A1F,stroke:#8CB635,color:#EBEFF2
    classDef system fill:#091015,stroke:#BCF053,color:#EBEFF2
    classDef data fill:#111A1F,stroke:#64E0FF,color:#EBEFF2
    classDef conditional fill:#091015,stroke:#89949A,color:#EBEFF2,stroke-dasharray:5 5
    class pwa,flutter,electron client
    class api,domains,access,coaching,food,attendance,commerce,services system
    class db,cache data
    class kiosk,jobs,integration conditional
```

## راهنمای خواندن و شواهد

| بخش | توضیح و محل بررسی | وضعیت و مرز ادعا |
|---|---|---|
| تجربه‌ها | [Studio / PWA مشترک](../../../mp-app/studio/) و [اپ Flutter](../../../mp-app/client/) | PWA برای عضو و کادر رابط اصلی انتشار اول طبق [ADR-007](../adr/007-pwa-primary-release.md) است؛ Flutter/Android و Electron حفظ می‌شوند. اتصال همهٔ صفحه‌ها و کیوسک به‌صورت E2E اثبات نشده است. |
| API | [ساخت اپ](../../../mp-app/backend/app/main.py) و [روترهای نسخه‌دار](../../../mp-app/backend/api/v1/api.py) | ساختار و ثبت `/api/v1` در کد موجود است؛ تصویر جای تست API را نمی‌گیرد. |
| دامنه‌ها | [ماژول‌ها](../../../mp-app/backend/modules/) و [نقشهٔ ماژول‌ها](module-map.md) | نام‌های داخل کارت‌ها گروه‌بندی خوانایی‌اند، نه فهرست کامل یا تضمین کارکرد تک‌تک جریان‌ها. |
| داده | [تنظیمات](../../../mp-app/backend/app/config.py)، [مدل‌ها و مهاجرت‌ها](../../../mp-app/backend/db/) | SQLite مقدار پیش‌فرض تنظیمات است؛ وضعیت deployment و بازیابی باید جداگانه سنجیده شود. |
| کش | [پیاده‌سازی کش](../../../mp-app/backend/cache/store.py) و [تست کش](../../../mp-app/backend/tests/unit/test_cache.py) | Valkey/Redis و fallback حافظه در کد تعریف شده‌اند؛ این نقشه تضمین دسترسی سرویس خارجی نیست. |
| کارهای زمان‌بندی‌شده | [تعریف scheduler](../../../mp-app/backend/jobs/scheduler.py) و [lifespan اپ](../../../mp-app/backend/app/main.py) | تعریف job موجود است؛ نحوهٔ راه‌اندازی runtime و تک‌اجرایی نیازمند تأیید جداگانه است. |
| اتصال‌های بیرونی | [آداپتور پرداخت](../../../mp-app/backend/modules/payments/gateway.py) و [موتور قواعد](../../../mp-app/backend/modules/ai_engine/) | اتصال واقعی، تنظیمات و عملکرد پرداخت یا AI وابسته به محیط است و با این نمودار اثبات نمی‌شود. |
| چک‌این | [ماژول face_id](../../../mp-app/backend/modules/face_id/) و [تست امنیت QR](../../../mp-app/backend/tests/integration/test_m65_qr_security.py) | وجود کد و تست به‌معنای تأیید دستگاه فیزیکی یا تشخیص واقعی چهره نیست. |

## نگهداری

- `../assets/system-architecture.svg` فایل اصلی و قابل‌ویرایش تصویر است، نه خروجی تولیدشده از Mermaid یا D2. پس از تغییر معماری، تصویر و گراف این صفحه را با کد و شواهد همان تغییر هماهنگ کنید. [سیم‌کشی لایه‌ها](wiring-layers-2026-11-30.svg) هم تصویر مستقل است؛ مسیرها و کنترل‌های دقیق در [نقشهٔ دانش](../KNOWLEDGE-MAP.fa.md) از کد تولید می‌شوند.
- تصاویر برای GitHub به‌صورت asset محلی نمایش داده می‌شوند و به شاخه یا سرویس بیرونی وابسته نیستند. متن جایگزین در README و `<title>`/`<desc>` داخل SVG وجود دارند. تصویر را در اندازهٔ README و در صفحه‌نمایش کوچک هم بررسی کنید.
- هیچ دادهٔ واقعی، کلید یا endpoint خصوصی در نمودار قرار ندهید. طراحی و متن این نمودار فقط مستندسازی‌اند و قابلیت تازه یا تغییر runtime ایجاد نمی‌کنند.
