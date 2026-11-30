# حسابرسی MEM / STAFF / INV در برابر گیت‌ها — دور ۲۰

> چرا: در دور ۱۹ سنجش `BUILD-SATURATED` با «۹۲ تیک باز در TODO و خانواده‌های حسابرسی‌نشده»
> پاسخ **no** گرفت. این فایل همان کار را انجام می‌دهد: هر بند MEM/STAFF/INV با **شاهدِ
> موجود روی دیسک** یا یک گیتِ ثبت‌شده، در یک واژه‌نامهٔ بسته.
>
> اعتبارسنج: `scripts/verify_family_audit.py` · گیت: G39 `FAMILY_AUDIT_COMPLETE`.
> قاعده‌ها همان ماتریس بستهٔ E است: واژه‌نامهٔ بسته، DONE بدون پیش‌نیاز، و `PARTIAL`
> فقط با `PARTIAL_SINCE=<دور جاری>` + «باقی‌مانده: …».

AUDIT_ROUND: 24

| شناسه | وضعیت | شاهد (مسیر موجود/گیت) | پیش‌نیاز |
|---|---|---|---|
| MEM-01 | DONE | evidence/2026-11-27/MEM-01/current-run.md | — |
| MEM-02 | DONE | evidence/2026-11-27/MEM-02/current-run.md | — |
| MEM-03 | DONE | evidence/2026-11-27/MEM-03/api-request-log.txt | — |
| MEM-04 | DONE | evidence/2026-11-27/MEM-04/crosswalk-regen.txt | — |
| MEM-05 | DONE | evidence/2026-11-27/MEM-05/current-run.md | — |
| MEM-06 | DONE | evidence/2026-11-27/MEM-06/file-ref-audit.txt | — |
| MEM-07 | DONE | evidence/2026-11-27/MEM-07/current-run.md | — |
| MEM-08 | DONE | evidence/2026-11-27/MEM-08/current-run.md | — |
| MEM-09 | DONE | evidence/2026-11-27/MEM-09/current-run.md | — |
| MEM-10 | DONE | evidence/2026-11-27/MEM-10/checkin-contract.txt | — |
| MEM-11 | DONE | evidence/2026-11-27/MEM-11/current-run.md | — |
| MEM-12 | DONE | evidence/2026-11-27/MEM-12/current-run.md | — |
| MEM-13 | DONE | evidence/2026-11-27/MEM-13/current-run.md | — |
| MEM-14 | DONE | evidence/2026-11-27/MEM-14/current-run.md | — |
| MEM-15 | DONE | evidence/2026-11-27/MEM-15/current-run.md | — |
| MEM-16 | DEVICE_REQUIRED | DECIDED(2026-11-29) + G42 `mp-app/studio/tests/offlineScopeGate.test.ts` (M84) — مرز آفلاین قفل شد | خودِ کش آفلاین (برنامه+حضور، رمزشده) + کلید محلی که با گم‌شدن دستگاه از کار بیفتد |
| STAFF-01 | DONE | G2 mp-app/studio/tests/staffRouteCompletenessGate.test.ts | — |
| STAFF-02 | DONE | mp-app/studio/tests/staffMemberSearch.test.tsx | — |
| STAFF-03 | DONE | G8 mp-app/studio/tests/programReviewGate.test.tsx | — |
| STAFF-04 | DONE | G6 mp-app/studio/tests/staffClassesGate.test.tsx | — |
| STAFF-05 | DONE | G7 mp-app/studio/tests/receiptReviewGate.test.tsx | — |
| STAFF-06 | DONE | G9 mp-app/studio/tests/moneySourceGate.test.tsx | — |
| STAFF-07 | DONE | mp-app/studio/tests/adminPermissions.test.tsx | — |
| STAFF-08 | DONE | G10 mp-app/studio/tests/a11yKeyboardGate.test.tsx | — |
| INV-01 | DONE | G25 evidence/2026-11-27/INV-01 | — |
| INV-02 | DONE | G25 evidence/2026-11-27/INV-02/member-capability-crosswalk.json | — |
| INV-03 | DONE | G25 evidence/2026-11-27/INV-03/staff-page-crosswalk.json | — |
| INV-04 | DONE | G25 scripts/verify_inv_crosswalks.py | — |
| INV-05 | DONE | G24 G25 scripts/verify_inv_crosswalks.py | — |
| INV-06 | DONE | G25 scripts/verify_inv_crosswalks.py | — |
| INV-07 | DONE | G25 scripts/verify_inv_crosswalks.py | — |
| INV-08 | DONE | G25 scripts/verify_inv_crosswalks.py | — |
| INV-09 | DONE | G25 scripts/inv09_acceptance.py + evidence/2026-11-27/INV-09/acceptance-matrix.json | — |

AUDIT_COUNTS: DONE=32 PARTIAL=0 BLOCKED=0 DEVICE_REQUIRED=1 STAGING_REQUIRED=0 OWNER_DECISION=0
