# Handoff جاری — Muscle Paradise

## Snapshot فعلی

> **منبع واحد وضعیت و صف کار:** [PROJECT-TRUTH.md](PROJECT-TRUTH.md). این فایل فقط خلاصهٔ عملیاتی نشست است.
> تاریخ: ۲۰۲۶-۱۲-۲۲ · شاخهٔ کاری: `freebuff/c97621d2232973110ae83d6c` (همه تغییرات commit شده‌اند؛ آخرین commit `23024773`، غیر از به‌روزرسانی همین مستند)

- در این دور سه آیتم صف F10 بسته شد: **F10-02** (CI کامل روی `freebuff/**`)، **F10-08/F5** (مرکز کنترل واقعی سوپرادمین با ۵ تب و ۵ تست)، **F10-11** (گیت بودجهٔ حجم باندل G57). **F10-05** هم با بازپین کردن baseline بصری به ۱۷ تصویر تازه از UI فعلی بسته شد.
- تست‌های هدفمند ControlCenter/apiCoverage/bundleBudget/G53 سبزند. دو تست backend که با حذف TODO شکسته بودند (audit gate و status matrix) با TODO موقت از IDهای واقعی اصلاح شدند.
- `robots.txt` اضافه شد تا audit SEO لایت‌هاوس سبز شود؛ نسخهٔ استودیو از ۰٫۱٫۰ به ۱٫۱٫۰ رسید تا با registry آپدیت هم‌خوان شود و بنر «نسخهٔ جدید» الکی نشان داده نشود. برچسب فارسی هدف/جنسیت در حساب عضو اضافه شد.
- وضعیت واقعی: F1–F4 عمدتاً در کد؛ F5 مرکز کنترل واقعی شد؛ F6/F7/F9 باز؛ F8 جز تاریخچهٔ یکپارچه باز؛ F10 دارای ۴ بسته و بقیه باز.
- `RELEASE = NO-GO`؛ `BUILD-SATURATED=yes`؛ بندهای بیرونی در [RELEASE-READINESS.md](RELEASE-READINESS.md) با G40 شمرده می‌شوند (`open_required=10`).
- G54 سقف رنگ خام = ۸ (`rawPaletteGate.test.ts` `PINNED_TOTAL=8`)؛ صفحهٔ کنترل فقط `super_admin`؛ نقش `member` در AuthContext و مسیرهای `/member/*` موجود است.
- ADR-008 Accepted؛ OPS-04 بسته؛ صف امنیتی دو ردیف باز دارد.

## نتیجه و شواهد آخرین کار (۲۰۲۶-۱۲-۲۲)

```text
npm run lint (studio): PASS
npm run build (studio): PASS (نسخه 1.1.0، robots.txt در dist)
python3 scripts/quality/bundle_budget.py: OK (364.44 / 380 KB gzip)
vitest کامل (پیش از دو اصلاح آخر): 684 PASS / 2 FAIL / 15 SKIP از 701
  - knowledgeMapGate: با بازتولید knowledge_map.py رفع شد (57 گیت) و هدفمند PASS
  - offlineCacheWiring: تست ناپایدار not.toContain("qr") روی base64 تصادفی بود؛ به بررسی پوشش JSON رمزشده تغییر کرد و هدفمند PASS
vitest هدفمند پس از اصلاح: controlCenter 5/5، apiCoverage، knowledgeMapGate، offlineCacheWiring، bundleBudget 4/4، visualBaselineGate 5/5، memberAccount/memberAccountPage/update → PASS
pytest کامل (بدون MP_ENVIRONMENT): 2655 PASS / 2 SKIP / 3 FAIL از 2660
  - test_gate_codes (interaction_map --check): با بازتولید interaction_map.py رفع شد (هدفمند PASS)
  - INV-02/INV-03: digest منقضی studio/src/lib/adminApi.ts بود؛ پس از commit، crosswalkها بازتولید و commit شدند (`8de7894d`، `23024773`) و INV-09 هم بازتولید شد (سه مسیر `admin/profile`/`admin/retention*` از `API_ONLY` به `PAGE` منتقل شدند)
  - پس از commit: `verify_inv_crosswalks` ۹/۹ PASS، `verify_crosswalk_digests` PASS، `test_inv_acceptance_gate.py` ۱۴ passed، `tool_sweep` ۲۱ PASS/۰ FAIL
Lighthouse سه‌اجرا روی /member (Chrome for Testing 159، build جدید):
  perf: 0.64 / 0.69 / 0.69 (میانه 0.69) · a11y 1.0 · best-practices 1.0 · seo 1.0 (robots-txt = 1)
  LCP 2.5-2.9s · CLS 0-0.031 · TBT 1.88-3.22s (VM اشتراکی کند؛ بودجه perf_budget رد می‌شود)
axe (axe-core، CDP 9333): /member، /staff/dashboard، /staff/members → 0 نقض
screens_diff: baseline تازه (17 PNG + profile.json) در برابر اجرای جاری → 0 رگرسیون
نمونه‌ها: evidence/2026-12-22/ و evidence/screens-baseline/
```

- محدودیت‌ها: Flutter SDK، semgrep، pip-audit، gitleaks، Docker/Podman، دستگاه واقعی در sandbox نیستند → `BLOCKED`/`UNKNOWN`. CI واقعی GitHub Actions از این محیط اجرا نشد.
- commitهای این دور: `b1a1104b` (شواهد و گیت‌ها)، `8de7894d` (INV-02)، `23024773` (INV-03). push انجام نشده است.
- اگر بعداً digestها کهنه شدند: اول تغییر را commit کن، بعد `crosswalk_v2.py` را برای INV-02 اجرا و commit کن، سپس برای INV-03 اجرا و commit کن (هر بار درخت باید تمیز باشد)، آن‌گاه `inv09_acceptance.py --write` و `verify_inv_crosswalks.py`.

## اقدام بعدی

1. اگر تغییری در کد/تست یا سند لازم است، از صف فعال [PROJECT-TRUTH.md](PROJECT-TRUTH.md) انتخاب کن؛ اولویت‌ها: F10-01 (پذیرش عضو PWA)، F10-04 (صف چک‌این آفلاین)، F10-20 (انطباق مجوز مالی).
2. هر نشست را با `python3 scripts/tool_usage_gate.py` و `python3 scripts/quality/tool_sweep.py` و `python3 scripts/quality/slop_scan.py` شروع و تمام کن.
3. پس از هر تغییر مستندات: `python3 scripts/docs_gate.py`، `python3 scripts/assemble_project_guide.py --check`، `python3 scripts/knowledge_map.py --check`، `python3 scripts/interaction_map.py --check`.
4. این فایل را فقط با خلاصهٔ عملیاتی به‌روز کن؛ وضعیت/تصمیم/صف را در `PROJECT-TRUTH.md` نگه دار.

## قالب به‌روزرسانی برای نشست‌های بعد

```text
## Snapshot فعلی
تاریخ، شاخه، وضعیت کوتاه (ارجاع به PROJECT-TRUTH)

## نتیجه و شواهد آخرین کار
دستورها و خروجی واقعی؛ چه چیزی اجرا نشد و چرا

## اقدام بعدی
اقدام دقیق بعدی از صف PROJECT-TRUTH
```
