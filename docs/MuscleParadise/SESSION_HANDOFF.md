# Handoff جاری — Muscle Paradise

## Snapshot فعلی

> **منبع واحد وضعیت و صف کار:** [PROJECT-TRUTH.md](PROJECT-TRUTH.md). این فایل فقط خلاصهٔ عملیاتی نشست است.
> تاریخ: ۲۰۲۶-۱۲-۲۲ · شاخهٔ کاری: `freebuff/c97621d2232973110ae83d6c`

- همهٔ اسناد قدیمی متناقض (TODOها، طرح‌های dated، دفترهای وضعیت، گزارش‌ها و audit trackers) حذف و در `PROJECT-TRUTH.md` ادغام شدند.
- وضعیت واقعی: فازهای F1–F4 عمدتاً در کد اجرا شده‌اند؛ F5 (مرکز کنترل) صفحهٔ stub است؛ F6/F7/F9 باز؛ F8 جز تاریخچهٔ یکپارچه باز؛ F10 دارای ۱ بسته و ۱۹ باز.
- `RELEASE = NO-GO`؛ `BUILD-SATURATED=yes`؛ بندهای بیرونی در [RELEASE-READINESS.md](RELEASE-READINESS.md) با G40 شمرده می‌شوند (`open_required=10`).
- کش آفلاین رمزشده برای برنامه و حضور (MEM-16) بسته است؛ سیاست آفلاین فقط `program` + `attendance`.
- G54 سقف رنگ خام = ۸ (`rawPaletteGate.test.ts` `PINNED_TOTAL=8`)؛ صفحهٔ کنترل فقط `super_admin`؛ نقش `member` در AuthContext و مسیرهای `/member/*` موجود است.
- ADR-008 Accepted؛ OPS-04 بسته؛ صف امنیتی دو ردیف باز دارد.

## نتیجه و شواهد آخرین کار

```text
ادغام مستندات در PROJECT-TRUTH.md و حذف اسناد قدیمی متناقض
پاک‌سازی ارجاع‌های اسناد حذف‌شده در کد/تست/مستندات زنده؛ build_audit_inventory موقت و verify_status_matrix/verify_family_audit سبز
docs_gate: pass (41 فایل، 685 لینک)
knowledge_map --check: pass (168 عملیات · 36 سطح · 65 جدول · 56 گیت)
tool_usage_gate: 23 skill packages / 33 tool scripts
tool_sweep: 20 PASS / 1 FAIL (screens_diff_self_test؛ Pillow در این محیط نصب نیست)
vitest هدفمند rawPaletteGate + apiCoverage: 6/6 PASS (این نوبت)
verify_release_readiness: OK · assemble_project_guide --check: OK
vitest کامل / pytest کامل / Flutter: در این نوبت اجرا نشد
```

- محدودیت‌ها: Flutter SDK، semgrep، pip-audit، gitleaks، Docker/Podman، دستگاه واقعی در sandbox نیستند → `BLOCKED`/`UNKNOWN`.
- CI کامل روی شاخه‌های `freebuff/*` اجرا نمی‌شود (F10-02)؛ فقط `pwa00-doc-quality`.

## اقدام بعدی

1. اگر تغییری در کد/تست یا سند لازم است، از صف فعال [PROJECT-TRUTH.md](PROJECT-TRUTH.md) انتخاب کن؛ اولویت‌ها: F10-02 (CI/PR)، F10-01 (پذیرش عضو PWA)، F10-20 (انطباق مجوز مالی).
2. هر نشست/میکرو‌لوپ را با `python3 scripts/tool_usage_gate.py` و `python3 scripts/quality/tool_sweep.py` شروع و تمام کن.
3. پس از هر تغییر مستندات: `python3 scripts/docs_gate.py`، `python3 scripts/assemble_project_guide.py --check`، `python3 scripts/knowledge_map.py --check`.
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
