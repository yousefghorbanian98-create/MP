# فهرست بازبینی امنیتی — ورودی‌های باز (CI-CVE-01/02)

> **تصمیم مالک (۲۰۲۶-۱۱-۲۹):** هر CVE تازه CI را **قرمز نمی‌کند** — «هر آسیب‌پذیری
> تازه نباید برنامه‌نویس را از کار بیندازد». در عوض، سه چیز اجباری است: یک
> `::warning::` در GitHub، یک artifact، و یک **ردیف در همین فایل**.
>
> **پادزهر فراموشی:** گیت `G44 SECURITY_SIGNALS_VISIBLE` هر ردیفی که بیش از
> **۹۰ روز باز** بماند را قرمز می‌کند. فهرست می‌تواند رشد کند، ولی نمی‌تواند کهنه
> بماند. عدد ۹۰ روز در `test_security_signals_gate.py` و در همین جمله یکی است؛
> تغییرش تصمیم مالک است، نه کد.

## چطور ردیف اضافه کنم

اجرای `pip-audit` در job «استک واقعی + drill ها» خودش ردیف‌های آماده را در
`$GITHUB_STEP_SUMMARY` و در artifact `pip-audit-rows.md` می‌گذارد؛ کافی است همان
خط‌ها را این‌جا بچسبانید و ستون `severity`/`decision` را کامل کنید.

## واژه‌نامهٔ ستون‌ها

| ستون | مقدارهای مجاز | معنا |
|---|---|---|
| `date` | `YYYY-MM-DD` | روزی که ردیف باز شد (مبنای شمارش ۹۰ روز) |
| `package` | `نام نسخه` | بستهٔ آسیب‌پذیر، همان‌طور که ابزار گفت |
| `id` | `PYSEC-…` / `CVE-…` / `GHSA-…` / `dependabot:…` | شناسهٔ یکتا |
| `severity` | `critical` / `high` / `moderate` / `low` / `unknown` | از ابزار؛ حدس ممنوع |
| `decision` | `open` / `fix-planned` / `accepted-risk` / `fixed` / `false-positive` | تصمیم ثبت‌شده |
| `resolved` | `YYYY-MM-DD` یا خالی | روزی که بسته شد؛ `fixed`/`false-positive`/`accepted-risk` بدون تاریخ یعنی **هنوز باز** |

## جدول

| date | package | id | severity | decision | resolved |
|---|---|---|---|---|---|
| 2026-11-29 | wcmatch 8.5.2 | CVE-2026-132276 | unknown | accepted-risk | |
| 2026-11-29 | github dependabot — ۱۳ advisory روی default branch (۱ high، ۱۰ moderate، ۲ low) | dependabot:batch-2026-11-29 | high | open | |

<!-- open-count: 2 -->

## چرا این دو ردیف

1. **`wcmatch 8.5.2` (CVE-2026-132276):** وابستگی `semgrep` است و `semgrep` در CI
   داخل venv جدا (`/tmp/sgvenv`) نصب می‌شود؛ در artifact محصول نیست. تصمیم
   `accepted-risk` **بدون تاریخ بستن** ثبت شده تا ۹۰ روز بعد خودش قرمز شود اگر
   هنوز نسخهٔ امن منتشر نشده باشد. («خطر پذیرفتیم» یعنی «یادمان می‌ماند»، نه «بستیم».)
2. **Dependabot batch:** GitHub در همان روز ۱۳ آسیب‌پذیری روی default branch گزارش
   کرد. شناسه‌های تک‌تک از API گرفته نشده‌اند، پس یک ردیف **دسته‌ای** ثبت شد — با
   عمد: یک ردیف دسته‌ایِ باز بهتر از صفر ردیفِ مرتب است، چون شمارندهٔ ۹۰ روز رویش
   کار می‌کند. تفکیک آن‌ها به ردیف‌های یکتا کار بعدی است.

## آن‌چه این فایل **نمی‌کند**

- Historic secrets: مسیرشان `gitleaks` + `.gitleaksignore` است (CI-CVE-02)، نه این‌جا.
- تأیید حقوقی/حریم خصوصی: آن مسیر `PRIV-01` در `RELEASE-READINESS.md` است.
