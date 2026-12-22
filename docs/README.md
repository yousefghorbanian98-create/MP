<div align="center">
  <img src="MuscleParadise/assets/knowledge-atlas.svg" alt="MP Knowledge Atlas" width="100%" />
  <p><strong>یک نقشهٔ خوانا برای آدم‌ها و ایجنت‌ها؛ متصل به کد، تصمیم‌ها و وضعیت واقعی پروژه.</strong></p>
  <p>
    <a href="../AGENTS.md">راهنمای ایجنت</a> ·
    <a href="MuscleParadise/PROJECT-TRUTH.md">منبع حقیقت پروژه</a> ·
    <a href="MuscleParadise/SESSION_HANDOFF.md">handoff جاری</a> ·
    <a href="../README.md">صفحهٔ پروژه</a>
  </p>
</div>

> **منبع واحد وضعیت، تصمیم و صف کار:** [PROJECT-TRUTH.md](MuscleParadise/PROJECT-TRUTH.md). سایر اسناد، مرجع فنی‌اند و وضعیت را تعیین نمی‌کنند.

## شروع یک نشست تازه

```mermaid
flowchart LR
    S([نشست تازه]) --> A[AGENTS.md]
    A --> P[PROJECT-TRUTH.md]
    P --> H[SESSION_HANDOFF.md]
    H --> Q[بخش مرتبط از صف فعال]
    Q --> D[ADR و نقشهٔ فنی مرتبط]
    D --> C[کد و تست واقعی]
    C --> T[تغییر محدود + آزمون]
    T --> U[به‌روزرسانی مستندات و handoff]
```

## کجا چه چیزی است

| نیاز | سند |
|---|---|
| وضعیت، تصمیم‌ها، صف F10، بدهی و معوق‌ها | [PROJECT-TRUTH.md](MuscleParadise/PROJECT-TRUTH.md) |
| خلاصهٔ عملیاتی آخرین کار و اقدام بعدی | [SESSION_HANDOFF.md](MuscleParadise/SESSION_HANDOFF.md) |
| شناخت کامل محصول، معماری، API، داده، کلاینت‌ها، CI | [PROJECT_GUIDE.fa.md](MuscleParadise/PROJECT_GUIDE.fa.md) |
| پیدا کردن فایل/تست هر صفحه، endpoint یا جدول | [KNOWLEDGE-MAP.fa.md](MuscleParadise/KNOWLEDGE-MAP.fa.md) |
| گیت‌ها و شمارش تست‌ها | [GATES-INDEX.md](MuscleParadise/GATES-INDEX.md) |
| آمادگی انتشار (شمارش ماشینی G40) | [RELEASE-READINESS.md](MuscleParadise/RELEASE-READINESS.md) |
| صف بازبینی امنیتی (G44) | [SECURITY-REVIEW-QUEUE.md](MuscleParadise/SECURITY-REVIEW-QUEUE.md) |
| تصمیم‌های معماری | [adr/README.md](MuscleParadise/adr/README.md) |
| معماری، C4 و ماژول‌ها | [architecture/README.md](MuscleParadise/architecture/README.md) |
| طراحی، حرکت و کنترل‌ها | [design/DESIGN.md](MuscleParadise/design/DESIGN.md) · [UI-CONTROLS-Q11.md](MuscleParadise/UI-CONTROLS-Q11.md) |
| عملیات، استقرار و نگهداری | [OPS-RUNBOOK.md](MuscleParadise/OPS-RUNBOOK.md) · [DEPLOYMENT.md](MuscleParadise/DEPLOYMENT.md) · [DATA-RETENTION.md](MuscleParadise/DATA-RETENTION.md) |
| ابزارها و مهارت‌ها (فقط متن مرجع) | [TOOLING-MATRIX.md](MuscleParadise/TOOLING-MATRIX.md) · [docs/skills/README.md](skills/README.md) |
| داستان کاربران و نیازمندی‌ها | [PRD.md](MuscleParadise/PRD.md) · [user-stories/](MuscleParadise/user-stories/member.md) |
| تست دستگاه و عملکرد | [DEVICE-TEST-CHECKLIST.fa.md](MuscleParadise/DEVICE-TEST-CHECKLIST.fa.md) · [testing/](MuscleParadise/testing/test-reports.md) |
