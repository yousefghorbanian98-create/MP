# نقشهٔ دانش مهندسی Muscle Paradise

> **این سند دستی نوشته نمی‌شود.** با `python3 scripts/knowledge_map.py` از کد ساخته می‌شود و گیت `G55` کهنگی‌اش را می‌گیرد. هر عدد این‌جا «اندازه‌گیری‌شده از فایل‌های واقعی» است؛ اگر عددی با کد نمی‌خواند، باگ همان لحظه است.
>
> کاربرد: کسی که هیچ‌چیز از پروژه نمی‌داند، از همین صفحه شروع می‌کند و «هر دکمه، هر مسیر، هر جدول» را تا فایل و تستش دنبال می‌کند.

## ۰) در یک نگاه

در این مخزن: **۱۷۶ عملیات API** در **۱۵۴ مسیر**، **۱۹ صفحهٔ استودیو**، **۱۸ ویژگی کلاینت فلاتر**، **۶۵ جدول داده**، **۵۷ دروازهٔ کیفیت** و **۳۵۵ فایل تست** (استودیو ۱۱۲ · کلاینت ۳۰ · بک‌اند ۲۱۳).

### مسیرهای پیشنهادی خواندن

| اگر … | از این‌جا شروع کن | بعد |
|---|---|---|
| تازه‌واردی و می‌خواهی کل سامانه را بفهمی | [README](../../README.md#tour) | بخش ۱ (لایه‌ها) ← بخش ۳ (صفحه‌ها) ← بخش ۶ (داده) |
| سمت رابط کاربری کار می‌کنی | #studio-surfaces | بخش ۴ (عضو) و بخش ۵ (فلاتر)؛ هر سطح ← فایل، کنترل‌ها، endpoint، تست |
| سمت API/داده کار می‌کنی | #api-contract | بخش ۶ (جدول‌ها) ← بخش ۹ (شکاف‌ها) |
| بازبین یا مالک هستی و ادعاها را می‌سنجی | #gates | [GATES-INDEX](GATES-INDEX.md) ← [RELEASE-READINESS](RELEASE-READINESS.md) |

<a id="layers"></a>

## ۱) لایه‌ها و جریان یک درخواست

```text
دکمه/فرم (Studio یا Client)
   └─ تابع API  (src/lib/api.ts · adminApi.ts · client api.dart)
        └─ مسیر /api/v1/…  ← قرارداد در mp-app/backend/api/routes.json
             └─ روتر ماژول  (modules/<name>/router.py)
                  └─ سرویس   (modules/<name>/service.py)
                       └─ مخزن (repository.py) ← جدول‌ها (db/models/*.py)
هر پله یک تست دارد: سطح ← تست صفحه، endpoint ← تست قرارداد، جدول ← تست سرویس.
```

نقشه‌های تصویری: [فلوچارت یکپارچه](architecture/system-integrated-flow-v1-2026-11-23.svg) · [سیم‌کشی لایه‌ها](architecture/wiring-layers-2026-11-30.svg) · [اطلس معماری](architecture/README.md)

<a id="api-contract"></a>

## ۲) قرارداد API

منبع: `mp-app/backend/api/routes.json` — ۱۷۶ عملیات در ۲۴ روتر. ستون «نگهبان» یعنی چه چیزی درخواست را رد می‌کند (پنهان‌کردن دکمه در UI امنیت نیست؛ لایهٔ واقعی همین است).

### ۲-الف) گروه‌ها

| گروه (tag) | عملیات | ماژول |
|---|---|---|
| `admin` | ۲۲ | [`mp-app/backend/modules/admin/router.py`](../../mp-app/backend/modules/admin/router.py) |
| `ai` | ۱ | [`mp-app/backend/modules/ai/router.py`](../../mp-app/backend/modules/ai/router.py) |
| `ai-engine` | ۲ | [`mp-app/backend/modules/ai_engine/router.py`](../../mp-app/backend/modules/ai_engine/router.py) |
| `assessment` | ۷ | [`mp-app/backend/modules/assessment/router.py`](../../mp-app/backend/modules/assessment/router.py) |
| `auth` | ۱۰ | [`mp-app/backend/modules/auth/router.py`](../../mp-app/backend/modules/auth/router.py) |
| `axis-assessment` | ۴ | [`mp-app/backend/modules/axis_assessment/router.py`](../../mp-app/backend/modules/axis_assessment/router.py) |
| `chat` | ۵ | [`mp-app/backend/modules/notification/chat_router.py`](../../mp-app/backend/modules/notification/chat_router.py) |
| `classes` | ۵ | [`mp-app/backend/modules/classes/router.py`](../../mp-app/backend/modules/classes/router.py) |
| `expenses` | ۶ | [`mp-app/backend/modules/expenses/router.py`](../../mp-app/backend/modules/expenses/router.py) |
| `face-id` | ۱۰ | [`mp-app/backend/modules/face_id/router.py`](../../mp-app/backend/modules/face_id/router.py) |
| `health` | ۳ | [`mp-app/backend/api/v1/monitoring.py`](../../mp-app/backend/api/v1/monitoring.py) |
| `history` | ۱ | [`mp-app/backend/modules/history/router.py`](../../mp-app/backend/modules/history/router.py) |
| `library` | ۲ | [`mp-app/backend/modules/exercises/router.py`](../../mp-app/backend/modules/exercises/router.py) |
| `members` | ۱۵ | [`mp-app/backend/modules/membership/router.py`](../../mp-app/backend/modules/membership/router.py) |
| `notifications` | ۴ | [`mp-app/backend/modules/notification/router.py`](../../mp-app/backend/modules/notification/router.py) |
| `nutrition` | ۸ | [`mp-app/backend/modules/nutrition/router.py`](../../mp-app/backend/modules/nutrition/router.py) |
| `payments` | ۲۵ | [`mp-app/backend/modules/payments/router.py`](../../mp-app/backend/modules/payments/router.py) |
| `privacy` | ۲ | [`mp-app/backend/modules/privacy/router.py`](../../mp-app/backend/modules/privacy/router.py) |
| `programs` | ۱۳ | [`mp-app/backend/modules/population/router.py`](../../mp-app/backend/modules/population/router.py) |
| `push` | ۳ | [`mp-app/backend/modules/push/router.py`](../../mp-app/backend/modules/push/router.py) |
| `reports` | ۵ | [`mp-app/backend/modules/reporting/router.py`](../../mp-app/backend/modules/reporting/router.py) |
| `shop` | ۲۲ | [`mp-app/backend/modules/shop/router.py`](../../mp-app/backend/modules/shop/router.py) |
| `updates` | ۱ | [`mp-app/backend/modules/updates/router.py`](../../mp-app/backend/modules/updates/router.py) |

### ۲-ب) همهٔ عملیات

| متد | مسیر | نگهبان | نقش‌ها | سطحِ مصرف‌کننده |
|---|---|---|---|---|
| `GET` | `/api/v1/admin/analytics/churn-risk` | permission | manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/admin/analytics/leaderboards` | permission | manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/admin/attendance` | permission | coach, reception, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/admin/attention` | permission | coach, reception, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/admin/audit` | permission | manager, admin, super_admin | ۲ |
| `GET` | `/api/v1/admin/checkins` | permission | coach, reception, manager, admin, super_admin | ۲ |
| `GET` | `/api/v1/admin/flags` | permission | manager, admin, super_admin | ۰ (بدون سطح UI) |
| `PUT` | `/api/v1/admin/flags` | permission | manager, admin, super_admin | ۲ |
| `GET` | `/api/v1/admin/flags/{key}` | permission | manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/admin/kpis` | permission | manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/admin/members-summary` | permission | coach, reception, manager, admin, super_admin | ۲ |
| `GET` | `/api/v1/admin/permissions` | permission | super_admin | ۲ |
| `POST` | `/api/v1/admin/permissions` | permission | super_admin | ۲ |
| `GET` | `/api/v1/admin/permissions/known` | permission | super_admin | ۲ |
| `DELETE` | `/api/v1/admin/permissions/{grant_id}` | permission | super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/admin/profile` | permission | manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/admin/retention` | permission | super_admin | ۱ |
| `POST` | `/api/v1/admin/retention/run` | permission | super_admin | ۱ |
| `GET` | `/api/v1/admin/setup-checklist` | permission | coach, reception, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/admin/users` | permission | super_admin | ۲ |
| `POST` | `/api/v1/admin/users/{user_id}/lock` | permission | super_admin | ۰ (بدون سطح UI) |
| `DELETE` | `/api/v1/admin/users/{user_id}/role` | permission | super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/admin/users/{user_id}/role` | permission | super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/admin/users/{user_id}/unlock` | permission | super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/ai/nutrition/generate` | permission | member, coach, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/ai/program/generate` | permission | member, coach, manager, admin, super_admin | ۲ |
| `POST` | `/api/v1/ai/suggest-weight` | permission | member, coach, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/assessments` | permission | coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/assessments/jp7` | permission | coach, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/assessments/jp7/member/{member_id}/trend` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/assessments/limb` | permission | member, coach, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/assessments/limb/member/{member_id}/report` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/assessments/member/{member_id}` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/assessments/{assessment_id}` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/auth/logout` | عمومی | member, coach, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/auth/logout-all` | — | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/auth/otp/request` | عمومی | member, coach, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/auth/otp/verify` | عمومی | member, coach, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/auth/phone-change/confirm` | — | member, coach, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/auth/phone-change/request` | — | member, coach, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/auth/phone-change/verify-old` | — | member, coach, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/auth/refresh` | — | member, coach, reception, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/auth/sessions` | — | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `DELETE` | `/api/v1/auth/sessions/{session_id}` | — | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/axis-assessments` | permission | coach, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/axis-assessments/member/{member_id}` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/axis-assessments/{assessment_id}/matrix` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/axis-assessments/{assessment_id}/review` | permission | manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/chat/conversations` | permission | member, coach, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/chat/conversations` | permission | member, coach, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/chat/conversations/{conversation_id}/messages` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/chat/conversations/{conversation_id}/messages` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/chat/conversations/{conversation_id}/read` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/classes` | permission | member, coach, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/classes` | permission | coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/classes/book` | permission | member, coach, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/classes/cancel` | permission | member, coach, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/classes/{class_id}/roster` | permission | coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/expenses` | grant:finance.read, permission | manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/expenses` | grant:finance.write, permission | manager, admin, super_admin | ۱ |
| `DELETE` | `/api/v1/expenses/{expense_id}` | grant:finance.write, permission | manager, admin, super_admin | ۰ (بدون سطح UI) |
| `PATCH` | `/api/v1/expenses/{expense_id}` | grant:finance.write, permission | manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/expenses/{expense_id}/receipt` | grant:finance.read, permission | manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/expenses/{expense_id}/receipt` | grant:finance.write, permission | manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/face/checkin` | permission | member, coach, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/face/checkin-qr` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/face/checkins/{checkin_id}/exit` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/face/consent` | permission | member, coach, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/face/consent/revoke` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/face/deep-status` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/face/enroll` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `DELETE` | `/api/v1/face/enroll/{member_id}` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/face/privacy-notice` | permission | member, coach, reception, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/face/qr-token` | permission | member, coach, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/finance/reports/daily/{run_date}` | grant:finance.read, permission | manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/finance/reports/period` | grant:finance.read, permission | manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/finance/reports/schedule` | grant:finance.read, permission | manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/finance/reports/schedule/{job_key}/run` | grant:finance.write, permission | manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/health/ready` | عمومی | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/history` | permission | coach, reception, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/library/exercises` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/library/exercises/{exercise_id}` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/members` | permission | coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/members` | permission | coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/members/duplicates` | permission | coach, reception, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/members/me` | permission | member, coach, reception, manager, admin, super_admin | ۴ |
| `PUT` | `/api/v1/members/me` | permission | member, coach, reception, manager, admin, super_admin | ۲ |
| `GET` | `/api/v1/members/me/checkins` | permission | member | ۱ |
| `GET` | `/api/v1/members/me/face-consent` | permission | member, coach, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/members/memberships` | permission | coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/members/memberships/from-plan` | permission | coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/members/memberships/plans` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/members/memberships/{membership_id}/invoice` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/members/merge` | permission, roles | manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/members/{member_id}` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `PATCH` | `/api/v1/members/{member_id}` | permission | coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/members/{member_id}/memberships` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/metrics` | metrics_token | — | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/notifications` | permission | manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/notifications/member/{member_id}` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/notifications/reminders/member/{member_id}` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/notifications/{notification_id}/read` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/nutrition/food-logs` | permission | member, coach, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/nutrition/food-logs/member/{member_id}/daily` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/nutrition/foods` | permission | member, coach, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/nutrition/member/{member_id}/adaptive` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/nutrition/plans` | permission | coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/nutrition/plans/member/{member_id}` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/nutrition/plans/{plan_id}/approve` | permission | coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/nutrition/weight-logs` | permission | member, coach, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/payments` | permission | member, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/payments` | permission | member, reception, manager, admin, super_admin | ۲ |
| `GET` | `/api/v1/payments/coupons` | grant:finance.write, permission | member, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/payments/coupons` | grant:finance.write, permission | reception, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/payments/finance/anomalies` | grant:finance.read, permission | manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/payments/finance/commission` | grant:finance.write, permission | manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/payments/finance/export.csv` | grant:finance.read, permission | manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/payments/finance/summary` | grant:finance.read, permission | manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/payments/invoice/{member_id}` | permission | member, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/payments/ledger/{entry_id}/reverse` | grant:finance.write, permission | reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/payments/ledger/{member_id}` | permission | member, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/payments/wallet/charge` | grant:finance.write, permission | reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/payments/wallet/pay` | permission | member, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/payments/wallet/{member_id}` | permission | member, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/payments/wallet/{member_id}/transactions` | permission | member, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/payments/{payment_id}/approve` | grant:finance.write, permission | reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/payments/{payment_id}/callback` | permission | member, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/payments/{payment_id}/fail` | permission | reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/payments/{payment_id}/gateway-return` | عمومی | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/payments/{payment_id}/receipt` | permission | member, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/payments/{payment_id}/receipt` | permission | member, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/payments/{payment_id}/refund` | grant:finance.write, permission, roles | manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/payments/{payment_id}/reject` | grant:finance.write, permission | reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/payments/{payment_id}/start` | permission | member, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/payments/{payment_id}/verify` | grant:finance.write, permission | reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/population/gate-check` | permission | member, coach, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/population/intake/next` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/population/paths` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/programs` | permission | coach, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/programs/from-engine` | permission | coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/programs/member/{member_id}` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/programs/member/{member_id}/readiness` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/programs/member/{member_id}/volume` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/programs/set-feedback` | permission | member, coach, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/programs/sync/set-feedback` | permission | member, coach, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/programs/{program_id}` | permission | member, coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/programs/{program_id}/approve` | permission | coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/programs/{program_id}/reject` | permission | coach, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/push/public-key` | عمومی | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/push/subscribe` | permission | member, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/push/unsubscribe` | permission | member, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/reports/confidential/{member_id}` | grant:reports.confidential, permission | coach, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/shop/cart` | permission | member, coach, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/shop/cart` | permission | member, reception, manager, admin, super_admin | ۱ |
| `DELETE` | `/api/v1/shop/cart/{item_id}` | permission | member, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `PATCH` | `/api/v1/shop/cart/{item_id}` | permission | member, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/shop/categories` | permission | member, coach, reception, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/shop/change-requests` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/shop/change-requests` | permission | reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/shop/change-requests/{request_id}/review` | permission | super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/shop/checkout` | permission | member, reception, manager, admin, super_admin | ۱ |
| `GET` | `/api/v1/shop/gateways` | permission | member, coach, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/shop/gateways` | permission | super_admin | ۰ (بدون سطح UI) |
| `PUT` | `/api/v1/shop/gateways/{gateway_id}` | permission | super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/shop/orders` | permission | member, coach, reception, manager, admin, super_admin | ۱ |
| `PATCH` | `/api/v1/shop/orders/{order_id}` | permission | reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/shop/orders/{order_id}/receipt` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/shop/prices` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `POST` | `/api/v1/shop/prices` | permission | super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/shop/products` | permission | member, coach, reception, manager, admin, super_admin | ۱ |
| `POST` | `/api/v1/shop/products` | permission | super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/shop/products/{product_id}` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `PATCH` | `/api/v1/shop/products/{product_id}` | permission | super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/shop/status` | permission | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/api/v1/updates/manifest` | عمومی | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |
| `GET` | `/health` | عمومی | member, coach, reception, manager, admin, super_admin | ۰ (بدون سطح UI) |

<a id="studio-surfaces"></a>

## ۳) سطوح استودیو

برای هر صفحه: فایل، نقش‌های مجاز (آینهٔ `roleNav.ts`)، کنترل‌های واقعی، endpointهایی که صدا می‌زند، و تست‌هایی که صفحه را import می‌کنند.

| صفحه | فایل | نقش‌ها | کنترل | endpoint | تست |
|---|---|---|---|---|---|
| [Analytics](#surf-studio-page-analytics) | `Analytics.tsx` | ۴ | ۲ | ۲ | ۰ |
| [Assessment](#surf-studio-page-assessment) | `Assessment.tsx` | ۵ | ۸ | ۵ | ۱ |
| [Chat](#surf-studio-page-chat) | `Chat.tsx` | ۶ | ۸ | ۴ | ۱ |
| [CheckIn](#surf-studio-page-checkin) | `CheckIn.tsx` | ۶ | ۶ | ۲ | ۲ |
| [Classes](#surf-studio-page-classes) | `Classes.tsx` | ۵ | ۳ | ۴ | ۲ |
| [ControlCenter](#surf-studio-page-controlcenter) | `ControlCenter.tsx` | ۰ | ۱۰ | ۱۴ | ۱ |
| [Dashboard](#surf-studio-page-dashboard) | `Dashboard.tsx` | ۶ | ۶ | ۵ | ۱ |
| [Expenses](#surf-studio-page-expenses) | `Expenses.tsx` | ۳ | ۱۱ | ۴ | ۳ |
| [Finance](#surf-studio-page-finance) | `Finance.tsx` | ۳ | ۲۴ | ۱۳ | ۱ |
| [History](#surf-studio-page-history) | `History.tsx` | ۵ | ۶ | ۱ | ۱ |
| [Landing](#surf-studio-page-landing) | `Landing.tsx` | ۰ | ۰ | ۰ | ۱ |
| [Login](#surf-studio-page-login) | `Login.tsx` | ۰ | ۳ | ۰ | ۱ |
| [MemberAccount](#surf-studio-page-memberaccount) | `MemberAccount.tsx` | ۰ | ۴ | ۱ | ۱ |
| [Members](#surf-studio-page-members) | `Members.tsx` | ۵ | ۱۷ | ۵ | ۱ |
| [Nutrition](#surf-studio-page-nutrition) | `Nutrition.tsx` | ۵ | ۱۱ | ۴ | ۲ |
| [Payments](#surf-studio-page-payments) | `Payments.tsx` | ۴ | ۹ | ۵ | ۱ |
| [Programs](#surf-studio-page-programs) | `Programs.tsx` | ۵ | ۱۱ | ۶ | ۲ |
| [Settings](#surf-studio-page-settings) | `Settings.tsx` | ۲ | ۱۵ | ۱۱ | ۲ |
| [Shop](#surf-studio-page-shop) | `Shop.tsx` | ۶ | ۴۱ | ۰ | ۱ |

<a id="surf-studio-page-analytics"></a>

### Analytics

- فایل: [`mp-app/studio/src/pages/Analytics.tsx](../../mp-app/studio/src/pages/Analytics.tsx)
- نقش‌ها: `super_admin`, `admin`, `manager`, `coach`
- چرا این نقش‌ها: تحلیل عملکرد؛ پذیرش داده‌ای برای تحلیل ندارد
- کنترل‌ها: ۲ دکمه

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `GET` | `/api/v1/admin/analytics/churn-risk` | permission | manager, admin, super_admin |
| `GET` | `/api/v1/admin/analytics/leaderboards` | permission | manager, admin, super_admin |

- تست‌ها: **هیچ** (در بخش ۹ ثبت شده)

<a id="surf-studio-page-assessment"></a>

### Assessment

- فایل: [`mp-app/studio/src/pages/Assessment.tsx](../../mp-app/studio/src/pages/Assessment.tsx)
- نقش‌ها: `super_admin`, `admin`, `manager`, `coach`, `member`
- چرا این نقش‌ها: ارزیابی خودِ عضو مجاز است
- کنترل‌ها: ۵ دکمه · ۲ ورودی · ۱ انتخابی

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `POST` | `/api/v1/assessments/jp7` | permission | coach, manager, admin, super_admin |
| `GET` | `/api/v1/assessments/jp7/member/*/trend` | permission | member, coach, manager, admin, super_admin |
| `POST` | `/api/v1/assessments/limb` | permission | member, coach, manager, admin, super_admin |
| `GET` | `/api/v1/assessments/limb/member/*/report` | permission | member, coach, manager, admin, super_admin |
| `GET` | `/api/v1/notifications/reminders/member/*` | permission | member, coach, reception, manager, admin, super_admin |

- تست‌ها: [`jp7Trend.test.tsx`](../../mp-app/studio/tests/jp7Trend.test.tsx)

<a id="surf-studio-page-chat"></a>

### Chat

- فایل: [`mp-app/studio/src/pages/Chat.tsx](../../mp-app/studio/src/pages/Chat.tsx)
- نقش‌ها: `super_admin`, `admin`, `manager`, `coach`, `reception`, `member`
- چرا این نقش‌ها: چت برای همهٔ نقش‌ها باز است
- کنترل‌ها: ۷ دکمه · ۱ ورودی

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `POST` | `/api/v1/chat/conversations` | permission | member, coach, manager, admin, super_admin |
| `GET` | `/api/v1/chat/conversations/*/messages` | permission | member, coach, manager, admin, super_admin |
| `POST` | `/api/v1/chat/conversations/*/messages` | permission | member, coach, manager, admin, super_admin |
| `POST` | `/api/v1/chat/conversations/*/read` | permission | member, coach, manager, admin, super_admin |

- تست‌ها: [`chatPage.test.tsx`](../../mp-app/studio/tests/chatPage.test.tsx)

<a id="surf-studio-page-checkin"></a>

### CheckIn

- فایل: [`mp-app/studio/src/pages/CheckIn.tsx](../../mp-app/studio/src/pages/CheckIn.tsx)
- نقش‌ها: `super_admin`, `admin`, `manager`, `coach`, `reception`, `member`
- چرا این نقش‌ها: حضور برای همه
- کنترل‌ها: ۵ دکمه · ۱ ورودی

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `GET` | `/api/v1/admin/checkins` | permission | coach, reception, manager, admin, super_admin |
| `POST` | `/api/v1/face/checkin` | permission | member, coach, reception, manager, admin, super_admin |

- تست‌ها: [`checkInPage.test.tsx`](../../mp-app/studio/tests/checkInPage.test.tsx) · [`offlineCheckinQueue.test.tsx`](../../mp-app/studio/tests/offlineCheckinQueue.test.tsx)

<a id="surf-studio-page-classes"></a>

### Classes

- فایل: [`mp-app/studio/src/pages/Classes.tsx](../../mp-app/studio/src/pages/Classes.tsx)
- نقش‌ها: `super_admin`, `admin`, `manager`, `coach`, `reception`
- چرا این نقش‌ها: ظرفیت و رزرو کلاس دادهٔ عملیاتی کارکنان است؛ نقش member به اپ عضو هدایت می‌شود
- کنترل‌ها: ۲ دکمه · ۱ ورودی

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `GET` | `/api/v1/admin/checkins` | permission | coach, reception, manager, admin, super_admin |
| `GET` | `/api/v1/classes/*/roster` | permission | coach, reception, manager, admin, super_admin |
| `POST` | `/api/v1/classes/book` | permission | member, coach, manager, admin, super_admin |
| `POST` | `/api/v1/classes/cancel` | permission | member, coach, manager, admin, super_admin |

- تست‌ها: [`classRoster.test.tsx`](../../mp-app/studio/tests/classRoster.test.tsx) · [`staffClassesGate.test.tsx`](../../mp-app/studio/tests/staffClassesGate.test.tsx)

<a id="surf-studio-page-controlcenter"></a>

### ControlCenter

- فایل: [`mp-app/studio/src/pages/ControlCenter.tsx](../../mp-app/studio/src/pages/ControlCenter.tsx)
- کنترل‌ها: ۵ دکمه · ۵ انتخابی

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `GET` | `/api/v1/admin/audit` | permission | manager, admin, super_admin |
| `PUT` | `/api/v1/admin/flags` | permission | manager, admin, super_admin |
| `GET` | `/api/v1/admin/permissions` | permission | super_admin |
| `POST` | `/api/v1/admin/permissions` | permission | super_admin |
| `DELETE` | `/api/v1/admin/permissions/*` | permission | super_admin |
| `GET` | `/api/v1/admin/permissions/known` | permission | super_admin |
| `GET` | `/api/v1/admin/profile` | permission | manager, admin, super_admin |
| `GET` | `/api/v1/admin/retention` | permission | super_admin |
| `POST` | `/api/v1/admin/retention/run` | permission | super_admin |
| `GET` | `/api/v1/admin/users` | permission | super_admin |
| `POST` | `/api/v1/admin/users/*/lock` | permission | super_admin |
| `DELETE` | `/api/v1/admin/users/*/role` | permission | super_admin |
| `POST` | `/api/v1/admin/users/*/role` | permission | super_admin |
| `POST` | `/api/v1/admin/users/*/unlock` | permission | super_admin |

- تست‌ها: [`controlCenter.test.tsx`](../../mp-app/studio/tests/controlCenter.test.tsx)

<a id="surf-studio-page-dashboard"></a>

### Dashboard

- فایل: [`mp-app/studio/src/pages/Dashboard.tsx](../../mp-app/studio/src/pages/Dashboard.tsx)
- نقش‌ها: `super_admin`, `admin`, `manager`, `coach`, `reception`, `member`
- چرا این نقش‌ها: خلاصهٔ روز برای همه
- کنترل‌ها: ۶ دکمه
- دکمه‌ها: «تلاش دوباره»

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `GET` | `/api/v1/admin/attendance` | permission | coach, reception, manager, admin, super_admin |
| `GET` | `/api/v1/admin/attention` | permission | coach, reception, manager, admin, super_admin |
| `GET` | `/api/v1/admin/kpis` | permission | manager, admin, super_admin |
| `GET` | `/api/v1/admin/members-summary` | permission | coach, reception, manager, admin, super_admin |
| `GET` | `/api/v1/admin/setup-checklist` | permission | coach, reception, manager, admin, super_admin |

- تست‌ها: [`dashboard.test.tsx`](../../mp-app/studio/tests/dashboard.test.tsx)

<a id="surf-studio-page-expenses"></a>

### Expenses

- فایل: [`mp-app/studio/src/pages/Expenses.tsx](../../mp-app/studio/src/pages/Expenses.tsx)
- نقش‌ها: `super_admin`, `admin`, `manager`
- چرا این نقش‌ها: هزینه‌ها؛ خواندن finance.read و نوشتن finance.write؛ مالک همیشه مجاز است
- کنترل‌ها: ۲ دکمه · ۴ ورودی · ۲ عددی · ۱ انتخابی · ۲ دیالوگ

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `GET` | `/api/v1/expenses` | grant:finance.read, permission | manager, admin, super_admin |
| `POST` | `/api/v1/expenses` | grant:finance.write, permission | manager, admin, super_admin |
| `GET` | `/api/v1/expenses/*/receipt` | grant:finance.read, permission | manager, admin, super_admin |
| `POST` | `/api/v1/expenses/*/receipt` | grant:finance.write, permission | manager, admin, super_admin |

- تست‌ها: [`expenseReceipt.test.tsx`](../../mp-app/studio/tests/expenseReceipt.test.tsx) · [`expensesPage.test.tsx`](../../mp-app/studio/tests/expensesPage.test.tsx) · [`moneySourceGate.test.tsx`](../../mp-app/studio/tests/moneySourceGate.test.tsx)

<a id="surf-studio-page-finance"></a>

### Finance

- فایل: [`mp-app/studio/src/pages/Finance.tsx](../../mp-app/studio/src/pages/Finance.tsx)
- نقش‌ها: `super_admin`, `admin`, `manager`
- چرا این نقش‌ها: دادهٔ مالی؛ admin/manager پیش‌فرض خاموش و فقط با finance.read یا finance.write
- کنترل‌ها: ۱۲ دکمه · ۸ ورودی · ۲ انتخابی · ۲ دیالوگ
- دکمه‌ها: «خلاصهٔ مالی» · «دانلود CSV حسابداری» · «محاسبه» · «بازگشت وجه» · «پاک کردن»

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `GET` | `/api/v1/finance/reports/period` | grant:finance.read, permission | manager, admin, super_admin |
| `POST` | `/api/v1/payments` | permission | member, reception, manager, admin, super_admin |
| `POST` | `/api/v1/payments/*/approve` | grant:finance.write, permission | reception, manager, admin, super_admin |
| `POST` | `/api/v1/payments/*/fail` | permission | reception, manager, admin, super_admin |
| `GET` | `/api/v1/payments/*/receipt` | permission | member, reception, manager, admin, super_admin |
| `POST` | `/api/v1/payments/*/refund` | grant:finance.write, permission, roles | manager, admin, super_admin |
| `POST` | `/api/v1/payments/*/reject` | grant:finance.write, permission | reception, manager, admin, super_admin |
| `POST` | `/api/v1/payments/*/verify` | grant:finance.write, permission | reception, manager, admin, super_admin |
| `POST` | `/api/v1/payments/coupons` | grant:finance.write, permission | reception, manager, admin, super_admin |
| `GET` | `/api/v1/payments/finance/anomalies` | grant:finance.read, permission | manager, admin, super_admin |
| `POST` | `/api/v1/payments/finance/commission` | grant:finance.write, permission | manager, admin, super_admin |
| `GET` | `/api/v1/payments/finance/summary` | grant:finance.read, permission | manager, admin, super_admin |
| `GET` | `/api/v1/payments/ledger/*` | permission | member, reception, manager, admin, super_admin |

- تست‌ها: [`financePage.test.tsx`](../../mp-app/studio/tests/financePage.test.tsx)

<a id="surf-studio-page-history"></a>

### History

- فایل: [`mp-app/studio/src/pages/History.tsx](../../mp-app/studio/src/pages/History.tsx)
- نقش‌ها: `super_admin`, `admin`, `manager`, `coach`, `reception`
- چرا این نقش‌ها: تاریخچهٔ پرداخت/حضور برای نقش‌های عملیاتی با بازهٔ محدود؛ عضو و مهمان نه
- کنترل‌ها: ۵ دکمه · ۱ ورودی

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `GET` | `/api/v1/history` | permission | coach, reception, manager, admin, super_admin |

- تست‌ها: [`historyPage.test.tsx`](../../mp-app/studio/tests/historyPage.test.tsx)

<a id="surf-studio-page-landing"></a>

### Landing

- فایل: [`mp-app/studio/src/pages/Landing.tsx](../../mp-app/studio/src/pages/Landing.tsx)
- کنترل‌ها: — (فقط نمایش)
- endpoint: — (بدون فراخوانی سرور)

- تست‌ها: [`landing.test.tsx`](../../mp-app/studio/tests/landing.test.tsx)

<a id="surf-studio-page-login"></a>

### Login

- فایل: [`mp-app/studio/src/pages/Login.tsx](../../mp-app/studio/src/pages/Login.tsx)
- کنترل‌ها: ۳ دکمه
- endpoint: — (بدون فراخوانی سرور)

- تست‌ها: [`login.test.tsx`](../../mp-app/studio/tests/login.test.tsx)

<a id="surf-studio-page-memberaccount"></a>

### MemberAccount

- فایل: [`mp-app/studio/src/pages/MemberAccount.tsx](../../mp-app/studio/src/pages/MemberAccount.tsx)
- کنترل‌ها: ۴ دکمه
- دکمه‌ها: «تلاش دوباره»

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `GET` | `/api/v1/members/me` | permission | member, coach, reception, manager, admin, super_admin |

- تست‌ها: [`memberAccountPage.test.tsx`](../../mp-app/studio/tests/memberAccountPage.test.tsx)

<a id="surf-studio-page-members"></a>

### Members

- فایل: [`mp-app/studio/src/pages/Members.tsx](../../mp-app/studio/src/pages/Members.tsx)
- نقش‌ها: `super_admin`, `admin`, `manager`, `coach`, `reception`
- چرا این نقش‌ها: عضو عادی فهرست اعضا را نمی‌بیند
- کنترل‌ها: ۱۰ دکمه · ۳ ورودی · ۱ عددی · ۳ انتخابی
- دکمه‌ها: «تلاش دوباره»

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `GET` | `/api/v1/admin/members-summary` | permission | coach, reception, manager, admin, super_admin |
| `POST` | `/api/v1/ai/program/generate` | permission | member, coach, manager, admin, super_admin |
| `GET` | `/api/v1/axis-assessments/*/matrix` | permission | member, coach, manager, admin, super_admin |
| `GET` | `/api/v1/members/*` | permission | member, coach, reception, manager, admin, super_admin |
| `GET` | `/api/v1/members/duplicates` | permission | coach, reception, manager, admin, super_admin |

- تست‌ها: [`staffMemberDetail.test.tsx`](../../mp-app/studio/tests/staffMemberDetail.test.tsx)

<a id="surf-studio-page-nutrition"></a>

### Nutrition

- فایل: [`mp-app/studio/src/pages/Nutrition.tsx](../../mp-app/studio/src/pages/Nutrition.tsx)
- نقش‌ها: `super_admin`, `admin`, `manager`, `coach`, `member`
- چرا این نقش‌ها: عضو برنامهٔ غذایی خودش
- کنترل‌ها: ۸ دکمه · ۲ ورودی · ۱ انتخابی

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `POST` | `/api/v1/nutrition/food-logs` | permission | member, coach, manager, admin, super_admin |
| `GET` | `/api/v1/nutrition/food-logs/member/*/daily` | permission | member, coach, manager, admin, super_admin |
| `GET` | `/api/v1/nutrition/member/*/adaptive` | permission | member, coach, manager, admin, super_admin |
| `POST` | `/api/v1/nutrition/weight-logs` | permission | member, coach, manager, admin, super_admin |

- تست‌ها: [`nutritionNoMemberSentinel.test.tsx`](../../mp-app/studio/tests/nutritionNoMemberSentinel.test.tsx) · [`nutritionPage.test.tsx`](../../mp-app/studio/tests/nutritionPage.test.tsx)

<a id="surf-studio-page-payments"></a>

### Payments

- فایل: [`mp-app/studio/src/pages/Payments.tsx](../../mp-app/studio/src/pages/Payments.tsx)
- نقش‌ها: `super_admin`, `admin`, `manager`, `reception`
- چرا این نقش‌ها: ثبت و جست‌وجوی پرداخت عملیاتی؛ مستقل از گزارش مالی و مجوز شخصی آن
- کنترل‌ها: ۷ دکمه · ۱ ورودی · ۱ انتخابی
- دکمه‌ها: «بازگشت وجه» · «پاک کردن»

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `POST` | `/api/v1/payments` | permission | member, reception, manager, admin, super_admin |
| `POST` | `/api/v1/payments/*/fail` | permission | reception, manager, admin, super_admin |
| `GET` | `/api/v1/payments/*/receipt` | permission | member, reception, manager, admin, super_admin |
| `POST` | `/api/v1/payments/*/refund` | grant:finance.write, permission, roles | manager, admin, super_admin |
| `POST` | `/api/v1/payments/*/verify` | grant:finance.write, permission | reception, manager, admin, super_admin |

- تست‌ها: [`paymentsPage.test.tsx`](../../mp-app/studio/tests/paymentsPage.test.tsx)

<a id="surf-studio-page-programs"></a>

### Programs

- فایل: [`mp-app/studio/src/pages/Programs.tsx](../../mp-app/studio/src/pages/Programs.tsx)
- نقش‌ها: `super_admin`, `admin`, `manager`, `coach`, `member`
- چرا این نقش‌ها: عضو برنامهٔ خودش را می‌بیند
- کنترل‌ها: ۱۰ دکمه · ۱ دیالوگ

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `POST` | `/api/v1/ai/suggest-weight` | permission | member, coach, manager, admin, super_admin |
| `GET` | `/api/v1/programs` | permission | coach, reception, manager, admin, super_admin |
| `POST` | `/api/v1/programs/*/approve` | permission | coach, manager, admin, super_admin |
| `POST` | `/api/v1/programs/*/reject` | permission | coach, manager, admin, super_admin |
| `GET` | `/api/v1/programs/member/*/readiness` | permission | member, coach, manager, admin, super_admin |
| `GET` | `/api/v1/programs/member/*/volume` | permission | member, coach, manager, admin, super_admin |

- تست‌ها: [`offlineCacheWiring.test.tsx`](../../mp-app/studio/tests/offlineCacheWiring.test.tsx) · [`programsPage.test.tsx`](../../mp-app/studio/tests/programsPage.test.tsx)

<a id="surf-studio-page-settings"></a>

### Settings

- فایل: [`mp-app/studio/src/pages/Settings.tsx](../../mp-app/studio/src/pages/Settings.tsx)
- نقش‌ها: `super_admin`, `admin`
- چرا این نقش‌ها: تنظیمات و نقش‌ها — manager/coach/reception/member نمی‌بینند
- کنترل‌ها: ۱۱ دکمه · ۴ انتخابی
- دکمه‌ها: «قفل کردن کش آفلاین»

| متد | مسیر | نگهبان | نقش‌ها |
|---|---|---|---|
| `GET` | `/api/v1/admin/audit` | permission | manager, admin, super_admin |
| `PUT` | `/api/v1/admin/flags` | permission | manager, admin, super_admin |
| `GET` | `/api/v1/admin/permissions` | permission | super_admin |
| `POST` | `/api/v1/admin/permissions` | permission | super_admin |
| `DELETE` | `/api/v1/admin/permissions/*` | permission | super_admin |
| `GET` | `/api/v1/admin/permissions/known` | permission | super_admin |
| `GET` | `/api/v1/admin/users` | permission | super_admin |
| `POST` | `/api/v1/admin/users/*/lock` | permission | super_admin |
| `DELETE` | `/api/v1/admin/users/*/role` | permission | super_admin |
| `POST` | `/api/v1/admin/users/*/role` | permission | super_admin |
| `POST` | `/api/v1/admin/users/*/unlock` | permission | super_admin |

- تست‌ها: [`offlineCacheWiring.test.tsx`](../../mp-app/studio/tests/offlineCacheWiring.test.tsx) · [`settingsRole.test.tsx`](../../mp-app/studio/tests/settingsRole.test.tsx)

<a id="surf-studio-page-shop"></a>

### Shop

- فایل: [`mp-app/studio/src/pages/Shop.tsx](../../mp-app/studio/src/pages/Shop.tsx)
- نقش‌ها: `super_admin`, `admin`, `manager`, `coach`, `reception`, `member`
- چرا این نقش‌ها: فروشگاه برای همه باز است؛ تب‌ها داخلش گیت می‌شوند
- کنترل‌ها: ۲۱ دکمه · ۹ ورودی · ۵ عددی · ۵ انتخابی · ۱ دیالوگ
- دکمه‌ها: «ساخت محصول» · «ثبت / به‌روزرسانی قیمت» · «ثبت درگاه» · «ارسال برای تأیید» · «انصراف»
- endpoint: — (بدون فراخوانی سرور)

- تست‌ها: [`shopPage.test.tsx`](../../mp-app/studio/tests/shopPage.test.tsx)

<a id="member-surfaces"></a>

## ۴) سطوح عضو (PWA مشترک)

مسیرهای عضو از `src/lib/navigation.ts` خوانده می‌شوند؛ پوستهٔ عضو در `src/App.tsx` است و نوار ناوبری‌اش در عرض باریک می‌شکند (گیت G53 سرریز افقی را می‌سنجد).

- نوار ناوبری عضو: «خانه» · «امروز» · «ارزیابی و روند» · «تغذیه» · «کلاس و رزرو» · «حضور» · «پرداخت و فیش» · «اعلان‌ها» · «گفتگو» · «کیف پول» · «فروشگاه»

| مسیر | توضیح |
|---|---|
| `/member` | صفحهٔ عضو |
| `/member/today` | صفحهٔ عضو |
| `/member/progress` | صفحهٔ عضو |
| `/member/nutrition` | صفحهٔ عضو |
| `/member/classes` | صفحهٔ عضو |
| `/member/checkin` | صفحهٔ عضو |
| `/member/wallet` | صفحهٔ عضو |
| `/member/shop` | صفحهٔ عضو |
| `/member/payments` | صفحهٔ عضو |
| `/member/inbox` | صفحهٔ عضو |
| `/member/chat` | صفحهٔ عضو |

- صفحه‌های عضو در استودیو: [`MemberAccount.tsx`](../../mp-app/studio/src/pages/MemberAccount.tsx) · [`Members.tsx`](../../mp-app/studio/src/pages/Members.tsx)

<a id="flutter-client"></a>

## ۵) کلاینت فلاتر

| ویژگی | فایل | endpoint | تست |
|---|---|---|---|
| [assessment14](#surf-client-feature-assessment14) | `mp-app/client/lib/features/assessment14` | ۳ | ۱ |
| [auth](#surf-client-feature-auth) | `mp-app/client/lib/features/auth` | ۱ | ۰ |
| [bodycomp](#surf-client-feature-bodycomp) | `mp-app/client/lib/features/bodycomp` | ۱ | ۱ |
| [chat](#surf-client-feature-chat) | `mp-app/client/lib/features/chat` | ۴ | ۱ |
| [checkin](#surf-client-feature-checkin) | `mp-app/client/lib/features/checkin` | ۵ | ۳ |
| [classes](#surf-client-feature-classes) | `mp-app/client/lib/features/classes` | ۰ | ۱ |
| [feedback](#surf-client-feature-feedback) | `mp-app/client/lib/features/feedback` | ۱ | ۲ |
| [home](#surf-client-feature-home) | `mp-app/client/lib/features/home` | ۰ | ۲ |
| [intake](#surf-client-feature-intake) | `mp-app/client/lib/features/intake` | ۵ | ۰ |
| [notifications](#surf-client-feature-notifications) | `mp-app/client/lib/features/notifications` | ۰ | ۱ |
| [nutrition](#surf-client-feature-nutrition) | `mp-app/client/lib/features/nutrition` | ۰ | ۲ |
| [profile](#surf-client-feature-profile) | `mp-app/client/lib/features/profile` | ۵ | ۲ |
| [progress](#surf-client-feature-progress) | `mp-app/client/lib/features/progress` | ۱ | ۰ |
| [shell](#surf-client-feature-shell) | `mp-app/client/lib/features/shell` | ۰ | ۰ |
| [shop](#surf-client-feature-shop) | `mp-app/client/lib/features/shop` | ۳ | ۲ |
| [today](#surf-client-feature-today) | `mp-app/client/lib/features/today` | ۰ | ۴ |
| [wallet](#surf-client-feature-wallet) | `mp-app/client/lib/features/wallet` | ۱ | ۱ |
| [core](#surf-client-feature-core) | `mp-app/client/lib/core` | ۱۹ | ۰ |

<a id="surf-client-feature-assessment14"></a>

### assessment14

- پوشه: [`mp-app/client/lib/features/assessment14`](../../mp-app/client/lib/features/assessment14)
- endpointها: `GET /api/v1/axis-assessments/*/matrix` · `GET /api/v1/axis-assessments/member/*` · `POST /api/v1/axis-assessments`
- تست‌ها: assessment14_page_test.dart

<a id="surf-client-feature-auth"></a>

### auth

- پوشه: [`mp-app/client/lib/features/auth`](../../mp-app/client/lib/features/auth)
- endpointها: `POST /api/v1/auth/otp/request`
- تست‌ها: **هیچ**

<a id="surf-client-feature-bodycomp"></a>

### bodycomp

- پوشه: [`mp-app/client/lib/features/bodycomp`](../../mp-app/client/lib/features/bodycomp)
- endpointها: `GET /api/v1/assessments/jp7/member/*/trend`
- تست‌ها: bodycomp_real_data_test.dart

<a id="surf-client-feature-chat"></a>

### chat

- پوشه: [`mp-app/client/lib/features/chat`](../../mp-app/client/lib/features/chat)
- endpointها: `GET /api/v1/chat/conversations` · `GET /api/v1/chat/conversations/*/messages` · `POST /api/v1/chat/conversations/*/messages` · `POST /api/v1/chat/conversations/*/read`
- تست‌ها: member_chat_page_test.dart

<a id="surf-client-feature-checkin"></a>

### checkin

- پوشه: [`mp-app/client/lib/features/checkin`](../../mp-app/client/lib/features/checkin)
- endpointها: `GET /api/v1/face/privacy-notice` · `GET /api/v1/face/qr-token` · `GET /api/v1/members/me/checkins` · `GET /api/v1/members/me/face-consent` · `POST /api/v1/face/consent`
- تست‌ها: face_consent_gate_test.dart, member_checkin_history_test.dart, qr_biometric_gate_test.dart

<a id="surf-client-feature-classes"></a>

### classes

- پوشه: [`mp-app/client/lib/features/classes`](../../mp-app/client/lib/features/classes)
- endpointها: — (منطق محلی/تم)
- تست‌ها: classes_cancel_test.dart

<a id="surf-client-feature-feedback"></a>

### feedback

- پوشه: [`mp-app/client/lib/features/feedback`](../../mp-app/client/lib/features/feedback)
- endpointها: `POST /api/v1/programs/set-feedback`
- تست‌ها: offline_feedback_outbox_test.dart, set_feedback_sheet_test.dart

<a id="surf-client-feature-home"></a>

### home

- پوشه: [`mp-app/client/lib/features/home`](../../mp-app/client/lib/features/home)
- endpointها: — (منطق محلی/تم)
- تست‌ها: home_banner_test.dart, home_page_test.dart

<a id="surf-client-feature-intake"></a>

### intake

- پوشه: [`mp-app/client/lib/features/intake`](../../mp-app/client/lib/features/intake)
- endpointها: `GET /api/v1/members/me` · `POST /api/v1/ai/nutrition/generate` · `POST /api/v1/ai/program/generate` · `POST /api/v1/population/gate-check` · `PUT /api/v1/members/me`
- تست‌ها: **هیچ**

<a id="surf-client-feature-notifications"></a>

### notifications

- پوشه: [`mp-app/client/lib/features/notifications`](../../mp-app/client/lib/features/notifications)
- endpointها: — (منطق محلی/تم)
- تست‌ها: notifications_page_test.dart

<a id="surf-client-feature-nutrition"></a>

### nutrition

- پوشه: [`mp-app/client/lib/features/nutrition`](../../mp-app/client/lib/features/nutrition)
- endpointها: — (منطق محلی/تم)
- تست‌ها: adaptive_nutrition_test.dart, nutrition_food_log_test.dart

<a id="surf-client-feature-profile"></a>

### profile

- پوشه: [`mp-app/client/lib/features/profile`](../../mp-app/client/lib/features/profile)
- endpointها: `GET /api/v1/members/me` · `POST /api/v1/auth/phone-change/confirm` · `POST /api/v1/auth/phone-change/request` · `POST /api/v1/auth/phone-change/verify-old` · `PUT /api/v1/members/me`
- تست‌ها: logout_button_test.dart, phone_change_dialog_test.dart

<a id="surf-client-feature-progress"></a>

### progress

- پوشه: [`mp-app/client/lib/features/progress`](../../mp-app/client/lib/features/progress)
- endpointها: `GET /api/v1/assessments/member/*`
- تست‌ها: **هیچ**

<a id="surf-client-feature-shell"></a>

### shell

- پوشه: [`mp-app/client/lib/features/shell`](../../mp-app/client/lib/features/shell)
- endpointها: — (منطق محلی/تم)
- تست‌ها: **هیچ**

<a id="surf-client-feature-shop"></a>

### shop

- پوشه: [`mp-app/client/lib/features/shop`](../../mp-app/client/lib/features/shop)
- endpointها: `DELETE /api/v1/shop/cart/*` · `POST /api/v1/shop/cart` · `POST /api/v1/shop/checkout`
- تست‌ها: shop_orders_receipt_test.dart, shop_page_test.dart

<a id="surf-client-feature-today"></a>

### today

- پوشه: [`mp-app/client/lib/features/today`](../../mp-app/client/lib/features/today)
- endpointها: — (منطق محلی/تم)
- تست‌ها: readiness_card_test.dart, today_controller_test.dart, today_page_test.dart, volume_card_test.dart

<a id="surf-client-feature-wallet"></a>

### wallet

- پوشه: [`mp-app/client/lib/features/wallet`](../../mp-app/client/lib/features/wallet)
- endpointها: `GET /api/v1/payments/wallet/*/transactions`
- تست‌ها: wallet_history_test.dart

<a id="surf-client-feature-core"></a>

### core

- پوشه: [`mp-app/client/lib/core`](../../mp-app/client/lib/core)
- endpointها: `GET /api/v1/classes` · `GET /api/v1/members/*/memberships` · `GET /api/v1/members/me` · `GET /api/v1/nutrition/food-logs/member/*/daily` · `GET /api/v1/nutrition/foods` · `GET /api/v1/nutrition/plans/member/*` · `GET /api/v1/payments` · `GET /api/v1/payments/wallet/*` · `GET /api/v1/programs/member/*` · `GET /api/v1/shop/cart` · `GET /api/v1/shop/categories` · `GET /api/v1/shop/gateways` · `GET /api/v1/shop/orders` · `GET /api/v1/shop/orders/*/receipt` · `GET /api/v1/shop/products` · `POST /api/v1/auth/logout` · `POST /api/v1/auth/otp/verify` · `POST /api/v1/auth/refresh` · `POST /api/v1/programs/sync/set-feedback`
- تست‌ها: **هیچ**

<a id="data-model"></a>

## ۶) مدل داده

۶۵ جدول؛ ستون «فایل مدل» جایی است که تعریف زندگی می‌کند.

| فایل مدل | جدول‌ها |
|---|---|
| `admin.py` | `audit_logs` · `campaigns` · `feature_flags` · `offers` |
| `ai.py` | `rule_runs` |
| `assessment.py` | `assessments` · `axis_assessments` · `axis_scores` · `domain_scores` · `field_test_results` · `jackson_pollock_measurements` · `norm_entries` |
| `auth.py` | `admin_permissions` · `otp_codes` · `phone_change_challenges` · `refresh_tokens` · `users` |
| `chat.py` | `conversations` · `messages` |
| `classes.py` | `class_bookings` · `gym_classes` |
| `content.py` | `catalog_exercises` · `catalog_sources` · `exercises` · `food_items` · `progression_ladders` · `progression_steps` |
| `face_id.py` | `biometric_consents` · `checkins` · `face_templates` |
| `finance.py` | `expense_receipts` · `expense_revisions` · `expenses` · `report_runs` |
| `membership.py` | `members` · `memberships` |
| `notification.py` | `notifications` · `push_subscriptions` |
| `nutrition.py` | `body_weight_logs` · `food_logs` · `meal_items` · `nutrition_plans` |
| `outbox.py` | `inbox_messages` · `outbox_dead_letters` · `outbox_events` |
| `payments.py` | `coupons` · `ledger_entries` · `payment_receipts` · `payments` · `wallet_transactions` |
| `programs.py` | `program_exercises` · `program_weeks` · `set_feedbacks` · `workout_programs` |
| `segment.py` | `limb_measurements` |
| `shop.py` | `cart_items` · `change_requests` · `order_items` · `orders` · `payment_gateway_configs` · `price_book` · `product_categories` · `product_variants` · `products` |
| `worker.py` | `worker_heartbeats` |

<a id="gates"></a>

## ۷) دروازه‌ها

هر دروازه یک تست است که باید بتواند قرمز شود؛ ستون «میوتیشن» همان اثبات است.

| دروازه | نام | فایل | تست | میوتیشن |
|---|---|---|---|---|
| G1 | `STAFF_WRITES_403` | `test_staff_ownership_gate.py` | ۷۰ | M1, M2, M16 |
| G2 | `STAFF_ROUTE_COMPLETENESS` | `staffRouteCompletenessGate.test.ts` | ۴ | M7 |
| G3 | `UI_LIBRARY_BUDGET` | `uiLibraryGate.test.ts` | ۴ | Q11-budget |
| G4 | `MEMBER_CHAT_NO_OPTIMISTIC` | `memberChatGate.test.tsx` | ۷ | M12b |
| G5 | `PAYMENT_NO_APPROVE` | `paymentNoApproveGate.test.tsx` | ۳ | M13a, M13b |
| G6 | `BOOKING_STATUS_FROM_SERVER` | `staffClassesGate.test.tsx` | ۹ | M14, M15b |
| G7 | `RECEIPT_REVIEW_CONTRACT` | `receiptReviewGate.test.tsx` | ۴ | M17, M18b |
| G8 | `PROGRAM_REVIEW_SERVER_TRUTH` | `programReviewGate.test.tsx` | ۴ | M19, M20 |
| G9 | `MONEY_SERVER_SOURCE` | `moneySourceGate.test.tsx` | ۵ | M21, M22 |
| G10 | `A11Y_KEYBOARD_AND_RTL` | `a11yKeyboardGate.test.tsx` | ۴ | M23, M24 |
| G11 | `GATE_INDEX_COMPLETE` | `gateIndexGate.test.tsx` | ۷ | M25, M26, M27 |
| G12 | `SEC09_ROLE_MATRIX` | `test_sec09_role_matrix_gate.py` | ۹۹۷ | M28 |
| G13 | `RETENTION_POLICY_HONOURED` | `test_retention_gate.py` | ۷ | M29, M86, M87 |
| G14 | `SEC09_POLICY_DENIED` | `test_sec09_policy_gate.py` | ۶ | M31, M32 |
| G15 | `SENSITIVE_FIELD_SCOPING` | `test_sensitive_field_gate.py` | ۴ | M33, M34 |
| G16 | `COVERAGE_THRESHOLDS_PINNED` | `test_coverage_gate.py` | ۶ | M35 |
| G17 | `SAFETY_SCREEN_GATE` | `test_m56_safety_gate.py` | ۸ | M36 |
| G18 | `FACE_SELF_ENROLL` | `test_m61_face_member_gate.py` | ۵ | M37 |
| G19 | `FINANCE_GRANT_MATRIX` | `test_sec02_grants_gate.py` | ۲۲ | M38 |
| G20 | `SESSION_POLICY_AND_REVOCATION` | `test_sec04_session_gate.py` | ۶ | M39 |
| G21 | `OTP_LOGIN_CONTRACT` | `test_sec05_otp_gate.py` | ۸ | M40 |
| G22 | `IDENTITY_FROM_SERVER` | `test_sec07_identity_gate.py` | ۵ | M41 |
| G23 | `STUDIO_ROUTE_GUARD` | `staffAuthGuardGate.test.ts` | ۵ | M42 |
| G24 | `VERIFY_AUDIT_COMPLETENESS` | `test_audit_actor_gate.py` | ۳ | M53 |
| G26 | `WEB_RUNTIME_BOUNDARY` | `webRuntimeBoundaryGate.test.ts` | ۴ | M54 |
| G27 | `DEEP_LINK_AND_RETURN` | `deepLinkReturnGate.test.ts` | ۴ | M55 |
| G28 | `PRIVACY_NO_SECRET_LOGGING` | `privacyNoSecretLoggingGate.test.ts` | ۴ | M56 |
| G25 | `INV_CROSSWALK_ACCEPTANCE` | `test_inv_acceptance_gate.py` | ۱۴ | M43…M50, M76, M77 |
| G29 | `OPS_ALERT_COVERAGE` | `test_ops_alert_gate.py` | ۱۱ | M58, M59 |
| G30 | `PRODUCTION_CONFIG_VALIDATOR` | `test_production_config_gate.py` | ۱۶ | M60 |
| G31 | `EVIDENCE_BUNDLE_MANIFEST` | `test_evidence_bundle_gate.py` | ۸ | M61 |
| G32 | `ALERT_METRICS_EXPORTED` | `test_alert_metrics_gate.py` | ۱۰ | M62, M63, M64 |
| G33 | `STATUS_MATRIX_HONEST` | `test_status_matrix_gate.py` | ۹ | M65, M66 |
| G34 | `PARTIAL_HONESTY` | `test_partial_honesty_gate.py` | ۷ | M67 |
| G35 | `WEB_SHELL_CONTRACT` | `webShellContractGate.test.ts` | ۹ | M68 |
| G36 | `RECEIPT_PRIVACY` | `test_receipt_privacy_gate.py` | ۶ | M69 |
| G37 | `CARD_TO_CARD_ONLY` | `test_card_to_card_gate.py` | ۷ | M70, M72, M73 |
| G38 | `TELEMETRY_MINIMUM` | `test_telemetry_minimum_gate.py` | ۴ | M71 |
| G39 | `FAMILY_AUDIT_COMPLETE` | `test_family_audit_gate.py` | ۱۰ | M74, M75 |
| G40 | `RELEASE_READINESS_HONEST` | `test_release_readiness_gate.py` | ۱۵ | M78…M82 + M107, M108 |
| G41 | `PUSH_VAPID_BINDING` | `test_push_vapid_gate.py` | ۶ | M83 |
| G42 | `OFFLINE_SCOPE_HONOURED` | `offlineScopeGate.test.ts` | ۷ | M84 |
| G43 | `OFFLINE_CACHE_ENCRYPTED` | `offlineCacheGate.test.ts` | ۵ | M88 |
| G44 | `SECURITY_SIGNALS_VISIBLE` | `test_security_signals_gate.py` | ۶ | M89, M90 |
| G45 | `GITLEAKS_IGNORE_WELL_FORMED` | `test_gitleaks_ignore_gate.py` | ۳ | M91, M92, M93 (M94 عمداً سبز) |
| G46 | `TREE_SCAN_SEPARATE_FROM_HISTORY` | `test_gitleaks_scan_topology_gate.py` | ۴ | M95, M96, M97, M98 (+M99 کنترلی) |
| G47 | `BACKUP_ENCRYPTED_AT_REST` | `test_backup_encryption_gate.py` | ۸ | M100…M103, M112b, M113 |
| G48 | `DEPLOYMENT_PROFILE` | `test_deployment_profile_gate.py` | ۵ | M104, M105, M106 |
| G49 | `MUTATION_SCORE_READER_IS_HONEST` | `test_mutation_score_gate.py` | ۵ | M109, M110, M111 |
| G50 | `CONTENT_SECURITY_POLICY` | `contentSecurityGate.test.ts` | ۷ | M114 |
| G51 | `A11Y_AXE_RATCHET` | `a11yRatchetGate.test.tsx` | ۲ | M115 |
| G52 | `MOTION_REDUCED_RESPECTED` | `motionRespectGate.test.ts` | ۶ | M116، M124 |
| G53 | `VISUAL_BASELINE_PINNED` | `visualBaselineGate.test.ts` | ۵ | M117، M120 |
| G54 | `RAW_PALETTE_RATCHET` | `rawPaletteGate.test.ts` | ۲ | M119 |
| G55 | `KNOWLEDGE_MAP_CURRENT` | `knowledgeMapGate.test.ts` | ۳ | M121 |
| G56 | `BRAND_SINGLE_SOURCE` | `brandGate.test.ts` | ۶ | M122، M123 |
| G57 | `BUNDLE_BUDGET_RATCHET` | `bundleBudgetGate.test.ts` | ۴ | M125 |

<a id="tooling"></a>

## ۸) ابزارها و اسکریپت‌ها

| اسکریپت | کارش |
|---|---|
| [`scripts/assemble_project_guide.py`](../../scripts/assemble_project_guide.py) | Build/check the single-file Persian project guide from its maintained chapters. |
| [`scripts/build_audit_inventory.py`](../../scripts/build_audit_inventory.py) | تولید موقت فهرست فایل‌ها، مسیرهای API، صفحه‌های استودیو و workflowها (stdlib فقط). |
| [`scripts/contract_matrix_supplement.py`](../../scripts/contract_matrix_supplement.py) | مکملِ زندهٔ `contract-matrix-raw.json` — برای endpointهایی که بعد از snapshot آمدند. |
| [`scripts/crosswalk_v2.py`](../../scripts/crosswalk_v2.py) | INV crosswalk v2 — رفع سه false-negative که بیلدر در review.md ثبت کرد. |
| [`scripts/docs_gate.py`](../../scripts/docs_gate.py) | Fast, dependency-free checks for the Git-backed AI documentation entrypoints. |
| [`scripts/evidence_bundle.py`](../../scripts/evidence_bundle.py) | QA-09 — بستهٔ شاهد (evidence bundle): یک فایل که همهٔ ادعاهای یک دور را به هم می‌بندد. |
| [`scripts/gen_flutter_theme.py`](../../scripts/gen_flutter_theme.py) | تولید ثابت‌های Dart از `mp-app/shared/design-tokens.json` (تصمیم D-3). |
| [`scripts/interaction_map.py`](../../scripts/interaction_map.py) | نقشهٔ سطح تعامل استودیو و کلاینت (فاز ۱ نقشه): سطح ← endpoint ← تست. |
| [`scripts/inv09_acceptance.py`](../../scripts/inv09_acceptance.py) | INV-09 — ماتریس پذیرش ماشین‌ساز: هر operation در `routes.json` کجا ادعا می‌شود؟ |
| [`scripts/knowledge_map.py`](../../scripts/knowledge_map.py) | knowledge_map — نقشهٔ دانش مهندسی: از کد ساخته می‌شود، نه از حافظه. |
| [`scripts/mutation_score.py`](../../scripts/mutation_score.py) | نمرهٔ جهش را از `.mutmut-cache` می‌خواند — نه از خروجی متنی `mutmut results`. |
| [`scripts/pip_audit_report.py`](../../scripts/pip_audit_report.py) | گزارش `pip-audit` برای CI-CVE-01 — «قرمز نکن، ولی پنهان هم نکن». |
| [`scripts/repo_hygiene_gate.py`](../../scripts/repo_hygiene_gate.py) | گیت بهداشت مخزن — جلوی بازگشت خاموش ابزارهای سنگین را می‌گیرد. |
| [`scripts/repowise_handoff.py`](../../scripts/repowise_handoff.py) | ساخت فایل راهنمای جامع (PROJECT-HANDOFF) از خود کد مخزن. |
| [`scripts/stage_slice.py`](../../scripts/stage_slice.py) | Stage only exact file paths named in a UTF-8 allowlist. |
| [`scripts/test_retired_signing_scan.py`](../../scripts/test_retired_signing_scan.py) | Test exact Gitleaks exceptions and the real scanner using synthetic data. |
| [`scripts/test_stage_slice.py`](../../scripts/test_stage_slice.py) | Tests for the exact-path stage helper, using disposable local Git repos. |
| [`scripts/tool_usage_gate.py`](../../scripts/tool_usage_gate.py) | tool_usage_gate — تضمین اینکه هیچ ابزار نصب‌شده‌ای از ماتریس جا نمی‌افتد. |
| [`scripts/verify_crosswalk_digests.py`](../../scripts/verify_crosswalk_digests.py) | گیت «digestهای crosswalk با HEAD می‌خوانند» — MEM-03 fix. |
| [`scripts/verify_family_audit.py`](../../scripts/verify_family_audit.py) | دور ۲۰ — اعتبارسنج حسابرسی MEM/STAFF/INV (`evidence/<date>/BATCH-E/mem-staff-inv-audit.md`). |
| [`scripts/verify_inv_crosswalks.py`](../../scripts/verify_inv_crosswalks.py) | پذیرشِ crosswalkهای INV-01…INV-08 — هر ادعا باید با همین checkout بخواند. |
| [`scripts/verify_release_readiness.py`](../../scripts/verify_release_readiness.py) | G40 `RELEASE_READINESS_HONEST` — هر بند بیرونی باید «چه، چقدر، کی» داشته باشد. |
| [`scripts/verify_status_matrix.py`](../../scripts/verify_status_matrix.py) | بستهٔ E — اعتبارسنج ماتریس وضعیت (`evidence/<date>/BATCH-E/status-matrix.md`). |
| [`scripts/quality/bundle_budget.py`](../../scripts/quality/bundle_budget.py) | دروازهٔ بودجهٔ حجم باندل — F10-11 (ratchet JS/CSS gzip). |
| [`scripts/quality/contrast_audit.py`](../../scripts/quality/contrast_audit.py) | contrast_audit — نسبت کنتراست WCAG 2.2 AA برای جفت‌های رنگِ واقعی پروژه. |
| [`scripts/quality/import_cycles.py`](../../scripts/quality/import_cycles.py) | import_cycles — چرخهٔ import را بدون نصب هیچ وابستگی‌ای پیدا می‌کند. |
| [`scripts/quality/prove_mutations.py`](../../scripts/quality/prove_mutations.py) | prove_mutations — اثبات اینکه تست‌های تازه واقعاً می‌توانند قرمز شوند. |
| [`scripts/quality/screens_diff.py`](../../scripts/quality/screens_diff.py) | screens_diff — مقایسهٔ بصری دو مجموعه اسکرین‌شات (baseline ↔ جاری). |
| [`scripts/quality/slop_scan.py`](../../scripts/quality/slop_scan.py) | slop_scan — شمارش «اسلپ» در استودیو، بدون تغییر هیچ فایلی. |
| [`scripts/quality/tool_sweep.py`](../../scripts/quality/tool_sweep.py) | tool_sweep — اجرای تک‌به‌تک دروازه‌های محلی با یک جدول PASS/FAIL/SKIP. |

<a id="gaps"></a>

## ۹) شکاف‌های اندازه‌گیری‌شده

- سطحِ بی‌تست: **۶**
  - `studio-page:Analytics` ← `mp-app/studio/src/pages/Analytics.tsx`
  - `client-feature:auth` ← `mp-app/client/lib/features/auth`
  - `client-feature:intake` ← `mp-app/client/lib/features/intake`
  - `client-feature:progress` ← `mp-app/client/lib/features/progress`
  - `client-feature:shell` ← `mp-app/client/lib/features/shell`
  - `client-feature:core` ← `mp-app/client/lib/core`
- endpointِ بدون سطح UI (فقط API/سیستم): **۱۰۸**
  - `GET /api/v1/admin/flags`
  - `GET /api/v1/admin/flags/{key}`
  - `DELETE /api/v1/admin/permissions/{grant_id}`
  - `POST /api/v1/admin/users/{user_id}/lock`
  - `DELETE /api/v1/admin/users/{user_id}/role`
  - `POST /api/v1/admin/users/{user_id}/role`
  - `POST /api/v1/admin/users/{user_id}/unlock`
  - `POST /api/v1/assessments`
  - `GET /api/v1/assessments/jp7/member/{member_id}/trend`
  - `GET /api/v1/assessments/limb/member/{member_id}/report`
  - `GET /api/v1/assessments/member/{member_id}`
  - `GET /api/v1/assessments/{assessment_id}`
  - `POST /api/v1/auth/logout-all`
  - `GET /api/v1/auth/sessions`
  - `DELETE /api/v1/auth/sessions/{session_id}`
  - `GET /api/v1/axis-assessments/member/{member_id}`
  - `GET /api/v1/axis-assessments/{assessment_id}/matrix`
  - `POST /api/v1/axis-assessments/{assessment_id}/review`
  - `GET /api/v1/chat/conversations/{conversation_id}/messages`
  - `POST /api/v1/chat/conversations/{conversation_id}/messages`
  - … و ۸۸ مورد دیگر

> این فهرست «بدهی» نیست؛ صورت‌حساب است. هر مورد یا دلیل دارد، یا کار است.
