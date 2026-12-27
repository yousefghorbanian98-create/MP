# INV-09 — ماتریس پذیرش operation‌ها

> تولیدشده با `scripts/inv09_acceptance.py --write`؛ بازبینی با همان اسکریپت بدون فلگ.
> هر operation در `routes.json` دقیقاً یک سبد دارد و شاهد هر سبد از خود مخزن سنجیده می‌شود.

MATRIX_GENERATED_BY: scripts/inv09_acceptance.py
MATRIX_OPERATIONS: 176
MATRIX_COUNTS: PAGE=105 STUDIO=38 NATIVE=6 OPS=5 API_ONLY=22

| متد | مسیر | سبد | کلید/صداکننده | نقش مجاز | گارد | نقش غیرمجاز (اثبات) | شاهد |
|---|---|---|---|---|---|---|---|
| GET | `/api/v1/admin/analytics/churn-risk` | PAGE | STAFF:analytics | admin, manager, super_admin | permission | coach:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/admin/analytics/leaderboards` | PAGE | STAFF:analytics | admin, manager, super_admin | permission | coach:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/admin/attendance` | PAGE | STAFF:dashboard | admin, coach, manager, reception, super_admin | permission | member:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/admin/attention` | PAGE | STAFF:settings | admin, coach, manager, reception, super_admin | permission | member:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/admin/audit` | PAGE | STAFF:settings | admin, manager, super_admin | permission | coach:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/admin/checkins` | PAGE | MEMBER:checkin | admin, coach, manager, reception, super_admin | permission | member:403 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/admin/flags` | PAGE | STAFF:settings | admin, manager, super_admin | permission | coach:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| PUT | `/api/v1/admin/flags` | PAGE | STAFF:settings | admin, manager, super_admin | permission | coach:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/admin/flags/{key}` | STUDIO | flags | admin, manager, super_admin | permission | coach:403 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/admin/kpis` | PAGE | STAFF:dashboard | admin, manager, super_admin | permission | coach:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/admin/members-summary` | PAGE | STAFF:dashboard | admin, coach, manager, reception, super_admin | permission | member:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/admin/permissions` | PAGE | STAFF:settings | super_admin | permission | admin:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| POST | `/api/v1/admin/permissions` | PAGE | STAFF:settings | super_admin | permission | admin:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/admin/permissions/known` | PAGE | STAFF:settings | super_admin | permission | admin:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| DELETE | `/api/v1/admin/permissions/{grant_id}` | PAGE | STAFF:settings | super_admin | permission | admin:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/admin/profile` | PAGE | STAFF:settings | admin, manager, super_admin | permission | coach:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/admin/retention` | PAGE | STAFF:analytics | super_admin | permission | admin:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| POST | `/api/v1/admin/retention/run` | PAGE | STAFF:analytics | super_admin | permission | admin:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/admin/setup-checklist` | PAGE | STAFF:settings | admin, coach, manager, reception, super_admin | permission | member:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/admin/users` | PAGE | STAFF:settings | super_admin | permission | admin:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| POST | `/api/v1/admin/users/{user_id}/lock` | PAGE | STAFF:settings | super_admin | permission | admin:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| DELETE | `/api/v1/admin/users/{user_id}/role` | PAGE | STAFF:settings | super_admin | permission | admin:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| POST | `/api/v1/admin/users/{user_id}/role` | PAGE | STAFF:settings | super_admin | permission | admin:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| POST | `/api/v1/admin/users/{user_id}/unlock` | PAGE | STAFF:settings | super_admin | permission | admin:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| POST | `/api/v1/ai/nutrition/generate` | STUDIO | generate | admin, coach, manager, member, super_admin | permission | reception:403 | `mp-app/studio/src/lib/api.ts` |
| POST | `/api/v1/ai/program/generate` | STUDIO | generate | admin, coach, manager, member, super_admin | permission | reception:403 | `mp-app/studio/src/lib/api.ts` |
| POST | `/api/v1/ai/suggest-weight` | PAGE | STAFF:assessment | admin, coach, manager, member, super_admin | permission | reception:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| POST | `/api/v1/assessments` | STUDIO | assessments | admin, coach, manager, super_admin | permission | member:403 | `mp-app/studio/src/lib/api.ts` |
| POST | `/api/v1/assessments/jp7` | PAGE | MEMBER:assessment14 | admin, coach, manager, super_admin | permission | member:403 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/assessments/jp7/member/{member_id}/trend` | PAGE | MEMBER:assessment14 | admin, coach, manager, member, super_admin | permission | member:403 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/assessments/limb` | PAGE | MEMBER:assessment14 | admin, coach, manager, member, super_admin | permission | reception:403 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/assessments/limb/member/{member_id}/report` | PAGE | MEMBER:assessment14 | admin, coach, manager, member, super_admin | permission | member:403 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/assessments/member/{member_id}` | STUDIO | member | admin, coach, manager, member, super_admin | permission | member:403 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/assessments/{assessment_id}` | STUDIO | assessments | admin, coach, manager, member, super_admin | permission | reception:403 | `mp-app/studio/src/lib/api.ts` |
| POST | `/api/v1/auth/logout` | PAGE | MEMBER:auth | admin, coach, manager, member, reception, super_admin | — | — | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/auth/logout-all` | OPS | auth | admin, coach, manager, member, reception, super_admin | authenticated | anonymous:401 | `mp-app/backend/api/routes.json` |
| POST | `/api/v1/auth/otp/request` | PAGE | MEMBER:auth | admin, coach, manager, member, reception, super_admin | — | — | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/auth/otp/verify` | PAGE | MEMBER:auth | admin, coach, manager, member, reception, super_admin | — | — | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/auth/phone-change/confirm` | PAGE | MEMBER:auth | admin, coach, manager, member, reception, super_admin | authenticated | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/auth/phone-change/request` | PAGE | MEMBER:auth | admin, coach, manager, member, reception, super_admin | authenticated | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/auth/phone-change/verify-old` | PAGE | MEMBER:auth | admin, coach, manager, member, reception, super_admin | authenticated | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/auth/refresh` | PAGE | MEMBER:auth | admin, coach, manager, member, reception, super_admin | — | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/auth/sessions` | PAGE | MEMBER:auth | admin, coach, manager, member, reception, super_admin | authenticated | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| DELETE | `/api/v1/auth/sessions/{session_id}` | OPS | auth | admin, coach, manager, member, reception, super_admin | authenticated | admin:401 | `mp-app/backend/api/routes.json` |
| POST | `/api/v1/axis-assessments` | STUDIO | axis-assessments | admin, coach, manager, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/axis-assessments/member/{member_id}` | STUDIO | member | admin, coach, manager, member, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/axis-assessments/{assessment_id}/matrix` | STUDIO | matrix | admin, coach, manager, member, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| POST | `/api/v1/axis-assessments/{assessment_id}/review` | STUDIO | review | admin, manager, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/chat/conversations` | PAGE | MEMBER:chat | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/chat/conversations` | PAGE | MEMBER:chat | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/chat/conversations/{conversation_id}/messages` | PAGE | MEMBER:chat | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/chat/conversations/{conversation_id}/messages` | PAGE | MEMBER:chat | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/chat/conversations/{conversation_id}/read` | PAGE | MEMBER:chat | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/classes` | PAGE | MEMBER:classes | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/classes` | PAGE | MEMBER:classes | admin, coach, manager, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/classes/book` | PAGE | MEMBER:classes | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/classes/cancel` | PAGE | MEMBER:classes | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/classes/{class_id}/roster` | PAGE | MEMBER:classes | admin, coach, manager, reception, super_admin | permission | member:403 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/expenses` | PAGE | STAFF:expenses | admin, manager, super_admin | grant:finance.read, permission | admin:401 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| POST | `/api/v1/expenses` | PAGE | STAFF:expenses | admin, manager, super_admin | grant:finance.write, permission | admin:401 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| DELETE | `/api/v1/expenses/{expense_id}` | STUDIO | expenses | admin, manager, super_admin | grant:finance.write, permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| PATCH | `/api/v1/expenses/{expense_id}` | STUDIO | expenses | admin, manager, super_admin | grant:finance.write, permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/expenses/{expense_id}/receipt` | PAGE | STAFF:expenses | admin, manager, super_admin | grant:finance.read, permission | admin:401 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| POST | `/api/v1/expenses/{expense_id}/receipt` | PAGE | STAFF:expenses | admin, manager, super_admin | grant:finance.write, permission | admin:401 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| POST | `/api/v1/face/checkin` | PAGE | MEMBER:checkin | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/face/checkin-qr` | API_ONLY | — | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| POST | `/api/v1/face/checkins/{checkin_id}/exit` | API_ONLY | — | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| POST | `/api/v1/face/consent` | NATIVE | consent | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `mp-app/client/lib/features/checkin/checkin_page.dart` |
| POST | `/api/v1/face/consent/revoke` | API_ONLY | — | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| GET | `/api/v1/face/deep-status` | API_ONLY | — | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| POST | `/api/v1/face/enroll` | API_ONLY | — | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| DELETE | `/api/v1/face/enroll/{member_id}` | API_ONLY | — | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| GET | `/api/v1/face/privacy-notice` | NATIVE | privacy-notice | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `mp-app/client/lib/features/checkin/checkin_page.dart` |
| GET | `/api/v1/face/qr-token` | PAGE | MEMBER:checkin | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/finance/reports/daily/{run_date}` | STUDIO | daily | admin, manager, super_admin | grant:finance.read, permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/finance/reports/period` | STUDIO | period | admin, manager, super_admin | grant:finance.read, permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/finance/reports/schedule` | API_ONLY | — | admin, manager, super_admin | grant:finance.read, permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| POST | `/api/v1/finance/reports/schedule/{job_key}/run` | API_ONLY | — | admin, manager, super_admin | grant:finance.write, permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| GET | `/api/v1/health/ready` | OPS | health | admin, coach, manager, member, reception, super_admin | — | — | `mp-app/backend/api/routes.json` |
| GET | `/api/v1/history` | PAGE | STAFF:history | admin, coach, manager, reception, super_admin | permission | member:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/library/exercises` | STUDIO | exercises | admin, coach, manager, member, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/library/exercises/{exercise_id}` | STUDIO | exercises | admin, coach, manager, member, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/members` | STUDIO | members | admin, coach, manager, reception, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| POST | `/api/v1/members` | STUDIO | members | admin, coach, manager, reception, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/members/duplicates` | PAGE | STAFF:members | admin, coach, manager, reception, super_admin | permission | member:403 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/members/me` | PAGE | MEMBER:home | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| PUT | `/api/v1/members/me` | PAGE | MEMBER:home | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/members/me/checkins` | PAGE | MEMBER:checkin | member | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/members/me/face-consent` | NATIVE | face-consent | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `mp-app/client/lib/features/checkin/checkin_page.dart` |
| POST | `/api/v1/members/memberships` | STUDIO | memberships | admin, coach, manager, reception, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| POST | `/api/v1/members/memberships/from-plan` | API_ONLY | — | admin, coach, manager, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| GET | `/api/v1/members/memberships/plans` | STUDIO | plans | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/members/memberships/{membership_id}/invoice` | API_ONLY | — | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| POST | `/api/v1/members/merge` | STUDIO | merge | admin, manager, super_admin | permission, roles | coach:403 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/members/{member_id}` | PAGE | STAFF:members | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| PATCH | `/api/v1/members/{member_id}` | PAGE | STAFF:members | admin, coach, manager, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/members/{member_id}/memberships` | PAGE | STAFF:members | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/api/v1/metrics` | OPS | metrics | — | metrics_token | admin:403 | `mp-app/backend/api/routes.json` |
| POST | `/api/v1/notifications` | STUDIO | notifications | admin, manager, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/notifications/member/{member_id}` | PAGE | MEMBER:home | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/notifications/reminders/member/{member_id}` | PAGE | MEMBER:notifications | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/notifications/{notification_id}/read` | PAGE | MEMBER:notifications | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/nutrition/food-logs` | PAGE | MEMBER:nutrition | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/nutrition/food-logs/member/{member_id}/daily` | PAGE | MEMBER:nutrition | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/nutrition/foods` | PAGE | MEMBER:nutrition | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/nutrition/member/{member_id}/adaptive` | PAGE | MEMBER:bodycomp | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/nutrition/plans` | STUDIO | plans | admin, coach, manager, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/nutrition/plans/member/{member_id}` | PAGE | MEMBER:nutrition | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/nutrition/plans/{plan_id}/approve` | STUDIO | approve | admin, coach, manager, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| POST | `/api/v1/nutrition/weight-logs` | PAGE | MEMBER:nutrition | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/payments` | PAGE | MEMBER:wallet | admin, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/payments` | PAGE | MEMBER:wallet | admin, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/payments/coupons` | PAGE | MEMBER:wallet | admin, manager, member, reception, super_admin | grant:finance.write, permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/payments/coupons` | PAGE | MEMBER:wallet | admin, manager, reception, super_admin | grant:finance.write, permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/payments/finance/anomalies` | PAGE | MEMBER:wallet | admin, manager, super_admin | grant:finance.read, permission | admin:403 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/payments/finance/commission` | PAGE | MEMBER:wallet | admin, manager, super_admin | grant:finance.write, permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/payments/finance/export.csv` | PAGE | MEMBER:wallet | admin, manager, super_admin | grant:finance.read, permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/payments/finance/summary` | PAGE | MEMBER:wallet | admin, manager, super_admin | grant:finance.read, permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/payments/invoice/{member_id}` | API_ONLY | — | admin, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| POST | `/api/v1/payments/ledger/{entry_id}/reverse` | STUDIO | reverse | admin, manager, reception, super_admin | grant:finance.write, permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/payments/ledger/{member_id}` | PAGE | MEMBER:wallet | admin, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/payments/wallet/charge` | API_ONLY | — | admin, manager, reception, super_admin | grant:finance.write, permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| POST | `/api/v1/payments/wallet/pay` | STUDIO | pay | admin, manager, member, reception, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/payments/wallet/{member_id}` | NATIVE | wallet | admin, manager, member, reception, super_admin | permission | admin:401 | `mp-app/client/lib/core/app_state.dart` |
| GET | `/api/v1/payments/wallet/{member_id}/transactions` | NATIVE | transactions | admin, manager, member, reception, super_admin | permission | admin:401 | `mp-app/client/lib/features/wallet/wallet_ledger.dart` |
| POST | `/api/v1/payments/{payment_id}/approve` | PAGE | MEMBER:wallet | admin, manager, reception, super_admin | grant:finance.write, permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/payments/{payment_id}/callback` | API_ONLY | — | admin, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| POST | `/api/v1/payments/{payment_id}/fail` | PAGE | MEMBER:wallet | admin, manager, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/payments/{payment_id}/gateway-return` | API_ONLY | — | admin, coach, manager, member, reception, super_admin | — | — | `evidence/2026-11-27/INV-09/api-only.json` |
| GET | `/api/v1/payments/{payment_id}/receipt` | PAGE | MEMBER:wallet | admin, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/payments/{payment_id}/receipt` | PAGE | MEMBER:wallet | admin, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/payments/{payment_id}/refund` | PAGE | MEMBER:wallet | admin, manager, super_admin | grant:finance.write, permission, roles | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/payments/{payment_id}/reject` | PAGE | MEMBER:wallet | admin, manager, reception, super_admin | grant:finance.write, permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/payments/{payment_id}/start` | API_ONLY | — | admin, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| POST | `/api/v1/payments/{payment_id}/verify` | PAGE | MEMBER:wallet | admin, manager, reception, super_admin | grant:finance.write, permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/population/gate-check` | NATIVE | gate-check | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `mp-app/client/lib/features/intake/intake_page.dart` |
| POST | `/api/v1/population/intake/next` | API_ONLY | — | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| GET | `/api/v1/population/paths` | API_ONLY | — | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| GET | `/api/v1/programs` | PAGE | MEMBER:feedback | admin, coach, manager, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/programs/from-engine` | API_ONLY | — | admin, coach, manager, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| GET | `/api/v1/programs/member/{member_id}` | PAGE | MEMBER:feedback | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/programs/member/{member_id}/readiness` | PAGE | MEMBER:feedback | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/programs/member/{member_id}/volume` | PAGE | MEMBER:feedback | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/programs/set-feedback` | STUDIO | set-feedback | admin, coach, manager, member, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| POST | `/api/v1/programs/sync/set-feedback` | PAGE | MEMBER:feedback | admin, coach, manager, member, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/programs/{program_id}` | STUDIO | programs | admin, coach, manager, member, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| POST | `/api/v1/programs/{program_id}/approve` | PAGE | MEMBER:feedback | admin, coach, manager, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/programs/{program_id}/reject` | PAGE | MEMBER:feedback | admin, coach, manager, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/push/public-key` | API_ONLY | — | admin, coach, manager, member, reception, super_admin | — | — | `evidence/2026-11-27/INV-09/api-only.json` |
| POST | `/api/v1/push/subscribe` | API_ONLY | — | admin, manager, member, super_admin | permission | coach:403 | `evidence/2026-11-27/INV-09/api-only.json` |
| POST | `/api/v1/push/unsubscribe` | API_ONLY | — | admin, manager, member, super_admin | permission | coach:403 | `evidence/2026-11-27/INV-09/api-only.json` |
| GET | `/api/v1/reports/confidential/{member_id}` | API_ONLY | — | admin, coach, super_admin | grant:reports.confidential, permission | admin:401 | `evidence/2026-11-27/INV-09/api-only.json` |
| GET | `/api/v1/shop/cart` | PAGE | MEMBER:shop | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/shop/cart` | PAGE | MEMBER:shop | admin, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| DELETE | `/api/v1/shop/cart/{item_id}` | STUDIO | cart | admin, manager, member, reception, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| PATCH | `/api/v1/shop/cart/{item_id}` | STUDIO | cart | admin, manager, member, reception, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/shop/categories` | PAGE | MEMBER:shop | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/shop/change-requests` | PAGE | MEMBER:shop | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/shop/change-requests` | PAGE | MEMBER:shop | admin, manager, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/shop/change-requests/{request_id}/review` | STUDIO | review | super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| POST | `/api/v1/shop/checkout` | STUDIO | checkout | admin, manager, member, reception, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/shop/gateways` | PAGE | MEMBER:shop | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/shop/gateways` | PAGE | MEMBER:shop | super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| PUT | `/api/v1/shop/gateways/{gateway_id}` | STUDIO | gateways | super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/shop/orders` | PAGE | MEMBER:shop | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| PATCH | `/api/v1/shop/orders/{order_id}` | STUDIO | orders | admin, manager, reception, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/shop/orders/{order_id}/receipt` | PAGE | MEMBER:shop | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/shop/prices` | PAGE | MEMBER:shop | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| POST | `/api/v1/shop/prices` | PAGE | MEMBER:shop | super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/shop/products` | STUDIO | products | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| POST | `/api/v1/shop/products` | STUDIO | products | super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/shop/products/{product_id}` | STUDIO | products | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| PATCH | `/api/v1/shop/products/{product_id}` | STUDIO | products | super_admin | permission | admin:401 | `mp-app/studio/src/lib/api.ts` |
| GET | `/api/v1/shop/status` | PAGE | MEMBER:shop | admin, coach, manager, member, reception, super_admin | permission | admin:401 | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` |
| GET | `/api/v1/updates/manifest` | PAGE | STAFF:settings | admin, coach, manager, member, reception, super_admin | — | — | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` |
| GET | `/health` | OPS | /health | admin, coach, manager, member, reception, super_admin | — | — | `mp-app/backend/api/routes.json` |
