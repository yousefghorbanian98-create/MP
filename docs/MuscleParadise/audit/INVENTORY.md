# فهرست کامل ریپو و سطوح ممیزی

> تولیدشده با `scripts/build_audit_inventory.py` — **دستی ویرایش نکنید.**

این فهرست همهٔ فایل‌های ترک‌شده، همهٔ مسیرهای API (از دکوراتورها)، همهٔ صفحه‌های استودیو با تعداد دکمه/هندلر، و همهٔ workflowها را ثبت می‌کند.
ستون «بازبینی» نشان می‌دهد هر فایل تا کنون خط‌به‌خط بازبینی شده یا نه؛ در این مرحله همه `NOT-REVIEWED` هستند.

## ۱. خلاصهٔ تعداد فایل

- کل فایل‌های ترک‌شده: **7271** (خطوط متنی: 1448110)

| ناحیه | تعداد فایل | خطوط متنی |
|---|---|---|
| CI/CD | 14 | 2898 |
| استودیو (React) | 245 | 47754 |
| اسکریپت و ابزار | 132 | 20178 |
| اپ عضو (Flutter) | 117 | 19540 |
| بک‌اند (FastAPI) | 530 | 139060 |
| ریشه و تنظیمات | 24 | 1931 |
| زیرساخت و کانتینر | 18 | 991 |
| سایر mp-app | 5 | 356 |
| شواهد QA | 518 | 96314 |
| مستندات | 5527 | 1110150 |
| گزارش‌های عامل | 141 | 8938 |

## ۲. عملیات API (ایستا؛ `app.openapi()` در این اجرا در دسترس نبود)

### ۲-الف. دکوراتورهای `@router.*` (ایستا)

تعداد دکوراتورهای مسیر در فایل‌ها: **95**.

| روش | مسیر کامل | فایل | خط |
|---|---|---|---|
| GET | `/health/ready` | `mp-app/backend/api/v1/monitoring.py` | 181 |
| GET | `/admin/audit` | `mp-app/backend/modules/admin/router.py` | 34 |
| GET | `/admin/flags/{key}` | `mp-app/backend/modules/admin/router.py` | 46 |
| PUT | `/admin/flags` | `mp-app/backend/modules/admin/router.py` | 51 |
| GET | `/admin/analytics/churn-risk` | `mp-app/backend/modules/admin/router.py` | 75 |
| GET | `/admin/kpis` | `mp-app/backend/modules/admin/router.py` | 84 |
| GET | `/admin/attendance` | `mp-app/backend/modules/admin/router.py` | 92 |
| GET | `/admin/checkins` | `mp-app/backend/modules/admin/router.py` | 102 |
| GET | `/admin/members-summary` | `mp-app/backend/modules/admin/router.py` | 112 |
| GET | `/admin/permissions` | `mp-app/backend/modules/admin/router.py` | 139 |
| GET | `/admin/permissions/known` | `mp-app/backend/modules/admin/router.py` | 146 |
| POST | `/admin/permissions` | `mp-app/backend/modules/admin/router.py` | 155 |
| DELETE | `/admin/permissions/{grant_id}` | `mp-app/backend/modules/admin/router.py` | 169 |
| GET | `/admin/users` | `mp-app/backend/modules/admin/router.py` | 176 |
| POST | `/admin/users/{user_id}/role` | `mp-app/backend/modules/admin/router.py` | 185 |
| DELETE | `/admin/users/{user_id}/role` | `mp-app/backend/modules/admin/router.py` | 192 |
| POST | `/assessments` | `mp-app/backend/modules/assessment/router.py` | 22 |
| GET | `/assessments/{assessment_id}` | `mp-app/backend/modules/assessment/router.py` | 32 |
| POST | `/assessments/jp7` | `mp-app/backend/modules/assessment/router.py` | 46 |
| POST | `/assessments/limb` | `mp-app/backend/modules/assessment/router.py` | 73 |
| POST | `/auth/otp/verify` | `mp-app/backend/modules/auth/router.py` | 73 |
| POST | `/auth/refresh` | `mp-app/backend/modules/auth/router.py` | 120 |
| POST | `/auth/logout` | `mp-app/backend/modules/auth/router.py` | 126 |
| GET | `/auth/sessions` | `mp-app/backend/modules/auth/router.py` | 131 |
| DELETE | `/auth/sessions/{session_id}` | `mp-app/backend/modules/auth/router.py` | 145 |
| POST | `/axis-assessments` | `mp-app/backend/modules/axis_assessment/router.py` | 18 |
| GET | `/axis-assessments/member/{member_id}` | `mp-app/backend/modules/axis_assessment/router.py` | 36 |
| POST | `/axis-assessments/{assessment_id}/review` | `mp-app/backend/modules/axis_assessment/router.py` | 41 |
| POST | `/face/consent` | `mp-app/backend/modules/face_id/router.py` | 25 |
| POST | `/face/consent/revoke` | `mp-app/backend/modules/face_id/router.py` | 30 |
| POST | `/face/enroll` | `mp-app/backend/modules/face_id/router.py` | 35 |
| DELETE | `/face/enroll/{member_id}` | `mp-app/backend/modules/face_id/router.py` | 41 |
| POST | `/face/checkin` | `mp-app/backend/modules/face_id/router.py` | 46 |
| GET | `/face/privacy-notice` | `mp-app/backend/modules/face_id/router.py` | 54 |
| GET | `/face/deep-status` | `mp-app/backend/modules/face_id/router.py` | 62 |
| GET | `/face/qr-token` | `mp-app/backend/modules/face_id/router.py` | 70 |
| POST | `/face/checkin-qr` | `mp-app/backend/modules/face_id/router.py` | 83 |
| POST | `/face/checkins/{checkin_id}/exit` | `mp-app/backend/modules/face_id/router.py` | 128 |
| POST | `/members` | `mp-app/backend/modules/membership/router.py` | 26 |
| GET | `/members` | `mp-app/backend/modules/membership/router.py` | 40 |
| GET | `/members/me` | `mp-app/backend/modules/membership/router.py` | 81 |
| GET | `/members/me/checkins` | `mp-app/backend/modules/membership/router.py` | 94 |
| PUT | `/members/me` | `mp-app/backend/modules/membership/router.py` | 108 |
| GET | `/members/memberships/plans` | `mp-app/backend/modules/membership/router.py` | 158 |
| POST | `/members/memberships/from-plan` | `mp-app/backend/modules/membership/router.py` | 165 |
| GET | `/members/memberships/{membership_id}/invoice` | `mp-app/backend/modules/membership/router.py` | 170 |
| GET | `/members/{member_id}` | `mp-app/backend/modules/membership/router.py` | 177 |
| PATCH | `/members/{member_id}` | `mp-app/backend/modules/membership/router.py` | 182 |
| GET | `/chat/conversations` | `mp-app/backend/modules/notification/chat_router.py` | 24 |
| POST | `/chat/conversations` | `mp-app/backend/modules/notification/chat_router.py` | 29 |
| GET | `/chat/conversations/{conversation_id}/messages` | `mp-app/backend/modules/notification/chat_router.py` | 40 |
| POST | `/chat/conversations/{conversation_id}/messages` | `mp-app/backend/modules/notification/chat_router.py` | 45 |
| POST | `/chat/conversations/{conversation_id}/read` | `mp-app/backend/modules/notification/chat_router.py` | 52 |
| POST | `/notifications` | `mp-app/backend/modules/notification/router.py` | 16 |
| GET | `/notifications/member/{member_id}` | `mp-app/backend/modules/notification/router.py` | 21 |
| POST | `/notifications/{notification_id}/read` | `mp-app/backend/modules/notification/router.py` | 31 |
| POST | `/nutrition/plans` | `mp-app/backend/modules/nutrition/router.py` | 24 |
| POST | `/nutrition/plans/{plan_id}/approve` | `mp-app/backend/modules/nutrition/router.py` | 29 |
| POST | `/payments` | `mp-app/backend/modules/payments/router.py` | 41 |
| POST | `/payments/{payment_id}/fail` | `mp-app/backend/modules/payments/router.py` | 166 |
| GET | `/payments` | `mp-app/backend/modules/payments/router.py` | 184 |
| POST | `/payments/wallet/pay` | `mp-app/backend/modules/payments/router.py` | 211 |
| GET | `/payments/ledger/{member_id}` | `mp-app/backend/modules/payments/router.py` | 229 |
| GET | `/payments/{payment_id}/receipt` | `mp-app/backend/modules/payments/router.py` | 259 |
| GET | `/population/paths` | `mp-app/backend/modules/population/router.py` | 30 |
| POST | `/population/gate-check` | `mp-app/backend/modules/population/router.py` | 35 |
| POST | `/population/intake/next` | `mp-app/backend/modules/population/router.py` | 40 |
| GET | `/admin/retention` | `mp-app/backend/modules/privacy/router.py` | 28 |
| POST | `/admin/retention/run` | `mp-app/backend/modules/privacy/router.py` | 34 |
| GET | `/programs` | `mp-app/backend/modules/programs/router.py` | 23 |
| GET | `/programs/{program_id}` | `mp-app/backend/modules/programs/router.py` | 51 |
| POST | `/programs/set-feedback` | `mp-app/backend/modules/programs/router.py` | 99 |
| POST | `/programs/sync/set-feedback` | `mp-app/backend/modules/programs/router.py` | 134 |
| GET | `/shop/status` | `mp-app/backend/modules/shop/router.py` | 119 |
| GET | `/shop/categories` | `mp-app/backend/modules/shop/router.py` | 125 |
| GET | `/shop/products` | `mp-app/backend/modules/shop/router.py` | 134 |
| GET | `/shop/products/{product_id}` | `mp-app/backend/modules/shop/router.py` | 146 |
| POST | `/shop/products` | `mp-app/backend/modules/shop/router.py` | 151 |
| PATCH | `/shop/products/{product_id}` | `mp-app/backend/modules/shop/router.py` | 157 |
| GET | `/shop/cart` | `mp-app/backend/modules/shop/router.py` | 166 |
| POST | `/shop/cart` | `mp-app/backend/modules/shop/router.py` | 171 |
| PATCH | `/shop/cart/{item_id}` | `mp-app/backend/modules/shop/router.py` | 188 |
| DELETE | `/shop/cart/{item_id}` | `mp-app/backend/modules/shop/router.py` | 197 |
| POST | `/shop/checkout` | `mp-app/backend/modules/shop/router.py` | 204 |
| GET | `/shop/orders` | `mp-app/backend/modules/shop/router.py` | 218 |
| GET | `/shop/orders/{order_id}/receipt` | `mp-app/backend/modules/shop/router.py` | 223 |
| PATCH | `/shop/orders/{order_id}` | `mp-app/backend/modules/shop/router.py` | 235 |
| GET | `/shop/gateways` | `mp-app/backend/modules/shop/router.py` | 241 |
| POST | `/shop/gateways` | `mp-app/backend/modules/shop/router.py` | 246 |
| PUT | `/shop/gateways/{gateway_id}` | `mp-app/backend/modules/shop/router.py` | 251 |
| GET | `/shop/prices` | `mp-app/backend/modules/shop/router.py` | 259 |
| POST | `/shop/prices` | `mp-app/backend/modules/shop/router.py` | 268 |
| GET | `/shop/change-requests` | `mp-app/backend/modules/shop/router.py` | 274 |
| POST | `/shop/change-requests` | `mp-app/backend/modules/shop/router.py` | 283 |
| GET | `/updates/manifest` | `mp-app/backend/modules/updates/router.py` | 12 |

## ۳. صفحه‌ها و دکمه‌های استودیو

فایل‌های TSX در `src/`: **78**؛ دکمهٔ `<button>`: **114**؛ `onClick`: **153**؛ `await import()` پویا: **0**.

کامپوننت `<Button>` (antd): **44**. شمارش `onClick` شامل هر دو است.

| فایل | `<button>` | `<Button>` | `onClick` | `await import()` | خطوط |
|---|---|---|---|---|---|
| `mp-app/studio/src/App.tsx` | 2 | 0 | 3 | 0 | 386 |
| `mp-app/studio/src/auth/AuthContext.tsx` | 0 | 0 | 0 | 0 | 171 |
| `mp-app/studio/src/components/AdaptiveNutritionPanel.tsx` | 1 | 0 | 1 | 0 | 203 |
| `mp-app/studio/src/components/AdminPermissions.tsx` | 0 | 3 | 2 | 0 | 263 |
| `mp-app/studio/src/components/AttendanceChart.tsx` | 0 | 0 | 0 | 0 | 86 |
| `mp-app/studio/src/components/AutoregPanel.tsx` | 1 | 0 | 1 | 0 | 155 |
| `mp-app/studio/src/components/ConfirmDialog.tsx` | 2 | 0 | 2 | 0 | 44 |
| `mp-app/studio/src/components/CouponPanel.tsx` | 0 | 1 | 1 | 0 | 168 |
| `mp-app/studio/src/components/DeviceSessions.tsx` | 4 | 0 | 4 | 0 | 166 |
| `mp-app/studio/src/components/ErrorBoundary.tsx` | 2 | 0 | 2 | 0 | 92 |
| `mp-app/studio/src/components/ExerciseLibrary.tsx` | 3 | 0 | 3 | 0 | 157 |
| `mp-app/studio/src/components/Feedback.tsx` | 1 | 0 | 1 | 0 | 143 |
| `mp-app/studio/src/components/FoodLibrary.tsx` | 2 | 0 | 2 | 0 | 163 |
| `mp-app/studio/src/components/Jp7TrendPanel.tsx` | 0 | 0 | 0 | 0 | 203 |
| `mp-app/studio/src/components/KpiCard.tsx` | 0 | 0 | 0 | 0 | 107 |
| `mp-app/studio/src/components/LedgerPanel.tsx` | 0 | 2 | 2 | 0 | 215 |
| `mp-app/studio/src/components/LiquidGlass.tsx` | 0 | 0 | 0 | 0 | 162 |
| `mp-app/studio/src/components/MemberChat.tsx` | 1 | 2 | 3 | 0 | 272 |
| `mp-app/studio/src/components/MemberCheckin.tsx` | 1 | 0 | 1 | 0 | 163 |
| `mp-app/studio/src/components/MemberClasses.tsx` | 2 | 0 | 2 | 0 | 230 |
| `mp-app/studio/src/components/MemberInbox.tsx` | 0 | 1 | 1 | 0 | 197 |
| `mp-app/studio/src/components/MemberJp7Trend.tsx` | 0 | 0 | 0 | 0 | 218 |
| `mp-app/studio/src/components/MemberNutrition.tsx` | 0 | 0 | 0 | 0 | 249 |
| `mp-app/studio/src/components/MemberPayments.tsx` | 2 | 0 | 1 | 0 | 323 |
| `mp-app/studio/src/components/MemberSecurity.tsx` | 3 | 0 | 3 | 0 | 130 |
| `mp-app/studio/src/components/MemberShop.tsx` | 0 | 0 | 0 | 0 | 149 |
| `mp-app/studio/src/components/MemberTable.tsx` | 2 | 0 | 2 | 0 | 126 |
| `mp-app/studio/src/components/MemberTodayProgram.tsx` | 1 | 0 | 0 | 0 | 427 |
| `mp-app/studio/src/components/MemberWallet.tsx` | 0 | 0 | 0 | 0 | 198 |
| `mp-app/studio/src/components/OfflineCachePanel.tsx` | 2 | 0 | 1 | 0 | 110 |
| `mp-app/studio/src/components/PaymentPanel.tsx` | 7 | 0 | 6 | 0 | 281 |
| `mp-app/studio/src/components/PeriodReportPanel.tsx` | 0 | 0 | 0 | 0 | 164 |
| `mp-app/studio/src/components/PhoneChangeDialog.tsx` | 3 | 0 | 2 | 0 | 196 |
| `mp-app/studio/src/components/ProgramReviewActions.tsx` | 0 | 2 | 2 | 0 | 142 |
| `mp-app/studio/src/components/ProgramSafetyPanel.tsx` | 0 | 0 | 0 | 0 | 176 |
| `mp-app/studio/src/components/ReadinessPanel.tsx` | 0 | 0 | 0 | 0 | 172 |
| `mp-app/studio/src/components/ReceiptQueue.tsx` | 0 | 3 | 2 | 0 | 188 |
| `mp-app/studio/src/components/RemindersPanel.tsx` | 1 | 0 | 1 | 0 | 151 |
| `mp-app/studio/src/components/RoleManager.tsx` | 1 | 0 | 1 | 0 | 114 |
| `mp-app/studio/src/components/SafetyBadge.tsx` | 0 | 0 | 0 | 0 | 54 |
| `mp-app/studio/src/components/SaveRow.tsx` | 1 | 0 | 1 | 0 | 94 |
| `mp-app/studio/src/components/ScheduleTimeline.tsx` | 0 | 0 | 0 | 0 | 104 |
| `mp-app/studio/src/components/SegmentalPanel.tsx` | 1 | 0 | 1 | 0 | 240 |
| `mp-app/studio/src/components/SetFeedbackForm.tsx` | 0 | 1 | 0 | 0 | 216 |
| `mp-app/studio/src/components/Sidebar.tsx` | 2 | 0 | 2 | 0 | 184 |
| `mp-app/studio/src/components/StaffShell.tsx` | 0 | 0 | 0 | 0 | 119 |
| `mp-app/studio/src/components/StateView.tsx` | 2 | 0 | 2 | 0 | 124 |
| `mp-app/studio/src/components/ToggleSwitch.tsx` | 1 | 0 | 1 | 0 | 74 |
| `mp-app/studio/src/components/TopBar.tsx` | 2 | 0 | 1 | 0 | 178 |
| `mp-app/studio/src/components/UpdateBanner.tsx` | 1 | 0 | 1 | 0 | 48 |
| `mp-app/studio/src/components/VolumePanel.tsx` | 1 | 0 | 1 | 0 | 137 |
| `mp-app/studio/src/components/brand/BrandMark.tsx` | 0 | 0 | 0 | 0 | 86 |
| `mp-app/studio/src/components/brand/BrandWordmark.tsx` | 0 | 0 | 0 | 0 | 73 |
| `mp-app/studio/src/components/icons.tsx` | 0 | 0 | 0 | 0 | 149 |
| `mp-app/studio/src/components/landing/HeroShader.tsx` | 0 | 0 | 0 | 0 | 173 |
| `mp-app/studio/src/components/ui/JalaliDateField.tsx` | 0 | 0 | 0 | 0 | 68 |
| `mp-app/studio/src/lib/antdShim.tsx` | 8 | 0 | 9 | 0 | 506 |
| `mp-app/studio/src/main.tsx` | 0 | 0 | 0 | 0 | 40 |
| `mp-app/studio/src/pages/Analytics.tsx` | 0 | 0 | 0 | 0 | 138 |
| `mp-app/studio/src/pages/Assessment.tsx` | 0 | 0 | 0 | 0 | 63 |
| `mp-app/studio/src/pages/Chat.tsx` | 5 | 0 | 5 | 0 | 288 |
| `mp-app/studio/src/pages/CheckIn.tsx` | 1 | 0 | 1 | 0 | 155 |
| `mp-app/studio/src/pages/Classes.tsx` | 0 | 2 | 2 | 0 | 235 |
| `mp-app/studio/src/pages/ControlCenter.tsx` | 0 | 0 | 0 | 0 | 18 |
| `mp-app/studio/src/pages/Dashboard.tsx` | 0 | 0 | 0 | 0 | 151 |
| `mp-app/studio/src/pages/Expenses.tsx` | 0 | 6 | 5 | 0 | 409 |
| `mp-app/studio/src/pages/Finance.tsx` | 3 | 0 | 3 | 0 | 207 |
| `mp-app/studio/src/pages/History.tsx` | 3 | 0 | 6 | 0 | 306 |
| `mp-app/studio/src/pages/Landing.tsx` | 0 | 0 | 2 | 0 | 106 |
| `mp-app/studio/src/pages/Login.tsx` | 3 | 0 | 4 | 0 | 234 |
| `mp-app/studio/src/pages/MemberAccount.tsx` | 3 | 0 | 3 | 0 | 300 |
| `mp-app/studio/src/pages/Members.tsx` | 4 | 0 | 4 | 0 | 408 |
| `mp-app/studio/src/pages/Nutrition.tsx` | 3 | 0 | 3 | 0 | 330 |
| `mp-app/studio/src/pages/Programs.tsx` | 1 | 0 | 1 | 0 | 285 |
| `mp-app/studio/src/pages/Settings.tsx` | 1 | 0 | 1 | 0 | 197 |
| `mp-app/studio/src/pages/Shop.tsx` | 16 | 0 | 12 | 0 | 848 |
| `mp-app/studio/src/visual-concepts/VisualConcepts.tsx` | 8 | 21 | 30 | 0 | 614 |
| `mp-app/studio/src/visual-concepts/main.tsx` | 0 | 0 | 0 | 0 | 10 |

## ۴. Workflowهای CI

| فایل | jobs | `uses:` بدون SHA |
|---|---|---|
| `.github/workflows/apk.yml` | release-apk | 0 |
| `.github/workflows/audit.yml` | audit | 0 |
| `.github/workflows/ci.yml` | secret-scan, docs, backend, studio, client-flutter, live-contract, e2e-api, client-pinned, staging | 0 |
| `.github/workflows/client-format-fix.yml` | gitleaks-fingerprints, format-qr, format-client | 0 |
| `.github/workflows/container.yml` | build-push | 0 |
| `.github/workflows/deploy.yml` | preflight, build-and-push, deploy, rollback | 0 |
| `.github/workflows/gitleaks-fingerprints.yml` | gitleaks-fingerprints | 0 |
| `.github/workflows/lighthouse-three-run.yml` | member-page-three-run | 0 |
| `.github/workflows/mutation-nightly.yml` | mutate | 0 |
| `.github/workflows/perf-budget.yml` | member-page-budget | 0 |
| `.github/workflows/pwa00-doc-quality.yml` | super-linter, reviewdog, pwa00-patch | 0 |
| `.github/workflows/staging.yml` | stack | 0 |
| `.github/workflows/web.yml` | web | 0 |

## ۵. فهرست کامل فایل‌ها

| ناحیه | مسیر | خطوط | اندازه (بایت) | بازبینی |
|---|---|---|---|---|
| CI/CD | `.github/pull_request_template.md` | 26 | 1843 | NOT-REVIEWED |
| CI/CD | `.github/workflows/apk.yml` | 97 | 4269 | NOT-REVIEWED |
| CI/CD | `.github/workflows/audit.yml` | 63 | 2701 | NOT-REVIEWED |
| CI/CD | `.github/workflows/ci.yml` | 850 | 46238 | NOT-REVIEWED |
| CI/CD | `.github/workflows/client-format-fix.yml` | 446 | 23840 | NOT-REVIEWED |
| CI/CD | `.github/workflows/container.yml` | 58 | 2172 | NOT-REVIEWED |
| CI/CD | `.github/workflows/deploy.yml` | 150 | 6009 | NOT-REVIEWED |
| CI/CD | `.github/workflows/gitleaks-fingerprints.yml` | 64 | 2957 | NOT-REVIEWED |
| CI/CD | `.github/workflows/lighthouse-three-run.yml` | 169 | 6852 | NOT-REVIEWED |
| CI/CD | `.github/workflows/mutation-nightly.yml` | 122 | 6434 | NOT-REVIEWED |
| CI/CD | `.github/workflows/perf-budget.yml` | 161 | 6909 | NOT-REVIEWED |
| CI/CD | `.github/workflows/pwa00-doc-quality.yml` | 237 | 10932 | NOT-REVIEWED |
| CI/CD | `.github/workflows/staging.yml` | 370 | 21010 | NOT-REVIEWED |
| CI/CD | `.github/workflows/web.yml` | 85 | 2811 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/DESIGN.md` | 252 | 21595 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/Dockerfile` | 19 | 1073 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/README.md` | 10 | 544 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/electron/csp.cjs` | 82 | 3933 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/electron/main.cjs` | 37 | 1206 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/electron/preload.cjs` | 6 | 225 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/eslint.config.mjs` | 65 | 2466 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/index.html` | 20 | 922 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/nginx.conf` | 62 | 3409 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/package-lock.json` | 7522 | 261726 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/package.json` | 50 | 1373 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/postcss.config.js` | 6 | 81 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/preview.html` | 126 | 3553 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/public/icon-192.png` | — | 2771 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/public/icon-512.png` | — | 7938 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/public/manifest.webmanifest` | — | 666 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/public/sw.js` | 89 | 3024 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/scripts/agent_drive.mjs` | 245 | 9882 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/App.tsx` | 385 | 16759 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/auth/AuthContext.tsx` | 170 | 6344 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/AdaptiveNutritionPanel.tsx` | 202 | 8178 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/AdminPermissions.tsx` | 262 | 9939 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/AttendanceChart.tsx` | 85 | 3229 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/AutoregPanel.tsx` | 154 | 5548 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/ConfirmDialog.tsx` | 44 | 1450 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/CouponPanel.tsx` | 167 | 5478 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/DeviceSessions.tsx` | 165 | 7547 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/ErrorBoundary.tsx` | 91 | 4162 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/ExerciseLibrary.tsx` | 156 | 6297 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/Feedback.tsx` | 142 | 5787 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/FoodLibrary.tsx` | 162 | 6673 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/Jp7TrendPanel.tsx` | 202 | 8609 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/KpiCard.tsx` | 106 | 4103 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/LedgerPanel.tsx` | 214 | 8189 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/LiquidGlass.tsx` | 161 | 6528 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/MemberChat.tsx` | 271 | 10815 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/MemberCheckin.tsx` | 162 | 7388 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/MemberClasses.tsx` | 229 | 9722 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/MemberInbox.tsx` | 196 | 8279 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/MemberJp7Trend.tsx` | 217 | 10867 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/MemberNutrition.tsx` | 248 | 10566 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/MemberPayments.tsx` | 322 | 13641 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/MemberSecurity.tsx` | 129 | 5161 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/MemberShop.tsx` | 148 | 6595 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/MemberTable.tsx` | 125 | 5819 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/MemberTodayProgram.tsx` | 426 | 17371 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/MemberWallet.tsx` | 197 | 8623 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/OfflineCachePanel.tsx` | 109 | 4362 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/PaymentPanel.tsx` | 280 | 10632 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/PeriodReportPanel.tsx` | 163 | 6609 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/PhoneChangeDialog.tsx` | 195 | 8296 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/ProgramReviewActions.tsx` | 141 | 4650 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/ProgramSafetyPanel.tsx` | 175 | 8264 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/ReadinessPanel.tsx` | 171 | 7211 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/ReceiptQueue.tsx` | 187 | 6941 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/RemindersPanel.tsx` | 150 | 5722 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/RoleManager.tsx` | 113 | 4121 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/SafetyBadge.tsx` | 53 | 1917 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/SaveRow.tsx` | 93 | 3026 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/ScheduleTimeline.tsx` | 103 | 4655 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/SegmentalPanel.tsx` | 239 | 8327 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/SetFeedbackForm.tsx` | 215 | 9056 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/Sidebar.tsx` | 183 | 9833 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/StaffShell.tsx` | 118 | 5707 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/StateView.tsx` | 123 | 3688 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/ToggleSwitch.tsx` | 73 | 2595 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/TopBar.tsx` | 177 | 8621 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/UpdateBanner.tsx` | 47 | 2004 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/VolumePanel.tsx` | 136 | 6062 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/brand/BrandMark.tsx` | 85 | 3065 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/brand/BrandWordmark.tsx` | 72 | 2660 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/icons.tsx` | 148 | 18797 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/landing/HeroShader.tsx` | 172 | 6362 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/components/ui/JalaliDateField.tsx` | 67 | 2969 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/adminApi.ts` | 221 | 7838 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/antdShim.tsx` | 505 | 21410 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/api.ts` | 2152 | 65447 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/clock.ts` | 56 | 2561 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/designTokens.ts` | 39 | 1707 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/digits.ts` | 64 | 3101 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/errors.ts` | 4 | 299 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/feedbackQueue.ts` | 113 | 4240 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/format.ts` | 48 | 2302 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/historyPolicy.ts` | 140 | 5189 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/liquidGlass.ts` | 242 | 10169 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/memberAccount.ts` | 70 | 2893 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/memberTheme.ts` | 19 | 762 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/money.ts` | 43 | 1802 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/motion.ts` | 257 | 9704 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/navigation.ts` | 201 | 7355 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/offlineCache.ts` | 199 | 8201 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/offlinePolicy.ts` | 160 | 7089 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/offlinePrograms.ts` | 186 | 8112 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/roleNav.ts` | 180 | 9004 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/session.ts` | 472 | 17812 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/shape.ts` | 60 | 3098 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/update.ts` | 107 | 3238 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/useApi.ts` | 76 | 2690 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/lib/useMountEffect.ts` | 16 | 610 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/main.tsx` | 39 | 1863 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/Analytics.tsx` | 137 | 6671 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/Assessment.tsx` | 62 | 2486 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/Chat.tsx` | 287 | 10519 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/CheckIn.tsx` | 154 | 7384 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/Classes.tsx` | 234 | 11499 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/ControlCenter.tsx` | 18 | 740 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/Dashboard.tsx` | 150 | 5734 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/Expenses.tsx` | 408 | 15095 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/Finance.tsx` | 206 | 9159 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/History.tsx` | 305 | 11394 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/Landing.tsx` | 105 | 4258 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/Login.tsx` | 233 | 10206 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/MemberAccount.tsx` | 299 | 13038 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/Members.tsx` | 407 | 18348 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/Nutrition.tsx` | 329 | 13114 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/Programs.tsx` | 284 | 12015 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/Settings.tsx` | 196 | 7957 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/pages/Shop.tsx` | 847 | 36335 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/preview/tokenPreview.ts` | 140 | 5041 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/stores/appStore.ts` | 51 | 1585 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/styles/index.css` | 224 | 8019 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/styles/liquid-glass.css` | 719 | 21340 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/visual-concepts/README.md` | 26 | 1968 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/visual-concepts/VisualConcepts.tsx` | 613 | 37478 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/visual-concepts/index.html` | 14 | 506 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/visual-concepts/main.tsx` | 10 | 286 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/visual-concepts/visual-concepts.css` | 465 | 38950 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/src/vite-env.d.ts` | 4 | 193 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tailwind.config.js` | 116 | 4478 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/a11y.test.tsx` | 190 | 8210 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/a11yAxeBaseline.json` | 5 | 141 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/a11yKeyboardGate.test.tsx` | 107 | 4048 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/a11yRatchetGate.test.tsx` | 165 | 6678 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/adaptivePanel.test.tsx` | 185 | 7321 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/adminApi.test.ts` | 61 | 2733 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/adminPermissions.test.tsx` | 256 | 10751 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/antdShim.test.tsx` | 121 | 4206 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/api.test.ts` | 181 | 6300 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/apiCoverage.test.ts` | 786 | 38143 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/appStore.test.ts` | 33 | 1166 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/authFlow.test.tsx` | 444 | 20561 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/autoregPanel.test.tsx` | 103 | 3805 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/brandGate.test.ts` | 123 | 6120 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/chatPage.test.tsx` | 206 | 8017 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/checkInPage.test.tsx` | 101 | 4256 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/clock.test.ts` | 57 | 2134 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/components.test.tsx` | 92 | 3773 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/contentSecurityGate.test.ts` | 111 | 5847 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/controlCenter.test.tsx` | 10 | 352 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/couponPanel.test.tsx` | 79 | 2909 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/dashboard.test.tsx` | 118 | 4099 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/deepLinkReturnGate.test.ts` | 87 | 3860 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/design-tokens.test.ts` | 197 | 9696 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/deviceSessions.test.tsx` | 127 | 4908 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/digits.test.ts` | 66 | 2839 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/driver/cli.test.tsx` | 10 | 625 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/driver/driver.test.tsx` | 98 | 4218 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/driver/pins.test.tsx` | 49 | 2510 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/errorBoundary.test.tsx` | 105 | 4063 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/exerciseLibrary.test.tsx` | 146 | 6021 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/expenseReceipt.test.tsx` | 129 | 5136 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/expensesPage.test.tsx` | 233 | 9328 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/f2SharedComponents.test.tsx` | 102 | 4079 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/financePage.test.tsx` | 192 | 7308 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/foodLibrary.test.tsx` | 129 | 4546 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/gateIndexGate.test.tsx` | 175 | 8344 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/helpers/gateIndex.ts` | 153 | 7160 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/helpers/scanText.ts` | 22 | 1250 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/historyPage.test.tsx` | 204 | 8486 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/jalaliDate.test.tsx` | 41 | 2072 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/jp7Trend.test.tsx` | 178 | 6610 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/knowledgeMapGate.test.ts` | 76 | 3871 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/landing.test.tsx` | 75 | 3265 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/ledgerPanel.test.tsx` | 214 | 8685 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/liveContract.test.ts` | 201 | 7684 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/liveContractMember.test.ts` | 119 | 4579 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/liveContractPhoneChange.test.ts` | 155 | 6466 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/login.test.tsx` | 168 | 6793 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/memberAccount.test.ts` | 61 | 2500 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/memberAccountPage.test.tsx` | 262 | 11586 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/memberChatGate.test.tsx` | 254 | 12282 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/memberCheckin.test.tsx` | 121 | 5011 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/memberClasses.test.tsx` | 199 | 8577 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/memberInbox.test.tsx` | 176 | 7479 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/memberJp7Trend.test.tsx` | 235 | 9993 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/memberNutrition.test.tsx` | 184 | 7279 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/memberPayments.test.tsx` | 222 | 10287 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/memberSecurity.test.tsx` | 164 | 5606 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/memberShop.test.tsx` | 151 | 5997 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/memberTodayProgram.test.tsx` | 339 | 14357 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/memberWallet.test.tsx` | 175 | 6471 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/moneySourceGate.test.tsx` | 160 | 5804 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/motion.test.tsx` | 306 | 12206 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/motionRespectGate.test.ts` | 118 | 5461 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/navigation.test.tsx` | 117 | 4527 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/nutritionNoMemberSentinel.test.tsx` | 29 | 1151 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/nutritionPage.test.tsx` | 235 | 8993 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/offlineCacheGate.test.ts` | 184 | 9091 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/offlineCacheWiring.test.tsx` | 352 | 13263 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/offlineScopeGate.test.ts` | 284 | 11911 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/paymentNoApproveGate.test.tsx` | 94 | 4781 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/paymentPanel.test.tsx` | 313 | 15212 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/periodReportPanel.test.tsx` | 98 | 3484 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/phoneChange.test.tsx` | 156 | 7168 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/privacyNoSecretLoggingGate.test.ts` | 117 | 6554 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/programReviewGate.test.tsx` | 141 | 6095 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/programsPage.test.tsx` | 87 | 3819 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/pwa.test.ts` | 292 | 12080 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/rawPaletteGate.test.ts` | 107 | 5271 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/readinessPanel.test.tsx` | 147 | 5998 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/receiptQueue.test.tsx` | 143 | 5526 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/receiptReviewGate.test.tsx` | 171 | 6930 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/remindersPanel.test.tsx` | 154 | 6211 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/requestFunctionsRegistry.test.ts` | 85 | 4382 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/responseShape.test.ts` | 104 | 4756 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/roleNav.test.tsx` | 124 | 5180 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/safetyBadge.test.tsx` | 217 | 8625 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/scheduleTimelineContract.test.tsx` | 54 | 2416 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/segmentalPanel.test.tsx` | 227 | 8513 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/session.test.ts` | 529 | 22683 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/setFeedback.test.tsx` | 265 | 12072 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/settingsRole.test.tsx` | 68 | 2468 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/shopPage.test.tsx` | 268 | 11528 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/staffAuthGuardGate.test.ts` | 101 | 5136 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/staffClassesGate.test.tsx` | 227 | 9996 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/staffMemberDetail.test.tsx` | 212 | 9511 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/staffMemberSearch.test.tsx` | 119 | 4422 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/staffRouteCompletenessGate.test.ts` | 123 | 7120 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/staffRouteMapBaseline.json` | 6 | 528 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/topbarTitles.test.tsx` | 49 | 1818 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/uiControlBudget.json` | 39 | 700 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/uiLibraryGate.test.ts` | 54 | 2008 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/update.test.ts` | 75 | 2850 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/updateBanner.test.tsx` | 91 | 3039 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/visualBaselineGate.test.ts` | 136 | 7505 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/vitest.setup.ts` | 66 | 3095 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/volumePanel.test.tsx` | 148 | 4799 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/webRuntimeBoundaryGate.test.ts` | 112 | 5502 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/webShellContractGate.test.ts` | 111 | 5314 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tests/wp15Money.test.ts` | 52 | 2269 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/tsconfig.json` | 21 | 537 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/visual-concepts.html` | 14 | 526 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/vite.config.ts` | 68 | 3498 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/vitest.config.ts` | 27 | 1382 | NOT-REVIEWED |
| استودیو (React) | `mp-app/studio/wrangler.jsonc` | — | 915 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/FINAL-CI-STATE.txt` | 9 | 423 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/INTERACTION-MAP-FIX.txt` | 12 | 623 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-01-live.txt` | 14 | 699 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-01.txt` | 42 | 2022 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-03-crosswalk-regen.txt` | 13 | 672 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-03-fix.txt` | 26 | 1278 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-04-ci.txt` | 8 | 401 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-04-crosswalk-regen.txt` | 10 | 564 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-04.txt` | 22 | 1043 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-05-ci.txt` | 8 | 405 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-05-crosswalk-regen.txt` | 12 | 671 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-05.txt` | 23 | 1070 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-06.txt` | 22 | 1140 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-07-regen.txt` | 7 | 376 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-07.txt` | 18 | 784 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-08-09-regen.txt` | 6 | 361 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-08-09.txt` | 20 | 906 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-10-11-13-regen.txt` | 9 | 512 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-10-11-13.txt` | 25 | 1092 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-12-regen-postmerge.txt` | 8 | 450 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-12-regen.txt` | 9 | 495 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-12-start.txt` | 4 | 243 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-12.txt` | 14 | 613 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-15-STAFF-01-regen.txt` | 7 | 358 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/MEM-15-STAFF-01.txt` | 19 | 822 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-1-phase-A.txt` | 16 | 702 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-1-regen.txt` | 7 | 362 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-10-ci.txt` | 3 | 104 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-10-regen.txt` | 4 | 249 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-10-regen2.txt` | 4 | 208 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-10.txt` | 28 | 1282 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-11.txt` | 12 | 503 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-12-cw1.txt` | 4 | 242 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-12-cw2.txt` | 4 | 222 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-12-fix.txt` | 4 | 182 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-12-lessons.txt` | 3 | 140 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-12.txt` | 9 | 380 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-13.txt` | 15 | 706 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-14-CW-member.txt` | 2 | 118 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-14-CW-staff.txt` | 3 | 146 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-14.txt` | 22 | 1020 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-15.txt` | 19 | 784 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-16.txt` | 24 | 1071 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-17.txt` | 90 | 5466 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-18.txt` | 17 | 682 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-19.txt` | 26 | 1133 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-2-lint.txt` | 5 | 307 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-2-phase-B.txt` | 22 | 1111 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-2-regen.txt` | 6 | 366 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-20.txt` | 15 | 641 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-21.txt` | 21 | 870 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-22.txt` | 13 | 515 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-23.txt` | 4 | 131 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-3-phase-B.txt` | 24 | 1057 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-3-regen.txt` | 6 | 355 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-4-ci.txt` | 3 | 126 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-4-regen.txt` | 6 | 355 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-4.txt` | 20 | 959 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-5.txt` | 10 | 459 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-6.txt` | 14 | 622 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-7.txt` | 9 | 354 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-8.txt` | 9 | 359 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-9-ci.txt` | 3 | 139 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-9-regen.txt` | 4 | 252 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-9-regen2.txt` | 4 | 225 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/ROUND-9.txt` | 14 | 626 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/STAFF-01-start.txt` | 4 | 221 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/allowlists/STAGE-SLICE-TOOLING.txt` | 13 | 574 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/assemble_project_guide.py` | 191 | 7694 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/build_audit_inventory.py` | 322 | 14148 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/contract_matrix_supplement.py` | 146 | 6675 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/crosswalk_v2.py` | 450 | 21790 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/dev/client_check.sh` | 59 | 2347 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/dev/sandbox/README.md` | 68 | 4249 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/dev/sandbox/cdp.py` | 109 | 4685 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/dev/sandbox/install_chromium.sh` | 66 | 2457 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/dev/sandbox/run_ui.sh` | 64 | 2370 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/dev/sandbox/seed_demo.py` | 122 | 4945 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/dev/sandbox/seed_ops.py` | 69 | 3102 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/dev/sandbox/shoot_screens.py` | 155 | 6994 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/dev/sandbox/skills_inventory.sh` | 70 | 3956 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/dev/sandbox/status.sh` | 62 | 2891 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/docs_gate.py` | 328 | 17341 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/evidence_bundle.py` | 140 | 5939 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/gen_flutter_theme.py` | 198 | 9141 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/interaction_map.py` | 490 | 22462 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/inv09_acceptance.py` | 344 | 15328 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/knowledge_map.py` | 769 | 34583 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/mutation_score.py` | 140 | 6095 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/pip_audit_report.py` | 118 | 5121 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/quality/contrast_audit.py` | 181 | 7978 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/quality/import_cycles.py` | 125 | 4380 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/quality/prove_mutations.py` | 186 | 7254 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/quality/screens_diff.py` | 230 | 11094 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/quality/slop_scan.py` | 246 | 11064 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/repo_hygiene_gate.py` | 104 | 4544 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/repowise_handoff.py` | 357 | 20974 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/stage_slice.py` | 152 | 6142 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/test_retired_signing_scan.py` | 193 | 10656 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/test_stage_slice.py` | 116 | 4834 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/tests/test_digest_gate.py` | 170 | 6498 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/verify_crosswalk_digests.py` | 314 | 13043 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/verify_family_audit.py` | 234 | 9664 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/verify_inv_crosswalks.py` | 584 | 25965 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/verify_release_readiness.py` | 260 | 12299 | NOT-REVIEWED |
| اسکریپت و ابزار | `scripts/verify_status_matrix.py` | 234 | 9560 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/audit/audit.config.json` | 25 | 668 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/audit/audit_calibration.py` | 656 | 29401 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/audit/axe_member.mjs` | 166 | 6499 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/audit/bundlewatch.config.json` | 11 | 450 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/audit/check_routes_conformance.py` | 132 | 4862 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/audit/lighthouse_login.mjs` | 178 | 7061 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/audit/load-test.js` | 60 | 2137 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/audit/perf_budget.py` | 123 | 5861 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/audit/query_probe.py` | 628 | 24788 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/audit/run_audit.py` | 2625 | 138522 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/graphviz-renderer/package-lock.json` | 609 | 19781 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/graphviz-renderer/package.json` | 14 | 336 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/graphviz-renderer/render.mjs` | 32 | 1404 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/mermaid-check/check.mjs` | 76 | 2544 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/mermaid-check/package-lock.json` | 2021 | 73085 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/mermaid-check/package.json` | 14 | 325 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/rea-skill/reverse-engineer-anything/LICENSE-REA` | 21 | 1064 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/rea-skill/reverse-engineer-anything/SKILL.md` | 608 | 43592 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/rea-skill/reverse-engineer-anything/references/android-applications.md` | 63 | 4092 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/rea-skill/reverse-engineer-anything/references/connection-and-recovery.md` | 254 | 19499 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/rea-skill/reverse-engineer-anything/references/desktop-build.md` | 860 | 51806 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/rea-skill/reverse-engineer-anything/references/environments.md` | 399 | 22010 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/rea-skill/reverse-engineer-anything/references/evidence-workflows.md` | 176 | 11340 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/rea-skill/reverse-engineer-anything/references/javascript-applications.md` | 266 | 15437 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/rea-skill/reverse-engineer-anything/references/native-and-artifacts.md` | 943 | 60788 | NOT-REVIEWED |
| اسکریپت و ابزار | `tools/rea-skill/reverse-engineer-anything/references/runtime-observation.md` | 140 | 12296 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/README.md` | 3 | 145 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/analysis_options.yaml` | 6 | 128 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/.gitignore` | 14 | 253 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/build.gradle.kts` | 60 | 2212 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/debug/AndroidManifest.xml` | 7 | 378 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/AndroidManifest.xml` | 65 | 3695 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/kotlin/ir/muscleparadise/mp_client/MainActivity.kt` | 119 | 4814 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/kotlin/ir/muscleparadise/mp_client/OfflineFeedbackDatabase.kt` | 313 | 12724 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/drawable-hdpi/ic_launcher_foreground.png` | — | 13488 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/drawable-mdpi/ic_launcher_foreground.png` | — | 6421 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/drawable-v21/launch_background.xml` | 12 | 438 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/drawable-xhdpi/ic_launcher_foreground.png` | — | 18595 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/drawable-xxhdpi/ic_launcher_foreground.png` | — | 34012 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/drawable-xxxhdpi/ic_launcher_foreground.png` | — | 51626 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/drawable/launch_background.xml` | 12 | 434 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml` | 9 | 335 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/mipmap-hdpi/ic_launcher.png` | — | 544 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/mipmap-mdpi/ic_launcher.png` | — | 442 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/mipmap-xhdpi/ic_launcher.png` | — | 721 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/mipmap-xxhdpi/ic_launcher.png` | — | 1031 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png` | — | 1443 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/values-night/styles.xml` | 18 | 975 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/values/colors.xml` | 4 | 120 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/values/strings.xml` | 10 | 522 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/values/styles.xml` | 18 | 988 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/main/res/xml/network_security_config.xml` | 26 | 1649 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/app/src/profile/AndroidManifest.xml` | 7 | 378 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/build.gradle.kts` | 24 | 537 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/gradle.properties` | 6 | 300 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/gradle/wrapper/gradle-wrapper.properties` | 5 | 202 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/android/settings.gradle.kts` | 26 | 771 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/assets/fonts/OFL-Vazirmatn.txt` | 93 | 4390 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/assets/fonts/Vazirmatn-Bold.ttf` | — | 123036 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/assets/fonts/Vazirmatn-Regular.ttf` | — | 122752 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/assets/logo/app_icon.png` | — | 249050 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/ci_apk.sh` | 25 | 669 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/core/api_client.dart` | 213 | 8935 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/core/app_state.dart` | 456 | 19887 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/core/design_tokens.g.dart` | 88 | 3819 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/core/haptics.dart` | 67 | 3275 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/core/membership.dart` | 177 | 5774 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/core/motion.dart` | 51 | 2785 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/core/offline_feedback_outbox.dart` | 692 | 22115 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/core/persian_format.dart` | 38 | 2122 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/core/router.dart` | 123 | 4166 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/core/session.dart` | 254 | 10359 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/core/theme.dart` | 38 | 1429 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/core/updater/update_service.dart` | 126 | 4014 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/assessment14/assessment14_page.dart` | 229 | 8135 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/assessment14/assessment14_providers.dart` | 65 | 2856 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/auth/otp_page.dart` | 143 | 4407 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/bodycomp/bodycomp_page.dart` | 536 | 17925 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/chat/member_chat_data.dart` | 195 | 6290 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/chat/member_chat_page.dart` | 580 | 19901 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/checkin/checkin_page.dart` | 363 | 15981 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/checkin/member_checkin_history.dart` | 292 | 10202 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/classes/classes_page.dart` | 268 | 9718 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/feedback/feedback_providers.dart` | 115 | 4213 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/feedback/offline_feedback_queue_card.dart` | 206 | 7626 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/feedback/set_feedback_sheet.dart` | 348 | 14036 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/home/home_page.dart` | 581 | 18741 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/intake/intake_page.dart` | 411 | 13192 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/intake/program_result.dart` | 172 | 5596 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/notifications/notifications_page.dart` | 252 | 9404 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/nutrition/adaptive_nutrition_card.dart` | 486 | 17201 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/nutrition/nutrition_page.dart` | 608 | 21409 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/profile/phone_change_dialog.dart` | 173 | 6498 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/profile/profile_page.dart` | 502 | 17939 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/progress/progress_page.dart` | 119 | 4073 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/shell/app_shell.dart` | 160 | 5400 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/shop/my_orders_sheet.dart` | 214 | 7471 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/shop/order_receipt_sheet.dart` | 440 | 16501 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/shop/shop_page.dart` | 574 | 20993 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/today/readiness_card.dart` | 271 | 10142 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/today/today_controller.dart` | 36 | 1146 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/today/today_page.dart` | 286 | 10919 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/today/volume_card.dart` | 321 | 11343 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/wallet/wallet_ledger.dart` | 208 | 6956 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/features/wallet/wallet_page.dart` | 374 | 14131 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/main.dart` | 50 | 1685 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/lib/shared/widgets/glass_card.dart` | 38 | 932 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/pubspec.yaml` | 52 | 1703 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/adaptive_nutrition_test.dart` | 203 | 7540 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/api_client_test.dart` | 211 | 6980 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/assessment14_page_test.dart` | 141 | 4571 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/bodycomp_real_data_test.dart` | 213 | 8021 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/classes_cancel_test.dart` | 160 | 5542 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/design_tokens_generated_test.dart` | 101 | 4943 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/face_consent_gate_test.dart` | 148 | 5210 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/haptics_recorder.dart` | 24 | 972 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/home_banner_test.dart` | 160 | 5420 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/home_page_test.dart` | 107 | 3683 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/logout_button_test.dart` | 114 | 3817 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/logout_test.dart` | 98 | 3931 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/member_chat_page_test.dart` | 418 | 15243 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/member_checkin_history_test.dart` | 238 | 7641 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/membership_test.dart` | 119 | 4445 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/motion_haptics_test.dart` | 200 | 8084 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/notifications_page_test.dart` | 150 | 5342 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/nutrition_food_log_test.dart` | 241 | 8382 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/offline_feedback_outbox_test.dart` | 585 | 16825 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/phone_change_dialog_test.dart` | 223 | 7581 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/qr_biometric_gate_test.dart` | 67 | 2727 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/readiness_card_test.dart` | 160 | 5868 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/session_refresh_test.dart` | 167 | 5868 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/set_feedback_sheet_test.dart` | 153 | 6116 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/shop_orders_receipt_test.dart` | 339 | 12593 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/shop_page_test.dart` | 184 | 6516 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/today_controller_test.dart` | 41 | 1538 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/today_page_test.dart` | 93 | 2832 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/volume_card_test.dart` | 161 | 5558 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/test/wallet_history_test.dart` | 276 | 9321 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/tools/apk_audit.py` | 179 | 8344 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/tools/apk_deep_audit.py` | 315 | 13526 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/tools/ci_test_failures.py` | 234 | 8877 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/tools/dart_gate.py` | 291 | 12639 | NOT-REVIEWED |
| اپ عضو (Flutter) | `mp-app/client/tools/manifest_gate.py` | 153 | 5486 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/.env.example` | 57 | 2465 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/Dockerfile` | 31 | 1762 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/README.md` | 3 | 121 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/alembic.ini` | 149 | 5014 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/api/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/api/routes.json` | 4341 | 76556 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/api/v1/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/api/v1/api.py` | 63 | 3134 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/api/v1/monitoring.py` | 187 | 7287 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/clock.py` | 23 | 956 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/config.py` | 323 | 16501 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/deployment.py` | 160 | 7406 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/deps.py` | 154 | 6321 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/errors.py` | 102 | 3916 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/id_floor.py` | 34 | 1709 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/id_guard.py` | 64 | 3134 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/ids.py` | 36 | 1760 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/jalali.py` | 94 | 2646 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/logging.py` | 145 | 4727 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/main.py` | 195 | 8385 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/metrics.py` | 140 | 5359 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/money.py` | 15 | 522 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/pool_metrics.py` | 69 | 3003 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/security/grants.py` | 117 | 4844 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/security/headers.py` | 37 | 1452 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/security/hierarchy.py` | 61 | 3211 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/security/jwt.py` | 103 | 3443 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/security/ownership.py` | 36 | 1514 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/security/proxy.py` | 65 | 2859 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/security/route_policy.py` | 141 | 7660 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/sms.py` | 145 | 5573 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/app/unhandled.py` | 119 | 6204 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/cache/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/cache/keys.py` | 21 | 661 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/cache/store.py` | 123 | 4137 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/coverage-subprocess.rc` | — | 525 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/data/external/free_exercise_db/SOURCE.md` | 13 | 845 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/data/external/free_exercise_db/exercises.json` | 22694 | 1005327 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/data/food/iranian_foods.js` | 347 | 38344 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/base.py` | 173 | 7234 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/README` | 1 | 38 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/env.py` | 53 | 1482 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/script.py.mako` | — | 704 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/0691adce99d0_m51_c1_chat.py` | 110 | 4648 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/39f0cd2d8531_initial_schema.py` | 769 | 35485 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/445c5b70864b_m56_c1_safety_flags.py` | 32 | 885 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/632164e8c647_qf06_expense_receipts.py` | 46 | 1341 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/67f8b00508eb_q6_c1_gateway_authority.py` | 41 | 1318 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/74fd2b754c43_m57_c2_client_id.py` | 36 | 1078 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/8a1f2c3d4e5b_m58_drop_orphan_indexes.py` | 54 | 1899 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/97e2ddab2431_m49_c3_body_weight_logs.py` | 75 | 2845 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/98e17b2e5f08_qf10_refunded_at.py` | 27 | 726 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/a1b2c3d4e5f6_m23_jp_quality_and_locked_equation.py` | 38 | 1252 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/a5b6c7d8e9f0_qf05_ledger.py` | 77 | 2425 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/a7b8c9d0e1f2_m35_norm_tables.py` | 42 | 1804 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/a7c3d9e1f2b4_g2_coupons.py` | 63 | 2403 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/b0770716f820_m49_c1_food_logs.py` | 72 | 3168 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/b19c28d37e46_m111_refund_reference.py` | 21 | 479 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/b2c3d4e5f6a1_m27_classes_finance.py` | 66 | 2407 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/b6c7d8e9f0a1_qf06_expenses.py` | 87 | 3083 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/b7c8d9e0f1a2_m36_axis_assessment.py` | 78 | 3179 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/b7c9d1e2f3a4_m59_shop.py` | 254 | 10650 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/b8d4e0f2a3c5_ops13_push_subscriptions.py` | 55 | 1998 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/c1d2e3f4a5b6_qf03_admin_permissions.py` | 65 | 2019 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/c3d4e5f6a1b2_m33_exercise_catalog.py` | 57 | 2671 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/c3f01ab129e2_m47_c1_align_indexes_and_nullability_.py` | 182 | 7635 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/c5d6e7f8a9b0_m65_qr_replay_guard.py` | 26 | 673 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/c7d8e9f0a1b2_qf23_report_runs.py` | 46 | 1750 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/c8d9e0f1a2b3_m36_norm_direction.py` | 25 | 642 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/d2e3f4a5b6c7_qf09_card_to_card.py` | 99 | 3930 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/d4e5f6a1b2c3_m33_axis_schema.py` | 29 | 977 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/d8e9f0a1b2c3_qf27_worker_heartbeats.py` | 38 | 1141 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/d9e0f1a2b3c4_m82_phone_change_challenges.py` | 64 | 2506 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/e0f1a2b3c4d5_m38_set_feedback.py` | 49 | 1622 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/e3f4a5b6c7d8_qf20_outbox.py` | 83 | 3007 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/e4b7a19c2f30_add_fk_indexes.py` | 63 | 2478 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/e5f6a1b2c3d4_m33_review_columns.py` | 31 | 968 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/f1a2b3c4d5e6_m42_checkout.py` | 21 | 503 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/f3eaefb13ae2_m54_c1_limb.py` | 69 | 2763 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/f4a5b6c7d8e9_qf21_inbox.py` | 40 | 1133 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/f603fe744993_m57_c1_sync_fields.py` | 36 | 1063 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/f6a1b2c3d4e5_m34_progressions.py` | 48 | 1848 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/migrations/versions/f9b0c1d2e3f4_merge_heads_unique_gateway_authority.py` | 86 | 2862 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/__init__.py` | 119 | 2927 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/admin.py` | 72 | 2936 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/ai.py` | 30 | 1164 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/assessment.py` | 175 | 8990 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/auth.py` | 124 | 5849 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/chat.py` | 64 | 2783 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/classes.py` | 42 | 1932 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/content.py` | 116 | 7001 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/face_id.py` | 67 | 3044 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/finance.py` | 114 | 5579 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/membership.py` | 55 | 2484 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/notification.py` | 61 | 2957 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/nutrition.py` | 111 | 5282 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/outbox.py` | 80 | 3619 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/payments.py` | 200 | 10273 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/programs.py` | 119 | 5984 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/segment.py` | 55 | 2767 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/shop.py` | 219 | 11624 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/db/models/worker.py` | 25 | 1033 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/devtools/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/devtools/sandbox_bank.py` | 303 | 13987 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/adaptive_nutrition.py` | 388 | 17691 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/autoreg.py` | 59 | 2647 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/axis_map.py` | 56 | 2548 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/axis_prescription.py` | 226 | 9710 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/axis_rules.py` | 222 | 10060 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/catalog_sync.py` | 77 | 2710 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/churn_risk.py` | 167 | 5618 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/feedback_apply.py` | 180 | 7259 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/gender_plans.py` | 80 | 3958 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/nutrition.py` | 89 | 3035 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/readiness.py` | 289 | 12848 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/reminders.py` | 158 | 6358 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/safety.py` | 183 | 8763 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/scoring.py` | 170 | 7403 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/segmental.py` | 219 | 9130 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/set_feedback.py` | 119 | 5186 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/sync_lww.py` | 147 | 6395 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/volume.py` | 244 | 10944 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/engine/workout.py` | 276 | 9369 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/eval/__init__.py` | 7 | 442 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/eval/gold.py` | 39 | 2085 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/eval/harness.py` | 147 | 5879 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/eval/llm_column.py` | 176 | 6762 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/eval/prescription_eval.py` | 104 | 4907 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/eval/run_eval.py` | 86 | 3721 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/eval/scenarios.py` | 66 | 2549 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/eval/scoring_eval.py` | 111 | 4757 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/jobs/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/jobs/outbox_relay.py` | 70 | 2405 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/jobs/scheduler.py` | 150 | 5630 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/admin/analytics.py` | 495 | 19412 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/admin/kpis.py` | 60 | 2090 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/admin/permissions.py` | 128 | 4482 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/admin/roles.py` | 92 | 4172 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/admin/router.py` | 196 | 7220 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/admin/schemas.py` | 55 | 1196 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/admin/service.py` | 92 | 2659 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/ai/router.py` | 35 | 940 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/ai_engine/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/ai_engine/router.py` | 55 | 1989 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/ai_engine/schemas.py` | 26 | 928 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/ai_engine/service.py` | 88 | 3642 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/assessment/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/assessment/equations.py` | 54 | 2820 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/assessment/repository.py` | 59 | 1848 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/assessment/router.py` | 91 | 2918 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/assessment/schemas.py` | 86 | 2678 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/assessment/service.py` | 446 | 17349 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/auth/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/auth/router.py` | 156 | 5646 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/auth/schemas.py` | 93 | 2484 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/auth/service.py` | 426 | 17309 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/axis_assessment/__init__.py` | 1 | 122 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/axis_assessment/router.py` | 50 | 1818 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/axis_assessment/schemas.py` | 61 | 1241 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/axis_assessment/service.py` | 279 | 10267 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/classes/router.py` | 84 | 2772 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/classes/service.py` | 210 | 8266 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/content/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/exercises/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/exercises/router.py` | 128 | 4662 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/expenses/__init__.py` | 1 | 52 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/expenses/receipts.py` | 76 | 2731 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/expenses/router.py` | 114 | 3910 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/expenses/schemas.py` | 72 | 1693 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/expenses/service.py` | 195 | 6440 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/face_id/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/face_id/deep.py` | 94 | 4655 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/face_id/privacy.py` | 42 | 2148 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/face_id/router.py` | 153 | 5861 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/face_id/schemas.py` | 70 | 1583 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/face_id/service.py` | 269 | 9082 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/history/__init__.py` | 1 | 59 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/history/router.py` | 52 | 1806 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/history/schemas.py` | 40 | 890 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/history/service.py` | 315 | 10453 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/membership/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/membership/repository.py` | 70 | 2144 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/membership/router.py` | 221 | 7931 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/membership/schemas.py` | 63 | 1626 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/membership/service.py` | 266 | 9496 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/notification/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/notification/chat_router.py` | 54 | 2063 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/notification/chat_service.py` | 188 | 6975 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/notification/router.py` | 44 | 1549 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/notification/schemas.py` | 29 | 633 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/notification/service.py` | 171 | 5554 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/nutrition/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/nutrition/router.py` | 101 | 3643 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/nutrition/schemas.py` | 106 | 2243 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/nutrition/service.py` | 454 | 16290 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/outbox/__init__.py` | 1 | 37 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/outbox/health.py` | 147 | 6057 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/outbox/inbox.py` | 67 | 2260 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/outbox/service.py` | 157 | 5249 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/payments/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/payments/finance.py` | 118 | 4176 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/payments/gateway.py` | 278 | 12543 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/payments/invoice.py` | 152 | 6184 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/payments/ledger.py` | 206 | 7449 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/payments/manual_transfer_policy.py` | 166 | 5699 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/payments/receipts.py` | 318 | 11498 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/payments/repository.py` | 48 | 1391 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/payments/router.py` | 389 | 15712 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/payments/schemas.py` | 151 | 4128 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/payments/service.py` | 666 | 27608 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/population/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/population/gates.py` | 66 | 3142 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/population/intake.py` | 116 | 5258 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/population/router.py` | 42 | 1337 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/privacy/__init__.py` | 1 | 51 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/privacy/retention.py` | 240 | 9512 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/privacy/router.py` | 37 | 1359 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/programs/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/programs/router.py` | 141 | 5369 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/programs/schemas.py` | 106 | 3629 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/programs/service.py` | 704 | 27604 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/push/router.py` | 89 | 3279 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/push/service.py` | 209 | 8599 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/reporting/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/reporting/axes.py` | 85 | 4661 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/reporting/router.py` | 38 | 1463 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/reporting/service.py` | 266 | 12397 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/reports/__init__.py` | 1 | 64 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/reports/period.py` | 135 | 5392 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/reports/router.py` | 79 | 2643 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/reports/schedule.py` | 200 | 7539 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/shop/router.py` | 295 | 12307 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/shop/service.py` | 824 | 31963 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/updates/registry.json` | 65 | 1690 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/updates/router.py` | 17 | 550 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/modules/updates/service.py` | 137 | 5311 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/pyproject.toml` | 143 | 7997 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/requirements.txt` | 86 | 1686 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/attach_exercise_media.py` | 108 | 3910 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/backup.py` | 403 | 18915 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/build_exercise_gifs.py` | 144 | 6824 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/build_progressions.py` | 248 | 9530 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/coverage_gate.py` | 133 | 5248 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/coverage_run.sh` | 27 | 1052 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/dast.py` | 249 | 10405 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/deploy_gate.py` | 271 | 11052 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/export_routes.py` | 225 | 9530 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/import_exercise_catalog.py` | 155 | 5381 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/import_food_catalog.py` | 206 | 8809 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/locust_m39c3.py` | 43 | 1254 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/route_guard_gate.py` | 139 | 7203 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/seed_criteria.py` | 113 | 4247 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/seed_norms.py` | 283 | 10114 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/seed_s3c_m39.py` | 49 | 1613 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/seed_shop.py` | 200 | 6962 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/tag_axis_coverage.py` | 698 | 23362 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/scripts/uvicorn_proxy_flags.sh` | 11 | 643 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/security/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/security/crypto.py` | 65 | 3044 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/security/rbac.py` | 382 | 21312 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/1.gif` | — | 340590 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/10.gif` | — | 296855 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/10_0.jpg` | — | 9764 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/10_1.jpg` | — | 9536 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/11.gif` | — | 328370 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/11_0.jpg` | — | 13294 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/11_1.jpg` | — | 14417 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/12.gif` | — | 283990 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/12_0.jpg` | — | 14573 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/12_1.jpg` | — | 14499 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/13.gif` | — | 406167 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/13_0.jpg` | — | 17085 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/13_1.jpg` | — | 19014 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/14.gif` | — | 367200 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/14_0.jpg` | — | 14497 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/14_1.jpg` | — | 15831 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/15.gif` | — | 361824 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/15_0.jpg` | — | 14448 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/15_1.jpg` | — | 13969 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/16.gif` | — | 301165 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/16_0.jpg` | — | 12972 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/16_1.jpg` | — | 12648 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/17.gif` | — | 326358 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/17_0.jpg` | — | 14252 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/17_1.jpg` | — | 14516 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/1_0.jpg` | — | 16497 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/1_1.jpg` | — | 16601 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/2.gif` | — | 298529 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/2_0.jpg` | — | 16606 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/2_1.jpg` | — | 16411 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/3.gif` | — | 329197 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/3_0.jpg` | — | 15542 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/3_1.jpg` | — | 15567 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/4.gif` | — | 328264 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/4_0.jpg` | — | 16470 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/4_1.jpg` | — | 16267 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/5.gif` | — | 317654 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/5_0.jpg` | — | 15307 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/5_1.jpg` | — | 15706 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/6.gif` | — | 318420 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/6_0.jpg` | — | 10362 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/6_1.jpg` | — | 9973 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/7.gif` | — | 364415 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/7_0.jpg` | — | 17200 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/7_1.jpg` | — | 17222 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/8.gif` | — | 286445 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/8_0.jpg` | — | 12460 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/8_1.jpg` | — | 12591 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/9.gif` | — | 347915 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/9_0.jpg` | — | 15558 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/static/exercises/9_1.jpg` | — | 15735 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/conftest.py` | 71 | 1983 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/e2e/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/evaluation/test_eval_harness.py` | 44 | 1588 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/evaluation/test_prescription_eval.py` | 12 | 436 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/evaluation/test_scoring_eval.py` | 18 | 575 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/_actors.py` | 95 | 3925 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/_metrics.py` | 4 | 199 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/conftest.py` | 71 | 2481 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_admin_analytics.py` | 248 | 9396 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_admin_pass.py` | 104 | 3487 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_ai_engine.py` | 182 | 6088 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_ai_kpis.py` | 70 | 1917 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_alert_metrics_gate.py` | 202 | 8225 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_api_contract.py` | 343 | 11728 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_attach_exercise_media.py` | 120 | 4025 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_audit_actor_gate.py` | 185 | 7753 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_axis_assessment_api.py` | 294 | 10091 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_backup_drill.py` | 64 | 2719 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_backup_encryption_gate.py` | 261 | 12909 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_battle.py` | 265 | 8874 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_card_to_card_gate.py` | 144 | 6414 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_ci_artifacts.py` | 202 | 7751 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_classes_finance.py` | 128 | 4346 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_coverage_gate.py` | 112 | 3668 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_deploy_gate_branches.py` | 332 | 12199 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_deployment_profile_gate.py` | 160 | 7560 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_e2e_adaptive_loop.py` | 392 | 13051 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_e2e_dataflow.py` | 302 | 10377 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_evidence_bundle_gate.py` | 107 | 3729 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_face_privacy.py` | 89 | 3060 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_family_audit_gate.py` | 127 | 5317 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_g2_coupons.py` | 168 | 6780 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_g9_library.py` | 200 | 8122 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_gate_codes.py` | 201 | 7511 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_gender_plans_api.py` | 142 | 5227 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_gitleaks_ignore_gate.py` | 82 | 4485 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_gitleaks_scan_topology_gate.py` | 185 | 9842 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_history_wc407.py` | 260 | 9556 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_import_food_catalog.py` | 203 | 6648 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_infra.py` | 54 | 2017 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_interaction_map.py` | 53 | 1756 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_inv_acceptance_gate.py` | 119 | 5342 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m45_admin_attendance.py` | 239 | 9614 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m45_checkin_feed.py` | 107 | 3756 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m45_programs_list.py` | 109 | 3635 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m46_db_pool.py` | 62 | 2627 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m46_engine_catalog_fk.py` | 130 | 4391 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m46_flags_list.py` | 91 | 3073 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m46_security_matrix.py` | 154 | 5642 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m46_whoami.py` | 73 | 2390 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m47_migration_drift.py` | 69 | 2755 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m48_feedback_applied.py` | 470 | 15683 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m48_volume_api.py` | 222 | 7751 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m49_adaptive_nutrition.py` | 285 | 9640 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m49_food_logging.py` | 573 | 18519 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m50_jp7_trend.py` | 222 | 8027 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m51_chat.py` | 276 | 10184 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m54_segmental.py` | 212 | 7268 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m55_reminders.py` | 215 | 7010 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m56_safety_gate.py` | 257 | 9321 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m57_sync.py` | 323 | 10955 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m59_shop.py` | 901 | 35632 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m61_face_member_gate.py` | 139 | 5939 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m65_qr_security.py` | 193 | 6844 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m67_studio_auth.py` | 84 | 3249 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m74_class_cancel.py` | 324 | 12392 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m75_notifications.py` | 131 | 4521 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m78_adaptive_nutrition_client.py` | 114 | 3757 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m80_member_checkin_history.py` | 177 | 6512 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m82_phone_change.py` | 441 | 15250 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m83_wallet_ledger.py` | 147 | 5609 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m84_class_booking_name.py` | 155 | 5945 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_m97_migrations_and_backup.py` | 288 | 13321 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_mem01_member_identity.py` | 111 | 3734 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_mem04_member_program_access.py` | 130 | 4969 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_mem05_set_feedback_idempotency.py` | 243 | 8845 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_migrations.py` | 48 | 1530 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_monitoring.py` | 156 | 5778 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_mutation_score_gate.py` | 136 | 6346 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_ops_alert_gate.py` | 102 | 4339 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_ownership.py` | 284 | 10614 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_partial_honesty_gate.py` | 122 | 4857 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_payments_deep.py` | 162 | 6549 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase2_shop_display.py` | 179 | 6608 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase3_no_online_gateway.py` | 155 | 5762 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase4_identity_session.py` | 136 | 5857 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase4b_device_sessions.py` | 129 | 5201 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase5_admin_permissions.py` | 244 | 10210 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase6_card_to_card.py` | 306 | 13079 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase6b_ledger.py` | 244 | 10194 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase6c_expenses.py` | 226 | 9185 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase7_member_scope_sweep.py` | 102 | 4518 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase8_inbox.py` | 70 | 2769 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase8_network.py` | 80 | 3466 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase8_outbox.py` | 185 | 7338 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase8_privacy.py` | 174 | 6580 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase8_release_sweep.py` | 216 | 8601 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase8_reports.py` | 146 | 6714 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_phase8_worker.py` | 145 | 5601 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_pilot_dry_run.py` | 196 | 6791 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_production_config_gate.py` | 103 | 4367 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_push_vapid_gate.py` | 192 | 8514 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_q6_gateway.py` | 365 | 13641 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_qf00_ownership_gaps.py` | 161 | 5493 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_qf06_expense_receipt.py` | 157 | 6267 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_qf10_period_report.py` | 151 | 5824 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_rea_fixes.py` | 80 | 3032 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_receipt_privacy_gate.py` | 213 | 8256 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_release_readiness_gate.py` | 202 | 9047 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_reporting.py` | 120 | 4020 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_retention_gate.py` | 223 | 10828 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_routes_access_matrix.py` | 128 | 6034 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_routes_artifact.py` | 54 | 2657 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_routes_effective_guards.py` | 105 | 5335 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_sandbox_bank.py` | 653 | 26741 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_sec02_grants_gate.py` | 233 | 10769 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_sec04_session_gate.py` | 173 | 7278 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_sec05_otp_gate.py` | 203 | 8616 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_sec07_identity_gate.py` | 130 | 5538 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_sec09_policy_gate.py` | 195 | 9910 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_sec09_role_matrix_gate.py` | 429 | 19005 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_security.py` | 139 | 5100 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_security_signals_gate.py` | 320 | 14962 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_sensitive_field_gate.py` | 313 | 14117 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_sms.py` | 111 | 3661 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_staff_members_search.py` | 95 | 3897 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_staff_ownership_gate.py` | 165 | 7839 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_status_matrix_gate.py` | 126 | 5348 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_telemetry_minimum_gate.py` | 138 | 6191 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_unhandled_errors.py` | 225 | 9789 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_updates.py` | 60 | 2094 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_wp03_axis_single_guard.py` | 58 | 2033 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_wp13_metrics_auth.py` | 76 | 2700 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_wp14_logout_all.py` | 85 | 3721 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_wp25_scrape_errors_ready.py` | 15 | 561 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_wp31_id_floor.py` | 82 | 3394 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_wp32_error_envelope.py` | 28 | 1069 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_wp33_gateway_return_status.py` | 43 | 1791 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_wp34_member_profile_required.py` | 24 | 1032 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/integration/test_wp35_contract_guards.py` | 121 | 4831 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/load/locustfile.py` | 65 | 2282 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/load/locustfile_full.py` | 208 | 7169 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/fixtures/wp41_config_golden.json` | 11402 | 435365 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_apk_audit.py` | 95 | 3464 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_apk_deep_audit.py` | 159 | 6797 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_b2_wp23_wp43_wp44.py` | 54 | 2290 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_branch_id.py` | 39 | 1351 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_ci_test_failures.py` | 169 | 7069 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_dart_gate.py` | 135 | 4982 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_deploy_gate.py` | 22 | 631 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_manifest_gate.py` | 95 | 3652 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_manual_transfer_policy.py` | 184 | 5888 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_no_duplicate_guard.py` | 50 | 1716 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_production_ops.py` | 274 | 11121 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_qr_format_workflow.py` | 131 | 5375 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_rbac.py` | 70 | 3574 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_release_signing_policy.py` | 18 | 656 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_role_nav_parity.py` | 76 | 4180 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_route_guard_gate.py` | 72 | 2983 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_wp06_deprecations_and_counts.py` | 90 | 3460 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_wp11_xff_trust.py` | 157 | 5609 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_wp12_env_failsafe.py` | 150 | 5607 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_wp15_rial_strict.py` | 101 | 3881 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_wp21_logging_queue.py` | 99 | 3411 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_wp22_pool_observability.py` | 108 | 4059 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_wp24_rbac_decision_cache.py` | 161 | 5916 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_wp25_dast_skip_counter.py` | 39 | 1083 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_wp25_silent_failures.py` | 108 | 4088 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_wp26_sms_logging.py` | 100 | 4141 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_wp32_detail_preserved.py` | 35 | 1439 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_wp36_shop_today.py` | 57 | 2408 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_wp41_config_characterization.py` | 124 | 4193 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_wp45_f22_migration_sql.py` | 58 | 2430 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/regression/test_wp45_session_pattern.py` | 49 | 1889 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/__init__.py` | 0 | 0 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/fixtures/axis_prescription_golden.json` | 37864 | 727182 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_adaptive_nutrition.py` | 271 | 10351 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_autoreg.py` | 36 | 1311 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_axis_assessment_models.py` | 82 | 2817 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_axis_prescription.py` | 103 | 4174 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_axis_prescription_golden.py` | 86 | 3317 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_axis_rules.py` | 77 | 2898 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_axis_schema.py` | 52 | 1712 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_axis_tagging.py` | 123 | 3635 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_backup.py` | 87 | 3175 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_cache.py` | 104 | 3466 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_catalog_import.py` | 58 | 1908 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_churn_risk.py` | 62 | 2043 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_crypto.py` | 71 | 2163 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_deep_model_lock.py` | 124 | 4037 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_engine.py` | 77 | 3387 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_equation_lock.py` | 59 | 1731 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_food_catalog_import.py` | 129 | 5654 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_gender_plans.py` | 58 | 2183 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_jalali_backup.py` | 46 | 1671 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_jobs.py` | 87 | 2923 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_llm_column.py` | 136 | 5113 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_load_attribution.py` | 58 | 2542 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_models.py` | 171 | 4823 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_norms.py` | 45 | 1720 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_population_gates.py` | 51 | 2165 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_progressions.py` | 79 | 3096 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_rbac_policies.py` | 7 | 465 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_readiness.py` | 196 | 6702 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_reminders.py` | 147 | 5716 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_repositories.py` | 96 | 3330 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_safety.py` | 160 | 6779 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_scoring.py` | 86 | 3703 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_segmental.py` | 170 | 6848 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_set_feedback.py` | 97 | 3271 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_sync_lww.py` | 159 | 6935 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/tests/unit/test_volume_landmarks.py` | 118 | 4034 | NOT-REVIEWED |
| بک‌اند (FastAPI) | `mp-app/backend/verify-addendum-gates.sh` | 120 | 6916 | NOT-REVIEWED |
| ریشه و تنظیمات | `.dependency-cruiser.cjs` | 25 | 721 | NOT-REVIEWED |
| ریشه و تنظیمات | `.dockerignore` | 37 | 571 | NOT-REVIEWED |
| ریشه و تنظیمات | `.gitignore` | 94 | 2346 | NOT-REVIEWED |
| ریشه و تنظیمات | `.gitleaksignore` | 546 | 63724 | NOT-REVIEWED |
| ریشه و تنظیمات | `.importlinter` | 19 | 332 | NOT-REVIEWED |
| ریشه و تنظیمات | `.markdownlint.json` | 5 | 71 | NOT-REVIEWED |
| ریشه و تنظیمات | `.repowise/decisions.yaml` | 66 | 3042 | NOT-REVIEWED |
| ریشه و تنظیمات | `.semgrep/mp-harness-rules.yml` | 188 | 7426 | NOT-REVIEWED |
| ریشه و تنظیمات | `.semgrep/project-rules.yml` | 131 | 4943 | NOT-REVIEWED |
| ریشه و تنظیمات | `.semgrep/tests/mp-ts-float-money.ts` | 19 | 625 | NOT-REVIEWED |
| ریشه و تنظیمات | `AGENTS.md` | 58 | 10789 | NOT-REVIEWED |
| ریشه و تنظیمات | `LICENSE` | 36 | 1637 | NOT-REVIEWED |
| ریشه و تنظیمات | `NOTICE-THIRD-PARTY.md` | 149 | 14024 | NOT-REVIEWED |
| ریشه و تنظیمات | `README.md` | 290 | 22599 | NOT-REVIEWED |
| ریشه و تنظیمات | `artifacts/motion-availability-qa-2026-11-23/studio-checkin-reduced.png` | — | 204299 | NOT-REVIEWED |
| ریشه و تنظیمات | `mp-app-studio-login.png` | — | 1629144 | NOT-REVIEWED |
| ریشه و تنظیمات | `mp-studio-dashboard.png` | — | 344046 | NOT-REVIEWED |
| ریشه و تنظیمات | `mp-studio-login-desktop.png` | — | 1388777 | NOT-REVIEWED |
| ریشه و تنظیمات | `mp-studio-login-v2.png` | — | 1416580 | NOT-REVIEWED |
| ریشه و تنظیمات | `mp.db` | — | 884736 | NOT-REVIEWED |
| ریشه و تنظیمات | `package.json` | 7 | 158 | NOT-REVIEWED |
| ریشه و تنظیمات | `schematic-next-build.html` | 261 | 15157 | NOT-REVIEWED |
| ریشه و تنظیمات | `schematic-next-build.png` | — | 857067 | NOT-REVIEWED |
| ریشه و تنظیمات | `wrangler.jsonc` | — | 1189 | NOT-REVIEWED |
| زیرساخت و کانتینر | `.devcontainer/Dockerfile` | 37 | 1674 | NOT-REVIEWED |
| زیرساخت و کانتینر | `.devcontainer/README.md` | 35 | 2553 | NOT-REVIEWED |
| زیرساخت و کانتینر | `.devcontainer/devcontainer.json` | 31 | 771 | NOT-REVIEWED |
| زیرساخت و کانتینر | `.devcontainer/post-create.sh` | 26 | 892 | NOT-REVIEWED |
| زیرساخت و کانتینر | `.devcontainer/provision-android-sdk.sh` | 97 | 4946 | NOT-REVIEWED |
| زیرساخت و کانتینر | `mp-app/infra/.env.staging.example` | 43 | 2787 | NOT-REVIEWED |
| زیرساخت و کانتینر | `mp-app/infra/Caddyfile` | 47 | 1270 | NOT-REVIEWED |
| زیرساخت و کانتینر | `mp-app/infra/Dockerfile.backend` | — | 1176 | NOT-REVIEWED |
| زیرساخت و کانتینر | `mp-app/infra/ansible/inventory.ini` | 3 | 120 | NOT-REVIEWED |
| زیرساخت و کانتینر | `mp-app/infra/ansible/playbook.yml` | 46 | 1183 | NOT-REVIEWED |
| زیرساخت و کانتینر | `mp-app/infra/docker-compose.staging.yml` | 148 | 4996 | NOT-REVIEWED |
| زیرساخت و کانتینر | `mp-app/infra/docker-compose.yml` | 185 | 6339 | NOT-REVIEWED |
| زیرساخت و کانتینر | `mp-app/infra/monitoring/alerts.yml` | 94 | 4462 | NOT-REVIEWED |
| زیرساخت و کانتینر | `mp-app/infra/monitoring/prometheus.yml` | 17 | 562 | NOT-REVIEWED |
| زیرساخت و کانتینر | `mp-app/infra/scripts/compress-media.sh` | 21 | 745 | NOT-REVIEWED |
| زیرساخت و کانتینر | `mp-app/infra/scripts/healthcheck.sh` | 18 | 812 | NOT-REVIEWED |
| زیرساخت و کانتینر | `mp-app/infra/scripts/rollback.sh` | 24 | 1019 | NOT-REVIEWED |
| زیرساخت و کانتینر | `mp-app/infra/staging_probe.py` | 119 | 4857 | NOT-REVIEWED |
| سایر mp-app | `mp-app/deploy/docker-compose.yml` | 152 | 5475 | NOT-REVIEWED |
| سایر mp-app | `mp-app/shared/api-request-functions.json` | 12 | 619 | NOT-REVIEWED |
| سایر mp-app | `mp-app/shared/design-tokens.json` | 106 | 3850 | NOT-REVIEWED |
| سایر mp-app | `mp-app/shared/motion-spec.md` | 49 | 3264 | NOT-REVIEWED |
| سایر mp-app | `mp-app/tests/load/k6-gate.js` | 37 | 1348 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/DOC-05/doc-gates-after-handoff-fix.txt` | 67 | 3868 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/DOC-05/docs-gates-reset-rerun.txt` | 81 | 4838 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/DOC-05/traceability_audit.py` | 45 | 5898 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/DOC-06/backend-privacy-qr-tests-rerun.txt` | 20 | 1168 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/DOC-06/backend-ruff-check-final.txt` | 229 | 7570 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/DOC-06/backend-ruff-format-check-final.txt` | 12 | 701 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/DOC-06/current-cycle-backend-revalidation.txt` | 249 | 8421 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/DOC-06/source-crosswalk.txt` | 331 | 68756 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-01/ci-current-sha-query.txt` | 30 | 1253 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-01/current-snapshot.txt` | 22 | 1909 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-01/snapshot.txt` | 76 | 4999 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-02/blocker.md` | 17 | 3683 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-02/member-capability-crosswalk.md` | 56 | 27420 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-02/member-static-inventory-v3-rerun.txt` | 125 | 17546 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-02/member-static-inventory-v3.txt` | 129 | 17801 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-02/member_static_inventory_v3.py` | 102 | 5247 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-02/studio-current-cycle-validation.txt` | 2640 | 142968 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-03/staff-crosswalk-static-rerun.txt` | 178 | 15757 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-03/staff-crosswalk-static.txt` | 184 | 16181 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-03/staff_crosswalk_audit.py` | 143 | 7127 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-04/member-status-slice.txt` | 15 | 992 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-05/dashboard-current-cycle-test.txt` | 62 | 2462 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-06/dashboard-actor-data-slice.txt` | 54 | 7107 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-06/dashboard-actor-data-tests.txt` | 21 | 1389 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/INV-06/local-state-sanitized.txt` | 15 | 633 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/MEM-01/current-run.md` | 29 | 4495 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/MEM-01/docs-gate.txt` | 1 | 139 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/MEM-01/focused-studio-tests.txt` | 13 | 367 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/MEM-01/headless-smoke.txt` | 3 | 500 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/MEM-01/member-account-backend-tests.txt` | 10 | 756 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/MEM-01/member-account-build.txt` | 19 | 783 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/MEM-01/member-account-docs-gate.txt` | 10 | 563 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/MEM-01/member-account-focused-studio.txt` | 9 | 387 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/MEM-01/member-account-lint-diff-check.txt` | 13 | 754 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/MEM-01/member-account-quality-gates.txt` | 11 | 1035 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/MEM-01/member-account-routes-and-ownership.md` | 8 | 1113 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/MEM-01/member-account-slice.md` | 36 | 5120 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/MEM-01/member-account-studio-full-summary.txt` | 10 | 548 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/MEM-01/studio-build.txt` | 20 | 1038 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-23/MEM-01/studio-full-tests.txt` | 2579 | 140763 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-LOOP/AUDITS.md` | 56 | 3328 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-LOOP/FLAKE-HUNT.md` | 85 | 5925 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-LOOP/FLUTTER-TOKENS.md` | 66 | 4378 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-LOOP/GATES-50-53.md` | 55 | 3888 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-LOOP/KNOWLEDGE-MAP.md` | 103 | 7431 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-LOOP/LOOP-LOG.md` | 148 | 12866 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-LOOP/MUTATION-PROOFS.txt` | 27 | 1886 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-LOOP/PALETTE.md` | 106 | 8053 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-LOOP/QUALITY-TOOLS-OUTPUT.txt` | 105 | 4758 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-LOOP/SCREENS-AFTER.md` | 63 | 3767 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-LOOP/SCREENS-PROFILE.md` | 73 | 5353 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-LOOP/screens-after/02-dashboard.png` | — | 560825 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-LOOP/screens-after/10-settings.png` | — | 340147 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-SKILLS/INVENTORY-OUTPUT.txt` | 55 | 3350 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-SKILLS/LEDGER-AUDIT.md` | 48 | 3135 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-SKILLS/PACK-DIFF.md` | 82 | 4404 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27-SKILLS/README.md` | 32 | 3069 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/A11Y-KEYBOARD/mutation-proof.txt` | 18 | 807 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/A11Y-KEYBOARD/result.md` | 34 | 1872 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BASELINE-CI/ci-baseline.md` | 27 | 1557 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-A-CLOSURE/adversarial.txt` | 19 | 962 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-A-CLOSURE/result.md` | 68 | 4132 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-C/adversarial.txt` | 18 | 1256 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-C/mutation-proof.txt` | 65 | 4071 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-C/result.md` | 83 | 5459 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-D/manifest.json` | 70 | 1683 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-D/mutation-proof.txt` | 26 | 1962 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-D/result.md` | 77 | 8706 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-E/manifest.json` | 88 | 2141 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-E/mem-staff-inv-audit.md` | 49 | 3630 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-E/mutation-proof.txt` | 19 | 1433 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-E/result.md` | 97 | 5483 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-E/round-19-partials/mutation-proof.txt` | 19 | 1232 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-E/round-19-partials/result.md` | 57 | 4370 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-E/round-20-audit/mutation-proof.txt` | 22 | 1005 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-E/round-20-audit/result.md` | 61 | 3954 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-E/status-matrix.md` | 50 | 6094 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-F/mutation-proof.txt` | 15 | 837 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-F/ops-06-migration-drill.txt` | 15 | 887 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-F/ops-14-pip-audit.txt` | 7 | 327 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-F/result.md` | 43 | 2158 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-G/mutation-proof.txt` | 19 | 1114 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-G/result.md` | 43 | 2392 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-G/staging-run.txt` | 33 | 2366 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-H/mutate-r25.sh` | 105 | 4952 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-H/mutation-proof-r25.txt` | 73 | 3948 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-H/mutation-proof.txt` | 20 | 958 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-H/round-24.txt` | 48 | 2266 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-I/ci-cve-02-proof.txt` | 66 | 4933 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-I/g45-mutations.txt` | 47 | 2692 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-I/g46-proof.txt` | 113 | 6052 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-I/lesson-9-equivalent-mutants.txt` | 49 | 3487 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-I/round-25.txt` | 27 | 909 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-I/round-26-alf.txt` | 120 | 9222 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-I/round-26-b.txt` | 112 | 8401 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-I/round-26-mutations.txt` | 85 | 5049 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-I/round-26.txt` | 142 | 10995 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-I/round-26j-g47-gaps.txt` | 32 | 1541 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-I/round-26j-mutations.txt` | 22 | 1485 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/BATCH-I/round-26j.txt` | 163 | 9803 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/CHAT-NO-OPTIMISTIC/mutation-proof.txt` | 21 | 1254 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/CHAT-NO-OPTIMISTIC/result.md` | 32 | 2126 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/CI-FLAKE/ci-6e69767-both-levels.txt` | 33 | 2795 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/CI-FLAKE/client-job-triage.txt` | 66 | 4688 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/G41/denied-proof.json` | 193 | 7259 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/G41/denied_proof.py` | 142 | 5245 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/GATE-INDEX-TWOROOT/mutation-proof.txt` | 51 | 3237 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/GATE-INDEX-TWOROOT/result.md` | 67 | 3431 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/GATE-INDEX/mutation-proof.txt` | 20 | 1025 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/GATE-INDEX/result.md` | 28 | 1642 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/GATE-P0/regression-proof.txt` | 31 | 1305 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-01/current-snapshot.txt` | 12 | 428 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-02-v1/member-capability-crosswalk.STALE.json` | 778 | 30607 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-02-v1/member-capability-crosswalk.STALE.md` | 69 | 9699 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-02-v1/review.md` | 38 | 9235 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-02/crosswalk-v2-run.txt` | 3 | 226 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-02/member-capability-crosswalk.json` | 632 | 18382 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-02/member-capability-crosswalk.md` | 59 | 6285 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-02/review.md` | 43 | 8251 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-03-v1/review.md` | 45 | 6612 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-03-v1/staff-page-crosswalk.STALE.json` | 297 | 8950 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-03-v1/staff-page-crosswalk.STALE.md` | 44 | 6951 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-03/crosswalk-v2-run.txt` | 3 | 208 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-03/review.md` | 43 | 6843 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-03/staff-page-crosswalk.json` | 556 | 14924 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-03/staff-page-crosswalk.md` | 54 | 5865 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-09/acceptance-matrix.json` | 3094 | 72920 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-09/acceptance-matrix.md` | 178 | 30841 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-09/api-only.json` | 166 | 6957 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-ACCEPTANCE/adversarial.txt` | 19 | 942 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-ACCEPTANCE/mutation-proof.txt` | 116 | 8087 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/INV-ACCEPTANCE/result.md` | 51 | 3872 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-01/backend-ci-coverage-repro.txt` | 210 | 16121 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-01/backend-focused-tests.txt` | 8 | 618 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-01/current-run.md` | 21 | 5406 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-01/docs-gate.txt` | 1 | 139 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-01/identity-negative.txt` | 20 | 1085 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-01/live-contract-member.txt` | 24 | 1714 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-01/live-contract.exit-code.txt` | 1 | 12 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-01/live-contract.raw.txt` | 13 | 342 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-01/pr30-checks-7833508.txt` | 7 | 898 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-01/pr30-checks-e06a716.txt` | 16 | 1884 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-01/stage-slice-allowlist-run.txt` | 8 | 254 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-01/stage-slice-tests.txt` | 10 | 734 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-01/studio-focused-tests.txt` | 18 | 769 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-02/current-run.md` | 22 | 1332 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-02/mutation-proof.txt` | 15 | 771 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/api-request-log.txt` | 24 | 1950 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/backend-focused-tests.txt` | 8 | 593 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/current-run.md` | 97 | 13956 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/db-state-after-run.txt` | 8 | 316 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/digest-gate-after.txt` | 26 | 2818 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/digest-gate-before.txt` | 14 | 1832 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/docs-gate.txt` | 1 | 139 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/gitleaks-policy-test.txt` | 14 | 1159 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/guard-mutation-test.txt` | 22 | 1294 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/live-contract-phone-change.raw.txt` | 12 | 427 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/other-gates.txt` | 8 | 520 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/pr-ci-a5e4517.txt` | 51 | 2643 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/pr-ci-e22d8db.txt` | 50 | 2033 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/secret-scan-redacted.txt` | 33 | 2913 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/secret-scan-root-fix.txt` | 31 | 2843 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/stale-artifact-report.txt` | 40 | 3718 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/studio-focused-tests.txt` | 25 | 2061 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/studio-full-tests.txt` | 8 | 337 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-03/studio-gates.txt` | 9 | 362 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-04/backend-access-tests.txt` | 9 | 606 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-04/crosswalk-regen.txt` | 17 | 1579 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-04/current-run.md` | 54 | 5514 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-04/pr31-checks-27ef138.txt` | 14 | 1698 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-04/route-access.txt` | 28 | 2188 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-04/studio-build.txt` | 4 | 290 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-04/studio-eslint.txt` | 1 | 14 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-04/studio-full-tests.txt` | 2 | 83 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-04/studio-member-today-tests.txt` | 8 | 243 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-04/studio-tsc.txt` | 1 | 11 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-05/backend-idempotency.txt` | 8 | 593 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-05/current-run.md` | 55 | 6648 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-05/guard-mutation-test.txt` | 14 | 1002 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-05/studio-full-tests.txt` | 2 | 83 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-05/studio-gates.txt` | 4 | 135 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-05/studio-set-feedback-tests.txt` | 6 | 187 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-06/current-run.md` | 60 | 4892 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-06/file-ref-audit.txt` | 29 | 1943 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-06/main-ci-7c4771f.txt` | 24 | 940 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-06/mutation-proof.txt` | 31 | 2063 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-07/contract-answer.txt` | 59 | 3557 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-07/current-run.md` | 59 | 4773 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-08/contract-answer.txt` | 45 | 2014 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-08/current-run.md` | 26 | 1807 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-08/mutation-proof.txt` | 20 | 1017 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-09/contract-answer.txt` | 38 | 2221 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-09/current-run.md` | 25 | 1877 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-09/mutation-proof.txt` | 21 | 1200 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-10/checkin-contract.txt` | 23 | 1311 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-10/contract-answer.txt` | 84 | 4899 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-10/current-run.md` | 36 | 2704 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-10/mutation-proof.txt` | 15 | 661 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-11/contract-answer.txt` | 145 | 5203 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-11/current-run.md` | 31 | 2156 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-11/mutation-proof.txt` | 15 | 656 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-12/contract-answer.txt` | 96 | 5035 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-12/current-run.md` | 40 | 3235 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-12/mutation-proof.txt` | 20 | 1029 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-13/contract-answer.txt` | 120 | 6162 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-13/current-run.md` | 28 | 1879 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-13/mutation-proof.txt` | 15 | 693 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-14/contract-answer.txt` | 54 | 3327 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-14/current-run.md` | 28 | 1968 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-14/mutation-proof.txt` | 20 | 1082 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-15/contract-answer.txt` | 71 | 3034 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-15/current-run.md` | 27 | 1911 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-15/mutation-proof.txt` | 16 | 786 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-CLOSE/round-2.md` | 28 | 2646 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-CLOSE/round-3.md` | 27 | 2211 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-CLOSE/round-4.md` | 23 | 2095 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MEM-CLOSE/summary.md` | 32 | 3394 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MONEY-SOURCE/mutation-proof.txt` | 18 | 809 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/MONEY-SOURCE/result.md` | 36 | 2438 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/PAYMENT-NO-APPROVE/mutation-proof.txt` | 23 | 1382 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/PAYMENT-NO-APPROVE/result.md` | 37 | 2691 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/PROGRAM-REVIEW/mutation-proof.txt` | 18 | 903 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/PROGRAM-REVIEW/result.md` | 44 | 2788 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/RECEIPT-REVIEW/mutation-proof.txt` | 25 | 1344 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/RECEIPT-REVIEW/result.md` | 42 | 2854 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/ROUND-2/ci-proof.txt` | 37 | 1805 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/ROUND-3/ci-proof.txt` | 28 | 1605 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/ROUND-3/gates.txt` | 37 | 2661 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/ROUND-4/ci-proof.txt` | 33 | 2143 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/ROUND-4/gates.txt` | 27 | 2115 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/ROUND-5/gates.txt` | 9 | 687 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/ROUND-6/gates.txt` | 9 | 735 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/ROUND-7/gates.txt` | 7 | 564 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/ROUND-8/gates.txt` | 7 | 518 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/ROUND-9/ci-proof.txt` | 33 | 2203 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/ROUND-9/gates.txt` | 14 | 989 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-01/convertibility.txt` | 42 | 3783 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-01/diff-check.txt` | 2 | 55 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-01/docs-gate.txt` | 1 | 139 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-01/generate-rbac-matrix.py` | 90 | 3739 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-01/negative-api-command.txt` | 14 | 835 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-01/negative-api-tests.log` | — | 699 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-01/pr-30-checks-3e49232.txt` | 35 | 2798 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-01/pr-30-checks-6593cb4.txt` | 695 | 76204 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-01/pr-30-checks-review.md` | 26 | 4948 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-01/pr-30-meta.json` | 1 | 263 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-01/pwa00-patch-repro.txt` | 22 | 1064 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-01/pytest-full-output.log` | — | 2487 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-01/rbac-matrix.txt` | 1002 | 59064 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-01/role-server-slice-v2.md` | 40 | 6764 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-01/test-run-summary.txt` | 7 | 280 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-02-08/mutation-proof.txt` | 73 | 5118 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-02-08/result.md` | 60 | 3606 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-09-POLICY/mutation-proof.txt` | 47 | 3426 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SEC-09-POLICY/result.md` | 66 | 4012 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SENSITIVE-FIELDS/mutation-proof.txt` | 39 | 2729 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/SENSITIVE-FIELDS/result.md` | 50 | 2773 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/STAFF-01/contract-answer.txt` | 88 | 5707 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/STAFF-01/current-run.md` | 28 | 2011 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/STAFF-01/mutation-proof.txt` | 24 | 1778 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/STAFF-01/ownership-gate.md` | 55 | 4286 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/STAFF-01/ownership-mutation-proof.txt` | 53 | 3750 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/STAFF-02/current-run.md` | 66 | 4591 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/STAFF-02/frontend-mutation-proof.txt` | 16 | 1050 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/STAFF-02/mutation-proof.txt` | 26 | 1321 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/STAFF-02/round-3-mutation-proof.txt` | 26 | 2147 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/STAFF-02/round-3.md` | 48 | 4017 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/STAFF-04/current-run.md` | 50 | 3779 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/STAFF-04/mutation-proof.txt` | 25 | 1892 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/STAFF-04/round-4-mutation-proof.txt` | 31 | 1960 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/STAFF-04/round-4.md` | 38 | 2582 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/STAFF-07/mutation-proof.txt` | 25 | 2695 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/WEB-01/runtime-boundary-review.md` | 25 | 4194 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/WEB-02/deep-link-review.md` | 21 | 3181 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/WEB-03-11/queue-review.md` | 21 | 5135 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-27/log.txt` | 12 | 2418 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-29/GATE-INDEX-DYNAMIC/mutation-proof.txt` | 18 | 992 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-29/GATE-INDEX-DYNAMIC/result.md` | 37 | 2446 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-29/PRIV-RETENTION/mutation-proof.txt` | 16 | 824 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-29/PRIV-RETENTION/result.md` | 25 | 1803 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-29/ROUND-10/ci-proof.txt` | 30 | 2020 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-29/ROUND-10/gates.txt` | 27 | 2228 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-29/SEC-09/mutation-proof.txt` | 24 | 1655 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-29/SEC-09/result.md` | 35 | 2793 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/SCREENS.md` | 145 | 8863 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/muscle-paradise-ui-screens-2026-11-30.zip` | — | 7268975 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/01-login.png` | — | 236288 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/02-dashboard.png` | — | 557994 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/03-members.png` | — | 575306 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/04-classes.png` | — | 551348 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/05-checkin.png` | — | 640552 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/06-finance.png` | — | 487519 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/06b-finance-owner.png` | — | 494150 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/07-analytics.png` | — | 505378 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/07b-analytics-owner.png` | — | 510146 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/08-programs.png` | — | 515642 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/09-nutrition.png` | — | 345147 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/10-settings.png` | — | 338574 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/11-shop.png` | — | 437691 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/12a-member-home.png` | — | 354957 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/12b-member-today.png` | — | 150164 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/13-member-wallet.png` | — | 196791 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/14-member-classes.png` | — | 276504 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/15-member-payments.png` | — | 240059 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-11-30/screens/16-member-checkin.png` | — | 166137 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-dashboard/dashboard-1440-chartcheck.png` | — | 53534 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-dashboard/dashboard-1440.png` | — | 321546 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-dashboard/dashboard-390.png` | — | 229940 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-dashboard/debug.png` | — | 33074 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-dashboard/timeline-zoom.png` | — | 36684 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/classes-1440.png` | — | 170852 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/glass-debug-nofilter-390.png` | — | 273404 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/glass-home-1440.png` | — | 1319987 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/glass-home-390.png` | — | 413252 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/glass-hover-1440.png` | — | 1271047 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/glass-hover-390.png` | — | 511577 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/glass-login-390.png` | — | 399619 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/glass-payments-390.png` | — | 441894 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/glass-press-390.png` | — | 211053 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/glass-reduced-motion-390.png` | — | 503137 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/glass-tab-press-390.png` | — | 247763 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/member-1440.png` | — | 218998 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/member-390.png` | — | 137300 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/payments-390.png` | — | 100172 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/redesign-classes-1440.png` | — | 120484 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/redesign-home-1440.png` | — | 123385 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/redesign-home-390.png` | — | 60764 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/redesign-login-1440.png` | — | 92343 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/redesign-login-390.png` | — | 73436 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/redesign-payments-1440.png` | — | 145181 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-09-member/redesign-payments-390.png` | — | 105109 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-11/INV-01/current-snapshot.txt` | 12 | 526 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-16/MEM-16/offline-cache-member-partition.md` | 43 | 3565 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-16/MEM-16/offline-cache-wiring.md` | 33 | 2259 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-20/F1-02-palette-review.md` | 100 | 8848 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/history-admin.png` | — | 739572 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/history-coach-desktop.png` | — | 353594 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/history-coach.png` | — | 574616 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/history-empty.png` | — | 378480 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/history-error.png` | — | 363912 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/history-owner-desktop.png` | — | 384177 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/history-owner-mobile.png` | — | 254554 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/history-owner.png` | — | 730362 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/history-reception-desktop.png` | — | 370735 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/history-reception-mobile.png` | — | 263414 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/history-reception.png` | — | 727929 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/history-super_admin-desktop.png` | — | 383477 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/history-super_admin.png` | — | 730503 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/analytics.png` | — | 363025 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/assessment.png` | — | 395181 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/chat.png` | — | 388053 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/checkin.png` | — | 500678 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/classes.png` | — | 385937 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/control.png` | — | 390480 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/dashboard.png` | — | 301812 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/expenses.png` | — | 342319 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/finance.png` | — | 426372 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/history.png` | — | 383221 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/login.png` | — | 1291465 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/members.png` | — | 376384 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/nutrition.png` | — | 399407 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/programs.png` | — | 379412 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/settings.png` | — | 451649 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/shop.png` | — | 396508 | NOT-REVIEWED |
| شواهد QA | `evidence/2026-12-21/pages/welcome.png` | — | 1202006 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/AUDIT-SCOPE.md` | 39 | 1325 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/alembic-check.log` | — | 813 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/alembic-downgrade.log` | — | 6373 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/alembic-upgrade-2.log` | — | 6291 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/alembic-upgrade.log` | — | 6291 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/android-gate.json` | 21 | 391 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/android-manifest-gate.log` | — | 124 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/api-lighthouse.log` | — | 1238 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/api-load.log` | — | 19107 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/api-profile.log` | — | 18962 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/axe-member.json` | 24 | 392 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/axe-member.log` | — | 791 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/bandit.json` | 3331 | 95193 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/bandit.log` | — | 818 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/bundle-sizes.json` | 42 | 659 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/bundlewatch.log` | — | 1896 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/coverage.json` | 1 | 85464 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/depcruise.log` | — | 493 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/file-list.txt` | 723 | 34320 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/gitleaks.log` | — | 476 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/import-linter.log` | — | 139 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/jscpd.log` | — | 664 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/jscpd/jscpd-report.json` | 15485 | 515763 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/k6-metrics.json` | 3624 | 965436 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/k6-profile-run.log` | — | 5761 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/k6-profile-summary.json` | 143 | 3997 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/k6-run.log` | — | 5862 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/k6-summary.json` | 143 | 3922 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/lighthouse-login-api.json` | 4819 | 286968 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/lighthouse-login-no-api.json` | 4804 | 283126 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/lighthouse-login-static.json` | 4933 | 269356 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/lighthouse-login.log` | — | 477 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/lighthouse-matrix.json` | 157 | 3632 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/lighthouse-run.json` | 8 | 211 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/lighthouse.json` | 4701 | 280378 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/lighthouse.log` | — | 1501 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/mpdb-schema.sql` | 874 | 33843 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/mypy.log` | — | 144 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/npm-ls.log` | — | 10580 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/per2.prof` | — | 1548327 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/performance-tools.json` | 6 | 153 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/pip-audit.json` | 1 | 4825 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/pip-audit.log` | — | 261 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/pip-freeze.log` | — | 3384 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/pip-freeze.txt` | 166 | 3293 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/profile-summary.json` | 126 | 2572 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/pytest-coverage.log` | — | 4033 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/radon-cc.json` | 1 | 531023 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/radon-cc.log` | — | 531133 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/routes-conformance.json` | 8 | 166 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/routes-conformance.log` | — | 228 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/ruff-blocking.log` | — | 171 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/ruff-full.log` | — | 366768 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/ruff.json` | 1 | 2 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/semgrep.log` | — | 1959 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/artifacts/studio-build.log` | — | 2638 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/calibration.json` | 664 | 18646 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/canary/canary-manifest.json` | 88 | 2468 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/canary/canary-results.json` | 664 | 18646 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/findings.json` | 1199 | 36397 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/findings.verified.json` | 1199 | 36397 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/gates.json` | 37 | 711 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/inventory.json` | 4838 | 102067 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/mobile.json` | 27 | 517 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/report.html` | 54 | 28574 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/report.json` | 72 | 1412 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/run.log` | — | 3141 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/sarif/bandit.sarif` | — | 3046 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/sarif/gitleaks.json` | 1 | 3 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/sarif/semgrep.sarif` | — | 20136 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/scores.json` | 297 | 7517 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-10/tool-versions.json` | 21 | 561 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/api-lighthouse.log` | — | 2763 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/axe-member.json` | 24 | 392 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/axe-member.log` | — | 791 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/flutter-surface.json` | 235 | 8064 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/lighthouse-anonymous.log` | — | 1522 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/lighthouse-login-axe.log` | — | 477 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/lighthouse-login.log` | — | 477 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/lighthouse-run.json` | 32 | 684 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/lighthouse-run1.json` | 4984 | 312962 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/lighthouse-run2.json` | 5035 | 300747 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/lighthouse-run2.log` | — | 300 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/lighthouse-run3.json` | 4938 | 303710 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/lighthouse-run3.log` | — | 300 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/lighthouse.json` | 57 | 1410 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/lighthouse.log` | — | 300 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/query-probe.log` | — | 437 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/artifacts/query-profile.json` | 236 | 4729 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/gates.json` | 32 | 525 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/rescore-lighthouse.json` | 440 | 10187 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/run.log` | — | 4114 | NOT-REVIEWED |
| شواهد QA | `evidence/audit-2026-12-14/scores.json` | 293 | 6426 | NOT-REVIEWED |
| شواهد QA | `evidence/m60/README.md` | 49 | 4770 | NOT-REVIEWED |
| شواهد QA | `evidence/m60/STATUS.md` | 51 | 4376 | NOT-REVIEWED |
| شواهد QA | `evidence/m60/aot-arm64.json` | 1 | 1090 | NOT-REVIEWED |
| شواهد QA | `evidence/m60/apk-audit.json` | 103 | 3088 | NOT-REVIEWED |
| شواهد QA | `evidence/m60/apk-deep-audit.json` | 89 | 2549 | NOT-REVIEWED |
| شواهد QA | `evidence/m60/dast.json` | 7 | 115 | NOT-REVIEWED |
| شواهد QA | `evidence/m60/flutter-arm64-v8a.json` | 1 | 2790 | NOT-REVIEWED |
| شواهد QA | `evidence/m60/flutter-armeabi-v7a.json` | 1 | 2803 | NOT-REVIEWED |
| شواهد QA | `evidence/m60/flutter-x86_64.json` | 1 | 2769 | NOT-REVIEWED |
| شواهد QA | `evidence/m60/live-proof.md` | 108 | 6140 | NOT-REVIEWED |
| شواهد QA | `evidence/m60/pkg-arm64.json` | 1 | 686 | NOT-REVIEWED |
| شواهد QA | `evidence/m60/res-arm64-v8a.json` | 1 | 6506 | NOT-REVIEWED |
| شواهد QA | `evidence/m60/res-arm64.json` | 1 | 679 | NOT-REVIEWED |
| شواهد QA | `evidence/m60/res-armeabi-v7a.json` | 1 | 6514 | NOT-REVIEWED |
| شواهد QA | `evidence/m60/res-x86_64.json` | 1 | 6494 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/01-login.png` | — | 263164 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/02-dashboard.png` | — | 569491 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/03-members.png` | — | 592315 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/04-classes.png` | — | 558637 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/05-checkin.png` | — | 645149 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/06-finance.png` | — | 496083 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/07-analytics.png` | — | 522016 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/08-programs.png` | — | 519534 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/09-nutrition.png` | — | 362197 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/10-settings.png` | — | 357962 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/11-shop.png` | — | 454441 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/12a-member-home.png` | — | 179576 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/12b-member-today.png` | — | 176718 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/13-member-wallet.png` | — | 223569 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/14-member-classes.png` | — | 221988 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/15-member-payments.png` | — | 238193 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/16-member-checkin.png` | — | 190598 | NOT-REVIEWED |
| شواهد QA | `evidence/screens-baseline/profile.json` | 234 | 5693 | NOT-REVIEWED |
| شواهد QA | `qa-report/FINAL-REPORT.md` | 61 | 7584 | NOT-REVIEWED |
| شواهد QA | `qa-report/audit-2026-12-10/report.html` | 54 | 28574 | NOT-REVIEWED |
| شواهد QA | `qa-report/audit-2026-12-10/report.json` | 72 | 1412 | NOT-REVIEWED |
| شواهد QA | `qa-report/buttons.json` | 810 | 16530 | NOT-REVIEWED |
| شواهد QA | `qa-report/diagrams/payment-state-machine.html` | 83 | 4604 | NOT-REVIEWED |
| شواهد QA | `qa-report/graphs/load-latency-200users.png` | — | 40168 | NOT-REVIEWED |
| شواهد QA | `qa-report/load/locust_exceptions.csv` | — | 31 | NOT-REVIEWED |
| شواهد QA | `qa-report/load/locust_failures.csv` | — | 52 | NOT-REVIEWED |
| شواهد QA | `qa-report/load/locust_stats.csv` | — | 1477 | NOT-REVIEWED |
| شواهد QA | `qa-report/load/locust_stats_history.csv` | — | 10608 | NOT-REVIEWED |
| شواهد QA | `qa-report/screenshots/analytics.png` | — | 163797 | NOT-REVIEWED |
| شواهد QA | `qa-report/screenshots/assessment.png` | — | 109651 | NOT-REVIEWED |
| شواهد QA | `qa-report/screenshots/chat.png` | — | 124426 | NOT-REVIEWED |
| شواهد QA | `qa-report/screenshots/checkin.png` | — | 213065 | NOT-REVIEWED |
| شواهد QA | `qa-report/screenshots/dashboard.png` | — | 157729 | NOT-REVIEWED |
| شواهد QA | `qa-report/screenshots/expenses.png` | — | 144721 | NOT-REVIEWED |
| شواهد QA | `qa-report/screenshots/finance.png` | — | 165669 | NOT-REVIEWED |
| شواهد QA | `qa-report/screenshots/members.png` | — | 132409 | NOT-REVIEWED |
| شواهد QA | `qa-report/screenshots/nutrition.png` | — | 113152 | NOT-REVIEWED |
| شواهد QA | `qa-report/screenshots/programs.png` | — | 171959 | NOT-REVIEWED |
| شواهد QA | `qa-report/screenshots/shop.png` | — | 147735 | NOT-REVIEWED |
| شواهد QA | `qa-report/smoke-result.json` | 84 | 1385 | NOT-REVIEWED |
| شواهد QA | `qa-report/tools/browser/buttons.mjs` | 45 | 3163 | NOT-REVIEWED |
| شواهد QA | `qa-report/tools/browser/login.mjs` | 9 | 658 | NOT-REVIEWED |
| شواهد QA | `qa-report/tools/browser/smoke.mjs` | 36 | 2667 | NOT-REVIEWED |
| شواهد QA | `qa-report/tools/locustfile.py` | 54 | 1730 | NOT-REVIEWED |
| شواهد QA | `qa-report/tools/seed_live.py` | 28 | 1129 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/16_LAYER_PRODUCTION_PLAN.md` | 479 | 45441 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ABILITY-14-FEASIBILITY-2026-11-14.md` | 95 | 10983 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ACCESS-AUDIT-2026-11-15.md` | 112 | 8543 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/AGENT-TOOLING-REVIEWS.md` | 213 | 19013 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ANDROID-OFFLINE-PLAN.md` | 71 | 7892 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ARCHITECTURE-LAYERS-AND-STAGES.md` | 193 | 9705 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/AUDIT-2026-11-15.md` | 61 | 5098 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/AUTOPILOT.md` | 136 | 11242 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/BRANCH-CONSOLIDATION-2026-11-20.md` | 79 | 6139 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/BRAND-IDENTITY-BRIEF-2026-11-16.md` | 98 | 14790 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/BUILD-QUEUE.md` | 204 | 26536 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/BUILDER-START-AND-REPOWISE.md` | 64 | 11463 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/CHANGELOG.md` | 255 | 24464 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/COMPETITIVE-BENCHMARK-2026-11-14.md` | 169 | 22811 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/COMPETITIVE-UX-AUDIT-2026-11-16.md` | 197 | 16562 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/DATA-RETENTION.md` | 47 | 4941 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/DEPLOYMENT.md` | 102 | 13339 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/DEVICE-TEST-CHECKLIST.fa.md` | 70 | 8014 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/FACEID-PRIVACY-TEXT.md` | 19 | 1921 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/FINN_LOOP.md` | 380 | 40958 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/GATES-INDEX.md` | 146 | 14300 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/HANDOFF-ANALYSIS-2026-11-14.md` | 250 | 30702 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/HANDOFF-PROJECT-2026-11-18.md` | 139 | 31560 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/HANDOVER.md` | 317 | 30661 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/KNOWLEDGE-MAP.fa.md` | 923 | 65955 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/LOAD-TEST-2026-11-15.md` | 173 | 10902 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/LOOP-PLAN-M100-M106.md` | 65 | 15299 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/LOOP-PLAN-M22-M31.md` | 126 | 16395 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/LOOP-PLAN-M33-M40.md` | 99 | 11353 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/LOOP-PLAN-M63-M99.md` | 128 | 40879 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/M46-REPORT-2026-11-15.md` | 225 | 10939 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/MASTER-HANDOFF.md` | 327 | 20327 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/MASTER-PLAN-M59.md` | 175 | 11369 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/MASTER_MAP.md` | 277 | 28365 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/MERGE-PREP-2026-11-27.md` | 67 | 4387 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/OPS-RUNBOOK.md` | 132 | 12425 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/OSS-DEEP-RESEARCH-2026-11-18.md` | 130 | 28934 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/OSS-REUSE-RESEARCH-2026-11-16.md` | 124 | 34704 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/OUTPUT-AUDIT-2026-11-14.md` | 47 | 5160 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/OWNER-DECISIONS.md` | 219 | 19824 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/PILOT-PROTOCOL-M40.md` | 39 | 2824 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/PLAN-CLOUD-PRODUCTION.md` | 124 | 29613 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/PLAN-FINN-ECC-MICROLOOPS-QA.md` | 176 | 53472 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/PLAN-FINN-REA-ECC-CLOUD.md` | 79 | 19700 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/PLAN-MANUAL-TRANSFER.md` | 83 | 13304 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/PLAN-OSS-VALUE-MICROLOOPS-2026-11-18.md` | 37 | 10811 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/PLAN-REBUILD-FRONTEND-2026-12-17.md` | 302 | 40421 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/PRD.md` | 174 | 15822 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/PROFILE.md` | 58 | 3673 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/PROJECT_GUIDE.fa.md` | 946 | 106869 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/PROPOSAL-MOTION-PACKAGE-2026-12-20.md` | 254 | 37038 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/PROPOSAL-SUBAGENTS-AND-CHECKPOINTS.md` | 85 | 17775 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/PWA-EXECUTION-STATE.md` | 557 | 92554 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/REA-OPERATIONS.md` | 237 | 12949 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/REA-REVIEW-2026-11-15.md` | 58 | 5100 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/READY-TO-BUILD-2026-11-15.md` | 247 | 15598 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/READY-TO-RESUME-2026-11-15.md` | 163 | 10249 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/RELEASE-CHECKLIST.md` | 64 | 6430 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/RELEASE-READINESS.md` | 149 | 18399 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/REPORT-ECC-QA-TRIAL-2026-11-18.md` | 37 | 7620 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/REPORT-ECC-SUBAGENT-SMOKE.md` | 23 | 5630 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/REPORT-FREE-ECC-ALTERNATIVES-2026-11-18.md` | 76 | 14018 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/REPORT-M113-N8N-MESSENGERS.md` | 46 | 13556 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/REPORT-OLD-ANDROID-KEY-REVIEW-2026-11-18.md` | 36 | 8925 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/REPORT-OSS-VALUE-DEEP-DIVE-2026-11-18.md` | 57 | 16030 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/REPORT-PR-3-REVIEW-2026-11-18.md` | 63 | 9566 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/REPORT-PRELOOP-READINESS-2026-11-18.md` | 23 | 7354 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/REPORT-QF-00-BASELINE-2026-11-19.md` | 190 | 37749 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/REPORT-REA-CODE-OSS-RESEARCH-2026-11-18.md` | 95 | 25022 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/REPORT-REA-ECC-SUBAGENTS.md` | 62 | 16030 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ROADMAP-NEXT-2026-11-19.md` | 249 | 34005 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/SECURITY-AUDIT-2026-11-15.md` | 54 | 2920 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/SECURITY-REVIEW-2026-11-15.md` | 79 | 5279 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/SECURITY-REVIEW-QUEUE.md` | 70 | 5113 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/SESSION_HANDOFF.md` | 1391 | 262048 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/SPEC-HISTORY-WC-407-2026-12-21.md` | 84 | 7407 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/STAGE-9-RELEASE-REPORT.md` | 59 | 4055 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/STATE-AUTOPILOT.md` | 344 | 25435 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/THIRD-PARTY-SKILLS-REVIEW-2026-11-27.md` | 84 | 7822 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/TODO-2026-11-16.md` | 1302 | 237516 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/TODO-CLOUD-FINANCE-ACCESS.md` | 157 | 34168 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/TODO-HANDOFF-DELTA-2026-11-27.md` | 621 | 74862 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/TODO-LOOP-DEVELOPMENT-2026-12-20.md` | 964 | 70572 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/TODO-PWA-RELEASE-2026-11-23.fa.md` | 402 | 120093 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/TODO-WORLDCLASS-UIUX-2026-12-17.md` | 156 | 17656 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/TOOLING-RUNBOOK.md` | 71 | 6579 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/UI-CONTROLS-Q11.md` | 107 | 10099 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/WORKPLAN-D5-INTERACTIVE-2026-11-27.md` | 80 | 9333 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/adr/001-modular-monolith.md` | 25 | 1978 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/adr/002-sqlite-with-postgres-migration.md` | 26 | 1840 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/adr/003-rules-engine-over-llm.md` | 24 | 2197 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/adr/004-yunet-sface-face-recognition.md` | 24 | 1746 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/adr/005-n8n-boundary.md` | 43 | 5633 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/adr/006-shared-react-pwa.md` | 63 | 8839 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/adr/007-pwa-primary-release.md` | 57 | 8313 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/adr/008-phone-change-challenge-retention.md` | 94 | 9334 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/adr/README.md` | 25 | 3087 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/adr/TEMPLATE.md` | 42 | 1959 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/README.md` | 69 | 12184 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/ai-autonomous-production-plan-v1-2026-11-23.md` | 277 | 58815 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/analysis-2026-11-23.md` | 212 | 48865 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/athlete-jp7-program-qr-flow-v6-2026-11-23.dot` | — | 11756 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/athlete-jp7-program-qr-flow-v6-2026-11-23.png` | — | 1639253 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/athlete-jp7-program-qr-flow-v6-2026-11-23.svg` | 584 | 60153 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/athlete-jp7-program-qr-v6-2026-11-23.md` | 114 | 20415 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/athlete-program-component-score-rebuild-v3-2026-11-23.png` | — | 802377 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/athlete-program-lifecycle-flowchart-v2-2026-11-23.png` | — | 614465 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/athlete-program-lifecycle-v2-2026-11-23.md` | 445 | 67331 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/athlete-program-return-workflow-v3-2026-11-23.png` | — | 1131477 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/athlete-question-source-progress-tree-v2-2026-11-23.png` | — | 521396 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/c4.md` | 84 | 4444 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/cloud-finance-access.md` | 91 | 6803 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/exercise-library-search-design-2026-11-23.png` | — | 345719 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/finn-loop-flowchart-pair-v1-2026-11-23.md` | 20 | 1921 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/finn-loop-microtask-backlog-draft-v1-2026-11-23.md` | 623 | 91590 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/finn-loop-microtask-flow-v1-2026-11-23.dot` | — | 6801 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/finn-loop-microtask-flow-v1-2026-11-23.png` | — | 1421672 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/finn-loop-microtask-flow-v1-2026-11-23.svg` | 345 | 33397 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/form-to-program-pdf-traceability-2026-11-23.png` | — | 374316 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/frontend-ui-ux-control-wiring-option-03-v1-2026-11-23.dot` | — | 5604 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/frontend-ui-ux-control-wiring-option-03-v1-2026-11-23.svg` | 365 | 34959 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/frontend-ui-ux-flow-option-03-lab-v1-2026-11-23.md` | 211 | 36864 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/frontend-ui-ux-member-option-03-v1-2026-11-23.dot` | — | 8585 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/frontend-ui-ux-member-option-03-v1-2026-11-23.svg` | 550 | 52749 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/frontend-ui-ux-overview-option-03-v1-2026-11-23.dot` | — | 7978 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/frontend-ui-ux-overview-option-03-v1-2026-11-23.svg` | 453 | 40276 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/frontend-ui-ux-studio-option-03-v1-2026-11-23.dot` | — | 6938 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/frontend-ui-ux-studio-option-03-v1-2026-11-23.svg` | 435 | 41527 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/interaction-baseline.json` | 11 | 229 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/interaction-map-2026-11-19.md` | 312 | 19035 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/interaction-map.json` | 2269 | 53144 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/knowledge-map.json` | 7898 | 178613 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/member-app-dataflow-v1-2026-11-23.dot` | — | 8705 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/member-app-dataflow-v1-2026-11-23.png` | — | 573094 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/member-app-dataflow-v1-2026-11-23.svg` | 628 | 59490 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/member-studio-dataflow-v1-2026-11-23.md` | 37 | 4815 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/module-map.md` | 25 | 2995 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/modules/shop.md` | 90 | 7764 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/motion-pwa-availability-matrix-2026-11-23.fa.md` | 56 | 14360 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/mp-ui-ux-motion-kit-v1.1.0-inventory.tsv` | — | 6655 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/mp-ui-ux-motion-kit-v1.1.0-review.fa.md` | 127 | 38901 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-architecture-diagrams-v1-2026-11-23.zip` | — | 14785706 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-combined-flow-v2-2026-11-23.dot` | — | 25392 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-combined-flow-v2-2026-11-23.png` | — | 992449 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-combined-flow-v2-2026-11-23.svg` | 1525 | 146979 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-current-state-2026-11-23.png` | — | 370793 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-final-pwa-access-flow-v1-2026-11-23.dot` | — | 8486 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-final-pwa-access-flow-v1-2026-11-23.md` | 43 | 6909 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-final-pwa-access-flow-v1-2026-11-23.png` | — | 661120 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-final-pwa-access-flow-v1-2026-11-23.svg` | 355 | 36779 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-full-program-flow-v1-2026-11-23.dot` | — | 26917 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-full-program-flow-v1-2026-11-23.md` | 58 | 8472 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-full-program-flow-v1-2026-11-23.png` | — | 814999 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-full-program-flow-v1-2026-11-23.svg` | 1678 | 164066 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-overview-flow-v1-2026-11-23.dot` | — | 7735 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-overview-flow-v1-2026-11-23.png` | — | 380452 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-overview-flow-v1-2026-11-23.svg` | 555 | 51885 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-target-architecture-2026-11-23.png` | — | 422589 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-world-class-target-architecture-v1-2026-11-23.dot` | — | 12371 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-world-class-target-architecture-v1-2026-11-23.md` | 174 | 30482 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-world-class-target-architecture-v1-2026-11-23.png` | — | 540395 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/muscle-paradise-world-class-target-architecture-v1-2026-11-23.svg` | 592 | 60141 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/open-source-question-routing-and-layered-data-architecture-v1-2026-11-23.md` | 181 | 36370 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/open-source-question-routing-flow-v1-2026-11-23.dot` | — | 9385 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/open-source-question-routing-flow-v1-2026-11-23.png` | — | 840132 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/open-source-question-routing-flow-v1-2026-11-23.svg` | 885 | 80857 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/open-source-source-registry-tree-v1-2026-11-23.dot` | — | 8031 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/open-source-source-registry-tree-v1-2026-11-23.png` | — | 2440925 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/open-source-source-registry-tree-v1-2026-11-23.svg` | 788 | 74621 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/oss-value-flows.md` | 40 | 3259 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/owner-decision-questionnaire-2026-11-23.fa.md` | 66 | 13965 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/pr-review-flows-2026-11-18.md` | 55 | 5590 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/repowise-model-2026-11-19.dsl` | 583 | 22449 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/repowise-pr-review-2026-11-18.dsl` | 513 | 22577 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/repowise-pr-review-scope-2026-11-18.txt` | 576 | 26241 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/repowise-transfer-2026-11-18.dsl` | 511 | 22209 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/repowise-transfer-scope-2026-11-18.txt` | 564 | 25727 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/session-decisions-2026-11-23/API-ROUTE-CATALOG.md` | 220 | 30665 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/session-decisions-2026-11-23/APPROVAL-CHECKLIST.md` | 63 | 6779 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/session-decisions-2026-11-23/DECISION-LOG.md` | 87 | 20013 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/session-decisions-2026-11-23/PWA-00-CONTRACT.fa.md` | 111 | 19477 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/session-decisions-2026-11-23/PWA-00-DIFF.patch` | — | 72251 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/session-decisions-2026-11-23/PWA-00-EVIDENCE.fa.md` | 192 | 41193 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/session-decisions-2026-11-23/README.md` | 49 | 6696 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/session-decisions-2026-11-23/WIRING-LEDGER.md` | 130 | 22936 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/studio-dataflow-v1-2026-11-23.dot` | — | 7414 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/studio-dataflow-v1-2026-11-23.png` | — | 878802 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/studio-dataflow-v1-2026-11-23.svg` | 511 | 48483 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/studio-motion-current-tree-static-crosswalk-2026-11-23.fa.md` | 211 | 44500 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/studio-motion-mk-pwa-01-inventory-2026-11-23.fa.md` | 98 | 24069 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/system-atlas.md` | 73 | 6836 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/system-integrated-flow-v1-2026-11-23.dot` | — | 22940 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/system-integrated-flow-v1-2026-11-23.md` | 76 | 10970 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/system-integrated-flow-v1-2026-11-23.png` | — | 2500462 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/system-integrated-flow-v1-2026-11-23.svg` | 1161 | 120217 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/training-intake-decision-tree-2026-11-23.md` | 218 | 30925 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/training-intake-decision-tree-2026-11-23.png` | — | 540458 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/training-program-builder-architecture-2026-11-23.png` | — | 467921 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/training-program-builder-design-2026-11-23.md` | 406 | 72800 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/transaction-findings-flow-v1-2026-11-23.dot` | — | 5706 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/transaction-findings-flow-v1-2026-11-23.png` | — | 641043 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/transaction-findings-flow-v1-2026-11-23.svg` | 283 | 27515 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/architecture/wiring-layers-2026-11-30.svg` | 124 | 7900 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/archive/MP-HANDOFF-2026-12-02.zip` | — | 55977 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/assets/knowledge-atlas.svg` | 77 | 5239 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/assets/readme-hero.svg` | 66 | 4529 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/assets/system-architecture.svg` | 148 | 13022 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/BASELINE.md` | 200 | 34258 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/CHECKLIST.md` | 150 | 22621 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/DECISIONS.md` | 481 | 76690 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/EXECUTION-LOG.md` | 868 | 142405 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/FINN-AUDIT-LOOP.md` | 88 | 13891 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/GATE-CODES.md` | 65 | 5106 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/INVENTORY.md` | 7509 | 898082 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/MICRO-LOOPS.md` | 83 | 6853 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/backend-coverage.xml` | 12153 | 430390 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/bandit.json` | 3064 | 84377 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/contract-invalid-authed.json` | 12111 | 477649 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/contract-invalid-findings.json` | 13 | 227 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/contract-matrix-raw.json` | 32264 | 845117 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/contract-matrix-supplement-2026-11-30.json` | 52 | 1154 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/contract-rbac-findings.json` | 3692 | 73721 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/detect-secrets.err` | — | 0 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/detect-secrets.json` | 1463 | 53157 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/live-security-raw.json` | 654 | 17024 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/live-security-verdicts.json` | 93 | 4620 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/lizard-warnings.txt` | 55 | 6316 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/openapi-live.json` | 1 | 171735 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/otp-ratelimit-verdicts.json` | 1 | 2 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/radon-cc.txt` | 83 | 2578 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/radon-mi.txt` | 224 | 7654 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/ruff-blocking.rc` | — | 2 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/ruff-blocking.txt` | 1 | 19 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/ruff-format.rc` | — | 2 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/ruff-format.txt` | 1 | 28 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/ruff-recommended-stats.txt` | 44 | 1800 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/ruff-recommended.rc` | — | 2 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/ruff-recommended.txt` | 382 | 38125 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/ruff-tree-config.rc` | — | 2 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/ruff-tree-config.txt` | 340 | 34092 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/semgrep-project.json` | 1 | 12405 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/summary.json` | 22 | 418 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T02-alembic-heads.txt` | 2 | 30 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T03-orm-vs-db.txt` | 3 | 56 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T04-tsc.log` | — | 0 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T04.rc` | — | 18 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T05-vitest.log` | — | 132149 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T14-semgrep-backend-BASE-662ff88.json` | 1 | 28488 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T14-semgrep-backend-full.json` | 1 | 13391 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T14-semgrep-backend.json` | 1 | 8233 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T15-semgrep-studio-BASE-662ff88.json` | 1 | 9172 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T15-semgrep-studio.json` | 1 | 4793 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T16-semgrep-client-BASE-662ff88.json` | 1 | 5395 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T16-semgrep-client.json` | 1 | 4225 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T17-eslint.json` | 1 | 14272 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T17-eslint.log` | — | 0 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T18-madge.log` | — | 91 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T19-jscpd.log` | — | 3723 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T19-jscpd/jscpd-report.json` | 133 | 3758 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T20-knip-v5.err` | — | 0 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T20-knip-v5.json` | 1 | 5528 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T20-knip.err` | — | 1382 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T20-knip.json` | 0 | 0 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T21-mutmut-manual.json` | 461 | 10067 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T23-pathid-scan-base.json` | 444 | 7185 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T23-pathid-scan.json` | 444 | 7185 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T30-smoke-recheck.txt` | 4 | 469 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T30-smoke.txt` | 14 | 573 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T37-otp-bruteforce.json` | 13 | 419 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T38-xff-dockerfile.txt` | 4 | 248 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T39-env-docker.txt` | 7 | 249 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T40-load-plain-dev.log` | — | 1878 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T46-load-instr.log` | — | 1022 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T48-shop-S1.txt` | 3 | 337 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/T48-shop-S3.txt` | 3 | 383 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/bench_logging.log` | — | 973 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/contract_invalid.log` | — | 856 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/contract_matrix.log` | — | 608 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/contract_seed.log` | — | 1556 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/invalid_authed.log` | — | 2582 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/live-security-raw.json` | 577 | 14141 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/live-security-verdicts.json` | 72 | 3723 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/live_security.log` | — | 4018 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/load-backend-instr.json` | 61 | 1165 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/load-plain-dev.json` | 113 | 2193 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/logging-cost.json` | 85 | 1934 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/otp-ratelimit-verdicts.json` | 1 | 2 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/otp_bruteforce.log` | — | 88 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/otp_limits_all.log` | — | 1950 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/pool-events.jsonl` | — | 8145 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/rbac-systemerror-repro.json` | 22 | 525 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/repro_rbac.log` | — | 663 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/scan_ui_wiring.log` | — | 1358 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/scripts/T37_bruteforce.py` | 20 | 1162 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/scripts/mut_loop.py` | 23 | 1746 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/scripts/pathid_scan.py` | 26 | 1704 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/scripts/run-t-rows-2.sh` | 15 | 752 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/t-rows/scripts/run-t-rows.sh` | 20 | 993 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/vulture.txt` | 1 | 74 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp02/kit-probe/contract-rbac-findings-after.json` | 3608 | 72160 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp02/kit-probe/kit-all-after.log` | — | 2052 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp02/kit-probe/kit-all-before-change.log` | — | 2040 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp02/matrix-cells-clean.json` | 1 | 518446 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp02/matrix-eval-after.json` | 15 | 300 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp02/routes-HEAD-before.json` | 2958 | 53972 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp02/scripts/matrix-eval-run.log` | — | 301 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp02/scripts/matrix-runner-run2.log` | — | 86 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp02/scripts/wp02_eval.py` | 52 | 2647 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp02/scripts/wp02_matrix.py` | 72 | 3820 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp04/README.txt` | 9 | 876 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp04/coverage-by-dir.json` | 68 | 996 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp04/full-run.log` | — | 3797 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp24/out-after-miss2.txt` | 18 | 511 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp24/out-after2.txt` | 18 | 511 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp24/out-before.txt` | 22 | 620 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp31-load-ratios.json` | 45 | 1177 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp31/probe-invalid-authed-after.log` | — | 698 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp31/probe-invalid-authed-before-822e483.log` | — | 2581 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp31/summary.json` | 55 | 1581 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp32/probe-after-8926fcd+fix.log` | — | 2577 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp32/probe-before-0afd240.log` | — | 2579 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/after/wp32/summary.json` | 54 | 1820 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/bandit.json` | 3064 | 84377 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/bandit.json` | 3162 | 88436 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/detect-secrets.err` | — | 0 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/detect-secrets.json` | 1447 | 52573 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/lizard-warnings.txt` | 55 | 6316 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/radon-cc.txt` | 83 | 2578 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/radon-mi.txt` | 222 | 7620 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/ruff-blocking.rc` | — | 2 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/ruff-blocking.txt` | 1 | 19 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/ruff-format.rc` | — | 2 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/ruff-format.txt` | 1 | 28 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/ruff-recommended-stats.txt` | 54 | 2153 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/ruff-recommended.rc` | — | 2 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/ruff-recommended.txt` | 432 | 42414 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/ruff-tree-config.rc` | — | 2 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/ruff-tree-config.txt` | 1 | 19 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/semgrep-project.json` | 1 | 12345 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/summary.json` | 22 | 418 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/before/vulture.txt` | 1 | 74 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/detect-secrets.err` | — | 0 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/detect-secrets.json` | 1479 | 53680 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/lizard-warnings.txt` | 55 | 6316 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/pip-audit.json` | 1 | 5206 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/radon-cc.txt` | 83 | 2578 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/radon-mi.txt` | 224 | 7654 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/requirements-freeze.txt` | 91 | 1746 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/evidence/vulture.txt` | 1 | 74 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/findings.json` | 526 | 17171 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/measure-baseline.sh` | 79 | 5235 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/probes/probe_invalid_authed.repo-copy.py` | 213 | 11482 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/ruff-recommended.toml` | 70 | 4973 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/audit/status.json` | 122 | 11791 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/concepts/M101-CONCEPTS.md` | 75 | 7809 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/concepts/m101-a-geometric-mp.png` | — | 85273 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/concepts/m101-a-geometric-mp.svg` | 87 | 6179 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/concepts/m101-b-wordmark-led.png` | — | 88038 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/concepts/m101-b-wordmark-led.svg` | 88 | 6352 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/concepts/m101-c-progress-loop.png` | — | 89760 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/concepts/m101-c-progress-loop.svg` | 90 | 6476 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/concepts/m101-three-options-comparison.png` | — | 110809 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/concepts/m101-three-options-comparison.svg` | 104 | 6917 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/M103-C-PACKAGE.md` | 54 | 7832 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/m103-c-progress-loop-refinement.png` | — | 98769 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/m103-c-progress-loop-refinement.svg` | 77 | 5798 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/m103-mark-size-check.png` | — | 27217 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-background.png` | — | 3925 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-background.svg` | 5 | 339 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-foreground.png` | — | 11539 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-foreground.svg` | 9 | 713 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-icon-preview.png` | — | 11891 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-icon-preview.svg` | 10 | 798 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-lockup-dark-vazirmatn-candidate.png` | — | 19725 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-lockup-dark-vazirmatn-candidate.svg` | 12 | 1143 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-lockup-dark.png` | — | 19725 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-lockup-dark.svg` | 12 | 1039 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-lockup-light.png` | — | 18771 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-lockup-light.svg` | 12 | 1003 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-lockup-mono-dark.png` | — | 17385 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-lockup-mono-dark.svg` | 11 | 956 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-lockup-mono-light.png` | — | 17707 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-lockup-mono-light.svg` | 11 | 945 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-mark-16px.png` | — | 445 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-mark-16px.svg` | 8 | 647 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-mark-mono-dark.png` | — | 28694 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-mark-mono-dark.svg` | 8 | 602 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-mark-mono.png` | — | 21051 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-mark-mono.svg` | 8 | 544 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-mark.png` | — | 21206 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/brand/selected-c/mp-progress-mark.svg` | 9 | 680 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/delivery-reports/2026-11-14-final.md` | 30 | 2745 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/delivery-reports/2026-11-14-global.md` | 57 | 7868 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/design/ADMIN-ARCHITECTURE.md` | 40 | 4470 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/design/DECISIONS.md` | 54 | 4949 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/design/DESIGN.md` | 69 | 6257 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/design/design-system.md` | 42 | 2459 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/design/web-interface-guidelines.checklist.md` | 94 | 5904 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/evals/phase6-money-scenarios.md` | 38 | 3909 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/finn/check-rea-skill.sh` | 28 | 1141 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/finn/install-ecc.sh` | 5 | 246 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/finn/install-toolchain.sh` | 172 | 8604 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/finn/test-check-rea-skill.sh` | 26 | 1240 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/guides/flutter-codespace.md` | 79 | 4096 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/handoff/fitness-handoff-2026-11-11.zip` | — | 97258 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/project-guide/01-project-map.md` | 171 | 18323 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/project-guide/02-backend-and-data.md` | 226 | 26099 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/project-guide/03-clients-and-workflows.md` | 165 | 21697 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/project-guide/04-development-testing-operations.md` | 179 | 13845 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/project-guide/05-security-status-glossary.md` | 171 | 24728 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/project-guide/README.md` | 44 | 6628 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/runbooks/codespaces-execution.md` | 257 | 21949 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/runbooks/incident.md` | 22 | 2672 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/runbooks/provisioning.md` | 50 | 5740 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/runbooks/rollback.md` | 31 | 2858 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/security/biometric-policy.md` | 32 | 2556 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/security/owasp-checklist.md` | 21 | 2071 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/testing/performance-budget.md` | 18 | 1110 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/testing/test-reports.md` | 34 | 2234 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/01-studio-dashboard.png` | — | 1334538 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/02-client-today-workout.png` | — | 1479109 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/03-kiosk-face-gate.png` | — | 1685735 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/04-payment-receipt.png` | — | 1731496 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/05-member-profile.png` | — | 628461 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/06-coach-report.png` | — | 1189456 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/07-client-home-grid.png` | — | 2119140 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/08-client-bodycomp-results.png` | — | 550098 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/09-studio-login-redesign.png` | — | 1388777 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/10-studio-dashboard-redesign.png` | — | 344046 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/11-mockup-login.png` | — | 553500 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/12-mockup-owner-dashboard.png` | — | 368013 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/13-mockup-owner-control-center.png` | — | 372287 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/14-mockup-admin-dashboard.png` | — | 344560 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/15-mockup-staff-desk.png` | — | 351211 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/16-mockup-coach-assessment.png` | — | 355016 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/17-mockup-member-app.png` | — | 237304 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/ui-previews/mockups/index.html` | 896 | 72772 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/user-stories/coach.md` | 32 | 4035 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/user-stories/manager.md` | 31 | 2919 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/user-stories/member.md` | 48 | 5804 | NOT-REVIEWED |
| مستندات | `docs/MuscleParadise/user-stories/reception.md` | 20 | 2017 | NOT-REVIEWED |
| مستندات | `docs/README.md` | 109 | 11932 | NOT-REVIEWED |
| مستندات | `docs/architecture/diagram-design/01-architecture.html` | 68 | 6789 | NOT-REVIEWED |
| مستندات | `docs/architecture/diagram-design/02-payments-lifecycle.html` | 51 | 5112 | NOT-REVIEWED |
| مستندات | `docs/architecture/diagram-design/03-ci-release.html` | 61 | 5774 | NOT-REVIEWED |
| مستندات | `docs/architecture/diagram-design/png/01-architecture.png` | — | 146270 | NOT-REVIEWED |
| مستندات | `docs/architecture/diagram-design/png/02-payments-lifecycle.png` | — | 86723 | NOT-REVIEWED |
| مستندات | `docs/architecture/diagram-design/png/03-ci-release.png` | — | 133208 | NOT-REVIEWED |
| مستندات | `docs/architecture/repowise/PROJECT-HANDOFF.md` | 458 | 35000 | NOT-REVIEWED |
| مستندات | `docs/architecture/repowise/README.md` | 29 | 2388 | NOT-REVIEWED |
| مستندات | `docs/architecture/repowise/architecture.dsl` | 288 | 11578 | NOT-REVIEWED |
| مستندات | `docs/architecture/repowise/findings-2026-11-20.md` | 21 | 1945 | NOT-REVIEWED |
| مستندات | `docs/architecture/repowise/findings-main-e5c8891.md` | 39 | 3562 | NOT-REVIEWED |
| مستندات | `docs/skills/README.md` | 153 | 15878 | NOT-REVIEWED |
| مستندات | `docs/skills/REVIEW-2026-12-11.md` | 58 | 7239 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/LICENSE` | 21 | 1068 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/UPSTREAM.md` | 10 | 634 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/accessibility-engineering/SKILL.md` | 133 | 7846 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/accessibility-engineering/references/shared/accessibility-checklist.md` | 160 | 5569 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/accessibility-engineering/scripts/audit-a11y.sh` | 233 | 8048 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/api-and-interface-design/SKILL.md` | 369 | 14938 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/browser-testing-with-devtools/SKILL.md` | 319 | 14684 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/ci-cd-and-automation/SKILL.md` | 395 | 11677 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/code-review-and-quality/SKILL.md` | 403 | 21762 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/code-review-and-quality/references/shared/agent-first-clis.md` | 85 | 4812 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/code-review-and-quality/references/shared/performance-checklist.md` | 239 | 13292 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/code-review-and-quality/references/shared/security-checklist.md` | 250 | 14993 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/code-simplification/SKILL.md` | 331 | 13719 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/constraint-driven-development/SKILL.md` | 319 | 22205 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/constraint-driven-development/references/floor-guard.md` | 193 | 11508 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/constraint-driven-development/scripts/quality-gate.mjs` | 45 | 1927 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/context-engineering/SKILL.md` | 355 | 15734 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/context-engineering/references/shared/agent-first-clis.md` | 85 | 4812 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/debugging-and-error-recovery/SKILL.md` | 302 | 11317 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/debugging-and-error-recovery/references/shared/agent-first-clis.md` | 85 | 4812 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/deprecation-and-migration/SKILL.md` | 252 | 12839 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/documentation-and-adrs/SKILL.md` | 324 | 13675 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/doubt-driven-development/SKILL.md` | 245 | 16755 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/doubt-driven-development/references/shared/orchestration-patterns.md` | 370 | 18201 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/frontend-ui-engineering/SKILL.md` | 346 | 12573 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/frontend-ui-engineering/references/shared/accessibility-checklist.md` | 160 | 5569 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/git-workflow-and-versioning/SKILL.md` | 360 | 14668 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/git-workflow-and-versioning/references/shared/agent-first-clis.md` | 85 | 4812 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/idea-refine/SKILL.md` | 195 | 9404 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/idea-refine/examples.md` | 238 | 20284 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/idea-refine/frameworks.md` | 99 | 5404 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/idea-refine/refinement-criteria.md` | 113 | 5738 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/idea-refine/scripts/idea-refine.sh` | 15 | 342 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/incremental-implementation/SKILL.md` | 249 | 9630 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/incremental-implementation/references/shared/definition-of-done.md` | 67 | 3798 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/interview-me/SKILL.md` | 235 | 15080 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/observability-and-instrumentation/SKILL.md` | 238 | 13949 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/observability-and-instrumentation/references/shared/observability-checklist.md` | 92 | 5129 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/performance-optimization/SKILL.md` | 267 | 16904 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/performance-optimization/references/optimization-patterns.md` | 250 | 9694 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/performance-optimization/references/shared/performance-checklist.md` | 239 | 13292 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/planning-and-task-breakdown/SKILL.md` | 259 | 10678 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/planning-and-task-breakdown/references/shared/definition-of-done.md` | 67 | 3798 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/security-and-hardening/SKILL.md` | 216 | 17595 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/security-and-hardening/references/hardening-patterns.md` | 336 | 14097 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/security-and-hardening/references/shared/security-checklist.md` | 250 | 14993 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/shipping-and-launch/SKILL.md` | 338 | 11721 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/shipping-and-launch/references/shared/accessibility-checklist.md` | 160 | 5569 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/shipping-and-launch/references/shared/definition-of-done.md` | 67 | 3798 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/shipping-and-launch/references/shared/performance-checklist.md` | 239 | 13292 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/shipping-and-launch/references/shared/security-checklist.md` | 250 | 14993 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/source-driven-development/SKILL.md` | 218 | 10313 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/spec-driven-development/SKILL.md` | 307 | 17003 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/test-driven-development/SKILL.md` | 400 | 16985 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/test-driven-development/references/shared/testing-patterns.md` | 236 | 7543 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/using-agent-skills/SKILL.md` | 194 | 10647 | NOT-REVIEWED |
| مستندات | `docs/skills/addyosmani/skills/using-agent-skills/references/shared/definition-of-done.md` | 67 | 3798 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/LICENSE` | 190 | 10764 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/UPSTREAM.md` | 10 | 785 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/_shared/TROUBLESHOOTING.md` | 92 | 5503 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-agents/REFERENCE.md` | 33 | 3978 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-agents/SKILL.md` | 87 | 4357 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-agents/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-architecture/SKILL.md` | 75 | 3520 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-architecture/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-config/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-hooks/REFERENCE.md` | 20 | 596 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-hooks/SKILL.md` | 84 | 4934 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-hooks/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-mcp-tools/REFERENCE.md` | 68 | 11551 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-mcp-tools/SKILL.md` | 92 | 5087 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-mcp-tools/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-rest-api/REFERENCE.md` | 182 | 7331 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-rest-api/SKILL.md` | 77 | 3924 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-rest-api/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-workspaces/REFERENCE.md` | 24 | 5187 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-workspaces/SKILL.md` | 99 | 4891 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/agentmemory-workspaces/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/commit-context/EXAMPLES.md` | 37 | 943 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/commit-context/SKILL.md` | 62 | 2348 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/commit-context/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/commit-history/EXAMPLES.md` | 34 | 951 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/commit-history/SKILL.md` | 59 | 2234 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/commit-history/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/forget/EXAMPLES.md` | 69 | 2287 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/forget/SKILL.md` | 98 | 4581 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/forget/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/handoff/EXAMPLES.md` | 52 | 1688 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/handoff/SKILL.md` | 83 | 3631 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/handoff/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/lesson/SKILL.md` | 72 | 2907 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/lesson/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/memory-discipline/SKILL.md` | 64 | 2822 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/memory-discipline/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/recall/EXAMPLES.md` | 57 | 1851 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/recall/SKILL.md` | 84 | 3833 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/recall/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/recap/EXAMPLES.md` | 45 | 1491 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/recap/SKILL.md` | 69 | 2758 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/recap/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/remember/EXAMPLES.md` | 42 | 1285 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/remember/SKILL.md` | 70 | 2849 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/remember/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/session-history/EXAMPLES.md` | 47 | 1445 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/session-history/SKILL.md` | 69 | 2860 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/session-history/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/write-agentmemory-skill/EXAMPLES.md` | 61 | 3012 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/write-agentmemory-skill/SKILL.md` | 79 | 3842 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/write-agentmemory-skill/TROUBLESHOOTING.md` | 94 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/write-agentmemory-skill/evaluate.mjs` | 122 | 5864 | NOT-REVIEWED |
| مستندات | `docs/skills/agentmemory/write-agentmemory-skill/lesson-cases.json` | 10 | 2231 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/UPSTREAM.md` | 10 | 795 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/algorithmic-art/LICENSE.txt` | 202 | 11345 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/algorithmic-art/SKILL.md` | 405 | 19769 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/algorithmic-art/templates/generator_template.js` | 223 | 7826 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/algorithmic-art/templates/viewer.html` | 599 | 20844 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/LICENSE.txt` | 202 | 11345 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/SKILL.md` | 130 | 11939 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/ArsenalSC-OFL.txt` | 93 | 4373 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/BigShoulders-OFL.txt` | 93 | 4397 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/Boldonse-OFL.txt` | 93 | 4390 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/BricolageGrotesque-OFL.txt` | 93 | 4403 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/CrimsonPro-OFL.txt` | 93 | 4394 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/DMMono-OFL.txt` | 93 | 4392 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/EricaOne-OFL.txt` | 94 | 4410 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/GeistMono-OFL.txt` | 93 | 4388 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/Gloock-OFL.txt` | 93 | 4381 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/IBMPlexMono-OFL.txt` | 93 | 4363 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/InstrumentSans-OFL.txt` | 93 | 4403 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/Italiana-OFL.txt` | 93 | 4394 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/JetBrainsMono-OFL.txt` | 93 | 4399 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/Jura-OFL.txt` | 93 | 4380 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/LibreBaskerville-OFL.txt` | 93 | 4449 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/Lora-OFL.txt` | 93 | 4423 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/NationalPark-OFL.txt` | 93 | 4399 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/NothingYouCouldDo-OFL.txt` | 93 | 4363 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/Outfit-OFL.txt` | 93 | 4389 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/PixelifySans-OFL.txt` | 93 | 4395 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/PoiretOne-OFL.txt` | 93 | 4366 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/RedHatMono-OFL.txt` | 93 | 4394 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/Silkscreen-OFL.txt` | 93 | 4394 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/SmoochSans-OFL.txt` | 93 | 4396 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/Tektur-OFL.txt` | 93 | 4385 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/WorkSans-OFL.txt` | 93 | 4397 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/canvas-design/canvas-fonts/YoungSerif-OFL.txt` | 93 | 4398 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/frontend-design/LICENSE.txt` | 177 | 10174 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/frontend-design/SKILL.md` | 71 | 9390 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/theme-factory/LICENSE.txt` | 202 | 11345 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/theme-factory/SKILL.md` | 59 | 3124 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/theme-factory/themes/arctic-frost.md` | 19 | 544 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/theme-factory/themes/botanical-garden.md` | 19 | 519 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/theme-factory/themes/desert-rose.md` | 19 | 496 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/theme-factory/themes/forest-canopy.md` | 19 | 506 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/theme-factory/themes/golden-hour.md` | 19 | 528 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/theme-factory/themes/midnight-galaxy.md` | 19 | 513 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/theme-factory/themes/modern-minimalist.md` | 19 | 549 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/theme-factory/themes/ocean-depths.md` | 19 | 555 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/theme-factory/themes/sunset-boulevard.md` | 19 | 558 | NOT-REVIEWED |
| مستندات | `docs/skills/anthropic/skills/theme-factory/themes/tech-innovation.md` | 19 | 547 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/LICENSE` | 21 | 1077 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/UPSTREAM.md` | 10 | 790 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/airunway-aks-setup/SKILL.md` | 80 | 4504 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/airunway-aks-setup/references/gpu-profiles.md` | 42 | 2566 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/airunway-aks-setup/references/model-sizing.md` | 38 | 1878 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/airunway-aks-setup/references/optional-gpu-day2.md` | 20 | 1085 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/airunway-aks-setup/references/powershell-notes.md` | 125 | 3218 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/airunway-aks-setup/references/steps/step-1-verify.md` | 53 | 1972 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/airunway-aks-setup/references/steps/step-2-controller.md` | 33 | 1075 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/airunway-aks-setup/references/steps/step-3-gpu.md` | 19 | 834 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/airunway-aks-setup/references/steps/step-4-provider.md` | 54 | 2059 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/airunway-aks-setup/references/steps/step-5-deploy.md` | 99 | 3648 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/airunway-aks-setup/references/steps/step-6-summary.md` | 47 | 1745 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/airunway-aks-setup/references/troubleshooting.md` | 25 | 1566 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/appinsights-instrumentation/LICENSE.txt` | 21 | 1078 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/appinsights-instrumentation/SKILL.md` | 78 | 3794 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/appinsights-instrumentation/examples/appinsights.bicep` | — | 759 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/appinsights-instrumentation/references/aspnetcore.md` | 29 | 1717 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/appinsights-instrumentation/references/auto.md` | 13 | 891 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/appinsights-instrumentation/references/container-apps.md` | 179 | 7367 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/appinsights-instrumentation/references/nodejs.md` | 28 | 1815 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/appinsights-instrumentation/references/python.md` | 48 | 1812 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/appinsights-instrumentation/references/sdk/azure-monitor-opentelemetry-exporter-java.md` | 31 | 1173 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/appinsights-instrumentation/references/sdk/azure-monitor-opentelemetry-exporter-py.md` | 24 | 963 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/appinsights-instrumentation/references/sdk/azure-monitor-opentelemetry-py.md` | 25 | 880 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/appinsights-instrumentation/references/sdk/azure-monitor-opentelemetry-ts.md` | 26 | 986 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/appinsights-instrumentation/scripts/appinsights.ps1` | — | 1221 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/SKILL.md` | 67 | 8061 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/api-version-retirement.md` | 93 | 8636 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/auth-best-practices.md` | 128 | 6207 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/content-safety/api-preflight-and-diagnostics.md` | 50 | 3752 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/content-understanding/custom-analyzers.md` | 79 | 4444 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/content-understanding/diagnostics.md` | 48 | 4264 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/content-understanding/overview-and-setup.md` | 73 | 4768 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/document-intelligence/custom-models.md` | 94 | 5994 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/document-intelligence/preflight-and-diagnostics.md` | 58 | 4969 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/document-intelligence/without-node.md` | 69 | 4693 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/foundry-tools/access-and-roles.md` | 92 | 6009 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/foundry-tools/data-handling.md` | 48 | 4936 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/foundry-tools/evidence-without-content.md` | 70 | 4099 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/foundry-tools/private-network.md` | 95 | 6136 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/foundry-tools/storage-and-studio.md` | 74 | 5522 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/foundry-tools/without-node.md` | 78 | 4150 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/language/clu-cqa-and-luis-migration.md` | 68 | 4594 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/language/runtime-and-limits.md` | 87 | 5094 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/sdk/azure-ai-contentsafety-java.md` | 36 | 1401 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/sdk/azure-ai-contentsafety-py.md` | 31 | 1361 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/sdk/azure-ai-contentsafety-ts.md` | 30 | 1413 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/sdk/azure-ai-document-intelligence-dotnet.md` | 30 | 1456 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/sdk/azure-ai-document-intelligence-ts.md` | 33 | 1573 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/sdk/azure-ai-openai-dotnet.md` | 33 | 1419 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/sdk/azure-ai-transcription-py.md` | 30 | 1210 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/sdk/azure-ai-translation-text-py.md` | 31 | 1345 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/sdk/azure-ai-translation-ts.md` | 29 | 1369 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/sdk/azure-ai-vision-imageanalysis-java.md` | 34 | 1325 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/sdk/azure-ai-vision-imageanalysis-py.md` | 30 | 1297 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/sdk/azure-search-documents-dotnet.md` | 30 | 1334 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/sdk/azure-search-documents-py.md` | 35 | 1561 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/sdk/azure-search-documents-ts.md` | 28 | 1259 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/search/index-and-query-diagnostics.md` | 53 | 4006 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/speech/audio-without-node.md` | 44 | 3384 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/speech/azure-checks.md` | 58 | 3534 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/speech/batch-jobs.md` | 84 | 7607 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/speech/collection.md` | 79 | 3608 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/speech/diagnostics.md` | 71 | 3989 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/speech/interpretation.md` | 64 | 3875 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/speech/logging-apis.md` | 73 | 3930 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/speech/output.md` | 62 | 3548 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/speech/request-and-access.md` | 105 | 7467 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/speech/source-contract.md` | 46 | 3885 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/speech/transcription-and-audio-preflight.md` | 65 | 4258 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/speech/without-node.md` | 40 | 1970 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/translator/document-translation-preflight.md` | 51 | 3948 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/translator/text-translation-request-and-auth.md` | 119 | 7895 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/translator/without-node.md` | 49 | 3475 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/vision/face.md` | 61 | 3870 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/references/vision/image-analysis-and-read.md` | 77 | 4276 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/analyze-speech-sdk-log.mjs` | 376 | 18156 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/analyze-speech-sdk-log.ps1` | — | 1411 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/analyze-speech-sdk-log.sh` | 26 | 1342 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/audit-di-training-set.mjs` | 339 | 13938 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/audit-di-training-set.ps1` | — | 1499 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/audit-di-training-set.sh` | 26 | 1430 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/check-foundry-tools-access.mjs` | 453 | 20840 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/check-foundry-tools-access.ps1` | — | 1494 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/check-foundry-tools-access.sh` | 26 | 1425 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/check-foundry-tools-network.mjs` | 317 | 14233 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/check-foundry-tools-network.ps1` | — | 1491 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/check-foundry-tools-network.sh` | 26 | 1422 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/check-request-shape.mjs` | 424 | 37909 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/check-request-shape.ps1` | — | 1563 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/check-request-shape.sh` | 26 | 1494 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/inspect-document-input.mjs` | 887 | 34551 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/inspect-document-input.ps1` | — | 1481 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/inspect-document-input.sh` | 26 | 1412 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/inspect-image-input.mjs` | 221 | 11968 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/inspect-image-input.ps1` | — | 1488 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/inspect-image-input.sh` | 26 | 1419 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/inspect-speech-audio.mjs` | 802 | 43642 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/inspect-speech-audio.ps1` | — | 1465 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/inspect-speech-audio.sh` | 26 | 1396 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/json-file.mjs` | 30 | 1126 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/sanitize-har.mjs` | 256 | 12607 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/sanitize-har.ps1` | — | 1419 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/sanitize-har.sh` | 26 | 1350 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/scan-ai-api-versions.mjs` | 297 | 19963 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/scan-ai-api-versions.ps1` | — | 1463 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/scan-ai-api-versions.sh` | 26 | 1394 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/validate-content-safety-request.mjs` | 536 | 21467 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/validate-content-safety-request.ps1` | — | 1483 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/validate-content-safety-request.sh` | 26 | 1414 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/validate-document-translation.mjs` | 980 | 33387 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/validate-document-translation.ps1` | — | 1452 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/validate-document-translation.sh` | 26 | 1383 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/validate-language-request.mjs` | 220 | 12748 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/validate-language-request.ps1` | — | 1476 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/validate-language-request.sh` | 26 | 1407 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/validate-search-schema.mjs` | 756 | 29976 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/validate-search-schema.ps1` | — | 1476 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-ai/scripts/validate-search-schema.sh` | 26 | 1407 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-aigateway/SKILL.md` | 129 | 5029 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-aigateway/references/auth-best-practices.md` | 128 | 6207 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-aigateway/references/patterns.md` | 226 | 6786 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-aigateway/references/policies.md` | 311 | 9375 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-aigateway/references/sdk/azure-ai-contentsafety-py.md` | 31 | 1361 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-aigateway/references/sdk/azure-ai-contentsafety-ts.md` | 30 | 1413 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-aigateway/references/sdk/azure-mgmt-apimanagement-dotnet.md` | 28 | 1310 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-aigateway/references/sdk/azure-mgmt-apimanagement-py.md` | 26 | 1028 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-aigateway/references/troubleshooting.md` | 270 | 7881 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/SKILL.md` | 120 | 10243 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/references/build-check.md` | 96 | 5970 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/references/cloud-sdk-migration.md` | 29 | 2219 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/references/completeness-check.md` | 96 | 4530 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/references/component-mapping.md` | 80 | 4724 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/references/dependency-compatibility.md` | 142 | 10539 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/references/deployability-check.md` | 45 | 3153 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/references/prereq-artifacts.md` | 25 | 2404 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/references/prereq-schemas.ts` | 81 | 4383 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/references/readiness-gate.md` | 99 | 5528 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/references/remediation-protocol.md` | 44 | 3641 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/references/session-protocol.md` | 60 | 7573 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/references/session-schemas.ts` | 147 | 5373 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/references/subagent-starter-scaffold.md` | 67 | 4093 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/references/subscription-resolution.md` | 14 | 1888 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard-prereq/references/zero-code-path.md` | 28 | 3715 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/SKILL.md` | 80 | 6810 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/PHASE.md` | 53 | 7636 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/references/approval-gate-template.md` | 56 | 2988 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/references/blocked-patterns.md` | 33 | 5883 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/references/code-deployment-appservice.md` | 79 | 4735 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/references/code-deployment-container-apps.md` | 95 | 8648 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/references/code-deployment-swa.md` | 54 | 5828 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/references/database-post-deploy.md` | 72 | 4578 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/references/deploy-checklist-template.md` | 98 | 10385 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/references/deploy-safety.md` | 63 | 4640 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/references/deploy-schemas.ts` | 96 | 3558 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/references/error-classification.md` | 60 | 3732 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/references/health-check-patterns.md` | 96 | 5633 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/references/mcp-tools.md` | 69 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/references/portal-links.md` | 53 | 3142 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/references/preflight-checks.md` | 126 | 4470 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/deploy/references/subagent-preflight.md` | 78 | 5210 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/prepare/PHASE.md` | 75 | 6595 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/prepare/references/deploy-strategy.md` | 122 | 7250 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/prepare/references/mcp-tools.md` | 84 | 5695 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/prepare/references/naming-patterns.md` | 63 | 4713 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/prepare/references/prepare-schemas.ts` | 196 | 7154 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/prepare/references/pricing-guide-services.md` | 216 | 8646 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/prepare/references/pricing-guide.md` | 69 | 4085 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/prepare/references/service-mapping.md` | 115 | 8706 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/prepare/references/sku-matrix.md` | 42 | 3291 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/prepare/references/sku-quota-validation.md` | 112 | 9205 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/prepare/references/subagent-pricing.md` | 53 | 2557 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/prepare/references/subagent-quota.md` | 71 | 3568 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/prepare/references/validation-rubric.md` | 23 | 2351 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/references/approval-gates.md` | 73 | 8632 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/references/azd-template-routing.md` | 84 | 4832 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/references/handoff-protocol.md` | 110 | 8013 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/references/iac-resources.md` | 42 | 2682 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/references/intent-gathering.md` | 44 | 2289 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/references/mcp-tool-reference.md` | 79 | 3780 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/references/pipeline-rules-runtime.md` | 29 | 3619 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/references/pipeline-rules.md` | 88 | 6488 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/references/session-protocol.md` | 61 | 8190 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/references/session-schemas.ts` | 147 | 5298 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/references/subscription-resolution.md` | 14 | 2187 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/PHASE.md` | 190 | 14534 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/bicep-app-service.md` | 111 | 5604 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/bicep-container-apps.md` | 201 | 9508 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/bicep-patterns-data.md` | 113 | 4054 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/bicep-patterns-security.md` | 178 | 7979 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/bicep-patterns.md` | 138 | 6974 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/bicep-swa.md` | 19 | 757 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/cicd-pipelines.md` | 5 | 325 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/dockerfile-generation.md` | 75 | 4164 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/env-var-secrets.md` | 60 | 4213 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/error-handling.md` | 12 | 1506 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/iac-generation-rules.md` | 67 | 6777 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/mcp-tools.md` | 136 | 7182 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/rbac-roles.md` | 56 | 3942 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/scaffold-healing-rules.md` | 46 | 3409 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/scaffold-schemas.ts` | 106 | 3575 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/self-healing.md` | 20 | 2405 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/self-review-checklist.md` | 127 | 9252 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/self-review-procedure.md` | 25 | 2343 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/subagent-iac-gen.md` | 100 | 9749 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/subagent-review.md` | 56 | 3596 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/subagent-validate.md` | 101 | 7325 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/terraform-patterns.md` | 178 | 7037 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/validation-and-manifest.md` | 64 | 5255 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/references/waf-checklist.md` | 43 | 2330 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/scripts/scaffold-conformance.ps1` | — | 13131 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-app-onboard/scaffold/scripts/scaffold-conformance.sh` | 231 | 14083 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/SKILL.md` | 39 | 3547 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/create-app.md` | 120 | 5959 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/deploy-azcli.md` | 147 | 7187 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/deploy-azd.md` | 94 | 3935 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/dotnet/README.md` | 7 | 912 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/dotnet/detect.md` | 56 | 3069 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/dotnet/startup-commands.md` | 51 | 2797 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/errors.md` | 67 | 3889 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/java/README.md` | 6 | 1009 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/java/detect.md` | 54 | 3062 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/java/startup-commands.md` | 48 | 2741 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/nodejs/README.md` | 7 | 876 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/nodejs/detect.md` | 70 | 3856 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/nodejs/startup-commands.md` | 67 | 3705 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/normalize-scripts.md` | 27 | 1128 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/php/README.md` | 6 | 798 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/php/detect.md` | 60 | 3376 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/php/package.md` | 58 | 2695 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/php/startup-commands.md` | 105 | 4676 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/post-deploy-message.md` | 98 | 4723 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/python/README.md` | 8 | 990 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/python/detect.md` | 79 | 3502 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/python/startup-commands.md` | 94 | 4421 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/references/transient-retry.md` | 25 | 1425 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/scripts/generate-app-name.ps1` | — | 1744 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-appservice-deploy/scripts/generate-app-name.sh` | 60 | 1844 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/SKILL.md` | 52 | 4355 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/app-service/app-engine-to-app-service.md` | 183 | 7302 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/app-service/assessment.md` | 147 | 5342 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/app-service/beanstalk-to-app-service.md` | 168 | 6508 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/app-service/code-migration.md` | 136 | 5301 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/app-service/global-rules.md` | 61 | 2911 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/app-service/heroku-to-app-service.md` | 161 | 7728 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/container-apps/assessment-guide.md` | 146 | 7164 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/container-apps/cloudrun-assessment-guide.md` | 60 | 2554 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/container-apps/cloudrun-deployment-guide.md` | 213 | 8117 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/container-apps/cloudrun-to-container-apps.md` | 46 | 2233 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/container-apps/deployment-guide.md` | 187 | 9859 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/container-apps/fargate-assessment-guide.md` | 55 | 2456 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/container-apps/fargate-deployment-guide.md` | 216 | 10351 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/container-apps/fargate-to-container-apps.md` | 70 | 4052 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/container-apps/k8s-to-container-apps.md` | 105 | 4987 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/container-apps/spring-apps-to-aca.md` | 73 | 3858 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/container-apps/spring-assessment-guide.md` | 132 | 5372 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/container-apps/spring-dependency-patterns.md` | 51 | 1180 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/container-apps/spring-deployment-guide.md` | 367 | 15483 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/functions/assessment.md` | 154 | 6454 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/functions/code-migration.md` | 138 | 6121 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/functions/global-rules.md` | 51 | 3403 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/functions/lambda-to-functions.md` | 266 | 10489 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/functions/runtimes/csharp.md` | 225 | 5611 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/functions/runtimes/java.md` | 214 | 6554 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/functions/runtimes/javascript.md` | 325 | 8740 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/functions/runtimes/powershell.md` | 221 | 5112 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/functions/runtimes/python.md` | 199 | 6530 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/services/functions/runtimes/typescript.md` | 119 | 3592 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-cloud-migrate/references/workflow-details.md` | 43 | 2388 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/SKILL.md` | 87 | 3974 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/references/auth-best-practices.md` | 128 | 6207 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/references/azqr-recommendations.md` | 174 | 5786 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/references/azqr-remediation-patterns.md` | 377 | 7946 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/references/azure-keyvault-expiration-audit.md` | 119 | 5152 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/references/azure-quick-review.md` | 157 | 5069 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/references/azure-resource-graph.md` | 97 | 2697 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/references/sdk/azure-keyvault-certificates-rust.md` | 24 | 1013 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/references/sdk/azure-keyvault-keys-rust.md` | 32 | 1291 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/references/sdk/azure-keyvault-keys-ts.md` | 23 | 1019 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/references/sdk/azure-keyvault-py.md` | 25 | 1135 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/references/sdk/azure-keyvault-secrets-rust.md` | 32 | 1334 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/references/sdk/azure-keyvault-secrets-ts.md` | 23 | 1043 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/references/sdk/azure-security-keyvault-keys-dotnet.md` | 26 | 1170 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/references/sdk/azure-security-keyvault-keys-java.md` | 38 | 1381 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compliance/references/sdk/azure-security-keyvault-secrets-java.md` | 40 | 1517 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/SKILL.md` | 32 | 2619 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/references/retail-prices-api.md` | 128 | 6439 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/references/vm-families.md` | 72 | 5942 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/references/vm-quotas.md` | 93 | 4191 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/references/vmss-guide.md` | 95 | 6348 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/capacity-reservation/capacity-reservation.md` | 112 | 7971 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/capacity-reservation/references/association-disassociation.md` | 106 | 3908 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/capacity-reservation/references/capacity-reservation-overview.md` | 105 | 6108 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/essential-machine-management/essential-machine-management.md` | 98 | 5101 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/essential-machine-management/references/emm-enable-flow-portal-guidance.md` | 76 | 3140 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/essential-machine-management/references/emm-enable-flow.md` | 196 | 9429 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/essential-machine-management/references/emm-overview.md` | 47 | 2442 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/essential-machine-management/references/emm-prerequisites.md` | 90 | 3544 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/examples/bicep/README.md` | 48 | 1681 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/examples/bicep/main.bicep` | — | 3858 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/examples/terraform/README.md` | 52 | 2562 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/examples/terraform/main.tf` | — | 3324 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/examples/terraform/outputs.tf` | — | 135 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/examples/terraform/variables.tf` | — | 1010 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/delivery-options/github-pr.md` | 98 | 3289 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/delivery-options/index.md` | 44 | 2326 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/delivery-options/print.md` | 9 | 474 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/delivery-options/save-local.md` | 52 | 2045 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/depth-probe/beginner.md` | 21 | 1214 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/depth-probe/cost-deep.md` | 17 | 1150 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/depth-probe/index.md` | 45 | 3043 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/depth-probe/networking-deep.md` | 22 | 1623 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/depth-probe/security-deep.md` | 17 | 1270 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/depth-probe/spec-deep.md` | 20 | 1377 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/mcp-tools.md` | 47 | 2329 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/output-adapters/az-cli.md` | 69 | 1948 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/output-adapters/bicep.md` | 36 | 1760 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/output-adapters/index.md` | 47 | 3053 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/output-adapters/mcp-apply.md` | 66 | 2649 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/output-adapters/terraform.md` | 32 | 1555 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/plan-card.md` | 64 | 4015 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/references/validation-gates.md` | 39 | 2225 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-creator/vm-creator.md` | 115 | 7681 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-recommender/references/handoff-to-creator.md` | 32 | 1684 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-recommender/references/web-fetch-policy.md` | 35 | 1661 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-compute/workflows/vm-recommender/vm-recommender.md` | 127 | 6586 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/SKILL.md` | 97 | 6632 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/auth-best-practices.md` | 128 | 6207 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/global-rules.md` | 42 | 1269 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/live-role-verification.md` | 102 | 3965 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/pre-deploy-checklist.md` | 508 | 18891 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/README.md` | 11 | 431 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/azcli/README.md` | 73 | 1721 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/azcli/errors.md` | 18 | 492 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/azcli/verify.md` | 69 | 2059 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/azd/README.md` | 81 | 3746 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/azd/ef-migrations.md` | 148 | 5102 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/azd/errors.md` | 313 | 15752 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/azd/functions-deploy.md` | 126 | 3542 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/azd/post-deployment.md` | 123 | 4299 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/azd/scripts/apply-migrations.ps1` | — | 1865 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/azd/scripts/apply-migrations.sh` | 54 | 1793 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/azd/scripts/grant-and-migrate.ps1` | — | 4351 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/azd/scripts/grant-and-migrate.sh` | 110 | 4368 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/azd/sql-entra-auth.md` | 89 | 2566 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/azd/sql-managed-identity.md` | 235 | 7612 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/azd/verify.md` | 169 | 4985 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/bicep/README.md` | 97 | 2412 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/bicep/errors.md` | 18 | 511 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/bicep/verify.md` | 31 | 763 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/cicd/README.md` | 43 | 1232 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/cicd/errors.md` | 17 | 542 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/cicd/examples/azdo-azd.yml` | 22 | 487 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/cicd/examples/azdo-multistage.yml` | 29 | 831 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/cicd/examples/github-azd.yml` | 35 | 782 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/cicd/examples/github-bicep.yml` | 27 | 660 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/cicd/verify.md` | 23 | 754 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/terraform/README.md` | 119 | 3235 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/terraform/errors.md` | 23 | 858 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/recipes/terraform/verify.md` | 30 | 752 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/region-availability.md` | 99 | 3031 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/sdk/azd-deployment.md` | 22 | 792 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/sdk/azure-identity-dotnet.md` | 23 | 941 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/sdk/azure-identity-java.md` | 31 | 1249 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/sdk/azure-identity-py.md` | 28 | 1149 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/sdk/azure-identity-ts.md` | 25 | 1145 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-deploy/references/troubleshooting.md` | 199 | 8172 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/SKILL.md` | 169 | 9064 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/references/app-service/README.md` | 197 | 7967 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/references/azure-resource-graph.md` | 93 | 2909 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/references/container-apps/README.md` | 118 | 3577 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/references/functions/README.md` | 86 | 3979 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/references/functions/durable.md` | 132 | 7827 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/references/functions/triggers.md` | 114 | 12122 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/references/kql-queries.md` | 65 | 1342 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/scripts/aks-baseline.ps1` | — | 7581 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/scripts/aks-baseline.sh` | 168 | 7141 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/scripts/appservice-diagnostics.ps1` | — | 2750 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/scripts/appservice-diagnostics.sh` | 101 | 3362 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/scripts/containerapp-diagnostics.ps1` | — | 2605 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/scripts/containerapp-diagnostics.sh` | 99 | 3200 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/scripts/pod-evidence.ps1` | — | 6749 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/scripts/pod-evidence.sh` | 170 | 7222 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/scripts/run-ig.ps1` | — | 5690 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/scripts/run-ig.sh` | 186 | 6664 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/scripts/test-messaging-connectivity.ps1` | — | 6491 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/scripts/test-messaging-connectivity.sh` | 190 | 6974 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/aks/aks-troubleshooting.md` | 154 | 9424 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/aks/general-diagnostics.md` | 63 | 2053 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/aks/load-balancer-and-ingress.md` | 56 | 3687 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/aks/network-policy.md` | 15 | 832 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/aks/networking.md` | 93 | 5597 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/aks/node-issues.md` | 117 | 4833 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/aks/optional-aks-operations.md` | 35 | 2402 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/aks/pod-failures.md` | 115 | 7751 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/aks/references/aks-mcp.md` | 56 | 2404 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/aks/references/command-flows.md` | 115 | 4160 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/aks/references/inspektor-gadget.md` | 136 | 7795 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/aks/references/structured-input-modes.md` | 55 | 1508 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/aks/spot-and-zone-issues.md` | 64 | 2608 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/aks/upgrade-operations.md` | 69 | 2252 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/compute/references/cannot-connect-to-vm.md` | 51 | 3204 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/compute/references/credential-auth-errors.md` | 38 | 2365 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/compute/references/firewall-blocking.md` | 40 | 2376 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/compute/references/network-connectivity.md` | 43 | 2604 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/compute/references/rdp-connectivity.md` | 42 | 2800 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/compute/references/rdp-service-config.md` | 34 | 3299 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/compute/references/ssh-connectivity.md` | 45 | 2979 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/compute/references/vm-agent-not-responding.md` | 37 | 3723 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/compute/vm-troubleshooting.md` | 66 | 3384 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/messaging/README.md` | 35 | 1606 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/messaging/auth-best-practices.md` | 128 | 6207 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/messaging/azure-eventhubs-dotnet.md` | 68 | 3573 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/messaging/azure-eventhubs-java.md` | 69 | 3298 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/messaging/azure-eventhubs-js.md` | 64 | 2777 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/messaging/azure-eventhubs-py.md` | 103 | 4454 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/messaging/azure-servicebus-dotnet.md` | 35 | 2568 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/messaging/azure-servicebus-java.md` | 49 | 2281 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/messaging/azure-servicebus-js.md` | 44 | 2489 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/messaging/azure-servicebus-py.md` | 50 | 2388 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-diagnostics/troubleshooting/messaging/service-troubleshooting.md` | 87 | 5193 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/SKILL.md` | 106 | 6339 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/bicep-generation.md` | 93 | 5246 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/constraints/README.md` | 15 | 1249 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/constraints/ai-ml.md` | 36 | 3292 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/constraints/compute-apps.md` | 89 | 8000 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/constraints/compute-infra.md` | 57 | 4564 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/constraints/data-analytics.md` | 63 | 6489 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/constraints/data-relational.md` | 48 | 5044 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/constraints/messaging.md` | 36 | 2573 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/constraints/monitoring.md` | 22 | 1776 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/constraints/networking-connectivity.md` | 71 | 6282 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/constraints/networking-core.md` | 85 | 7166 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/constraints/networking-traffic.md` | 49 | 4708 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/constraints/security.md` | 26 | 2409 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/deployment.md` | 132 | 3803 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/pairing-checks.md` | 61 | 3753 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/phases/1-extract-insights.md` | 25 | 2653 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/phases/2-research-best-practices.md` | 34 | 2906 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/phases/3-research-resources.md` | 46 | 3387 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/phases/4-generate-plan.md` | 14 | 792 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/phases/5-verify.md` | 18 | 814 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/phases/6-generate-iac.md` | 28 | 2606 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/phases/7-deploy.md` | 15 | 1300 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/referenced-workload.md` | 99 | 7504 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/resources/README.md` | 27 | 1647 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/resources/ai-ml.md` | 15 | 2162 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/resources/compute-apps.md` | 23 | 4118 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/resources/compute-infra.md` | 19 | 2897 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/resources/data-analytics.md` | 19 | 3078 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/resources/data-relational.md` | 17 | 2695 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/resources/messaging.md` | 15 | 2001 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/resources/monitoring.md` | 13 | 1515 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/resources/networking-connectivity.md` | 21 | 3698 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/resources/networking-core.md` | 23 | 4406 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/resources/networking-traffic.md` | 17 | 2634 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/resources/security.md` | 13 | 1510 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/schema.md` | 78 | 3853 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/terraform-generation.md` | 111 | 4504 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/verification.md` | 37 | 2669 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/waf-checklist.md` | 26 | 1947 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-enterprise-infra-planner/references/workflow.md` | 62 | 5028 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/SKILL.md` | 188 | 13065 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/SKILL.md` | 34 | 2012 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/knowledge-packs/frameworks/aspnet-core.md` | 214 | 7432 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/knowledge-packs/frameworks/django.md` | 200 | 6142 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/knowledge-packs/frameworks/express.md` | 189 | 6811 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/knowledge-packs/frameworks/fastapi.md` | 181 | 5947 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/knowledge-packs/frameworks/flask.md` | 195 | 6322 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/knowledge-packs/frameworks/go.md` | 211 | 6997 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/knowledge-packs/frameworks/nestjs.md` | 187 | 6845 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/knowledge-packs/frameworks/nextjs.md` | 201 | 7318 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/knowledge-packs/frameworks/spring-boot.md` | 181 | 6157 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/phases/quick-deploy.md` | 202 | 8017 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/references/base-images.md` | 63 | 3657 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/references/detection.md` | 52 | 3623 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/references/rollback.md` | 66 | 2048 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/references/safeguards.md` | 97 | 2999 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/references/workload-identity.md` | 260 | 7566 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/dockerfiles/dotnet.Dockerfile` | 65 | 2618 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/dockerfiles/dotnet.dockerignore` | — | 125 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/dockerfiles/go.Dockerfile` | 56 | 2177 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/dockerfiles/go.dockerignore` | — | 128 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/dockerfiles/java.Dockerfile` | 78 | 3120 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/dockerfiles/java.dockerignore` | — | 156 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/dockerfiles/node.Dockerfile` | 71 | 3063 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/dockerfiles/node.dockerignore` | — | 173 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/dockerfiles/python.Dockerfile` | 66 | 2637 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/dockerfiles/python.dockerignore` | — | 201 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/dockerfiles/rust.Dockerfile` | 73 | 3227 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/dockerfiles/rust.dockerignore` | — | 87 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/github-actions/deploy.yml` | 194 | 7623 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/k8s/configmap.yaml` | 25 | 1054 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/k8s/deployment.yaml` | 112 | 3458 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/k8s/gateway.yaml` | 43 | 1543 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/k8s/hpa.yaml` | 45 | 1418 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/k8s/httproute.yaml` | 35 | 1339 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/k8s/ingress.yaml` | 50 | 1959 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/k8s/namespace.yaml` | 15 | 734 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/k8s/networkpolicy.yaml` | 43 | 1627 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/k8s/pdb.yaml` | 21 | 758 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/k8s/service.yaml` | 26 | 864 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/k8s/serviceaccount.yaml` | 31 | 1476 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/mermaid/architecture-diagram.md` | 41 | 1663 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-app-deploy/templates/mermaid/summary-dashboard.md` | 40 | 1785 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-automatic-readiness/SKILL.md` | 249 | 17606 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-automatic-readiness/references/common-fixes.md` | 355 | 7459 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-automatic-readiness/references/constraint-spec-v1.yaml` | 595 | 24895 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-automatic-readiness/references/mcp-integration.md` | 147 | 8651 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-automatic-readiness/references/migration-guide-summary.md` | 152 | 7081 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/azure-kubernetes-automatic-readiness/scripts/sanitize-readiness-input.jq` | — | 7953 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/references/azure-aks-autoscaler.md` | 102 | 4083 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/references/azure-aks-nap-readiness.md` | 48 | 2527 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/references/azure-aks-rightsizing.md` | 111 | 4444 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/references/azure-aks-spot.md` | 123 | 4751 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/references/azure-aks-vpa.md` | 43 | 1472 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/references/cli-reference.md` | 34 | 1188 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kubernetes/references/optional-aks-operations.md` | 39 | 3111 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-kusto/SKILL.md` | 215 | 8555 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-messaging/SKILL.md` | 57 | 3282 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/SKILL.md` | 155 | 12874 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/analyze.md` | 99 | 4115 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/apim.md` | 212 | 5848 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/architecture.md` | 111 | 6874 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/aspire.md` | 432 | 18609 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/auth-best-practices.md` | 128 | 6207 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/azure-context.md` | 185 | 5880 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/functional-verification.md` | 76 | 3301 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/generate.md` | 134 | 6372 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/global-rules.md` | 42 | 2045 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/plan-template.md` | 228 | 10304 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/recipe-selection.md` | 85 | 3249 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/recipes/azcli/README.md` | 78 | 1893 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/recipes/azcli/commands.md` | 91 | 1608 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/recipes/azcli/scripts.md` | 91 | 2285 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/recipes/azd/README.md` | 104 | 3894 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/recipes/azd/aspire.md` | 230 | 9153 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/recipes/azd/azure-yaml.md` | 241 | 6821 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/recipes/azd/docker.md` | 116 | 2071 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/recipes/azd/iac-rules.md` | 155 | 5934 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/recipes/azd/terraform.md` | 481 | 14305 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/recipes/bicep/README.md` | 61 | 1396 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/recipes/bicep/patterns.md` | 138 | 3103 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/recipes/terraform/README.md` | 92 | 2594 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/recipes/terraform/patterns.md` | 163 | 3631 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/region-availability.md` | 47 | 1742 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/requirements.md` | 73 | 2590 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/research.md` | 142 | 8798 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/resources-limits-quotas.md` | 309 | 13322 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/runtimes/nodejs.md` | 268 | 6204 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/scan.md` | 89 | 3080 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/sdk/azd-deployment.md` | 22 | 792 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/sdk/azure-appconfiguration-java.md` | 41 | 1535 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/sdk/azure-appconfiguration-py.md` | 27 | 1171 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/sdk/azure-appconfiguration-ts.md` | 27 | 1217 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/sdk/azure-identity-dotnet.md` | 23 | 941 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/sdk/azure-identity-java.md` | 31 | 1249 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/sdk/azure-identity-py.md` | 28 | 1149 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/sdk/azure-identity-ts.md` | 25 | 1145 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/security.md` | 271 | 8661 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/aks/README.md` | 47 | 1072 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/aks/addons.md` | 58 | 957 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/aks/bicep.md` | 92 | 1688 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/aks/manifests.md` | 81 | 1388 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-insights/README.md` | 32 | 848 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/README.md` | 92 | 2365 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/bicep.md` | 138 | 4267 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/custom-domains.md` | 173 | 4910 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/deployment-slots.md` | 126 | 4635 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/networking.md` | 200 | 6747 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/scaling.md` | 65 | 1517 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/sku-selection.md` | 118 | 4801 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/README.md` | 72 | 2879 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/auth/README.md` | 96 | 3150 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/auth/source/dotnet.md` | 55 | 1380 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/auth/source/nodejs.md` | 90 | 2511 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/auth/source/python.md` | 79 | 2227 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/composition.md` | 141 | 4881 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/cosmos/README.md` | 89 | 3689 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/cosmos/source/dotnet.md` | 50 | 1304 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/cosmos/source/nodejs.md` | 55 | 1260 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/cosmos/source/python.md` | 52 | 1142 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/redis/README.md` | 86 | 3329 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/redis/source/dotnet.md` | 61 | 1687 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/redis/source/nodejs.md` | 86 | 2260 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/redis/source/python.md` | 100 | 2968 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/sql/README.md` | 81 | 3554 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/sql/source/dotnet.md` | 116 | 2997 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/sql/source/nodejs.md` | 122 | 3091 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/recipes/sql/source/python.md` | 157 | 4506 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/selection.md` | 63 | 2912 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/web-api.md` | 181 | 5050 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/app-service/templates/web-app.md` | 181 | 5046 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/container-apps/README.md` | 50 | 1333 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/container-apps/bicep.md` | 134 | 4873 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/container-apps/day2-operations.md` | 151 | 5240 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/container-apps/environment.md` | 61 | 1227 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/container-apps/health-probes.md` | 68 | 1141 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/container-apps/networking.md` | 157 | 5209 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/container-apps/revisions.md` | 157 | 5064 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/container-apps/scaling.md` | 84 | 1397 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/container-apps/terraform.md` | 171 | 6267 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/cosmos-db/README.md` | 52 | 1462 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/cosmos-db/bicep.md` | 108 | 1893 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/cosmos-db/partitioning.md` | 41 | 1103 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/cosmos-db/sdk.md` | 59 | 1604 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/durable-task-scheduler/README.md` | 77 | 4991 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/durable-task-scheduler/bicep.md` | 116 | 4960 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/durable-task-scheduler/dotnet.md` | 190 | 6274 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/durable-task-scheduler/java.md` | 243 | 7910 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/durable-task-scheduler/javascript.md` | 211 | 5785 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/durable-task-scheduler/python.md` | 219 | 6590 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/event-grid/README.md` | 45 | 1052 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/event-grid/bicep.md` | 79 | 1698 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/event-grid/subscriptions.md` | 110 | 1596 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/foundry/README.md` | 45 | 1368 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/foundry/region-availability.md` | 23 | 826 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/README.md` | 86 | 3221 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/aspire-containerapps.md` | 93 | 3394 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/bicep.md` | 339 | 12313 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/cold-start.md` | 151 | 6421 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/durable.md` | 32 | 1858 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/hosting-plans.md` | 95 | 6991 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/README.md` | 181 | 6698 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/base/eval/python.md` | 32 | 762 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/base/eval/summary.md` | 43 | 1912 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/base/eval/typescript.md` | 34 | 1096 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/README.md` | 31 | 1076 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/blob-eventgrid/README.md` | 40 | 1628 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/blob-eventgrid/eval/python.md` | 35 | 1269 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/blob-eventgrid/eval/summary.md` | 71 | 2613 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/common/dotnet-entry-point.md` | 59 | 2003 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/common/error-handling.md` | 93 | 2238 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/common/health-check.md` | 120 | 2743 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/common/nodejs-entry-point.md` | 130 | 4234 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/composition.md` | 336 | 11356 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/cosmosdb/README.md` | 35 | 1587 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/cosmosdb/eval/python.md` | 35 | 1248 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/cosmosdb/eval/summary.md` | 44 | 1885 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/cosmosdb/eval/typescript.md` | 37 | 1368 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/durable/README.md` | 41 | 1872 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/durable/eval/python.md` | 35 | 1255 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/durable/eval/summary.md` | 42 | 1642 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/eventhubs/README.md` | 33 | 1265 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/eventhubs/eval/python.md` | 35 | 1262 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/eventhubs/eval/summary.md` | 40 | 1533 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/mcp/README.md` | 38 | 1946 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/mcp/eval/python.md` | 36 | 1264 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/mcp/eval/summary.md` | 41 | 1559 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/servicebus/README.md` | 34 | 1316 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/servicebus/eval/python.md` | 37 | 1344 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/servicebus/eval/summary.md` | 43 | 1813 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/servicebus/eval/typescript.md` | 37 | 1401 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/sql/README.md` | 52 | 1849 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/sql/eval/python.md` | 35 | 1211 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/sql/eval/summary.md` | 78 | 2818 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/timer/README.md` | 41 | 1490 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/timer/eval/python.md` | 35 | 1198 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/recipes/timer/eval/summary.md` | 40 | 1499 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/templates/selection.md` | 77 | 4436 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/functions/terraform.md` | 380 | 13650 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/key-vault/README.md` | 55 | 1344 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/key-vault/bicep.md` | 85 | 1789 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/key-vault/sdk.md` | 72 | 1933 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/logic-apps/README.md` | 43 | 1072 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/logic-apps/bicep.md` | 87 | 1889 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/logic-apps/triggers.md` | 105 | 1725 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/service-bus/README.md` | 54 | 1481 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/service-bus/bicep.md` | 144 | 3768 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/service-bus/patterns.md` | 155 | 4349 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/sql-database/README.md` | 58 | 1922 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/sql-database/auth.md` | 106 | 4124 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/sql-database/bicep.md` | 202 | 8266 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/sql-database/scripts/grant-sql-access.ps1` | — | 4535 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/sql-database/scripts/grant-sql-access.sh` | 119 | 4304 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/sql-database/sdk.md` | 77 | 1889 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/static-web-apps/README.md` | 64 | 1357 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/static-web-apps/bicep.md` | 51 | 1036 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/static-web-apps/deployment.md` | 68 | 1887 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/static-web-apps/region-availability.md` | 21 | 674 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/static-web-apps/routing.md` | 70 | 1212 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/static-web-apps/terraform.md` | 113 | 3551 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/storage/README.md` | 58 | 1476 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/storage/access.md` | 96 | 3666 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/services/storage/bicep.md` | 88 | 1746 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-prepare/references/specialized-routing.md` | 50 | 4007 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-quotas/SKILL.md` | 276 | 12065 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-quotas/references/advanced-commands.md` | 69 | 1814 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-quotas/references/commands.md` | 323 | 10619 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-quotas/scripts/check-quota.ps1` | — | 3409 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-quotas/scripts/check-quota.sh` | 87 | 3175 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-reliability/SKILL.md` | 387 | 24916 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-reliability/references/configure-health-probes.md` | 30 | 2190 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-reliability/references/configure-multi-region.md` | 598 | 18934 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-reliability/references/configure-storage.md` | 180 | 5481 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-reliability/references/configure-zone-redundancy.md` | 38 | 1955 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-reliability/references/health-probe-checks.md` | 79 | 3544 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-reliability/references/iac-patching-bicep.md` | 199 | 7031 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-reliability/references/iac-patching-terraform.md` | 131 | 4815 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-reliability/references/multi-region-checks.md` | 188 | 6120 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-reliability/references/services/app-service/reliability.md` | 260 | 10484 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-reliability/references/services/functions/reliability.md` | 197 | 6389 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-reliability/references/storage-redundancy-checks.md` | 134 | 5206 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-reliability/references/zone-redundancy-checks.md` | 56 | 2930 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-resource-lookup/SKILL.md` | 108 | 5569 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-resource-lookup/references/azure-resource-graph.md` | 184 | 5048 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-resource-visualizer/SKILL.md` | 183 | 8528 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-resource-visualizer/assets/example-diagram.md` | 55 | 1778 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-resource-visualizer/assets/template-architecture.md` | 41 | 970 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-resource-visualizer/references/azure-resource-graph.md` | 87 | 2390 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-storage/SKILL.md` | 100 | 5024 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-storage/references/auth-best-practices.md` | 128 | 6207 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-storage/references/sdk-usage.md` | 114 | 4630 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-storage/references/sdk/azure-data-tables-java.md` | 38 | 1314 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-storage/references/sdk/azure-data-tables-py.md` | 27 | 1070 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-storage/references/sdk/azure-storage-blob-java.md` | 36 | 1350 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-storage/references/sdk/azure-storage-blob-py.md` | 24 | 1025 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-storage/references/sdk/azure-storage-blob-rust.md` | 100 | 4993 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-storage/references/sdk/azure-storage-blob-ts.md` | 24 | 1221 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-storage/references/sdk/azure-storage-file-datalake-py.md` | 37 | 1367 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-storage/references/sdk/azure-storage-file-share-py.md` | 27 | 1006 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-storage/references/sdk/azure-storage-file-share-ts.md` | 25 | 1262 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-storage/references/sdk/azure-storage-queue-py.md` | 27 | 1091 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-storage/references/sdk/azure-storage-queue-ts.md` | 25 | 1258 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/SKILL.md` | 103 | 8861 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/global-rules.md` | 74 | 4586 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/INSTRUCTION.md` | 130 | 11589 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/README.md` | 35 | 3066 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/bom-migration/bom-gradle-settings.md` | 213 | 6863 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/bom-migration/bom-gradle-toml.md` | 77 | 2794 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/bom-migration/bom-gradle.md` | 131 | 5266 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/bom-migration/bom-maven.md` | 115 | 4835 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/bom-migration/bom-migration.md` | 72 | 4293 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/bom-migration/bom-validation.md` | 22 | 1549 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/package-specific/com.microsoft.azure.eventprocessorhost.md` | 111 | 5675 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/package-specific/com.microsoft.azure.management.md` | 193 | 9713 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/rules/efficiency.md` | 5 | 265 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/rules/execution-guidelines.md` | 7 | 1063 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/rules/review-code-changes.md` | 6 | 541 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/rules/troubleshooting.md` | 26 | 2586 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/rules/upgrade-strategy.md` | 10 | 1403 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/rules/upgrade-success-criteria.md` | 7 | 686 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/scripts/upgrade_bom.py` | 527 | 20074 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/templates/PLAN_TEMPLATE.md` | 201 | 9656 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/templates/PROGRESS_TEMPLATE.md` | 165 | 9336 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/templates/SUMMARY_TEMPLATE.md` | 184 | 8815 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/workflow/phase-1-precheck.md` | 33 | 2397 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/workflow/phase-2-plan.md` | 44 | 2960 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/workflow/phase-3-execute.md` | 36 | 2435 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/languages/java/workflow/phase-4-summarize.md` | 14 | 1154 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/linux/assessment.md` | 121 | 4692 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/linux/automation.md` | 485 | 17691 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/linux/workflow.md` | 229 | 11863 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/assessment.md` | 150 | 6998 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/automation.md` | 45 | 4215 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/automation/access-key-copy.md` | 29 | 2540 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/automation/access-key-strategy.md` | 30 | 2128 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/automation/app-creation.md` | 150 | 17037 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/automation/app-settings.md` | 119 | 12298 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/automation/built-in-authentication.md` | 39 | 3378 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/automation/cleanup-and-rollback.md` | 57 | 3244 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/automation/code-deployment.md` | 122 | 8818 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/automation/configuration-inventory.md` | 141 | 7341 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/automation/deployment-package.md` | 114 | 6144 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/automation/discovery-and-assessment.md` | 129 | 9305 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/automation/networking-and-storage.md` | 69 | 4011 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/automation/site-and-identity.md` | 107 | 5102 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/automation/trigger-safety-and-monitoring.md` | 163 | 12119 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/automation/validation-and-cutover.md` | 161 | 9944 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/dependency-scan.md` | 130 | 13603 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/progress-tracking.md` | 83 | 5371 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/functions/consumption-to-flex/windows/workflow.md` | 331 | 28555 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/services/redis/redis-to-amr.md` | 102 | 7700 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-upgrade/references/workflow-details.md` | 59 | 2135 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/SKILL.md` | 67 | 3580 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/aspire-functions-secrets.md` | 83 | 3771 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/global-rules.md` | 40 | 1215 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/policy-validation.md` | 43 | 1493 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/README.md` | 18 | 1651 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/azcli/README.md` | 88 | 2786 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/azcli/errors.md` | 16 | 505 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/azd/README.md` | 166 | 5410 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/azd/aspire.md` | 47 | 1772 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/azd/environment.md` | 104 | 1979 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/azd/errors.md` | 43 | 2680 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/azd/scripts/set-aspire-aca-env.ps1` | — | 3588 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/azd/scripts/set-aspire-aca-env.sh` | 106 | 3638 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/bicep/README.md` | 83 | 2562 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/bicep/errors.md` | 15 | 374 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/scripts/validate-deployment.ps1` | — | 5278 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/scripts/validate-deployment.sh` | 184 | 6198 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/terraform/README.md` | 116 | 4040 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/terraform/errors.md` | 80 | 2889 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/terraform/scripts/validate-terraform.ps1` | — | 6933 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/recipes/terraform/scripts/validate-terraform.sh` | 185 | 6808 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/region-availability.md` | 99 | 3031 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/role-verification.md` | 75 | 3947 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/scripts/scan-aspire-functions-secrets.ps1` | — | 3053 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/scripts/scan-aspire-functions-secrets.sh` | 105 | 3342 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/scripts/workflow.ps1` | — | 5289 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/azure-validate/references/scripts/workflow.sh` | 139 | 5856 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/discover-azure-skills/SKILL.md` | 42 | 2316 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/discover-azure-skills/references/install/claude-code.md` | 19 | 339 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/discover-azure-skills/references/install/copilot-cli.md` | 19 | 339 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/discover-azure-skills/references/install/other.md` | 9 | 328 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-agent-id/SKILL.md` | 356 | 16036 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-agent-id/references/known-limitations.md` | 56 | 4754 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-agent-id/references/oauth2-token-flow.md` | 134 | 4507 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-agent-id/references/obo-blueprint-setup.md` | 115 | 4235 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-agent-id/references/runtime-token-exchange.md` | 161 | 6746 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-agent-id/references/sdk-sidecar-deployment.md` | 199 | 6276 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-agent-id/references/sdk-sidecar.md` | 125 | 6107 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/SKILL.md` | 191 | 8223 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/BICEP-EXAMPLE.bicep` | — | 5328 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/api-permissions.md` | 341 | 10198 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/auth-best-practices.md` | 128 | 6207 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/cli-commands.md` | 409 | 8852 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/console-app-example.md` | 392 | 11005 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/first-app-registration.md` | 243 | 7415 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/oauth-flows.md` | 398 | 9540 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/sdk/azure-identity-dotnet.md` | 22 | 940 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/sdk/azure-identity-java.md` | 30 | 1248 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/sdk/azure-identity-py.md` | 27 | 1148 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/sdk/azure-identity-rust.md` | 21 | 805 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/sdk/azure-identity-ts.md` | 24 | 1144 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/sdk/azure-keyvault-py.md` | 25 | 1135 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/sdk/azure-keyvault-secrets-ts.md` | 23 | 1043 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/sdk/microsoft-azure-webjobs-extensions-authentication-events-dotnet.md` | 37 | 1522 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/entra-app-registration/references/troubleshooting.md` | 269 | 7594 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/.gitignore` | 0 | 0 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/SKILL.md` | 312 | 30823 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/SKILL.md` | 99 | 5509 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/references/agentic-rft.md` | 98 | 3234 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/references/dataset-formats.md` | 89 | 3740 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/references/deployment.md` | 88 | 3503 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/references/evaluation.md` | 161 | 5924 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/references/grader-design.md` | 85 | 3437 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/references/hyperparameters.md` | 81 | 3233 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/references/large-file-uploads.md` | 22 | 927 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/references/platform-gotchas.md` | 21 | 2069 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/references/reward-hacking.md` | 72 | 2945 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/references/training-curves.md` | 94 | 4183 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/references/training-types.md` | 70 | 3161 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/references/vision-fine-tuning.md` | 116 | 4205 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/scripts/deploy_model.py` | 264 | 9618 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/scripts/validate/__init__.py` | 6 | 305 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/scripts/validate/data_stats.py` | 156 | 6331 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/scripts/validate/validate_dpo.py` | 101 | 3807 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/scripts/validate/validate_rft.py` | 204 | 8799 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/scripts/validate/validate_sft.py` | 127 | 4573 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/workflows/dataset-creation.md` | 79 | 3161 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/workflows/diagnose-poor-results.md` | 39 | 2401 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/workflows/full-pipeline.md` | 92 | 3167 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/finetuning/workflows/iterative-training.md` | 94 | 3178 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/agent-optimizer/agent-optimizer.md` | 51 | 3372 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/agent-optimizer/references/azd-setup.md` | 35 | 1221 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/agent-optimizer/references/eval-yaml.md` | 91 | 3311 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/agent-optimizer/references/optimize-workflow.md` | 60 | 2187 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/agent-optimizer/references/python-patterns.md` | 140 | 4096 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/agent-optimizer/references/scaffold.md` | 79 | 3415 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/azd-guidance/azd-guidance.md` | 22 | 1230 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/azd-guidance/references/azd-ai-cli.md` | 189 | 10627 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/cicd/cicd.md` | 7 | 301 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/create-hosted.md` | 365 | 36373 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/create-managed-harness.md` | 147 | 7351 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/create-prompt.md` | 92 | 4692 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/create-voice.md` | 263 | 17358 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/quick-start-hosted.md` | 369 | 25871 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/detect-existing-python-framework.md` | 5 | 647 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/enable-incoming-a2a.md` | 96 | 3740 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/foundry-model.md` | 69 | 1598 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/foundry-tool-catalog.md` | 709 | 44220 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/guardrails/guardrail-api-create.md` | 86 | 3860 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/guardrails/guardrail-attach.md` | 103 | 3855 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/guardrails/guardrail-manage.md` | 58 | 2197 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/langchain-langgraph-hosting.md` | 157 | 11865 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/langchain-langgraph-production.md` | 32 | 4821 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/local-run.md` | 181 | 12298 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/managed-harness-agent.md` | 88 | 3616 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/re-host.md` | 57 | 4531 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/sdk-operations.md` | 47 | 2216 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/skills/managed-harness-agent-skill-attach.md` | 49 | 1312 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/skills/skill-attach.md` | 138 | 7176 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/skills/skill-manage.md` | 128 | 5490 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/skills/skill-toolbox-attach.md` | 134 | 5226 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/managed-harness-agent/agent-tools.md` | 37 | 1819 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/managed-harness-agent/tool-a2a.md` | 33 | 1171 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/managed-harness-agent/tool-azure-ai-search.md` | 33 | 1271 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/managed-harness-agent/tool-code-interpreter.md` | 23 | 391 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/managed-harness-agent/tool-fabric-iq.md` | 29 | 1142 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/managed-harness-agent/tool-file-search.md` | 18 | 526 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/managed-harness-agent/tool-github-copilot-toolset.md` | 44 | 1206 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/managed-harness-agent/tool-mcp.md` | 42 | 1694 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/managed-harness-agent/tool-openapi.md` | 42 | 1190 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/managed-harness-agent/tool-toolbox.md` | 59 | 2125 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/managed-harness-agent/tool-web-search.md` | 12 | 387 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/managed-harness-agent/tool-work-iq.md` | 44 | 1329 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/prompt-agent/agent-tools.md` | 46 | 4573 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/prompt-agent/tool-a2a.md` | 22 | 675 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/prompt-agent/tool-azure-ai-search.md` | 69 | 3423 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/prompt-agent/tool-bing-grounding.md` | 50 | 2869 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/prompt-agent/tool-code-interpreter.md` | 24 | 1075 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/prompt-agent/tool-fabric-iq.md` | 37 | 1933 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/prompt-agent/tool-file-search.md` | 60 | 2699 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/prompt-agent/tool-function-calling.md` | 16 | 842 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/prompt-agent/tool-mcp.md` | 66 | 3452 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/prompt-agent/tool-memory.md` | 109 | 4888 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/prompt-agent/tool-openapi.md` | 31 | 1528 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/prompt-agent/tool-web-search.md` | 57 | 3703 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/tools/prompt-agent/tool-work-iq.md` | 29 | 1745 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/use-toolbox-in-hosted-agent.md` | 164 | 12528 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/voice-agent/common.md` | 25 | 1325 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/voice-agent/gpt-live-voice-smoke-test.md` | 45 | 1664 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/voice-agent/gpt-live-voice-yaml.md` | 103 | 4424 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/voice-agent/hosted-voice-bridge.md` | 127 | 8851 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/voice-agent/hosted-voice-yaml.md` | 66 | 2429 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/voice-agent/prompt-and-hosted-voice-settings.md` | 122 | 7477 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/voice-agent/prompt-and-hosted-voice-smoke-test.md` | 135 | 8070 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/voice-agent/prompt-voice-yaml.md` | 88 | 3954 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/references/voice-agent/subtypes.md` | 13 | 781 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/scripts/check-copilot-app-entry.ps1` | — | 5586 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/scripts/check-copilot-app-entry.sh` | 138 | 4295 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/scripts/resolve-project-id.ps1` | — | 5952 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/scripts/resolve-project-id.sh` | 296 | 9243 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/scripts/smoke-test-gpt-live.ps1` | — | 2093 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/scripts/smoke-test-gpt-live.sh` | 30 | 856 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/scripts/smoke-test-voice.ps1` | — | 2713 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/scripts/smoke-test-voice.sh` | 34 | 966 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/scripts/smoke_test_gpt_live.py` | 250 | 9092 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/scripts/smoke_test_voice.py` | 438 | 14876 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/scripts/verify-environment.ps1` | — | 8421 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/scripts/verify-environment.sh` | 165 | 6651 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/scripts/wait-local-ready.ps1` | — | 1345 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/create/scripts/wait-local-ready.sh` | 35 | 983 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/deploy/deploy.md` | 473 | 28103 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/deploy/references/container-deploy.md` | 42 | 2140 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/deploy/references/voice-deploy.md` | 58 | 3937 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/eval-datasets/eval-datasets.md` | 115 | 11462 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/eval-datasets/references/dataset-comparison.md` | 103 | 4836 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/eval-datasets/references/dataset-curation.md` | 102 | 4167 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/eval-datasets/references/dataset-organization.md` | 115 | 4777 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/eval-datasets/references/dataset-versioning.md` | 181 | 7490 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/eval-datasets/references/eval-lineage.md` | 127 | 4090 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/eval-datasets/references/eval-regression.md` | 121 | 7023 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/eval-datasets/references/eval-trending.md` | 95 | 4921 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/eval-datasets/references/generate-seed-dataset.md` | 189 | 8893 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/eval-datasets/references/trace-to-dataset.md` | 395 | 17416 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/insights/insights.md` | 28 | 4655 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/insights/references/tool-contract.md` | 74 | 3479 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/invocations-ws/invocations-ws.md` | 175 | 10649 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/invocations-ws/references/invocations-ws-protocol.md` | 114 | 7943 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/invoke/invoke.md` | 238 | 12721 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/invoke/references/file-operations.md` | 77 | 2883 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/invoke/references/invocations-protocol.md` | 67 | 3516 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/invoke/references/session-management.md` | 91 | 3660 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/observe/observe.md` | 125 | 15808 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/observe/references/analyze-results.md` | 135 | 6462 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/observe/references/cicd-monitoring.md` | 52 | 3701 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/observe/references/compare-iterate.md` | 52 | 3351 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/observe/references/continuous-eval.md` | 244 | 15492 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/observe/references/deploy-and-setup.md` | 88 | 5662 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/observe/references/evaluate-step.md` | 93 | 8745 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/observe/references/evaluation-suite-generation.md` | 113 | 12582 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/observe/references/optimize-deploy.md` | 32 | 1579 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/routine/references/azure-yaml.md` | 58 | 2661 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/routine/references/cli-crud.md` | 138 | 6149 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/routine/routine.md` | 133 | 8151 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/mcp-protocol.md` | 44 | 3326 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/test-endpoint.md` | 99 | 6592 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-a2a.md` | 63 | 2263 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-azure-ai-search.md` | 171 | 7147 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-browser-automation.md` | 88 | 3548 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-code-interpreter.md` | 94 | 3582 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-fabric-iq.md` | 103 | 4475 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-file-search.md` | 107 | 4176 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-mcp-agent-identity.md` | 142 | 8030 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-mcp-custom-oauth-azure-starter.md` | 71 | 4126 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-mcp-custom-oauth.md` | 150 | 8058 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-mcp-key-auth.md` | 105 | 4338 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-mcp-managed-oauth.md` | 109 | 6473 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-mcp-noauth.md` | 104 | 3947 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-mcp-user-entra-token.md` | 118 | 5275 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-openapi.md` | 154 | 6299 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-tool-search.md` | 121 | 6015 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-web-search.md` | 85 | 3186 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/tool-work-iq.md` | 148 | 7754 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/references/toolbox-azd.md` | 92 | 6291 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/scripts/get-catalog-inputs.ps1` | — | 13030 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/scripts/get-catalog-inputs.sh` | 253 | 13291 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/toolbox/toolbox.md` | 108 | 7942 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/trace/references/agent-tracing-setup.md` | 72 | 7249 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/trace/references/agent-tracing-verification.md` | 43 | 3493 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/trace/references/analyze-failures.md` | 109 | 4013 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/trace/references/analyze-latency.md` | 116 | 3880 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/trace/references/conversation-detail.md` | 98 | 3785 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/trace/references/eval-correlation.md` | 57 | 2555 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/trace/references/kql-templates.md` | 221 | 10839 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/trace/references/search-traces.md` | 163 | 6925 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/trace/trace.md` | 68 | 7434 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/troubleshoot/troubleshoot.md` | 138 | 10840 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/validate/references/default-rules.yaml` | 195 | 18540 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/validate/references/report-schema.json` | 119 | 3406 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/validate/references/report-template.md.tpl` | — | 2876 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/validate/references/rules-schema.json` | 105 | 2554 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/foundry-agent/validate/validate.md` | 79 | 7536 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/SKILL.md` | 146 | 7301 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/TEST_PROMPTS.md` | 78 | 3367 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/capacity/SKILL.md` | 146 | 7011 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/capacity/scripts/discover_and_rank.ps1` | — | 4677 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/capacity/scripts/discover_and_rank.sh` | 113 | 4641 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/capacity/scripts/query_capacity.ps1` | — | 3030 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/capacity/scripts/query_capacity.sh` | 75 | 2942 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/customize/EXAMPLES.md` | 90 | 4402 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/customize/SKILL.md` | 168 | 8988 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/customize/references/customize-guides.md` | 126 | 3487 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/customize/references/customize-workflow.md` | 410 | 13403 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/preset/EXAMPLES.md` | 68 | 2989 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/preset/SKILL.md` | 103 | 4960 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/preset/references/preset-workflow.md` | 694 | 22492 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/preset/references/workflow.md` | 174 | 5763 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/scripts/generate_deployment_url.ps1` | — | 2371 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/models/deploy-model/scripts/generate_deployment_url.sh` | 90 | 2687 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/project/connections.md` | 61 | 3203 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/project/create/create-foundry-project.md` | 157 | 8586 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/quota/quota.md` | 194 | 9189 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/quota/references/capacity-planning.md` | 130 | 8375 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/quota/references/error-resolution.md` | 145 | 5013 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/quota/references/optimization.md` | 168 | 7818 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/quota/references/ptu-guide.md` | 152 | 6332 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/quota/references/troubleshooting.md` | 211 | 7521 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/quota/references/workflows.md` | 176 | 7036 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/rbac/rbac.md` | 157 | 7269 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/references/agent-metadata-contract.md` | 147 | 8866 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/references/auth-best-practices.md` | 130 | 6669 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/references/standard-agent-setup.md` | 53 | 4290 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/resource/create/create-foundry-resource.md` | 152 | 6204 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/resource/create/references/patterns.md` | 136 | 4007 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/resource/create/references/troubleshooting.md` | 92 | 2470 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/resource/create/references/workflows.md` | 237 | 6859 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/resource/private-network/private-network.md` | 126 | 6448 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/resource/private-network/references/custom-template-adaptation.md` | 26 | 1630 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/resource/private-network/references/deploy.md` | 103 | 3759 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/resource/private-network/references/end-to-end-test.md` | 117 | 4197 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/resource/private-network/references/intake.md` | 188 | 6700 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/resource/private-network/references/post-deployment-validation.md` | 105 | 3739 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/resource/private-network/references/scaffold.md` | 30 | 1773 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/resource/private-network/references/template-index.md` | 19 | 1590 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/resource/private-network/references/vpn-dns-setup.bicep` | — | 4564 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/resource/private-network/references/vpn-dns-setup.md` | 161 | 6531 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/scripts/check-and-setup-dependencies.ps1` | — | 1297 | NOT-REVIEWED |
| مستندات | `docs/skills/azure/skills/microsoft-foundry/scripts/check-and-setup-dependencies.sh` | 27 | 911 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/LICENSE` | 202 | 11358 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/UPSTREAM.md` | 10 | 700 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/activation-rule.mjs` | 43 | 2407 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/cavecrew/README.md` | 67 | 2873 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/cavecrew/SKILL.md` | 85 | 4443 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-commit/README.md` | 44 | 1226 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-commit/SKILL.md` | 63 | 2371 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-compress/SECURITY.md` | 55 | 5505 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-compress/SKILL.md` | 114 | 5767 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-compress/scripts/__init__.py` | 9 | 224 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-compress/scripts/__main__.py` | 3 | 30 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-compress/scripts/benchmark.py` | 80 | 2491 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-compress/scripts/cli.py` | 94 | 2965 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-compress/scripts/detect.py` | 192 | 7475 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-compress/scripts/validate.py` | 563 | 23170 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-discover/SKILL.md` | 115 | 5276 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-evidence-review/SKILL.md` | 142 | 3734 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-explore/SKILL.md` | 45 | 2017 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-explore/package.json` | 12 | 354 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-explore/tests/skill-file.test.mjs` | 51 | 2583 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-help/README.md` | 39 | 1085 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-help/SKILL.md` | 62 | 2771 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-learn/README.md` | 38 | 1829 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-learn/SKILL.md` | 176 | 11515 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-learn/package.json` | 12 | 530 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-learn/tests/index.js` | 1 | 32 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-learn/tests/skill-file.test.mjs` | 54 | 2847 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-manage/SKILL.md` | 112 | 3916 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-optimize/SKILL.md` | 111 | 4723 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-review/README.md` | 33 | 1210 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-review/SKILL.md` | 53 | 2567 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-stats/README.md` | 48 | 2754 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman-stats/SKILL.md` | 17 | 2088 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman/README.md` | 68 | 3030 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/caveman/SKILL.md` | 89 | 4678 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/compile.mjs` | 298 | 16770 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/engine-mcp-tools.json` | 10 | 168 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/generated/aider/pack.json` | 163 | 9925 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/generated/claude/pack.json` | 163 | 9898 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/generated/codex/pack.json` | 163 | 9920 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/generated/gemini/pack.json` | 163 | 9892 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/generated/hermes/pack.json` | 163 | 9894 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/generated/opencode/pack.json` | 163 | 9918 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/investigate-first/SKILL.md` | 16 | 688 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/investigate-first/agents/openai.yaml` | 4 | 202 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/lean-build/SKILL.md` | 18 | 1090 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/lean-build/agents/openai.yaml` | 4 | 190 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/megacave/README.md` | 11 | 809 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/megacave/SKILL.md` | 65 | 2858 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/migration/SKILL.md` | 17 | 784 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/migration/agents/openai.yaml` | 4 | 203 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/native/native-core.md` | 16 | 1667 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/registry.json` | 283 | 7030 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/safe-refactor/SKILL.md` | 16 | 705 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/safe-refactor/agents/openai.yaml` | 4 | 201 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/surgical-patch/SKILL.md` | 16 | 664 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/surgical-patch/agents/openai.yaml` | 4 | 194 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/ultracave/README.md` | 13 | 885 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/ultracave/SKILL.md` | 63 | 2513 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/verbs-gate.mjs` | 213 | 10322 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/verify-and-stop/SKILL.md` | 16 | 704 | NOT-REVIEWED |
| مستندات | `docs/skills/caveman/skills/verify-and-stop/agents/openai.yaml` | 4 | 197 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/LICENSE` | 202 | 11358 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/UPSTREAM.md` | 10 | 884 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/commit-commands/LICENSE` | 202 | 11358 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/commit-commands/README.md` | 225 | 5908 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/commit-commands/commands/clean_gone.md` | 53 | 1865 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/commit-commands/commands/commit-push-pr.md` | 20 | 796 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/commit-commands/commands/commit.md` | 17 | 624 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/LICENSE` | 202 | 11358 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/README.md` | 32 | 1547 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-app/SKILL.md` | 392 | 19391 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-app/references/abuse-protection.md` | 61 | 2442 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-app/references/apps-sdk-messages.md` | 227 | 8772 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-app/references/directory-checklist.md` | 18 | 1552 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-app/references/iframe-sandbox.md` | 164 | 5188 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-app/references/payload-budgeting.md` | 54 | 2175 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-app/references/widget-templates.md` | 249 | 8924 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-server/SKILL.md` | 221 | 12084 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-server/references/auth.md` | 108 | 5745 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-server/references/deploy-cloudflare-workers.md` | 106 | 3639 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-server/references/elicitation.md` | 129 | 4728 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-server/references/remote-http-scaffold.md` | 211 | 7054 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-server/references/resources-and-prompts.md` | 122 | 4090 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-server/references/server-capabilities.md` | 164 | 4673 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-server/references/tool-design.md` | 189 | 7054 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcp-server/references/versions.md` | 25 | 1108 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcpb/SKILL.md` | 199 | 7867 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcpb/references/local-security.md` | 149 | 5384 | NOT-REVIEWED |
| مستندات | `docs/skills/claude-official/plugins/mcp-server-dev/skills/build-mcpb/references/manifest-schema.md` | 156 | 5359 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/LICENSE` | 21 | 1070 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/UPSTREAM.md` | 35 | 1856 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/animate/RECIPES.md` | 324 | 8060 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/animate/SKILL.md` | 209 | 12122 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/animation-performance/SKILL.md` | 222 | 14002 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/animation-vocabulary/SKILL.md` | 179 | 13363 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/apple-design/SKILL.md` | 287 | 22852 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/ask-emil/SKILL.md` | 74 | 5256 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/ask-sonner/API.md` | 64 | 4663 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/ask-sonner/SKILL.md` | 88 | 7326 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/break-ui/CATALOG.md` | 135 | 8215 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/break-ui/SKILL.md` | 177 | 14660 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/choreograph/RECIPES.md` | 287 | 10079 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/choreograph/SKILL.md` | 170 | 15666 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/emil-design-eng/SKILL.md` | 684 | 28257 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/find-animation-opportunities/SKILL.md` | 139 | 9884 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/fix-layout-shift/CATALOG.md` | 191 | 14865 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/fix-layout-shift/SKILL.md` | 143 | 11957 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/fix-layout-shift/scripts/shifts.cjs` | 275 | 13029 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/gestures/SKILL.md` | 113 | 9469 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/improve-animations/AUDIT.md` | 116 | 8062 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/improve-animations/PLAN-TEMPLATE.md` | 72 | 2915 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/improve-animations/SKILL.md` | 113 | 8666 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/learn-taste/SKILL.md` | 157 | 9251 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/mobile-native/SKILL.md` | 314 | 16904 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/pick-ui-library/SKILL.md` | 86 | 4726 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/prototype/PICKER.md` | 201 | 7705 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/prototype/SKILL.md` | 100 | 8095 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/remove-animations/SKILL.md` | 166 | 11555 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/review-animations/SKILL.md` | 113 | 8309 | NOT-REVIEWED |
| مستندات | `docs/skills/emil/skills/review-animations/STANDARDS.md` | 188 | 10347 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/LICENSE` | 21 | 1070 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/UPSTREAM.md` | 10 | 705 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/README.md` | 53 | 5878 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/apply-design-patterns/SKILL.md` | 37 | 3570 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/apply-design-patterns/agents/openai.yaml` | 3 | 106 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/apply-design-patterns/references/pattern-notes.md` | 26 | 3287 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/assign-object-responsibilities/SKILL.md` | 46 | 5232 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/assign-object-responsibilities/agents/openai.yaml` | 3 | 104 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/assign-object-responsibilities/references/responsibility-notes.md` | 29 | 2073 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/build-ubiquitous-language/SKILL.md` | 40 | 4289 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/build-ubiquitous-language/agents/openai.yaml` | 3 | 111 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/build-ubiquitous-language/references/glossary-template.md` | 37 | 1070 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/choose-control-style/SKILL.md` | 38 | 5281 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/choose-control-style/agents/openai.yaml` | 3 | 96 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/define-shared-roles/SKILL.md` | 34 | 4470 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/define-shared-roles/agents/openai.yaml` | 3 | 103 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/describe-object-collaborations/SKILL.md` | 43 | 4953 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/describe-object-collaborations/agents/openai.yaml` | 3 | 106 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/describe-object-collaborations/references/forms.md` | 25 | 1691 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/design-aggregates/SKILL.md` | 41 | 5008 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/design-aggregates/agents/openai.yaml` | 3 | 106 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/design-aggregates/references/aggregate-checklist.md` | 43 | 1645 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/design-object-connections/SKILL.md` | 31 | 4435 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/design-object-connections/agents/openai.yaml` | 3 | 112 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/design-reliable-collaborations/SKILL.md` | 29 | 4836 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/design-reliable-collaborations/agents/openai.yaml` | 3 | 107 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/design-reliable-collaborations/references/failure-handling.md` | 41 | 3102 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/design-variation-points/SKILL.md` | 44 | 5042 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/design-variation-points/agents/openai.yaml` | 3 | 103 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/design-variation-points/references/hot-spot-card.md` | 40 | 1637 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/discover-object-roles/SKILL.md` | 37 | 4650 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/discover-object-roles/agents/openai.yaml` | 3 | 106 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/distill-core-domain/SKILL.md` | 39 | 5169 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/distill-core-domain/agents/openai.yaml` | 3 | 108 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/distill-core-domain/references/vision-and-core-document.md` | 64 | 2219 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/domain-driven-design/SKILL.md` | 59 | 5772 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/domain-driven-design/agents/openai.yaml` | 3 | 102 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/domain-driven-design/references/strategic-assessment.md` | 22 | 1470 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/evolve-large-scale-structure/SKILL.md` | 42 | 5758 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/evolve-large-scale-structure/agents/openai.yaml` | 3 | 115 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/evolve-large-scale-structure/references/structure-options.md` | 56 | 2379 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/frame-design-problem/SKILL.md` | 38 | 4447 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/frame-design-problem/agents/openai.yaml` | 3 | 117 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/make-implicit-concepts-explicit/SKILL.md` | 52 | 4892 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/make-implicit-concepts-explicit/agents/openai.yaml` | 3 | 116 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/make-implicit-concepts-explicit/references/specification-notes.md` | 51 | 1821 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/map-bounded-contexts/SKILL.md` | 45 | 5185 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/map-bounded-contexts/agents/openai.yaml` | 3 | 108 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/map-bounded-contexts/references/context-relationships.md` | 54 | 1866 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/model-domain-building-blocks/SKILL.md` | 44 | 5169 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/model-domain-building-blocks/agents/openai.yaml` | 3 | 112 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/name-design-objects/SKILL.md` | 33 | 3457 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/name-design-objects/agents/openai.yaml` | 3 | 104 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/place-objects-in-layers/SKILL.md` | 33 | 4057 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/place-objects-in-layers/agents/openai.yaml` | 3 | 113 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/refactor-toward-deeper-insight/SKILL.md` | 50 | 4434 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/refactor-toward-deeper-insight/agents/openai.yaml` | 3 | 111 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/responsibility-driven-design/SKILL.md` | 71 | 6729 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/responsibility-driven-design/agents/openai.yaml` | 3 | 123 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/responsibility-driven-design/references/design-cards.md` | 29 | 1743 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/responsibility-driven-design/references/role-stereotypes.md` | 19 | 2430 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/review-object-design/SKILL.md` | 52 | 4725 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/review-object-design/agents/openai.yaml` | 3 | 98 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/shape-supple-design/SKILL.md` | 41 | 5285 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/shape-supple-design/agents/openai.yaml` | 3 | 104 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/shape-supple-design/references/supple-checks.md` | 38 | 1900 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/solve-revealing-design-problems/SKILL.md` | 41 | 4532 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/solve-revealing-design-problems/agents/openai.yaml` | 3 | 112 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/trace-object-collaborations/SKILL.md` | 45 | 4835 | NOT-REVIEWED |
| مستندات | `docs/skills/engineering-patterns/skills/trace-object-collaborations/agents/openai.yaml` | 3 | 108 | NOT-REVIEWED |
| مستندات | `docs/skills/flame/NOT-INSTALLED.md` | 32 | 2661 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/LICENSE` | 21 | 1056 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/UPSTREAM.md` | 10 | 1088 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/common-ground.md` | 360 | 15506 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/common-ground.yaml` | 34 | 1076 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/discovery/approve.md` | 172 | 8325 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/discovery/approve.yaml` | 30 | 938 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/discovery/create.md` | 123 | 6211 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/discovery/create.yaml` | 22 | 663 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/intake.md` | 276 | 35611 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/intake.yaml` | 20 | 627 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/spec/complete.md` | 124 | 14601 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/spec/complete.yaml` | 40 | 901 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/spec/create.md` | 148 | 18452 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/spec/create.yaml` | 29 | 777 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/spec/current.md` | 80 | 6031 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/spec/current.yaml` | 20 | 615 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/spec/diff.md` | 83 | 4731 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/spec/diff.yaml` | 19 | 559 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/spec/review.md` | 188 | 18325 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/spec/review.yaml` | 20 | 568 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/spec/status.md` | 38 | 2569 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/spec/status.yaml` | 16 | 332 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/spec/triage.md` | 140 | 11118 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/spec/triage.yaml` | 31 | 902 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/ticket/complete.md` | 95 | 6225 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/ticket/complete.yaml` | 19 | 498 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/ticket/execute.md` | 113 | 11314 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/ticket/execute.yaml` | 19 | 517 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/commands/workflow-manifest.yaml` | 91 | 3539 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/adapters/code-host-github.md` | 52 | 3663 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/adapters/github-issues.md` | 45 | 3982 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/adapters/github-projects.md` | 61 | 3203 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/adapters/jira.md` | 49 | 5116 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/adapters/linear.md` | 52 | 4607 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/adapters/operations.md` | 141 | 12805 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/adapters/text.md` | 86 | 8419 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/common-ground/assumption-classification.md` | 179 | 5860 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/common-ground/file-management.md` | 213 | 5582 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/common-ground/reasoning-graph.md` | 350 | 8426 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/access-control.md` | 66 | 6905 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/checklist.md` | 90 | 6946 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/findings.md` | 118 | 13108 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/goal-prompt.md` | 95 | 12409 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/grading.md` | 53 | 3249 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/judgment/j01.md` | 24 | 681 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/judgment/j02.md` | 24 | 726 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/judgment/j03.md` | 24 | 758 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/judgment/j04.md` | 24 | 614 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/judgment/j05.md` | 24 | 742 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/judgment/j06.md` | 24 | 757 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/judgment/j07.md` | 24 | 687 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/judgment/j08.md` | 24 | 736 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/judgment/j09.md` | 24 | 670 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/judgment/j10.md` | 24 | 673 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/judgment/j11.md` | 24 | 573 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/judgment/j12.md` | 24 | 733 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/judgment/j13.md` | 24 | 763 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/judgment/j14.md` | 24 | 688 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/judgment/j15.md` | 24 | 649 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/observations.md` | 121 | 9402 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/adjudicate.md` | 133 | 14637 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/create-onboarding.md` | 89 | 4605 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/create-system-description.md` | 133 | 11242 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/document-analytics.md` | 142 | 8608 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/document-api.md` | 215 | 15254 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/document-authorization.md` | 277 | 19060 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/document-codebase.md` | 94 | 8670 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/document-config.md` | 194 | 13111 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/document-data-model.md` | 146 | 8756 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/document-features.md` | 165 | 11158 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/document-file-tree.md` | 134 | 7875 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/document-glossary.md` | 98 | 5712 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/document-integrations.md` | 137 | 8565 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/document-security.md` | 205 | 15372 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/document-user-flow.md` | 132 | 8368 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/document-user-model.md` | 192 | 13621 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/existing-docs.md` | 63 | 3353 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/tech-debt.md` | 123 | 6426 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/testing-authorization.md` | 167 | 14739 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/testing-features.md` | 99 | 7322 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/testing-owasp.md` | 236 | 21401 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/testing-setup.md` | 149 | 11818 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/procedures/testing-user-flows.md` | 124 | 9854 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/rules.md` | 224 | 24447 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/intake/severity.md` | 112 | 14404 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/c01.md` | 24 | 865 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/c02.md` | 24 | 756 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/c03.md` | 24 | 793 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/c04.md` | 24 | 755 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/c05.md` | 24 | 679 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/c06.md` | 24 | 693 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/c07.md` | 24 | 756 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/c08.md` | 24 | 596 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/c09.md` | 24 | 538 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/c10.md` | 24 | 710 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/c11.md` | 24 | 681 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/c12.md` | 24 | 772 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/d01.md` | 24 | 709 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/d02.md` | 24 | 675 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/d03.md` | 24 | 632 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/d04.md` | 24 | 675 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/anchors/d05.md` | 24 | 696 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/doc-writer.md` | 45 | 2857 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/judgment.md` | 66 | 3580 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/rollup.md` | 59 | 4841 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/review/verifier.md` | 128 | 12078 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/specs/assumptions.md` | 141 | 13158 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/specs/launch.md` | 209 | 19032 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/specs/layout.md` | 124 | 8279 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/specs/templates/goal-prompt.md` | 76 | 9079 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/specs/templates/implementation-plan.md` | 96 | 5429 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/specs/templates/overview.md` | 102 | 3853 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/references/specs/unattended.md` | 88 | 8544 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/angular-architect/SKILL.md` | 157 | 6346 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/angular-architect/references/components.md` | 288 | 6337 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/angular-architect/references/ngrx.md` | 399 | 9546 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/angular-architect/references/routing.md` | 358 | 8731 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/angular-architect/references/rxjs.md` | 316 | 8300 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/angular-architect/references/testing.md` | 410 | 12197 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/api-designer/SKILL.md` | 222 | 8008 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/api-designer/references/error-handling.md` | 541 | 11592 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/api-designer/references/openapi.md` | 824 | 16380 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/api-designer/references/pagination.md` | 494 | 9632 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/api-designer/references/rest-patterns.md` | 335 | 7516 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/api-designer/references/versioning.md` | 391 | 7945 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/architecture-designer/SKILL.md` | 125 | 5123 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/architecture-designer/references/adr-template.md` | 116 | 2752 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/architecture-designer/references/architecture-patterns.md` | 111 | 4605 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/architecture-designer/references/database-selection.md` | 102 | 2569 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/architecture-designer/references/nfr-checklist.md` | 112 | 3046 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/architecture-designer/references/system-design.md` | 100 | 3009 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/atlassian-mcp/SKILL.md` | 135 | 5904 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/atlassian-mcp/references/authentication-patterns.md` | 520 | 13426 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/atlassian-mcp/references/common-workflows.md` | 660 | 18860 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/atlassian-mcp/references/confluence-operations.md` | 528 | 12714 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/atlassian-mcp/references/jira-queries.md` | 516 | 12577 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/atlassian-mcp/references/mcp-server-setup.md` | 352 | 13500 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/chaos-engineer/SKILL.md` | 196 | 7844 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/chaos-engineer/references/chaos-tools.md` | 511 | 14245 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/chaos-engineer/references/experiment-design.md` | 229 | 7031 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/chaos-engineer/references/game-days.md` | 434 | 12355 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/chaos-engineer/references/infrastructure-chaos.md` | 348 | 10063 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/chaos-engineer/references/kubernetes-chaos.md` | 432 | 10787 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cli-developer/SKILL.md` | 118 | 4790 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cli-developer/references/design-patterns.md` | 221 | 5249 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cli-developer/references/go-cli.md` | 540 | 10971 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cli-developer/references/node-cli.md` | 383 | 8429 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cli-developer/references/python-cli.md` | 422 | 10437 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cli-developer/references/ux-patterns.md` | 448 | 10115 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cloud-architect/SKILL.md` | 221 | 7556 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cloud-architect/references/aws.md` | 394 | 11309 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cloud-architect/references/azure.md` | 562 | 14468 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cloud-architect/references/cost.md` | 582 | 14289 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cloud-architect/references/gcp.md` | 633 | 17222 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cloud-architect/references/multi-cloud.md` | 483 | 11331 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-documenter/SKILL.md` | 156 | 5808 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-documenter/references/api-docs-fastapi-django.md` | 166 | 4148 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-documenter/references/api-docs-nestjs-express.md` | 220 | 4950 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-documenter/references/coverage-reports.md` | 125 | 3032 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-documenter/references/documentation-systems.md` | 337 | 6178 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-documenter/references/interactive-api-docs.md` | 531 | 10251 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-documenter/references/python-docstrings.md` | 121 | 2964 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-documenter/references/typescript-jsdoc.md` | 145 | 3110 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-documenter/references/user-guides-tutorials.md` | 530 | 11034 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-reviewer/SKILL.md` | 126 | 5570 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-reviewer/references/common-issues.md` | 142 | 2999 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-reviewer/references/feedback-examples.md` | 144 | 3458 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-reviewer/references/receiving-feedback.md` | 238 | 6680 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-reviewer/references/report-template.md` | 109 | 3075 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-reviewer/references/review-checklist.md` | 88 | 2485 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/code-reviewer/references/spec-compliance-review.md` | 258 | 9009 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cpp-pro/SKILL.md` | 123 | 4875 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cpp-pro/references/build-tooling.md` | 440 | 9758 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cpp-pro/references/concurrency.md` | 437 | 10918 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cpp-pro/references/memory-performance.md` | 397 | 9104 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cpp-pro/references/modern-cpp.md` | 304 | 6565 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/cpp-pro/references/templates.md` | 357 | 7908 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/csharp-developer/SKILL.md` | 132 | 5442 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/csharp-developer/references/aspnet-core.md` | 425 | 13068 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/csharp-developer/references/blazor.md` | 553 | 12940 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/csharp-developer/references/entity-framework.md` | 435 | 12577 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/csharp-developer/references/modern-csharp.md` | 314 | 8054 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/csharp-developer/references/performance.md` | 498 | 12454 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/database-optimizer/SKILL.md` | 152 | 6232 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/database-optimizer/references/index-strategies.md` | 331 | 8131 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/database-optimizer/references/monitoring-analysis.md` | 501 | 14596 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/database-optimizer/references/mysql-tuning.md` | 452 | 11021 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/database-optimizer/references/postgresql-tuning.md` | 413 | 10284 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/database-optimizer/references/query-optimization.md` | 251 | 5793 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/debugging-wizard/SKILL.md` | 110 | 3917 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/debugging-wizard/references/common-patterns.md` | 132 | 3103 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/debugging-wizard/references/debugging-tools.md` | 140 | 2833 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/debugging-wizard/references/quick-fixes.md` | 177 | 3529 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/debugging-wizard/references/strategies.md` | 142 | 2958 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/debugging-wizard/references/systematic-debugging.md` | 367 | 13818 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/devops-engineer/SKILL.md` | 151 | 6680 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/devops-engineer/references/deployment-strategies.md` | 241 | 4910 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/devops-engineer/references/docker-patterns.md` | 113 | 2733 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/devops-engineer/references/github-actions.md` | 139 | 3157 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/devops-engineer/references/gitlab-ci.md` | 192 | 8524 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/devops-engineer/references/incident-response.md` | 331 | 8632 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/devops-engineer/references/kubernetes.md` | 154 | 3039 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/devops-engineer/references/platform-engineering.md` | 417 | 8914 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/devops-engineer/references/release-automation.md` | 533 | 11530 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/devops-engineer/references/terraform-iac.md` | 141 | 3169 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/django-expert/SKILL.md` | 168 | 6459 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/django-expert/references/authentication.md` | 148 | 4197 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/django-expert/references/drf-serializers.md` | 148 | 4132 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/django-expert/references/models-orm.md` | 151 | 3886 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/django-expert/references/testing-django.md` | 204 | 5553 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/django-expert/references/viewsets-views.md` | 153 | 4306 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/django-storages-s3/SKILL.md` | 138 | 7719 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/django-storages-s3/references/configuration.md` | 181 | 6555 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/django-storages-s3/references/custom-backends.md` | 156 | 5310 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/django-storages-s3/references/presigned-urls.md` | 104 | 3859 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/django-storages-s3/references/testing-storages.md` | 108 | 4088 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/dotnet-core-expert/SKILL.md` | 150 | 6124 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/dotnet-core-expert/references/authentication.md` | 546 | 14968 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/dotnet-core-expert/references/clean-architecture.md` | 457 | 12370 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/dotnet-core-expert/references/cloud-native.md` | 548 | 13998 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/dotnet-core-expert/references/entity-framework.md` | 466 | 13232 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/dotnet-core-expert/references/minimal-apis.md` | 369 | 11445 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/embedded-systems/SKILL.md` | 176 | 6664 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/embedded-systems/references/communication-protocols.md` | 411 | 11767 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/embedded-systems/references/memory-optimization.md` | 467 | 10910 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/embedded-systems/references/microcontroller-programming.md` | 394 | 9683 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/embedded-systems/references/power-optimization.md` | 441 | 10862 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/embedded-systems/references/rtos-patterns.md` | 313 | 8117 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fastapi-expert/SKILL.md` | 193 | 7331 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fastapi-expert/references/async-sqlalchemy.md` | 146 | 4081 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fastapi-expert/references/authentication.md` | 159 | 4404 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fastapi-expert/references/endpoints-routing.md` | 142 | 4098 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fastapi-expert/references/migration-from-django.md` | 1001 | 27819 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fastapi-expert/references/pydantic-v2.md` | 135 | 3351 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fastapi-expert/references/testing-async.md` | 159 | 4627 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/feature-forge/SKILL.md` | 103 | 4465 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/feature-forge/references/acceptance-criteria.md` | 104 | 2984 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/feature-forge/references/ears-syntax.md` | 99 | 2699 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/feature-forge/references/interview-questions.md` | 150 | 5492 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/feature-forge/references/pre-discovery-subagents.md` | 54 | 2084 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/feature-forge/references/specification-template.md` | 103 | 2592 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fine-tuning-expert/SKILL.md` | 168 | 6837 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fine-tuning-expert/references/dataset-preparation.md` | 540 | 16450 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fine-tuning-expert/references/deployment-optimization.md` | 673 | 17135 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fine-tuning-expert/references/evaluation-metrics.md` | 597 | 18041 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fine-tuning-expert/references/hyperparameter-tuning.md` | 565 | 16611 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fine-tuning-expert/references/lora-peft.md` | 347 | 11182 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/firebase-expert/SKILL.md` | 126 | 9129 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/firebase-expert/references/authentication.md` | 259 | 10964 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/firebase-expert/references/cloud-functions.md` | 273 | 11723 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/firebase-expert/references/emulators-testing.md` | 241 | 9094 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/firebase-expert/references/firestore.md` | 289 | 11506 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/firebase-expert/references/hosting-deployment.md` | 171 | 7419 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/firebase-expert/references/security-rules.md` | 283 | 11606 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/firebase-expert/references/storage-app-check.md` | 163 | 7609 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/flask-expert/SKILL.md` | 154 | 12053 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/flask-expert/references/app-structure.md` | 365 | 16284 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/flask-expert/references/authentication.md` | 450 | 17758 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/flask-expert/references/database.md` | 428 | 20829 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/flask-expert/references/deployment.md` | 463 | 19988 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/flask-expert/references/rest-apis.md` | 347 | 17579 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/flask-expert/references/templates-forms.md` | 282 | 12187 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/flask-expert/references/testing.md` | 301 | 13448 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/flutter-expert/SKILL.md` | 145 | 6041 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/flutter-expert/references/bloc-state.md` | 259 | 4836 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/flutter-expert/references/gorouter-navigation.md` | 119 | 2615 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/flutter-expert/references/performance.md` | 105 | 2453 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/flutter-expert/references/project-structure.md` | 118 | 2775 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/flutter-expert/references/riverpod-state.md` | 130 | 3102 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/flutter-expert/references/widget-patterns.md` | 123 | 2570 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fullstack-guardian/SKILL.md` | 110 | 5998 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fullstack-guardian/references/api-design-standards.md` | 307 | 7804 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fullstack-guardian/references/architecture-decisions.md` | 350 | 11854 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fullstack-guardian/references/backend-patterns.md` | 237 | 6057 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fullstack-guardian/references/common-patterns.md` | 134 | 3212 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fullstack-guardian/references/deliverables-checklist.md` | 354 | 8812 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fullstack-guardian/references/design-template.md` | 91 | 2132 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fullstack-guardian/references/error-handling.md` | 135 | 3397 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fullstack-guardian/references/frontend-patterns.md` | 340 | 8805 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fullstack-guardian/references/integration-patterns.md` | 333 | 8254 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/fullstack-guardian/references/security-checklist.md` | 106 | 2533 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/game-developer/SKILL.md` | 169 | 6151 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/game-developer/references/ecs-patterns.md` | 517 | 10982 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/game-developer/references/multiplayer-networking.md` | 575 | 16256 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/game-developer/references/performance-optimization.md` | 426 | 10478 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/game-developer/references/unity-patterns.md` | 273 | 6730 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/game-developer/references/unreal-cpp.md` | 352 | 8779 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/golang-pro/SKILL.md` | 127 | 5364 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/golang-pro/references/concurrency.md` | 361 | 7368 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/golang-pro/references/generics.md` | 423 | 8429 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/golang-pro/references/interfaces.md` | 432 | 8355 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/golang-pro/references/project-structure.md` | 477 | 10430 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/golang-pro/references/testing.md` | 444 | 9228 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/graphql-architect/SKILL.md` | 154 | 5485 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/graphql-architect/references/federation.md` | 418 | 9233 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/graphql-architect/references/migration-from-rest.md` | 1141 | 25012 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/graphql-architect/references/resolvers.md` | 425 | 10239 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/graphql-architect/references/schema-design.md` | 393 | 6531 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/graphql-architect/references/security.md` | 569 | 13199 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/graphql-architect/references/subscriptions.md` | 510 | 12154 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/java-architect/SKILL.md` | 140 | 6128 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/java-architect/references/jpa-optimization.md` | 393 | 10853 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/java-architect/references/reactive-webflux.md` | 356 | 9410 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/java-architect/references/spring-boot-setup.md` | 269 | 7798 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/java-architect/references/spring-security.md` | 445 | 15177 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/java-architect/references/testing-patterns.md` | 500 | 14838 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/javascript-pro/SKILL.md` | 140 | 5266 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/javascript-pro/references/async-patterns.md` | 334 | 8012 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/javascript-pro/references/browser-apis.md` | 398 | 9516 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/javascript-pro/references/modern-syntax.md` | 274 | 6215 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/javascript-pro/references/modules.md` | 357 | 7679 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/javascript-pro/references/node-essentials.md` | 471 | 11230 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kotlin-specialist/SKILL.md` | 155 | 6369 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kotlin-specialist/references/android-compose.md` | 419 | 9758 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kotlin-specialist/references/coroutines-flow.md` | 276 | 6695 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kotlin-specialist/references/dsl-idioms.md` | 422 | 9794 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kotlin-specialist/references/ktor-server.md` | 426 | 11491 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kotlin-specialist/references/multiplatform-kmp.md` | 385 | 8958 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kubernetes-specialist/SKILL.md` | 249 | 8563 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kubernetes-specialist/references/configuration.md` | 446 | 8814 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kubernetes-specialist/references/cost-optimization.md` | 458 | 9874 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kubernetes-specialist/references/custom-operators.md` | 563 | 15917 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kubernetes-specialist/references/gitops.md` | 530 | 11081 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kubernetes-specialist/references/helm-charts.md` | 918 | 20445 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kubernetes-specialist/references/multi-cluster.md` | 509 | 11364 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kubernetes-specialist/references/networking.md` | 447 | 8049 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kubernetes-specialist/references/service-mesh.md` | 483 | 10929 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kubernetes-specialist/references/storage.md` | 535 | 9723 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kubernetes-specialist/references/troubleshooting.md` | 420 | 11600 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/kubernetes-specialist/references/workloads.md` | 377 | 8716 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/laravel-specialist/SKILL.md` | 297 | 9136 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/laravel-specialist/references/eloquent.md` | 362 | 7785 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/laravel-specialist/references/livewire.md` | 525 | 12381 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/laravel-specialist/references/queues.md` | 420 | 9232 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/laravel-specialist/references/routing.md` | 366 | 8743 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/laravel-specialist/references/testing.md` | 522 | 12336 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/legacy-modernizer/SKILL.md` | 142 | 6320 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/legacy-modernizer/references/legacy-testing.md` | 381 | 11490 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/legacy-modernizer/references/migration-strategies.md` | 423 | 11802 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/legacy-modernizer/references/refactoring-patterns.md` | 395 | 12202 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/legacy-modernizer/references/strangler-fig-pattern.md` | 281 | 8433 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/legacy-modernizer/references/system-assessment.md` | 487 | 15140 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/mcp-developer/SKILL.md` | 150 | 6090 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/mcp-developer/references/protocol.md` | 244 | 5055 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/mcp-developer/references/python-sdk.md` | 367 | 9832 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/mcp-developer/references/resources.md` | 554 | 12214 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/mcp-developer/references/tools.md` | 480 | 10417 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/mcp-developer/references/typescript-sdk.md` | 350 | 8009 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/microservices-architect/SKILL.md` | 169 | 7074 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/microservices-architect/references/communication.md` | 499 | 10101 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/microservices-architect/references/data.md` | 721 | 15710 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/microservices-architect/references/decomposition.md` | 344 | 8273 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/microservices-architect/references/observability.md` | 805 | 17589 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/microservices-architect/references/patterns.md` | 603 | 14143 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/ml-pipeline/SKILL.md` | 163 | 7428 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/ml-pipeline/references/experiment-tracking.md` | 833 | 21928 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/ml-pipeline/references/feature-engineering.md` | 631 | 17790 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/ml-pipeline/references/model-validation.md` | 978 | 30504 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/ml-pipeline/references/pipeline-orchestration.md` | 907 | 23595 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/ml-pipeline/references/training-pipelines.md` | 782 | 22504 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/monitoring-expert/SKILL.md` | 181 | 6352 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/monitoring-expert/references/alerting-rules.md` | 141 | 3459 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/monitoring-expert/references/application-profiling.md` | 331 | 6369 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/monitoring-expert/references/capacity-planning.md` | 344 | 8269 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/monitoring-expert/references/dashboards.md` | 126 | 3812 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/monitoring-expert/references/opentelemetry.md` | 123 | 3345 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/monitoring-expert/references/performance-testing.md` | 269 | 5911 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/monitoring-expert/references/prometheus-metrics.md` | 136 | 3108 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/monitoring-expert/references/structured-logging.md` | 142 | 2852 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nestjs-expert/SKILL.md` | 214 | 8073 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nestjs-expert/references/authentication.md` | 166 | 4021 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nestjs-expert/references/controllers-routing.md` | 111 | 3094 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nestjs-expert/references/dtos-validation.md` | 153 | 3628 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nestjs-expert/references/migration-from-express.md` | 1237 | 31051 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nestjs-expert/references/services-di.md` | 140 | 3382 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nestjs-expert/references/testing-patterns.md` | 186 | 4717 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nextjs-developer/SKILL.md` | 152 | 6030 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nextjs-developer/references/app-router.md` | 318 | 7148 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nextjs-developer/references/data-fetching.md` | 485 | 10604 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nextjs-developer/references/deployment.md` | 546 | 10717 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nextjs-developer/references/server-actions.md` | 474 | 10040 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nextjs-developer/references/server-components.md` | 386 | 8339 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nuxt-expert/SKILL.md` | 133 | 8792 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nuxt-expert/references/data-fetching.md` | 234 | 8894 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nuxt-expert/references/deployment.md` | 207 | 7481 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nuxt-expert/references/project-structure.md` | 304 | 11768 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nuxt-expert/references/rendering.md` | 220 | 9310 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nuxt-expert/references/security.md` | 235 | 9619 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nuxt-expert/references/server-routes.md` | 244 | 9597 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/nuxt-expert/references/testing.md` | 268 | 8250 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/pandas-pro/SKILL.md` | 189 | 6634 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/pandas-pro/references/aggregation-groupby.md` | 553 | 13528 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/pandas-pro/references/data-cleaning.md` | 500 | 13059 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/pandas-pro/references/dataframe-operations.md` | 415 | 9914 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/pandas-pro/references/merging-joining.md` | 596 | 13517 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/pandas-pro/references/performance-optimization.md` | 600 | 15290 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/php-pro/SKILL.md` | 214 | 6494 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/php-pro/references/async-patterns.md` | 412 | 9057 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/php-pro/references/laravel-patterns.md` | 377 | 8919 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/php-pro/references/modern-php-features.md` | 323 | 6403 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/php-pro/references/symfony-patterns.md` | 466 | 11358 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/php-pro/references/testing-quality.md` | 466 | 11491 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/playwright-expert/SKILL.md` | 177 | 6013 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/playwright-expert/references/api-mocking.md` | 140 | 3145 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/playwright-expert/references/configuration.md` | 155 | 3286 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/playwright-expert/references/debugging-flaky.md` | 150 | 3207 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/playwright-expert/references/page-object-model.md` | 152 | 3695 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/playwright-expert/references/selectors-locators.md` | 119 | 2798 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/playwright-recording-processor/SKILL.md` | 132 | 7511 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/playwright-recording-processor/references/assertion-patterns.md` | 128 | 4227 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/playwright-recording-processor/references/bug-repro-diagnostics.md` | 258 | 9586 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/playwright-recording-processor/references/trim-recording.md` | 267 | 10773 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/postgres-pro/SKILL.md` | 160 | 6231 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/postgres-pro/references/extensions.md` | 404 | 9590 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/postgres-pro/references/jsonb.md` | 321 | 8152 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/postgres-pro/references/maintenance.md` | 481 | 12114 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/postgres-pro/references/performance.md` | 265 | 7085 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/postgres-pro/references/replication.md` | 446 | 10035 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/prompt-engineer/SKILL.md` | 139 | 6267 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/prompt-engineer/references/context-management.md` | 198 | 7570 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/prompt-engineer/references/prompt-optimization.md` | 560 | 17619 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/prompt-engineer/references/prompt-patterns.md` | 506 | 16180 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/prompt-engineer/references/structured-outputs.md` | 720 | 19093 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/prompt-engineer/references/system-prompts.md` | 544 | 18970 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/python-pro/SKILL.md` | 185 | 6474 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/python-pro/references/async-patterns.md` | 364 | 9459 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/python-pro/references/packaging.md` | 460 | 9650 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/python-pro/references/standard-library.md` | 378 | 9063 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/python-pro/references/testing.md` | 404 | 9920 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/python-pro/references/type-system.md` | 290 | 6638 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rag-architect/SKILL.md` | 203 | 8049 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rag-architect/references/chunking-strategies.md` | 878 | 25102 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rag-architect/references/embedding-models.md` | 561 | 15342 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rag-architect/references/rag-evaluation.md` | 833 | 24288 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rag-architect/references/retrieval-optimization.md` | 797 | 22051 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rag-architect/references/vector-databases.md` | 589 | 14274 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rails-expert/SKILL.md` | 162 | 5895 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rails-expert/references/active-record.md` | 244 | 5512 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rails-expert/references/api-development.md` | 401 | 8952 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rails-expert/references/background-jobs.md` | 272 | 5442 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rails-expert/references/hotwire-turbo.md` | 228 | 5155 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rails-expert/references/rspec-testing.md` | 367 | 8564 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/react-expert/SKILL.md` | 157 | 5638 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/react-expert/references/hooks-patterns.md` | 162 | 3724 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/react-expert/references/migration-class-to-modern.md` | 1119 | 24024 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/react-expert/references/performance.md` | 168 | 4041 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/react-expert/references/react-19-features.md` | 174 | 3851 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/react-expert/references/server-components.md` | 143 | 3149 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/react-expert/references/state-management.md` | 171 | 4134 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/react-expert/references/testing-react.md` | 174 | 4036 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/react-native-expert/SKILL.md` | 193 | 6964 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/react-native-expert/references/expo-router.md` | 187 | 4078 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/react-native-expert/references/list-optimization.md` | 204 | 4434 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/react-native-expert/references/platform-handling.md` | 188 | 3881 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/react-native-expert/references/project-structure.md` | 171 | 4116 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/react-native-expert/references/storage-hooks.md` | 173 | 4370 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rust-engineer/SKILL.md` | 179 | 6502 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rust-engineer/references/async.md` | 458 | 10697 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rust-engineer/references/error-handling.md` | 334 | 8135 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rust-engineer/references/ownership.md` | 278 | 6080 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rust-engineer/references/testing.md` | 470 | 9800 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/rust-engineer/references/traits.md` | 413 | 7861 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/salesforce-developer/SKILL.md` | 210 | 7891 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/salesforce-developer/references/apex-development.md` | 786 | 23559 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/salesforce-developer/references/deployment-devops.md` | 860 | 21318 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/salesforce-developer/references/integration-patterns.md` | 948 | 27872 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/salesforce-developer/references/lightning-web-components.md` | 905 | 24090 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/salesforce-developer/references/soql-sosl.md` | 680 | 17018 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/secure-code-guardian/SKILL.md` | 196 | 7237 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/secure-code-guardian/references/authentication.md` | 136 | 3349 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/secure-code-guardian/references/input-validation.md` | 146 | 3372 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/secure-code-guardian/references/owasp-prevention.md` | 135 | 3335 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/secure-code-guardian/references/security-headers.md` | 133 | 3020 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/secure-code-guardian/references/xss-csrf.md` | 157 | 3213 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/security-reviewer/SKILL.md` | 108 | 5046 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/security-reviewer/references/infrastructure-security.md` | 270 | 6093 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/security-reviewer/references/penetration-testing.md` | 268 | 5980 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/security-reviewer/references/report-template.md` | 170 | 3752 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/security-reviewer/references/sast-tools.md` | 115 | 2502 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/security-reviewer/references/secret-scanning.md` | 129 | 3012 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/security-reviewer/references/vulnerability-patterns.md` | 152 | 3917 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/shopify-expert/SKILL.md` | 191 | 7472 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/shopify-expert/references/app-development.md` | 894 | 20299 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/shopify-expert/references/checkout-customization.md` | 874 | 22026 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/shopify-expert/references/liquid-templating.md` | 690 | 19454 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/shopify-expert/references/performance-optimization.md` | 722 | 18399 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/shopify-expert/references/storefront-api.md` | 936 | 19166 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spark-engineer/SKILL.md` | 156 | 7043 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spark-engineer/references/partitioning-caching.md` | 543 | 15070 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spark-engineer/references/performance-tuning.md` | 544 | 15875 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spark-engineer/references/rdd-operations.md` | 599 | 16382 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spark-engineer/references/spark-sql-dataframes.md` | 474 | 13842 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spark-engineer/references/streaming-patterns.md` | 802 | 21110 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spec-miner/SKILL.md` | 113 | 4763 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spec-miner/references/analysis-checklist.md` | 65 | 2040 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spec-miner/references/analysis-process.md` | 70 | 1280 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spec-miner/references/ears-format.md` | 86 | 1835 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spec-miner/references/specification-template.md` | 100 | 2475 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spring-boot-engineer/SKILL.md` | 203 | 7768 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spring-boot-engineer/references/cloud.md` | 498 | 12339 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spring-boot-engineer/references/data.md` | 381 | 11023 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spring-boot-engineer/references/security.md` | 459 | 15275 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spring-boot-engineer/references/testing.md` | 545 | 14985 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/spring-boot-engineer/references/web.md` | 295 | 8990 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/sql-pro/SKILL.md` | 134 | 5400 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/sql-pro/references/database-design.md` | 402 | 12540 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/sql-pro/references/dialect-differences.md` | 419 | 11951 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/sql-pro/references/optimization.md` | 384 | 10820 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/sql-pro/references/query-patterns.md` | 285 | 7439 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/sql-pro/references/window-functions.md` | 328 | 8860 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/sre-engineer/SKILL.md` | 186 | 6933 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/sre-engineer/references/automation-toil.md` | 492 | 14820 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/sre-engineer/references/error-budget-policy.md` | 334 | 9852 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/sre-engineer/references/incident-chaos.md` | 576 | 16791 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/sre-engineer/references/monitoring-alerting.md` | 424 | 11553 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/sre-engineer/references/slo-sli-management.md` | 238 | 6774 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/swift-expert/SKILL.md` | 171 | 6244 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/swift-expert/references/async-concurrency.md` | 360 | 8467 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/swift-expert/references/memory-performance.md` | 377 | 8256 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/swift-expert/references/protocol-oriented.md` | 354 | 7360 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/swift-expert/references/swiftui-patterns.md` | 291 | 6806 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/swift-expert/references/testing-patterns.md` | 399 | 9060 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/terraform-engineer/SKILL.md` | 188 | 7938 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/terraform-engineer/references/best-practices.md` | 586 | 13626 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/terraform-engineer/references/module-patterns.md` | 301 | 6142 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/terraform-engineer/references/providers.md` | 488 | 10848 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/terraform-engineer/references/state-management.md` | 389 | 9238 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/terraform-engineer/references/testing.md` | 479 | 11845 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/test-master/SKILL.md` | 99 | 5245 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/test-master/references/automation-frameworks.md` | 294 | 7414 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/test-master/references/e2e-testing.md` | 163 | 4956 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/test-master/references/integration-testing.md` | 120 | 2748 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/test-master/references/performance-testing.md` | 118 | 2627 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/test-master/references/qa-methodology.md` | 247 | 6375 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/test-master/references/security-testing.md` | 127 | 3368 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/test-master/references/tdd-iron-laws.md` | 174 | 4366 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/test-master/references/test-reports.md` | 104 | 2399 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/test-master/references/testing-anti-patterns.md` | 231 | 6516 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/test-master/references/unit-testing.md` | 113 | 2721 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/the-fool/SKILL.md` | 125 | 6381 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/the-fool/references/dialectic-synthesis.md` | 151 | 6456 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/the-fool/references/evidence-audit.md` | 196 | 8453 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/the-fool/references/mode-selection-guide.md` | 96 | 4604 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/the-fool/references/pre-mortem-analysis.md` | 187 | 8064 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/the-fool/references/red-team-adversarial.md` | 162 | 7169 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/the-fool/references/socratic-questioning.md` | 134 | 5289 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/typescript-pro/SKILL.md` | 153 | 5852 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/typescript-pro/references/advanced-types.md` | 259 | 6449 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/typescript-pro/references/configuration.md` | 445 | 8965 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/typescript-pro/references/patterns.md` | 484 | 11213 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/typescript-pro/references/type-guards.md` | 352 | 7929 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/typescript-pro/references/utility-types.md` | 329 | 8602 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/vue-expert-js/SKILL.md` | 175 | 6486 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/vue-expert-js/references/component-architecture.md` | 219 | 4724 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/vue-expert-js/references/composables-patterns.md` | 183 | 4268 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/vue-expert-js/references/jsdoc-typing.md` | 535 | 11062 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/vue-expert-js/references/state-management.md` | 249 | 5543 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/vue-expert-js/references/testing-patterns.md` | 237 | 5777 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/vue-expert/SKILL.md` | 106 | 4774 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/vue-expert/references/build-tooling.md` | 480 | 9632 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/vue-expert/references/components.md` | 448 | 9039 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/vue-expert/references/composition-api.md` | 299 | 5942 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/vue-expert/references/mobile-hybrid.md` | 636 | 13867 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/vue-expert/references/ssr.md` | 153 | 4452 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/vue-expert/references/state-management.md` | 449 | 9850 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/vue-expert/references/typescript.md` | 584 | 10944 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/websocket-engineer/SKILL.md` | 172 | 6562 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/websocket-engineer/references/alternatives.md` | 391 | 8505 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/websocket-engineer/references/patterns.md` | 400 | 9654 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/websocket-engineer/references/protocol.md` | 195 | 4896 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/websocket-engineer/references/scaling.md` | 333 | 7548 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/websocket-engineer/references/security.md` | 479 | 10336 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/wordpress-pro/SKILL.md` | 157 | 6681 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/wordpress-pro/references/gutenberg-blocks.md` | 870 | 26735 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/wordpress-pro/references/hooks-filters.md` | 845 | 22139 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/wordpress-pro/references/performance-security.md` | 1012 | 26063 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/wordpress-pro/references/plugin-architecture.md` | 1041 | 32773 | NOT-REVIEWED |
| مستندات | `docs/skills/fullstack-specialists/skills/wordpress-pro/references/theme-development.md` | 858 | 26017 | NOT-REVIEWED |
| مستندات | `docs/skills/humanizer/LICENSE` | 21 | 1066 | NOT-REVIEWED |
| مستندات | `docs/skills/humanizer/UPSTREAM.md` | 10 | 685 | NOT-REVIEWED |
| مستندات | `docs/skills/humanizer/skills/humanizer/SKILL.md` | 408 | 22025 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/LICENSE` | 21 | 1068 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/UPSTREAM.md` | 10 | 658 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/deprecated/README.md` | 3 | 160 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/README.md` | 34 | 4287 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/ask-matt/PHASE-BOUNDARIES.md` | 55 | 4249 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/ask-matt/SKILL.md` | 97 | 12623 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/ask-matt/agents/openai.yaml` | 5 | 137 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/code-review/SKILL.md` | 89 | 6672 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/code-review/agents/openai.yaml` | 3 | 100 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/codebase-design/DEEPENING.md` | 37 | 2553 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/codebase-design/DESIGN-IT-TWICE.md` | 44 | 2699 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/codebase-design/SKILL.md` | 114 | 6446 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/codebase-design/agents/openai.yaml` | 3 | 102 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/diagnosing-bugs/SKILL.md` | 138 | 8664 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/diagnosing-bugs/agents/openai.yaml` | 3 | 103 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/diagnosing-bugs/scripts/hitl-loop.template.sh` | 44 | 1316 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/domain-modeling/ADR-FORMAT.md` | 50 | 2981 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/domain-modeling/GLOSSARY-FORMAT.md` | 61 | 2504 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/domain-modeling/SKILL.md` | 74 | 3426 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/domain-modeling/agents/openai.yaml` | 3 | 101 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/grill-with-docs/SKILL.md` | 7 | 247 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/grill-with-docs/agents/openai.yaml` | 5 | 145 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/implement-spec/SKILL.md` | 42 | 2985 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/implement-spec/agents/openai.yaml` | 5 | 168 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/implement/SKILL.md` | 17 | 699 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/implement/agents/openai.yaml` | 5 | 139 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/improve-codebase-architecture/HTML-REPORT.md` | 123 | 6638 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/improve-codebase-architecture/SKILL.md` | 71 | 5974 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/improve-codebase-architecture/agents/openai.yaml` | 5 | 166 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/pr/CREDITS.md` | 3 | 604 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/pr/SKILL.md` | 170 | 4169 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/pr/agents/openai.yaml` | 3 | 93 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/prototype/LOGIC.md` | 67 | 6036 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/prototype/SKILL.md` | 26 | 2603 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/prototype/UI.md` | 112 | 6913 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/prototype/agents/openai.yaml` | 3 | 100 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/research/SKILL.md` | 12 | 832 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/research/agents/openai.yaml` | 3 | 94 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/retro/SKILL.md` | 44 | 4379 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/retro/agents/openai.yaml` | 5 | 146 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/setup-matt-pocock-skills/SKILL.md` | 122 | 7535 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/setup-matt-pocock-skills/agents/openai.yaml` | 5 | 152 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/setup-matt-pocock-skills/domain.md` | 51 | 2042 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/setup-matt-pocock-skills/issue-tracker-github.md` | 50 | 5299 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/setup-matt-pocock-skills/issue-tracker-gitlab.md` | 46 | 3992 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/setup-matt-pocock-skills/issue-tracker-local.md` | 30 | 1817 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/setup-matt-pocock-skills/triage-labels.md` | 15 | 1057 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/tdd/SKILL.md` | 39 | 3926 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/tdd/agents/openai.yaml` | 3 | 87 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/tdd/mocking.md` | 59 | 1481 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/tdd/tests.md` | 77 | 2214 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/to-spec/SKILL.md` | 75 | 3043 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/to-spec/agents/openai.yaml` | 5 | 135 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/to-tickets/SKILL.md` | 105 | 5775 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/to-tickets/agents/openai.yaml` | 5 | 146 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/triage/AGENT-BRIEF.md` | 207 | 7942 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/triage/OUT-OF-SCOPE.md` | 105 | 4667 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/triage/SKILL.md` | 112 | 6558 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/triage/agents/openai.yaml` | 5 | 135 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/wayfinder/SKILL.md` | 128 | 12452 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/wayfinder/agents/openai.yaml` | 5 | 144 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/wizard/SKILL.md` | 44 | 4123 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/wizard/agents/openai.yaml` | 3 | 96 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/engineering/wizard/template.sh` | 235 | 10144 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/README.md` | 19 | 2323 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/claude-handoff/SKILL.md` | 18 | 1424 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/claude-handoff/agents/openai.yaml` | 5 | 141 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/ea/SKILL.md` | 55 | 4534 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/ea/agents/openai.yaml` | 5 | 204 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/loop-me/SKILL.md` | 32 | 2522 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/loop-me/agents/openai.yaml` | 5 | 140 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/perfect-docs/SKILL.md` | 66 | 4892 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/perfect-docs/agents/openai.yaml` | 3 | 98 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/perfect-docs/examples.md` | 20 | 1034 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/perfect-docs/guides.md` | 18 | 952 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/perfect-docs/learn.md` | 35 | 2505 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/perfect-docs/links.md` | 27 | 1289 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/perfect-docs/reference.md` | 24 | 1442 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/perfect-docs/style.md` | 14 | 973 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/setup-ts-deep-modules/SKILL.md` | 102 | 7699 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/setup-ts-deep-modules/agents/openai.yaml` | 5 | 149 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/setup-ts-deep-modules/dependency-cruiser.config.cjs` | 96 | 3792 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/software-factory/EXAMPLE-TASKS.md` | 80 | 3844 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/software-factory/GIT-HOSTS.md` | 84 | 7706 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/software-factory/OBSERVABILITY-PLATFORMS.md` | 75 | 7849 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/software-factory/RUNNERS.md` | 94 | 8738 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/software-factory/SKILL.md` | 98 | 6110 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/software-factory/TICKET-TRACKERS.md` | 85 | 8465 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/writing-beats/SKILL.md` | 67 | 4855 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/writing-beats/agents/openai.yaml` | 5 | 142 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/writing-fragments/SKILL.md` | 79 | 3558 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/writing-fragments/agents/openai.yaml` | 5 | 140 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/writing-shape/SKILL.md` | 79 | 5922 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/in-progress/writing-shape/agents/openai.yaml` | 5 | 144 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/misc/README.md` | 7 | 545 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/misc/git-guardrails-claude-code/SKILL.md` | 95 | 2313 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/misc/git-guardrails-claude-code/agents/openai.yaml` | 3 | 112 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/misc/git-guardrails-claude-code/scripts/block-dangerous-git.sh` | 25 | 507 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/misc/migrate-to-shoehorn/SKILL.md` | 118 | 2795 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/misc/migrate-to-shoehorn/agents/openai.yaml` | 3 | 110 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/misc/scaffold-exercises/SKILL.md` | 106 | 3589 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/misc/scaffold-exercises/agents/openai.yaml` | 3 | 108 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/README.md` | 20 | 1481 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/grill-me/SKILL.md` | 7 | 157 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/grill-me/agents/openai.yaml` | 5 | 137 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/grilling/SKILL.md` | 30 | 1921 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/grilling/agents/openai.yaml` | 3 | 113 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/handoff/SKILL.md` | 18 | 1136 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/handoff/agents/openai.yaml` | 5 | 141 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/teach/LEARNING-RECORD-FORMAT.md` | 45 | 2653 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/teach/MISSION-FORMAT.md` | 31 | 1540 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/teach/RESOURCES-FORMAT.md` | 32 | 1924 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/teach/SKILL.md` | 142 | 9779 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/teach/agents/openai.yaml` | 5 | 139 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/to-questionnaire/SKILL.md` | 54 | 2904 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/to-questionnaire/agents/openai.yaml` | 5 | 166 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/wait-what/SKILL.md` | 7 | 396 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/wait-what/agents/openai.yaml` | 5 | 158 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/writing-for-agents/SKILL-MECHANICS.md` | 22 | 2629 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/writing-for-agents/SKILL.md` | 81 | 10886 | NOT-REVIEWED |
| مستندات | `docs/skills/mattpocock/skills/productivity/writing-for-agents/agents/openai.yaml` | 3 | 102 | NOT-REVIEWED |
| مستندات | `docs/skills/prompt-master/LICENSE` | 21 | 1077 | NOT-REVIEWED |
| مستندات | `docs/skills/prompt-master/README.md` | 423 | 22570 | NOT-REVIEWED |
| مستندات | `docs/skills/prompt-master/SKILL.md` | 499 | 33508 | NOT-REVIEWED |
| مستندات | `docs/skills/prompt-master/UPSTREAM.md` | 10 | 650 | NOT-REVIEWED |
| مستندات | `docs/skills/prompt-master/references/patterns.md` | 82 | 6233 | NOT-REVIEWED |
| مستندات | `docs/skills/prompt-master/references/templates.md` | 483 | 18434 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/LICENSE` | 21 | 1068 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/UPSTREAM.md` | 10 | 929 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/async-python-patterns/SKILL.md` | 295 | 7535 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/async-python-patterns/references/details.md` | 440 | 12402 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-anti-patterns/SKILL.md` | 349 | 8161 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-background-jobs/SKILL.md` | 241 | 7312 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-background-jobs/references/details.md` | 128 | 3429 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-code-style/SKILL.md` | 360 | 7970 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-configuration/SKILL.md` | 215 | 6387 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-configuration/references/details.md` | 162 | 4011 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-design-patterns/SKILL.md` | 85 | 4729 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-design-patterns/references/details.md` | 353 | 10996 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-error-handling/SKILL.md` | 193 | 6164 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-error-handling/references/details.md` | 171 | 4791 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-observability/SKILL.md` | 229 | 7098 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-observability/references/details.md` | 186 | 5563 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-packaging/SKILL.md` | 166 | 3930 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-packaging/references/advanced-patterns.md` | 367 | 7105 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-packaging/references/details.md` | 350 | 7474 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-performance-optimization/SKILL.md` | 100 | 3253 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-performance-optimization/references/advanced-patterns.md` | 417 | 10454 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-performance-optimization/references/details.md` | 342 | 7421 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-project-structure/SKILL.md` | 252 | 6727 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-resilience/SKILL.md` | 195 | 6031 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-resilience/references/details.md` | 186 | 5376 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-resource-management/SKILL.md` | 243 | 7060 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-resource-management/references/details.md` | 183 | 4721 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-testing-patterns/SKILL.md` | 278 | 7282 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-testing-patterns/references/advanced-patterns.md` | 411 | 9454 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-testing-patterns/references/details.md` | 350 | 9329 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-type-safety/SKILL.md` | 200 | 5763 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/python-type-safety/references/details.md` | 237 | 5862 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/uv-package-manager/SKILL.md` | 345 | 7108 | NOT-REVIEWED |
| مستندات | `docs/skills/python-patterns/skills/uv-package-manager/references/advanced-patterns.md` | 473 | 8634 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/LICENSE` | 21 | 1064 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/UPSTREAM.md` | 10 | 782 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/rea-analysis-optimization/SKILL.md` | 124 | 9112 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/rea-analysis-optimization/agents/openai.yaml` | 4 | 283 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/rea-analysis-optimization/references/kuna-case-study.md` | 112 | 6520 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/rea-artifact-format/SKILL.md` | 43 | 2017 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/rea-artifact-format/agents/openai.yaml` | 4 | 316 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/rea-bug-fix/SKILL.md` | 66 | 3092 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/rea-bug-fix/agents/openai.yaml` | 4 | 302 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/rea-changelog-update/SKILL.md` | 127 | 6721 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/rea-ci-tests-audit/SKILL.md` | 127 | 7898 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/rea-ci-tests-audit/agents/openai.yaml` | 4 | 259 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/rea-ci-tests-audit/references/measurement-and-ci.md` | 65 | 3894 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/rea-tool-design/SKILL.md` | 72 | 4423 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/reverse-engineer-anything/SKILL.md` | 574 | 39639 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/reverse-engineer-anything/references/android-applications.md` | 82 | 5212 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/reverse-engineer-anything/references/connection-and-recovery.md` | 282 | 19409 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/reverse-engineer-anything/references/desktop-build.md` | 860 | 51836 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/reverse-engineer-anything/references/environments.md` | 407 | 22581 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/reverse-engineer-anything/references/evidence-workflows.md` | 211 | 13507 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/reverse-engineer-anything/references/javascript-applications.md` | 286 | 16724 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/reverse-engineer-anything/references/native-and-artifacts.md` | 1592 | 104892 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/reverse-engineer-anything/references/runtime-observation.md` | 156 | 14138 | NOT-REVIEWED |
| مستندات | `docs/skills/rea/skills/reverse-engineer-anything/references/vb6-native-ocx.md` | 85 | 5206 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/LICENSE` | 21 | 1068 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/UPSTREAM.md` | 11 | 1314 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/SKILL.md` | 217 | 12711 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/assets/branch-fluxes.json` | 6 | 69 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/assets/branch-identifiable.json` | 41 | 823 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/assets/branch-model.json` | 122 | 2103 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/assets/branch-unresolved.json` | 49 | 978 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/assets/mfapy-license.txt` | 21 | 1069 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/assets/requirements.txt` | 4 | 136 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/assets/tca-fluxes.json` | 11 | 114 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/assets/tca-model.json` | 250 | 4215 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/assets/tca-reference-mdv.json` | 89 | 2468 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/assets/tca-tracer.json` | 26 | 570 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/references/inference.md` | 147 | 10088 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/references/input-contract.md` | 170 | 8189 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/scripts/_mfa_fit.py` | 254 | 13635 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/scripts/_mfa_model.py` | 354 | 20941 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/13c-metabolic-flux/scripts/mfa.py` | 84 | 4396 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/adaptyv/SKILL.md` | 275 | 13479 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/adaptyv/references/api-endpoints.md` | 338 | 20548 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/aeon/SKILL.md` | 422 | 14898 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/aeon/references/anomaly_detection.md` | 151 | 5805 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/aeon/references/classification.md` | 145 | 5584 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/aeon/references/clustering.md` | 122 | 4458 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/aeon/references/datasets_benchmarking.md` | 176 | 9826 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/aeon/references/distances.md` | 264 | 6994 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/aeon/references/forecasting.md` | 68 | 4547 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/aeon/references/networks.md` | 296 | 9130 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/aeon/references/regression.md` | 118 | 4044 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/aeon/references/segmentation.md` | 178 | 6411 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/aeon/references/similarity_search.md` | 73 | 4917 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/aeon/references/transformations.md` | 249 | 8434 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/alphagenome/SKILL.md` | 297 | 17428 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/alphagenome/references/atlas.md` | 275 | 17194 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/alphagenome/references/interpretation.md` | 149 | 8608 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/alphagenome/references/model-api.md` | 271 | 14327 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/alphagenome/scripts/_common.py` | 524 | 19864 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/alphagenome/scripts/atlas_link.py` | 202 | 7493 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/alphagenome/scripts/atlas_query.py` | 536 | 24048 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/alphagenome/scripts/score_variants.py` | 235 | 11425 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/SKILL.md` | 342 | 19873 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/assets/validation-protocol-template.md` | 109 | 4247 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/assets/validation-report-template.md` | 117 | 4027 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/references/compendial-and-clsi.md` | 100 | 7820 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/references/framework-selection.md` | 87 | 5427 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/references/ich-m10-bioanalytical.md` | 143 | 9001 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/references/ich-q2r2.md` | 229 | 13759 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/references/source-ledger.md` | 102 | 7718 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/references/statistics.md` | 225 | 13379 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/scripts/_catalog.py` | 499 | 23851 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/scripts/_common.py` | 1000 | 34649 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/scripts/check_accuracy_precision.py` | 359 | 16422 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/scripts/check_bioanalytical_run.py` | 329 | 13832 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/scripts/check_detection_limits.py` | 326 | 14834 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/scripts/check_response.py` | 251 | 10262 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/scripts/compare_methods.py` | 218 | 9346 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/analytical-method-validation/scripts/plan_validation.py` | 381 | 15478 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/anndata/SKILL.md` | 474 | 15751 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/anndata/references/best_practices.md` | 550 | 15136 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/anndata/references/concatenation.md` | 421 | 12685 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/anndata/references/data_structure.md` | 324 | 10514 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/anndata/references/io_operations.md` | 497 | 15405 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/anndata/references/manipulation.md` | 546 | 14323 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/arbor/SKILL.md` | 193 | 17075 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/arbor/references/executor-brief.md` | 72 | 3224 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/arbor/references/htr-methodology.md` | 187 | 11061 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/arbor/references/report-template.md` | 42 | 1816 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/arbor/scripts/tree.py` | 607 | 24457 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/arboreto/SKILL.md` | 203 | 10661 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/arboreto/references/algorithms.md` | 92 | 4411 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/arboreto/references/basic_inference.md` | 119 | 5264 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/arboreto/references/distributed_computing.md` | 100 | 5019 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/arboreto/scripts/basic_grn_inference.py` | 104 | 5033 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/astropy/SKILL.md` | 383 | 17045 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/astropy/references/coordinates.md` | 298 | 9079 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/astropy/references/cosmology.md` | 334 | 8508 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/astropy/references/fits.md` | 425 | 10814 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/astropy/references/review.md` | 102 | 8199 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/astropy/references/tables.md` | 510 | 10839 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/astropy/references/time.md` | 429 | 11061 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/astropy/references/units.md` | 188 | 4550 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/astropy/references/wcs_and_other_modules.md` | 403 | 11001 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/autoskill/.gitignore` | 3 | 34 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/autoskill/references/api-contracts.md` | 113 | 7579 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/autoskill/references/https-proxy.md` | 72 | 2222 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/autoskill/references/screenpipe-config.yaml` | 37 | 1410 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/autoskill/scripts/autoskill.py` | 35 | 1158 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/autoskill/scripts/cluster.py` | 54 | 1723 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/autoskill/scripts/fetch_window.py` | 63 | 2863 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/autoskill/scripts/match_skills.py` | 43 | 1274 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/autoskill/scripts/promote.py` | 58 | 1559 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/autoskill/scripts/run.py` | 198 | 7579 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/autoskill/scripts/synthesize.py` | 79 | 2785 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/benchling-integration/SKILL.md` | 193 | 8533 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/benchling-integration/references/api_endpoints.md` | 315 | 13946 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/benchling-integration/references/authentication.md` | 141 | 6425 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/benchling-integration/references/core_capabilities.md` | 88 | 5073 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/benchling-integration/references/eventbridge.md` | 275 | 10098 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/benchling-integration/references/sdk_reference.md` | 329 | 12366 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bgpt-paper-search/SKILL.md` | 158 | 7903 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bids/SKILL.md` | 218 | 14844 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bids/references/beps.yml` | 654 | 25374 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bids/references/bids_specification.md` | 163 | 9250 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bids/references/conversion_tools.md` | 490 | 20459 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bids/references/core_workflows.md` | 557 | 20435 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bids/references/metadata_fields.md` | 180 | 11643 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bids/scripts/update_schema.py` | 101 | 4048 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/biopython/SKILL.md` | 480 | 17223 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/biopython/references/advanced.md` | 596 | 16115 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/biopython/references/alignment.md` | 379 | 9957 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/biopython/references/blast.md` | 469 | 14077 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/biopython/references/databases.md` | 513 | 13802 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/biopython/references/phylogenetics.md` | 585 | 15174 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/biopython/references/review.md` | 87 | 6322 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/biopython/references/sequence_io.md` | 297 | 8215 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/biopython/references/structure.md` | 554 | 13432 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bioservices/SKILL.md` | 247 | 11946 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bioservices/references/identifier_mapping.md` | 136 | 6581 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bioservices/references/services_reference.md` | 188 | 15662 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bioservices/references/workflow_patterns.md` | 174 | 8131 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bioservices/scripts/batch_id_converter.py` | 333 | 11599 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bioservices/scripts/compound_cross_reference.py` | 424 | 14175 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bioservices/scripts/pathway_analysis.py` | 313 | 10002 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bioservices/scripts/protein_analysis_workflow.py` | 377 | 13299 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bulk-rnaseq/SKILL.md` | 233 | 16890 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bulk-rnaseq/references/counts-and-handoff.md` | 168 | 8483 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bulk-rnaseq/references/design-and-qc.md` | 73 | 6388 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bulk-rnaseq/references/upstream-manual.md` | 149 | 7119 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bulk-rnaseq/references/upstream-nfcore.md` | 123 | 7473 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bulk-rnaseq/scripts/_tabular.py` | 21 | 975 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bulk-rnaseq/scripts/build_counts_matrix.py` | 310 | 14423 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/bulk-rnaseq/scripts/validate_samplesheet.py` | 249 | 10518 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cantera/SKILL.md` | 139 | 8626 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cantera/assets/hydrogen-ignition.json` | 16 | 416 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cantera/references/interpretation.md` | 55 | 3273 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cantera/scripts/ignition_delay.py` | 198 | 10719 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cellprofiler/SKILL.md` | 114 | 7707 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cellprofiler/assets/nuclei.cppipe` | — | 5663 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cellprofiler/references/runtime-and-qc.md` | 115 | 7703 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cellprofiler/scripts/nuclei_assay.py` | 216 | 11283 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cellxgene-census/SKILL.md` | 334 | 13648 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cellxgene-census/references/api_access.md` | 105 | 5917 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cellxgene-census/references/census_schema.md` | 225 | 9491 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cellxgene-census/references/common_patterns.md` | 437 | 15522 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cellxgene-census/references/core_workflow_patterns.md` | 304 | 10990 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cirq/SKILL.md` | 378 | 13874 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cirq/references/building.md` | 333 | 7231 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cirq/references/experiments.md` | 215 | 10275 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cirq/references/hardware.md` | 272 | 12974 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cirq/references/noise.md` | 234 | 10583 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cirq/references/review.md` | 61 | 5979 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cirq/references/simulation.md` | 176 | 7504 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cirq/references/transformation.md` | 150 | 6239 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/SKILL.md` | 359 | 16630 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/assets/bibtex_template.bib` | — | 9305 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/assets/citation_checklist.md` | 385 | 10434 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/references/api_contracts.md` | 55 | 6712 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/references/best_practices.md` | 91 | 2723 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/references/bibtex_formatting.md` | 908 | 19394 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/references/citation_validation.md` | 832 | 18996 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/references/core_workflow.md` | 564 | 20986 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/references/example_workflows.md` | 126 | 3382 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/references/google_scholar_search.md` | 727 | 17993 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/references/metadata_extraction.md` | 893 | 21419 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/references/pubmed_search.md` | 855 | 19233 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/references/script_reference.md` | 254 | 7536 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/references/search_strategies.md` | 73 | 2727 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/scripts/_common.py` | 331 | 10912 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/scripts/doi_to_bibtex.py` | 212 | 6783 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/scripts/extract_metadata.py` | 744 | 29650 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/scripts/format_bibtex.py` | 356 | 11075 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/scripts/search_google_scholar.py` | 266 | 8746 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/scripts/search_openalex.py` | 325 | 12055 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/scripts/search_pubmed.py` | 434 | 14912 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/citation-management/scripts/validate_citations.py` | 713 | 28361 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/SKILL.md` | 258 | 14182 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/assets/aggregate_cohort_table_template.json` | 114 | 3140 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/assets/aggregate_model_evaluation_template.json` | 115 | 3677 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/assets/artifact_intended_use_template.json` | 81 | 3319 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/assets/decision_logic_traceability_template.json` | 108 | 4368 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/assets/deidentification_checklist_template.json` | 176 | 6156 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/assets/evidence_profile_template.json` | 139 | 4485 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/assets/survival_analysis_plan_template.json` | 134 | 7281 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/references/README.md` | 62 | 3262 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/references/cohort_evaluation.md` | 142 | 5662 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/references/decision_logic_traceability.md` | 146 | 3350 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/references/evidence_profiles.md` | 153 | 5800 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/references/model_biomarker_evaluation.md` | 152 | 6556 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/references/privacy_and_disclosure.md` | 144 | 4763 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/references/regulatory_and_governance.md` | 104 | 7707 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/references/safety_and_scope.md` | 103 | 4634 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/references/security_validation.md` | 64 | 3583 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/references/sources.md` | 141 | 13370 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/references/study_reporting.md` | 141 | 7541 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/references/survival_analysis.md` | 156 | 5726 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/scripts/_common.py` | 227 | 7737 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/scripts/cohort_table_generator.py` | 295 | 11791 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/scripts/decision_logic_traceability.py` | 317 | 11149 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/scripts/deidentification_checklist.py` | 260 | 10034 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/scripts/evidence_profile_check.py` | 263 | 10849 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/scripts/model_biomarker_evaluation.py` | 362 | 14401 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/scripts/survival_plan_validator.py` | 294 | 11200 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-decision-support/scripts/validate_cds_artifact.py` | 269 | 10076 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/SKILL.md` | 271 | 15881 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/assets/adverse_event_aggregate_input_template.csv` | — | 120 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/assets/case_report_template.json` | 43 | 2178 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/assets/clinical_trial_csr_template.json` | 51 | 2713 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/assets/clinical_trial_results_template.json` | 66 | 3873 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/assets/clinical_trial_safety_aggregate_template.json` | 49 | 1481 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/assets/consistency_manifest_template.json` | 15 | 531 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/assets/deidentification_process_checklist.json` | 56 | 2130 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/assets/lab_report_template.json` | 36 | 1700 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/assets/pathology_report_template.json` | 36 | 1751 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/assets/provenance_manifest_template.json` | 17 | 560 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/assets/quality_review_checklist.json` | 34 | 1691 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/assets/radiology_report_template.json` | 34 | 1585 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/assets/research_summary_template.json` | 36 | 1606 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/assets/terminology_manifest_template.json` | 11 | 426 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/assets/trial_protocol_reporting_checklist.json` | 70 | 4261 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/references/README.md` | 34 | 2302 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/references/case_report_guidelines.md` | 72 | 3413 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/references/clinical_trial_reporting.md` | 97 | 5457 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/references/data_presentation.md` | 94 | 4173 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/references/diagnostic_reports_standards.md` | 76 | 4379 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/references/medical_terminology.md` | 84 | 4273 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/references/privacy_and_deidentification.md` | 84 | 4917 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/references/professional_review.md` | 78 | 4280 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/references/report_type_routing.md` | 57 | 4494 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/references/safety_reporting.md` | 113 | 6971 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/references/sources.md` | 83 | 11026 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/scripts/_common.py` | 267 | 9679 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/scripts/check_deidentification.py` | 304 | 10978 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/scripts/consistency_checker.py` | 393 | 13697 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/scripts/format_adverse_events.py` | 459 | 16369 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/scripts/generate_report_template.py` | 115 | 4005 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/scripts/provenance_validator.py` | 266 | 9399 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/scripts/terminology_validator.py` | 277 | 10286 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/scripts/validate_case_report.py` | 278 | 9643 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/clinical-reports/scripts/validate_trial_report.py` | 534 | 20351 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cobrapy/SKILL.md` | 241 | 11690 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cobrapy/references/api_quick_reference.md` | 310 | 16368 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/cobrapy/references/workflows.md` | 353 | 16071 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/consciousness-council/SKILL.md` | 176 | 13932 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/consciousness-council/references/advanced-configurations.md` | 100 | 6611 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dask/SKILL.md` | 493 | 17483 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dask/references/arrays.md` | 513 | 13837 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dask/references/bags.md` | 476 | 11697 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dask/references/best-practices.md` | 281 | 8097 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dask/references/dataframes.md` | 381 | 10501 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dask/references/futures.md` | 554 | 13415 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dask/references/review.md` | 106 | 8655 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dask/references/schedulers.md` | 528 | 13200 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/SKILL.md` | 399 | 27582 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/addgene.md` | 40 | 1778 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/alphafold.md` | 54 | 3002 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/alphavantage.md` | 265 | 8121 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/bea.md` | 411 | 14614 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/bindingdb.md` | 86 | 2997 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/biogrid.md` | 111 | 3885 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/bls.md` | 235 | 9284 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/brenda.md` | 82 | 2921 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/cbioportal.md` | 202 | 7588 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/census.md` | 252 | 9195 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/chebi.md` | 108 | 3596 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/chembl.md` | 85 | 2715 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/clinicaltrials.md` | 106 | 3434 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/clinpgx.md` | 26 | 1530 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/clinvar.md` | 123 | 4232 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/cod.md` | 102 | 3097 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/cosmic.md` | 24 | 1368 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/dailymed.md` | 65 | 1805 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/database_selection_guide.md` | 169 | 10276 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/datacommons.md` | 206 | 7145 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/dbsnp.md` | 143 | 3533 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/disgenet.md` | 22 | 1403 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/drugbank.md` | 30 | 1364 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/ecb.md` | 147 | 5318 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/emdb.md` | 37 | 1089 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/ena.md` | 371 | 10127 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/encode.md` | 49 | 1801 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/ensembl.md` | 552 | 14337 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/epa.md` | 43 | 1902 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/eurostat.md` | 215 | 7489 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/fda.md` | 66 | 2147 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/federal-reserve.md` | 216 | 6881 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/fred.md` | 297 | 10170 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/gene-ontology.md` | 147 | 4509 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/geo.md` | 130 | 3869 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/gnomad.md` | 94 | 3574 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/gtex.md` | 138 | 4164 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/gwas-catalog.md` | 48 | 1644 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/hca.md` | 44 | 1390 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/hpo.md` | 26 | 1230 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/human-protein-atlas.md` | 52 | 1226 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/interpro.md` | 120 | 3496 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/jaspar.md` | 50 | 1475 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/kegg.md` | 80 | 2592 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/lincs-l1000.md` | 67 | 2191 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/materials-project.md` | 136 | 4897 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/metabolomics-workbench.md` | 104 | 3929 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/monarch.md` | 46 | 1515 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/mousemine.md` | 43 | 1569 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/myvariant.md` | 24 | 1344 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/nasa-exoplanet-archive.md` | 103 | 4394 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/nasa.md` | 86 | 3112 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/ncbi-gene.md` | 64 | 1700 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/ncbi-protein.md` | 107 | 3298 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/ncbi-taxonomy.md` | 123 | 3738 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/nist.md` | 107 | 3683 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/noaa.md` | 201 | 6909 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/omim.md` | 111 | 3515 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/opentargets.md` | 362 | 7176 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/openweathermap.md` | 267 | 8357 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/pdb.md` | 123 | 3245 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/pride.md` | 27 | 1442 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/pubchem.md` | 150 | 3491 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/quickgo.md` | 46 | 1539 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/reactome.md` | 141 | 2964 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/regulomedb.md` | 62 | 2096 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/retrieval-contract.md` | 124 | 7414 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/rummageo.md` | 25 | 1365 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/sdss.md` | 132 | 4458 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/sec-edgar.md` | 260 | 8511 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/simbad.md` | 405 | 12628 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/sra.md` | 150 | 4584 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/string.md` | 285 | 7905 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/tcga-gdc.md` | 58 | 1998 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/treasury.md` | 211 | 7335 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/ucsc-genome.md` | 135 | 3401 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/uniprot.md` | 292 | 7275 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/usgs.md` | 268 | 10134 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/uspto.md` | 85 | 4746 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/who.md` | 283 | 8890 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/worldbank.md` | 239 | 7131 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/database-lookup/references/zinc.md` | 202 | 5836 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/datalad/SKILL.md` | 329 | 17431 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/datalad/references/data-access.md` | 180 | 9714 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/datalad/references/provenance.md` | 253 | 14087 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/datalad/references/publishing.md` | 206 | 11174 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/datamol/SKILL.md` | 232 | 10942 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/datamol/references/conformers_module.md` | 84 | 4568 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/datamol/references/core_api.md` | 81 | 4843 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/datamol/references/core_workflows.md` | 196 | 8996 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/datamol/references/descriptors_viz.md` | 91 | 4845 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/datamol/references/fragments_scaffolds.md` | 83 | 4272 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/datamol/references/io_module.md` | 75 | 4559 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/datamol/references/reactions_data.md` | 86 | 4423 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/datamol/references/review.md` | 48 | 3331 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/datamol/references/workflow_patterns.md` | 115 | 5391 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deepchem/SKILL.md` | 161 | 8967 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deepchem/references/api_reference.md` | 134 | 8458 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deepchem/references/core_capabilities.md` | 66 | 3692 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deepchem/references/review.md` | 87 | 5325 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deepchem/references/typical_workflows.md` | 62 | 3171 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deepchem/references/workflows.md` | 137 | 7206 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deepchem/scripts/_common.py` | 119 | 6474 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deepchem/scripts/graph_neural_network.py` | 334 | 9569 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deepchem/scripts/predict_solubility.py` | 221 | 6945 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deepchem/scripts/transfer_learning.py` | 219 | 11161 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deepspot-m/SKILL.md` | 219 | 9939 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deepspot-m/references/api.md` | 147 | 7245 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deepspot-m/references/whole_slide.md` | 243 | 11012 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deeptools/SKILL.md` | 435 | 18302 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deeptools/assets/quick_reference.md` | 70 | 2163 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deeptools/references/core_workflows.md` | 134 | 4732 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deeptools/references/effective_genome_sizes.md` | 82 | 3609 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deeptools/references/normalization_methods.md` | 139 | 7832 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deeptools/references/review.md` | 80 | 6415 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deeptools/references/tools_reference.md` | 615 | 24602 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deeptools/references/workflows.md` | 480 | 12061 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deeptools/scripts/validate_files.py` | 265 | 10003 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/deeptools/scripts/workflow_generator.py` | 533 | 18162 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/depmap/SKILL.md` | 233 | 13887 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/depmap/references/dependency_analysis.md` | 163 | 10165 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/depmap/scripts/depmap_data.py` | 201 | 9237 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dhdna-profiler/SKILL.md` | 136 | 11374 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dhdna-profiler/references/advanced-profiling.md` | 47 | 4412 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/diffdock/SKILL.md` | 231 | 11830 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/diffdock/assets/batch_template.csv` | — | 410 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/diffdock/assets/custom_inference_config.yaml` | 26 | 1147 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/diffdock/references/confidence_and_limitations.md` | 77 | 4884 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/diffdock/references/parameters_reference.md` | 81 | 5371 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/diffdock/references/workflows_examples.md` | 111 | 4963 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/diffdock/scripts/analyze_results.py` | 357 | 12403 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/diffdock/scripts/prepare_batch_csv.py` | 289 | 10886 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/diffdock/scripts/setup_check.py` | 276 | 8940 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dnanexus-integration/SKILL.md` | 349 | 12327 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dnanexus-integration/references/app-development.md` | 375 | 9839 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dnanexus-integration/references/authentication.md` | 238 | 8615 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dnanexus-integration/references/configuration.md` | 456 | 12988 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dnanexus-integration/references/data-operations.md` | 486 | 13816 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dnanexus-integration/references/job-execution.md` | 484 | 12860 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dnanexus-integration/references/operations-and-troubleshooting.md` | 515 | 14249 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dnanexus-integration/references/python-sdk.md` | 561 | 13082 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dnanexus-integration/references/sources.md` | 206 | 12693 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dnanexus-integration/references/workflow-languages.md` | 302 | 9438 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dnanexus-integration/scripts/inspect_dxpy.py` | 366 | 10347 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/dnanexus-integration/scripts/validate_dxapp.py` | 808 | 27748 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/esm/SKILL.md` | 214 | 10740 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/esm/references/biohub-platform.md` | 107 | 5389 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/esm/references/esm-c-api.md` | 143 | 6655 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/esm/references/esm3-api.md` | 125 | 6693 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/esm/references/forge-api.md` | 130 | 7029 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/esm/references/review.md` | 70 | 6057 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/esm/references/workflows.md` | 141 | 7248 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/esm/scripts/esm_embeddings.py` | 106 | 4740 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/etetoolkit/SKILL.md` | 364 | 13286 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/etetoolkit/references/api_reference.md` | 560 | 15124 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/etetoolkit/references/migration-ete3-to-ete4.md` | 576 | 11848 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/etetoolkit/references/review.md` | 89 | 5486 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/etetoolkit/references/taxonomy.md` | 398 | 10847 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/etetoolkit/references/visualization.md` | 537 | 13193 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/etetoolkit/references/workflows.md` | 550 | 16169 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/etetoolkit/scripts/quick_visualize.py` | 485 | 16791 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/etetoolkit/scripts/tree_operations.py` | 464 | 16635 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exa-search/SKILL.md` | 130 | 6370 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exa-search/references/web-extract.md` | 74 | 3441 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exa-search/references/web-search.md` | 139 | 6646 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exa-search/scripts/exa_extract.py` | 136 | 4524 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exa-search/scripts/exa_search.py` | 181 | 6577 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/experimental-design/SKILL.md` | 286 | 16328 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/experimental-design/references/design_types.md` | 137 | 7972 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/experimental-design/references/factorial_and_doe.md` | 156 | 9069 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/experimental-design/references/randomization_and_blocking.md` | 133 | 7831 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/experimental-design/references/sequential_and_adaptive.md` | 109 | 6530 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/experimental-design/scripts/doe_designs.py` | 227 | 9575 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/experimental-design/scripts/randomization.py` | 228 | 9592 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/SKILL.md` | 311 | 14722 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/assets/report_template.md` | 202 | 7873 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/references/bioinformatics_genomics_formats.md` | 193 | 8977 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/references/chemistry_molecular_formats.md` | 184 | 8732 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/references/general_scientific_formats.md` | 266 | 12276 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/references/microscopy_imaging_formats.md` | 198 | 9305 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/references/proteomics_metabolomics_formats.md` | 220 | 9821 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/references/spectroscopy_analytical_formats.md` | 196 | 9555 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/scripts/__init__.py` | 1 | 69 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/scripts/_capabilities.py` | 576 | 20714 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/scripts/_common.py` | 468 | 14293 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/scripts/_structured.py` | 392 | 14683 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/scripts/_tabular.py` | 905 | 32782 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/scripts/capability_manifest.py` | 184 | 5433 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/scripts/distribution_sensitivity.py` | 117 | 3304 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/scripts/eda_analyzer.py` | 345 | 10547 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/scripts/image_inspector.py` | 225 | 7931 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/scripts/missingness_leakage_audit.py` | 130 | 3904 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/scripts/report_scaffold.py` | 143 | 4247 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/scripts/sequence_inspector.py` | 255 | 8621 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/exploratory-data-analysis/scripts/tabular_profile.py` | 109 | 3077 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fictiv/SKILL.md` | 158 | 14260 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fictiv/references/capabilities.md` | 270 | 19680 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fictiv/references/checkout-and-payment.md` | 117 | 10564 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fictiv/references/orders-library-teams.md` | 129 | 11257 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fictiv/references/quoting.md` | 199 | 17477 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fictiv/references/troubleshooting.md` | 130 | 13041 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fictiv/references/ui-map.md` | 194 | 19199 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fictiv/scripts/check_cad_file.py` | 265 | 13322 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fictiv/scripts/list_dropdown_options.js` | 48 | 2078 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fictiv/scripts/quote_state.js` | 175 | 8836 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/flowio/SKILL.md` | 348 | 13532 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/flowio/references/api_reference.md` | 366 | 12539 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/flowio/references/fcs_semantics.md` | 325 | 10587 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/flowio/references/sources.md` | 108 | 5884 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/flowio/references/troubleshooting.md` | 417 | 11929 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/flowio/references/workflows.md` | 391 | 11817 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/flowio/scripts/inspect_fcs.py` | 465 | 15097 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/flowkit/SKILL.md` | 180 | 8749 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/flowkit/references/compensation-and-gating.md` | 89 | 4878 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/flowkit/references/workspaces-and-results.md` | 121 | 6505 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/flowkit/scripts/analyze_gates.py` | 204 | 8777 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/SKILL.md` | 318 | 14005 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/references/advanced_features.md` | 350 | 11806 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/references/installation.md` | 273 | 10455 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/references/output_analysis.md` | 331 | 11322 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/references/parameters.md` | 331 | 10710 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/references/simulation_workflow.md` | 357 | 12650 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/references/solvers.md` | 196 | 8324 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/scripts/__init__.py` | 1 | 74 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/scripts/_common.py` | 494 | 15709 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/scripts/_profiles.py` | 276 | 12628 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/scripts/_schema.py` | 904 | 31497 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/scripts/budget_summary.py` | 415 | 14541 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/scripts/grid_resource_estimator.py` | 300 | 9695 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/scripts/output_inventory.py` | 353 | 11198 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/scripts/restart_compatibility.py` | 482 | 19943 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/scripts/simulation_dry_run.py` | 290 | 10324 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/fluidsim/scripts/solver_config_validator.py` | 70 | 2107 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/folklore-variant-evidence/SKILL.md` | 267 | 13542 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/folklore-variant-evidence/references/mcp-contract.md` | 205 | 11040 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/generate-image/SKILL.md` | 339 | 17865 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/generate-image/references/models.md` | 225 | 15244 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/generate-image/scripts/generate_image.py` | 802 | 32385 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geniml/SKILL.md` | 354 | 16157 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geniml/references/bedspace.md` | 280 | 10271 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geniml/references/consensus_peaks.md` | 350 | 11293 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geniml/references/region2vec.md` | 316 | 11759 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geniml/references/scembed.md` | 367 | 13394 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geniml/references/utilities.md` | 455 | 18636 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geniml/scripts/__init__.py` | 1 | 58 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geniml/scripts/_common.py` | 407 | 13707 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geniml/scripts/bed_validator.py` | 363 | 11186 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geniml/scripts/consensus_plan.py` | 416 | 14245 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geniml/scripts/corpus_auditor.py` | 304 | 10637 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geniml/scripts/embedding_plan.py` | 482 | 17293 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geniml/scripts/model_artifact_inspector.py` | 377 | 12762 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geniml/scripts/tokenizer_compatibility.py` | 321 | 10984 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-coordinates/SKILL.md` | 243 | 12764 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-coordinates/references/format-conventions.md` | 238 | 12325 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-coordinates/references/reference-builds.md` | 159 | 7993 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-coordinates/references/transcript-coordinates.md` | 169 | 8385 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-coordinates/references/variant-representation.md` | 182 | 8103 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-coordinates/scripts/_common.py` | 355 | 14742 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-coordinates/scripts/audit_intervals.py` | 539 | 21201 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-coordinates/scripts/check_contigs.py` | 400 | 17205 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-coordinates/scripts/convert_coords.py` | 189 | 7609 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-coordinates/scripts/normalize_variant.py` | 315 | 11307 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-intelligence/SKILL.md` | 416 | 24826 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-intelligence/references/api-and-auth.md` | 150 | 8372 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-intelligence/references/mcp.md` | 104 | 6018 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-intelligence/references/review.md` | 68 | 4223 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-intelligence/references/sequence-acquisition.md` | 108 | 6252 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/genomic-intelligence/references/tasks.md` | 217 | 12924 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/README.md` | 9 | 480 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/SKILL.md` | 231 | 11289 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/references/advanced-gis.md` | 142 | 7149 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/references/big-data.md` | 165 | 7745 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/references/code-examples.md` | 154 | 7071 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/references/coordinate-systems.md` | 368 | 9497 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/references/core-libraries.md` | 277 | 7748 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/references/data-sources.md` | 161 | 9904 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/references/gis-software.md` | 325 | 9653 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/references/industry-applications.md` | 126 | 6631 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/references/machine-learning.md` | 391 | 13020 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/references/programming-languages.md` | 424 | 12022 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/references/remote-sensing.md` | 200 | 10046 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/references/review.md` | 53 | 6773 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/references/scientific-domains.md` | 116 | 6593 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/references/specialized-topics.md` | 330 | 10733 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/references/troubleshooting.md` | 130 | 6539 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geomaster/scripts/raster_workflows.py` | 153 | 8011 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geopandas/SKILL.md` | 300 | 15374 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geopandas/references/crs-management.md` | 238 | 9281 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geopandas/references/data-io.md` | 351 | 13955 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geopandas/references/data-structures.md` | 207 | 7611 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geopandas/references/geometric-operations.md` | 267 | 10041 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geopandas/references/spatial-analysis.md` | 295 | 10060 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geopandas/references/visualization.md` | 253 | 9793 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geopandas/scripts/_common.py` | 616 | 22036 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geopandas/scripts/crs_reprojection_plan.py` | 223 | 8118 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geopandas/scripts/export_plan.py` | 305 | 11149 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geopandas/scripts/geometry_validity_report.py` | 227 | 7436 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geopandas/scripts/sensitive_coordinates_checklist.py` | 230 | 8980 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geopandas/scripts/spatial_join_audit.py` | 375 | 13254 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/geopandas/scripts/vector_inventory.py` | 140 | 4488 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/get-available-resources/SKILL.md` | 296 | 11697 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/get-available-resources/references/resource_semantics.md` | 234 | 11198 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/get-available-resources/references/snapshot_schema.md` | 185 | 6580 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/get-available-resources/references/sources.md` | 121 | 8350 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/get-available-resources/scripts/_common.py` | 199 | 6566 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/get-available-resources/scripts/accelerator_diagnostics.py` | 151 | 4643 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/get-available-resources/scripts/detect_resources.py` | 1888 | 66122 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/get-available-resources/scripts/plan_workload.py` | 318 | 11150 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/get-available-resources/scripts/snapshot_tools.py` | 504 | 17976 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gget/SKILL.md` | 185 | 11253 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gget/references/common_workflows.md` | 32 | 2570 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gget/references/database_info.md` | 117 | 13641 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gget/references/workflows.md` | 225 | 9807 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gget/scripts/batch_sequence_analysis.py` | 203 | 6717 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gget/scripts/enrichment_pipeline.py` | 246 | 7917 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gget/scripts/gene_analysis.py` | 200 | 7603 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/SKILL.md` | 155 | 11256 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/cell-free-protein-expression-hibit.md` | 57 | 2497 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/cell-free-protein-expression-optimization.md` | 81 | 3026 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/cell-free-protein-expression-validation.md` | 67 | 2331 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/cfps-expression-purification-quantification.md` | 63 | 2895 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/cfps-strep-purification-thermal-shift.md` | 65 | 3084 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/cfps-strep-tag-purification-a280.md` | 57 | 2458 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/echo-ms-cfps-detection.md` | 54 | 2245 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/echo-ms-method-onboarding.md` | 62 | 2820 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/ecoli-expression-purification-quantification.md` | 54 | 2676 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/ecoli-minibinder-expression-histag-a280.md` | 64 | 2777 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/ecoli-protein-expression-hibit.md` | 49 | 2427 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/ecoli-protein-expression-histag-a280.md` | 52 | 2414 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/fluorescent-pixel-art-generation.md` | 76 | 3305 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/ivt-rna-synthesis-qpcr.md` | 75 | 2829 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/minibinder-strep-tag-a280.md` | 48 | 2229 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/pichia-protein-expression-labchip.md` | 45 | 2490 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/plate-reader-assay-onboarding.md` | 28 | 1377 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ginkgo-cloud-lab/references/spr-target-onboarding.md` | 67 | 2883 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/glycoengineering/SKILL.md` | 186 | 11942 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/glycoengineering/references/glycan_databases.md` | 131 | 8363 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/glycoengineering/references/glycoshield.md` | 131 | 6510 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/glycoengineering/scripts/glycoengineering_tools.py` | 126 | 4956 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/glycoengineering/scripts/glytoucan_lookup.py` | 64 | 2657 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gtars/SKILL.md` | 325 | 15071 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gtars/references/cli.md` | 369 | 12282 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gtars/references/coverage.md` | 225 | 7877 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gtars/references/overlap.md` | 225 | 7890 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gtars/references/python-api.md` | 288 | 10245 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gtars/references/refget.md` | 381 | 14540 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gtars/references/tokenizers.md` | 264 | 8946 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gtars/scripts/__init__.py` | 1 | 57 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gtars/scripts/_common.py` | 476 | 15694 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gtars/scripts/artifact_inspector.py` | 328 | 10849 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gtars/scripts/bed_validator.py` | 183 | 5432 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gtars/scripts/coverage_preflight.py` | 262 | 8482 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gtars/scripts/execution_plan.py` | 384 | 13027 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gtars/scripts/refget_digest_plan.py` | 311 | 10925 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/gtars/scripts/tokenizer_manifest.py` | 238 | 8560 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/histolab/SKILL.md` | 165 | 8788 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/histolab/references/core_capabilities.md` | 25 | 1824 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/histolab/references/filters_preprocessing.md` | 165 | 7632 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/histolab/references/slide_management.md` | 131 | 6169 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/histolab/references/tile_extraction.md` | 175 | 7726 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/histolab/references/tissue_masks.md` | 142 | 5815 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/histolab/references/typical_workflows.md` | 107 | 4756 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/histolab/references/visualization.md` | 181 | 6598 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hugging-science/SKILL.md` | 166 | 11816 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hugging-science/references/flagship-resources.md` | 83 | 6108 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hugging-science/references/review.md` | 93 | 5927 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hugging-science/references/topics-and-slugs.md` | 82 | 4588 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hugging-science/references/using-datasets.md` | 100 | 5195 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hugging-science/references/using-models.md` | 129 | 6851 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hugging-science/references/using-spaces.md` | 112 | 5286 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hugging-science/scripts/fetch_catalog.py` | 382 | 14260 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypogenic/assets/dataset_manifest.example.json` | 30 | 874 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypogenic/assets/result.example.json` | 18 | 448 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypogenic/assets/task_config.example.yaml` | 38 | 1325 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypogenic/references/datasets.md` | 152 | 6754 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypogenic/references/evaluation.md` | 158 | 5455 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypogenic/references/sources.md` | 107 | 8247 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypogenic/scripts/__init__.py` | 1 | 64 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypogenic/scripts/audit_dataset.py` | 412 | 13671 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypogenic/scripts/evaluate_local.py` | 250 | 7925 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypogenic/scripts/inspect_outputs.py` | 166 | 5771 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypogenic/scripts/plan_run.py` | 249 | 8527 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypogenic/scripts/validate_config.py` | 192 | 5878 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/SKILL.md` | 290 | 16622 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/assets/evidence_ledger_template.csv` | — | 581 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/assets/falsification_controls_template.json` | 116 | 5880 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/assets/hypothesis_record_template.json` | 331 | 13768 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/assets/operationalization_template.json` | 56 | 2208 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/assets/prediction_rival_matrix_template.csv` | — | 1638 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/assets/preregistration_scaffold_template.md` | 137 | 5102 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/assets/search_boundary_template.json` | 23 | 1114 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/assets/source_ledger.csv` | — | 15163 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/references/causal_inference_and_claims.md` | 190 | 7993 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/references/concepts_and_workflow.md` | 173 | 7341 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/references/ethics_safety_and_ai.md` | 216 | 10507 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/references/experimental_design_patterns.md` | 301 | 9765 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/references/hypothesis_quality_criteria.md` | 203 | 8035 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/references/literature_search_strategies.md` | 208 | 8046 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/references/preregistration_and_open_science.md` | 210 | 7751 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/references/security_validation.md` | 77 | 4199 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/references/source_ledger.md` | 124 | 10009 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/references/tool_reference.md` | 248 | 8397 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/scripts/_common.py` | 437 | 15316 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/scripts/audit_evidence_ledger.py` | 337 | 12069 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/scripts/check_falsification_controls.py` | 455 | 16477 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/scripts/check_operationalization.py` | 237 | 8086 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/scripts/generate_preregistration_scaffold.py` | 383 | 14287 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/scripts/lint_causal_claims.py` | 189 | 6809 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/scripts/validate_hypothesis_schema.py` | 1078 | 38955 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/hypothesis-generation/scripts/validate_prediction_matrix.py` | 286 | 9815 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/imaging-data-commons/SKILL.md` | 499 | 31452 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/imaging-data-commons/references/bigquery_guide.md` | 886 | 36297 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/imaging-data-commons/references/cli_guide.md` | 299 | 9536 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/imaging-data-commons/references/clinical_data_guide.md` | 336 | 12409 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/imaging-data-commons/references/cloud_storage_guide.md` | 344 | 14585 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/imaging-data-commons/references/dicomweb_guide.md` | 426 | 16504 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/imaging-data-commons/references/digital_pathology_guide.md` | 404 | 15665 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/imaging-data-commons/references/index_tables_guide.md` | 205 | 12382 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/imaging-data-commons/references/licensing_and_citation.md` | 236 | 10267 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/imaging-data-commons/references/mcp_guide.md` | 189 | 9634 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/imaging-data-commons/references/parquet_access_guide.md` | 226 | 10027 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/imaging-data-commons/references/rest_api_guide.md` | 644 | 34128 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/imaging-data-commons/references/sql_patterns.md` | 469 | 17297 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/imaging-data-commons/references/use_cases.md` | 273 | 8724 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/imaging-data-commons/scripts/check_version.py` | 138 | 5680 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/infographics/SKILL.md` | 370 | 15328 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/infographics/references/color_palettes.md` | 498 | 15030 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/infographics/references/design_principles.md` | 638 | 19483 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/infographics/references/infographic_type_catalog.md` | 162 | 5323 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/infographics/references/infographic_types.md` | 897 | 29323 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/infographics/references/iterative_refinement.md` | 136 | 4118 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/infographics/scripts/generate_infographic.py` | 303 | 12059 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/infographics/scripts/generate_infographic_ai.py` | 1364 | 57066 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/SKILL.md` | 383 | 18299 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/assets/templates/capa-record-template.json` | 99 | 2979 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/assets/templates/document-register-template.json` | 75 | 2122 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/assets/templates/evidence-manifest-template.json` | 65 | 2018 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/assets/templates/laboratory-scope-intake-template.json` | 111 | 3422 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/assets/templates/medical-laboratory-scope-intake-template.json` | 111 | 3536 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/assets/templates/procedures/CAPA-procedure-template.md` | 148 | 6517 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/assets/templates/procedures/document-control-procedure-template.md` | 132 | 6934 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/assets/templates/qmsr-transition-template.json` | 181 | 9651 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/assets/templates/quality-manual-template.md` | 182 | 9372 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/assets/templates/scope-intake-template.json` | 109 | 2975 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/assets/templates/supplier-controls-template.json` | 119 | 4323 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/assets/templates/traceability-matrix-template.json` | 154 | 4439 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/references/assurance-lanes.md` | 118 | 7285 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/references/evidence-architecture.md` | 282 | 13659 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/references/gap-analysis-checklist.md` | 347 | 19472 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/references/iso-13485.md` | 237 | 12257 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/references/iso-14971.md` | 177 | 9516 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/references/iso-15189.md` | 227 | 12450 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/references/iso-17025.md` | 221 | 12286 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/references/quality-manual-guide.md` | 282 | 11587 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/references/source-ledger.md` | 357 | 21190 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/scripts/_catalog.py` | 248 | 7735 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/scripts/_common.py` | 567 | 16800 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/scripts/audit_document_records.py` | 148 | 5518 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/scripts/check_capa.py` | 240 | 8909 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/scripts/check_qmsr_transition.py` | 160 | 5660 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/scripts/check_supplier_controls.py` | 166 | 5746 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/scripts/check_traceability.py` | 171 | 5646 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/scripts/gap_analyzer.py` | 177 | 5626 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/scripts/validate_evidence_manifest.py` | 246 | 8446 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/iso-standards-readiness/scripts/validate_scope_intake.py` | 209 | 7268 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lab-hardware-cad/SKILL.md` | 397 | 22830 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lab-hardware-cad/assets/standards.json` | 183 | 17240 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lab-hardware-cad/references/behavior-rigs.md` | 139 | 7769 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lab-hardware-cad/references/build123d-patterns.md` | 381 | 18231 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lab-hardware-cad/references/fabrication-limits.md` | 169 | 9255 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lab-hardware-cad/references/labware-adapters.md` | 204 | 10867 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lab-hardware-cad/references/microfluidics.md` | 167 | 9715 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lab-hardware-cad/references/optomechanics.md` | 148 | 7406 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lab-hardware-cad/references/validation.md` | 132 | 6825 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lab-hardware-cad/scripts/_common.py` | 683 | 27809 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lab-hardware-cad/scripts/check.py` | 668 | 28526 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lab-hardware-cad/scripts/gen.py` | 263 | 10733 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lab-hardware-cad/scripts/snapshot.py` | 278 | 10909 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/labarchive-integration/SKILL.md` | 246 | 11741 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/labarchive-integration/references/api_reference.md` | 281 | 13044 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/labarchive-integration/references/authentication_guide.md` | 213 | 9604 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/labarchive-integration/references/integrations.md` | 169 | 6912 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/labarchive-integration/references/sources.md` | 251 | 11297 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/labarchive-integration/scripts/entry_operations.py` | 386 | 13126 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/labarchive-integration/scripts/notebook_operations.py` | 451 | 15659 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/labarchive-integration/scripts/setup_config.py` | 262 | 8739 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lamindb/SKILL.md` | 154 | 8202 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lamindb/references/annotation-validation.md` | 158 | 6943 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lamindb/references/core-concepts.md` | 129 | 5121 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lamindb/references/data-management.md` | 112 | 4812 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lamindb/references/integrations.md` | 137 | 6618 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lamindb/references/ontologies.md` | 128 | 5817 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lamindb/references/setup-deployment.md` | 141 | 6379 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/lamindb/references/sources.md` | 45 | 3090 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latchbio-integration/SKILL.md` | 254 | 10008 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latchbio-integration/references/data-management.md` | 265 | 8001 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latchbio-integration/references/latch-mcp.md` | 161 | 4705 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latchbio-integration/references/nextflow-snakemake.md` | 258 | 8564 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latchbio-integration/references/operations-and-debugging.md` | 355 | 10438 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latchbio-integration/references/registry.md` | 279 | 7667 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latchbio-integration/references/resource-configuration.md` | 279 | 7908 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latchbio-integration/references/ui-and-automation.md` | 360 | 9926 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latchbio-integration/references/verified-workflows.md` | 226 | 6631 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latchbio-integration/references/workflow-creation.md` | 292 | 9249 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latchbio-integration/scripts/inspect_latch_sdk.py` | 292 | 9208 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/SKILL.md` | 201 | 10624 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/assets/baposter_template.tex` | — | 8030 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/assets/beamerposter_template.tex` | — | 8280 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/assets/poster_quality_checklist.md` | 361 | 11606 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/assets/tikzposter_template.tex` | — | 8396 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/references/README.md` | 57 | 3026 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/references/ai_graphics_for_posters.md` | 117 | 6613 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/references/compilation_and_quality_control.md` | 169 | 8283 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/references/latex_poster_packages.md` | 753 | 19908 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/references/latex_poster_reference.md` | 246 | 7693 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/references/poster_content_guide.md` | 758 | 21156 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/references/poster_design_principles.md` | 765 | 22881 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/references/poster_layout_design.md` | 904 | 22863 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/references/poster_patterns_and_presentation.md` | 86 | 2998 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/scripts/generate_schematic.py` | 201 | 7782 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/scripts/generate_schematic_ai.py` | 857 | 35684 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/latex-posters/scripts/review_poster.sh` | 144 | 6481 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/liteparse/SKILL.md` | 324 | 12382 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/liteparse/references/api_reference.md` | 229 | 8514 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/liteparse/references/choosing_a_parser.md` | 32 | 1878 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/liteparse/references/cli_reference.md` | 138 | 5164 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/liteparse/references/ocr_and_formats.md` | 135 | 6190 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/liteparse/references/output_formats.md` | 104 | 4744 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/liteparse/scripts/batch_parse_dir.py` | 189 | 5710 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/literature-review/SKILL.md` | 229 | 12869 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/literature-review/assets/review_template.md` | 419 | 13769 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/literature-review/references/citation_styles.md` | 177 | 7627 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/literature-review/references/core_workflow.md` | 268 | 11876 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/literature-review/references/database_strategies.md` | 183 | 10431 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/literature-review/references/example_workflow.md` | 71 | 3078 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/literature-review/references/search_and_citation.md` | 93 | 4685 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/literature-review/scripts/generate_pdf.py` | 107 | 4990 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/literature-review/scripts/generate_schematic.py` | 201 | 7782 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/literature-review/scripts/generate_schematic_ai.py` | 857 | 35684 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/literature-review/scripts/search_databases.py` | 266 | 8769 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/literature-review/scripts/verify_citations.py` | 198 | 9960 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/mageck/SKILL.md` | 124 | 8610 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/mageck/references/design.md` | 48 | 2996 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/mageck/references/runtime.md` | 54 | 3518 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/mageck/scripts/screen_analysis.py` | 259 | 14068 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/marine-carbonate-chemistry/SKILL.md` | 159 | 9548 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/marine-carbonate-chemistry/references/chemistry-decisions.md` | 101 | 6520 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/marine-carbonate-chemistry/references/input-and-results.md` | 78 | 4827 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/marine-carbonate-chemistry/scripts/solve_carbonate.py` | 222 | 12190 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/SKILL.md` | 343 | 16691 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/assets/examples/example-research-report.md` | 93 | 3509 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/current-rendering.md` | 149 | 7744 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/architecture.md` | 119 | 5092 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/block.md` | 182 | 5138 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/c4.md` | 149 | 6815 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/class.md` | 251 | 8840 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/complex_examples.md` | 384 | 17248 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/er.md` | 229 | 8237 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/flowchart.md` | 182 | 7203 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/gantt.md` | 143 | 6101 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/git_graph.md` | 79 | 2294 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/kanban.md` | 112 | 4047 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/mindmap.md` | 79 | 2516 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/packet.md` | 65 | 2485 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/pie.md` | 57 | 1961 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/quadrant.md` | 75 | 2702 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/radar.md` | 68 | 2851 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/requirement.md` | 97 | 3121 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/sankey.md` | 77 | 2691 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/sequence.md` | 182 | 6052 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/state.md` | 155 | 5822 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/timeline.md` | 102 | 4583 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/treemap.md` | 75 | 2652 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/user_journey.md` | 113 | 5302 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/xy_chart.md` | 62 | 2655 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/diagrams/zenuml.md` | 76 | 2568 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/markdown_style_guide.md` | 722 | 33195 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/references/mermaid_style_guide.md` | 473 | 27258 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/templates/decision_record.md` | 213 | 7323 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/templates/how_to_guide.md` | 277 | 7295 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/templates/issue.md` | 301 | 11915 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/templates/kanban.md` | 223 | 10826 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/templates/presentation.md` | 314 | 8303 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/templates/project_documentation.md` | 414 | 11795 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/templates/pull_request.md` | 319 | 12131 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/templates/research_paper.md` | 306 | 10361 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markdown-mermaid-writing/templates/status_report.md` | 187 | 7336 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/SKILL.md` | 373 | 15349 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/assets/FORMATTING_GUIDE.md` | 166 | 5906 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/assets/claims_ledger_template.csv` | — | 957 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/assets/competitor_feature_matrix_template.csv` | — | 683 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/assets/consistency_check_template.csv` | — | 432 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/assets/forecast_sensitivity_template.json` | 90 | 1807 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/assets/market_report_template.tex` | — | 10045 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/assets/market_research.sty` | — | 6501 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/assets/market_sizing_scenarios_template.json` | 129 | 3177 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/assets/report_manifest_template.json` | 27 | 882 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/assets/source_ledger_template.csv` | — | 1353 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/references/data_analysis_patterns.md` | 292 | 10025 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/references/evidence_model.md` | 148 | 6139 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/references/methods_and_ethics.md` | 170 | 8087 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/references/official_data_sources.md` | 207 | 10797 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/references/report_structure_guide.md` | 283 | 8630 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/references/sources.md` | 90 | 10716 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/references/visual_generation_guide.md` | 158 | 5237 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/scripts/_common.py` | 314 | 11213 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/scripts/audit_claim_citations.py` | 326 | 11051 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/scripts/calculate_market_sizing.py` | 389 | 13738 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/scripts/check_unit_consistency.py` | 221 | 7118 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/scripts/forecast_sensitivity.py` | 326 | 11102 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/scripts/generate_report_scaffold.py` | 453 | 15284 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/scripts/validate_competitor_matrix.py` | 223 | 7807 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/market-research-reports/scripts/validate_evidence_ledger.py` | 291 | 9202 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markitdown/SKILL.md` | 284 | 12202 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markitdown/references/api_reference.md` | 418 | 11907 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markitdown/references/file_formats.md` | 296 | 11736 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markitdown/references/mcp_and_plugins.md` | 243 | 7267 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markitdown/references/migration.md` | 368 | 9252 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markitdown/references/security.md` | 246 | 10459 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markitdown/references/workflows.md` | 309 | 8230 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markitdown/scripts/batch_convert.py` | 354 | 10522 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markitdown/scripts/convert_literature.py` | 405 | 12069 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/markitdown/scripts/inspect_installation.py` | 162 | 4889 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matchms/SKILL.md` | 310 | 12821 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matchms/references/filtering.md` | 312 | 12206 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matchms/references/importing_exporting.md` | 349 | 10834 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matchms/references/migration.md` | 389 | 8557 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matchms/references/similarity.md` | 448 | 14080 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matchms/references/sources.md` | 167 | 9854 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matchms/references/workflows.md` | 471 | 14273 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matchms/scripts/library_search.py` | 624 | 21090 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/SKILL.md` | 310 | 16551 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/assets/project_manifest_template.json` | 33 | 723 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/assets/python_compatibility_r2026a.json` | 27 | 786 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/assets/reproducibility_manifest_template.json` | 32 | 787 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/references/data-import-export.md` | 236 | 9763 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/references/executing-scripts.md` | 219 | 10420 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/references/graphics-visualization.md` | 183 | 7480 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/references/mathematics.md` | 212 | 8572 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/references/matrices-arrays.md` | 234 | 8485 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/references/octave-compatibility.md` | 212 | 8523 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/references/programming.md` | 232 | 10891 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/references/python-integration.md` | 264 | 10958 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/scripts/_common.py` | 264 | 8798 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/scripts/generate_function_scaffold.py` | 165 | 4955 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/scripts/inventory_mat_file.py` | 355 | 12537 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/scripts/plan_batch_command.py` | 271 | 9866 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/scripts/plan_python_compatibility.py` | 176 | 6566 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/scripts/reproducibility_report.py` | 233 | 7966 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/scripts/scan_m_code.py` | 433 | 13951 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matlab/scripts/validate_project_manifest.py` | 348 | 12255 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matplotlib/SKILL.md` | 435 | 16615 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matplotlib/references/api_reference.md` | 410 | 11879 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matplotlib/references/common_issues.md` | 581 | 15170 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matplotlib/references/plot_types.md` | 514 | 14847 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matplotlib/references/styling_guide.md` | 641 | 16060 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matplotlib/scripts/plot_template.py` | 411 | 12680 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/matplotlib/scripts/style_configurator.py` | 430 | 14208 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/medchem/SKILL.md` | 355 | 15732 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/medchem/references/api_guide.md` | 364 | 14042 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/medchem/references/rules_catalog.md` | 333 | 11647 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/medchem/scripts/filter_molecules.py` | 330 | 13637 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/modal/SKILL.md` | 496 | 18015 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/modal/references/api_reference.md` | 253 | 8692 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/modal/references/examples.md` | 333 | 10551 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/modal/references/functions.md` | 298 | 8513 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/modal/references/getting-started.md` | 179 | 4784 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/modal/references/gpu.md` | 203 | 6668 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/modal/references/images.md` | 275 | 7427 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/modal/references/resources.md` | 125 | 3237 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/modal/references/scaling.md` | 199 | 6605 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/modal/references/scheduled-jobs.md` | 157 | 4430 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/modal/references/volumes.md` | 269 | 6956 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/modal/references/web-endpoints.md` | 294 | 8373 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/molecular-dynamics/SKILL.md` | 477 | 18971 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/molecular-dynamics/references/mdanalysis_analysis.md` | 260 | 9393 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/molecular-dynamics/references/system_preparation.md` | 86 | 4889 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/molfeat/SKILL.md` | 181 | 9489 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/molfeat/references/api_reference.md` | 141 | 7386 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/molfeat/references/available_featurizers.md` | 77 | 5113 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/molfeat/references/choosing_a_featurizer.md` | 101 | 5051 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/molfeat/references/examples.md` | 142 | 5387 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ncats-arax/SKILL.md` | 192 | 9136 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ncats-arax/references/output-schema.md` | 197 | 8388 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ncats-arax/references/query-contract.md` | 169 | 7924 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ncats-arax/scripts/arax_client.py` | 2109 | 85619 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/networkx/SKILL.md` | 476 | 16991 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/networkx/references/algorithms.md` | 433 | 13797 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/networkx/references/generators.md` | 397 | 9989 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/networkx/references/graph-basics.md` | 297 | 7814 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/networkx/references/io.md` | 493 | 15267 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/networkx/references/review.md` | 91 | 6204 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/networkx/references/visualization.md` | 545 | 14121 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/SKILL.md` | 358 | 15528 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/references/bio_module.md` | 250 | 8204 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/references/complexity.md` | 212 | 7451 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/references/ecg_cardiac.md` | 197 | 7161 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/references/eda.md` | 200 | 8034 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/references/eeg.md` | 204 | 7309 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/references/emg.md` | 173 | 6929 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/references/eog.md` | 154 | 5294 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/references/epochs_events.md` | 204 | 7486 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/references/hrv.md` | 218 | 9263 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/references/ppg.md` | 197 | 7302 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/references/rsp.md` | 212 | 6897 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/references/signal_processing.md` | 164 | 7099 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/scripts/_common.py` | 567 | 18958 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/scripts/ecg_hrv_pipeline.py` | 322 | 11842 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/scripts/eda_pipeline.py` | 301 | 10576 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/scripts/generate_synthetic.py` | 221 | 7584 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/scripts/inspect_signal.py` | 362 | 13519 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/scripts/plan_epochs.py` | 290 | 10626 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neurokit2/scripts/validate_multimodal.py` | 386 | 14283 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/assets/analysis_template.py` | 271 | 9547 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/references/ANALYSIS.md` | 398 | 11384 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/references/AUTOMATED_CURATION.md` | 122 | 6404 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/references/MOTION_CORRECTION.md` | 102 | 4703 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/references/PREPROCESSING.md` | 92 | 4884 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/references/QUALITY_METRICS.md` | 120 | 6392 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/references/SPIKE_SORTING.md` | 112 | 5960 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/references/api_reference.md` | 237 | 8083 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/references/plotting_guide.md` | 459 | 11974 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/scripts/_common.py` | 50 | 2748 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/scripts/compute_metrics.py` | 175 | 5629 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/scripts/explore_recording.py` | 175 | 5877 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/scripts/export_to_phy.py` | 82 | 2700 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/scripts/neuropixels_pipeline.py` | 381 | 12849 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/scripts/preprocess_recording.py` | 135 | 4794 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/neuropixels-analysis/scripts/run_sorting.py` | 102 | 2723 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nextflow/SKILL.md` | 222 | 14939 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nextflow/references/configuration.md` | 278 | 12974 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nextflow/references/containers.md` | 96 | 5426 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nextflow/references/developing.md` | 307 | 17038 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nextflow/references/language.md` | 335 | 18642 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nextflow/references/nf-core-tools.md` | 133 | 7002 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nextflow/references/running-pipelines.md` | 136 | 8108 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nextflow/references/testing.md` | 209 | 9219 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nmrglue/SKILL.md` | 138 | 8448 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nmrglue/assets/processing.json` | 15 | 364 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nmrglue/references/acquisition-and-validation.md` | 92 | 6157 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nmrglue/scripts/process_1d.py` | 190 | 10787 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nwb-conversion/SKILL.md` | 112 | 7581 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nwb-conversion/assets/session-template.json` | 39 | 1340 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nwb-conversion/references/input-contract.md` | 87 | 4842 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nwb-conversion/references/upstream-review.md` | 51 | 4023 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/nwb-conversion/scripts/convert_session.py` | 249 | 16098 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/omero-integration/SKILL.md` | 252 | 11142 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/omero-integration/references/advanced.md` | 289 | 10671 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/omero-integration/references/connection.md` | 308 | 10925 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/omero-integration/references/data_access.md` | 369 | 10116 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/omero-integration/references/image_processing.md` | 287 | 7908 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/omero-integration/references/metadata.md` | 317 | 9364 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/omero-integration/references/rois.md` | 298 | 9064 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/omero-integration/references/scripts.md` | 307 | 8886 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/omero-integration/references/sources.md` | 219 | 11116 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/omero-integration/references/tables.md` | 275 | 8839 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/omero-integration/scripts/export_image_metadata.py` | 576 | 17522 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/omero-integration/scripts/inventory.py` | 302 | 8364 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/omero-integration/scripts/omero_common.py` | 493 | 14502 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/omero-integration/scripts/plan_transfer.py` | 400 | 12286 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/omero-integration/scripts/validate_config.py` | 140 | 4146 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/onekgpd/SKILL.md` | 429 | 22564 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/onekgpd/references/annotation_vocabularies.md` | 192 | 4777 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/onekgpd/references/onekgpd_commands.md` | 357 | 18164 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/onekgpd/scripts/onekgpd_api.py` | 844 | 32584 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/onekgpd/scripts/onekgpd_meta.py` | 485 | 19389 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ontology-term-resolution/SKILL.md` | 234 | 14593 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ontology-term-resolution/references/companion-apis.md` | 183 | 9592 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ontology-term-resolution/references/curation-rules.md` | 115 | 6081 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ontology-term-resolution/references/ols4-api.md` | 124 | 7673 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ontology-term-resolution/references/ontology-registry.md` | 117 | 6285 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ontology-term-resolution/scripts/id_client.py` | 316 | 11810 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ontology-term-resolution/scripts/lookup_prefix.py` | 210 | 6435 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ontology-term-resolution/scripts/map_terms.py` | 233 | 7521 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ontology-term-resolution/scripts/ols_client.py` | 410 | 15838 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ontology-term-resolution/scripts/resolve_terms.py` | 264 | 8516 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ontology-term-resolution/scripts/validate_terms.py` | 324 | 10969 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/ontology-term-resolution/scripts/zooma_client.py` | 144 | 5369 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/open-notebook/SKILL.md` | 212 | 11357 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/open-notebook/references/api_reference.md` | 291 | 19312 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/open-notebook/references/architecture.md` | 89 | 5046 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/open-notebook/references/examples.md` | 182 | 8426 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/open-notebook/scripts/_common.py` | 45 | 1536 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/open-notebook/scripts/chat_interaction.py` | 93 | 3596 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/open-notebook/scripts/notebook_management.py` | 72 | 2691 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/open-notebook/scripts/source_ingestion.py` | 144 | 6148 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/openpiv/SKILL.md` | 495 | 19066 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/openpiv/references/advanced_algorithms.md` | 288 | 15191 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/openpiv/scripts/__init__.py` | 1 | 29 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/openpiv/scripts/analyze.py` | 153 | 6268 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/openpiv/scripts/run_example.py` | 78 | 2875 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/openpiv/scripts/runner.py` | 268 | 10306 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/SKILL.md` | 354 | 15207 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/references/api_reference.md` | 396 | 12935 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/references/liquid_handling.md` | 434 | 13245 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/references/migration-api-2-19-to-2-29.md` | 336 | 8711 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/references/modules_and_deck.md` | 429 | 12156 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/references/protocol_authoring.md` | 355 | 11685 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/references/sources.md` | 172 | 9295 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/references/validation_and_operations.md` | 319 | 10398 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/requirements-flex.txt` | 1 | 18 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/requirements-ot2.txt` | 1 | 17 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/scripts/absorbance_reader_template.py` | 82 | 2329 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/scripts/basic_protocol_template.py` | 68 | 1851 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/scripts/ot2_basic_protocol_template.py` | 63 | 1706 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/scripts/pcr_setup_template.py` | 152 | 4774 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/scripts/runtime_parameters_template.py` | 111 | 3295 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/opentrons-integration/scripts/serial_dilution_template.py` | 116 | 3420 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/SKILL.md` | 207 | 13786 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/references/code_transformation_patterns.md` | 308 | 10031 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/references/cucim.md` | 688 | 21586 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/references/cudf.md` | 769 | 21181 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/references/cugraph.md` | 752 | 27992 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/references/cuml.md` | 721 | 25020 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/references/cupy.md` | 674 | 22116 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/references/cuspatial.md` | 432 | 15460 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/references/cuvs.md` | 697 | 22782 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/references/cuxfilter.md` | 605 | 19257 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/references/decision_framework.md` | 234 | 16091 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/references/installation.md` | 137 | 5656 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/references/kvikio.md` | 658 | 20575 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/references/numba.md` | 825 | 26944 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/references/raft.md` | 318 | 12050 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/optimize-for-gpu/references/warp.md` | 637 | 20821 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pacsomatic/LICENSE` | 21 | 1068 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pacsomatic/SKILL.md` | 114 | 6477 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pacsomatic/config.yaml` | 31 | 1060 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pacsomatic/references/agent-playbook.md` | 31 | 2045 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pacsomatic/references/config-and-output.md` | 98 | 5984 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pacsomatic/references/pacsomatic_guide.md` | 76 | 5340 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pacsomatic/scripts/run_pacsomatic.py` | 891 | 36728 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/SKILL.md` | 316 | 26136 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/arxiv.md` | 280 | 12155 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/biorxiv.md` | 170 | 6836 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/biostudies.md` | 124 | 4049 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/core.md` | 159 | 4757 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/crossref.md` | 188 | 5642 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/doaj.md` | 123 | 4348 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/europepmc.md` | 232 | 9215 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/figshare.md` | 94 | 3125 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/medrxiv.md` | 132 | 5155 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/openalex.md` | 181 | 5635 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/opencitations.md` | 143 | 4734 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/pmc.md` | 204 | 7288 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/pubmed.md` | 130 | 4654 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/pubtator.md` | 155 | 4657 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/ror.md` | 127 | 4348 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/semantic-scholar.md` | 209 | 7220 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/unpaywall.md` | 113 | 3572 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/references/zenodo.md` | 113 | 3928 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/scripts/_common.py` | 227 | 8377 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/scripts/arxiv_atom.py` | 205 | 8188 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/scripts/jats_to_text.py` | 324 | 11304 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/scripts/openalex_abstract.py` | 169 | 6425 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paper-lookup/scripts/paginate.py` | 521 | 19657 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paperclip/SKILL.md` | 235 | 12966 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paperclip/references/cli-reference.md` | 179 | 9567 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paperclip/references/installation.md` | 161 | 7490 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paperclip/references/map-reduce.md` | 123 | 7119 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paperclip/references/python-sdk.md` | 304 | 15945 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paperclip/references/repos-and-workspace.md` | 190 | 8793 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paperclip/references/search-and-retrieval.md` | 178 | 9345 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paperzilla/SKILL.md` | 253 | 9302 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/paperzilla/references/cli-contracts.md` | 102 | 7339 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/parallel-web/SKILL.md` | 158 | 8880 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/parallel-web/references/api-contracts.md` | 75 | 7725 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/parallel-web/references/data-enrichment.md` | 108 | 4358 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/parallel-web/references/deep-research.md` | 94 | 3939 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/parallel-web/references/findall.md` | 83 | 3094 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/parallel-web/references/monitor.md` | 87 | 4039 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/parallel-web/references/web-extract.md` | 64 | 2995 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/parallel-web/references/web-search.md` | 106 | 5191 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathml/SKILL.md` | 264 | 13103 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathml/references/data_management.md` | 390 | 13560 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathml/references/graphs.md` | 352 | 11567 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathml/references/image_loading.md` | 333 | 11591 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathml/references/machine_learning.md` | 415 | 14065 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathml/references/multiparametric.md` | 381 | 13935 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathml/references/preprocessing.md` | 376 | 12260 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathml/scripts/_common.py` | 401 | 12692 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathml/scripts/image_qc.py` | 327 | 11238 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathml/scripts/plan_inference.py` | 282 | 9721 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathml/scripts/plan_pipeline.py` | 276 | 11320 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathml/scripts/slide_manifest.py` | 411 | 14530 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathml/scripts/validate_spatial_schema.py` | 431 | 16809 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathogen-variant-surveillance/SKILL.md` | 183 | 10817 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathogen-variant-surveillance/references/lapis-api.md` | 160 | 10992 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathogen-variant-surveillance/references/lineage-nomenclature.md` | 89 | 5753 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathogen-variant-surveillance/references/surveillance-caveats.md` | 90 | 6259 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathogen-variant-surveillance/scripts/lapis_client.py` | 787 | 30484 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathogen-variant-surveillance/scripts/lineage_prevalence.py` | 333 | 15201 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathogen-variant-surveillance/scripts/mutation_profile.py` | 233 | 10616 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathogen-variant-surveillance/scripts/reporting_lag.py` | 160 | 8232 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathogen-variant-surveillance/scripts/resolve_lineage.py` | 207 | 7599 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathway-enrichment/SKILL.md` | 243 | 16726 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathway-enrichment/references/databases-and-gene-sets.md` | 170 | 9025 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathway-enrichment/references/gseapy.md` | 195 | 9856 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathway-enrichment/references/interpretation.md` | 134 | 7511 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathway-enrichment/references/verified-api.md` | 134 | 8265 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pathway-enrichment/scripts/run_enrichment.py` | 266 | 13605 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/SKILL.md` | 317 | 13853 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/assets/citation_references_template.csv` | — | 196 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/assets/claim_evidence_matrix_template.csv` | — | 745 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/assets/reporting_checklist_template.csv` | — | 968 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/assets/reporting_guidelines.json` | 489 | 14452 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/assets/review_intake_template.json` | 52 | 1290 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/assets/review_scaffold_template.md` | 68 | 3025 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/assets/source_ledger.csv` | — | 13407 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/assets/statistical_reproducibility_template.json` | 210 | 7281 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/assets/study_profile_template.json` | 12 | 197 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/references/common_issues.md` | 257 | 13999 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/references/ethical_review_practice.md` | 235 | 12209 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/references/reporting_standards.md` | 253 | 15438 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/references/security_validation.md` | 78 | 4166 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/references/statistical_reproducibility.md` | 329 | 11755 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/references/tool_reference.md` | 261 | 9670 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/scripts/_common.py` | 398 | 13896 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/scripts/audit_citations.py` | 207 | 7097 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/scripts/audit_statistics_reproducibility.py` | 305 | 10455 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/scripts/generate_review_scaffold.py` | 81 | 2634 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/scripts/lint_review.py` | 254 | 9085 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/scripts/select_reporting_guidelines.py` | 383 | 13594 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/scripts/validate_claim_evidence.py` | 221 | 7083 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/peer-review/scripts/validate_review_intake.py` | 453 | 14486 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pennylane/SKILL.md` | 141 | 7218 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pennylane/references/advanced_features.md` | 187 | 7874 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pennylane/references/devices_backends.md` | 172 | 9093 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pennylane/references/getting_started.md` | 112 | 4048 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pennylane/references/optimization.md` | 165 | 6860 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pennylane/references/quantum_chemistry.md` | 154 | 7645 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pennylane/references/quantum_circuits.md` | 135 | 5064 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pennylane/references/quantum_ml.md` | 147 | 6647 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/phylogenetics/SKILL.md` | 177 | 9393 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/phylogenetics/references/iqtree_inference.md` | 154 | 7330 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/phylogenetics/scripts/phylogenetic_analysis.py` | 279 | 12971 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/SKILL.md` | 112 | 8324 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/compaction.md` | 78 | 5821 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/custom-provider.md` | 134 | 9248 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/development.md` | 71 | 1946 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/environment-variables.md` | 62 | 4142 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/extensions.md` | 191 | 20168 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/json.md` | 79 | 3722 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/keybindings.md` | 60 | 5701 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/llama-cpp.md` | 71 | 3510 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/mcp.md` | 70 | 6020 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/models.md` | 119 | 9627 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/packages.md` | 105 | 6384 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/pi-interview.md` | 127 | 8116 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/pi-mcp-adapter.md` | 204 | 24493 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/pi-subagents.md` | 381 | 45865 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/pi-web-access.md` | 112 | 15347 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/prompt-templates.md` | 50 | 1803 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/rpc.md` | 97 | 9577 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/sdk.md` | 165 | 13364 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/security.md` | 54 | 4776 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/session-format.md` | 66 | 6285 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/sessions.md` | 58 | 3054 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/settings.md` | 109 | 8561 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/shell-aliases.md` | 22 | 772 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/skills.md` | 87 | 4163 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/terminal-setup.md` | 89 | 4454 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/termux.md` | 33 | 1364 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/themes.md` | 21 | 2295 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/tmux.md` | 46 | 1783 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/tui.md` | 99 | 7878 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/usage.md` | 133 | 8815 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pi-agent/references/windows.md` | 25 | 1140 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/SKILL.md` | 278 | 17574 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/assets/nca-reporting-checklist.md` | 72 | 3572 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/assets/popk-analysis-plan.md` | 136 | 5140 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/references/antimicrobial-and-tdm.md` | 49 | 3177 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/references/bioequivalence.md` | 49 | 3293 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/references/dataset-standards.md` | 51 | 3328 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/references/ddi-and-qt.md` | 53 | 3054 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/references/nca-conventions.md` | 49 | 3326 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/references/pbpk.md` | 51 | 3542 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/references/pd-and-exposure-response.md` | 52 | 3293 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/references/population-pk.md` | 58 | 3613 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/references/regulatory-guidance.md` | 32 | 3821 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/references/software-ecosystem.md` | 64 | 3964 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/references/source-ledger.md` | 57 | 4325 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/references/special-populations.md` | 43 | 3123 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/references/structural-models.md` | 69 | 4305 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/references/tmdd-and-biologics.md` | 55 | 3392 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/scripts/_common.py` | 353 | 11971 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/scripts/_models.py` | 706 | 27973 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/scripts/allometry_and_fih.py` | 343 | 16823 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/scripts/bioequivalence.py` | 420 | 18062 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/scripts/check_popk_dataset.py` | 418 | 18138 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/scripts/ddi_static.py` | 387 | 18886 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/scripts/exposure_response.py` | 353 | 16294 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/scripts/fit_compartmental.py` | 567 | 22593 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/scripts/nca.py` | 609 | 24915 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/scripts/simulate_regimen.py` | 345 | 17629 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pkpd-modeling/scripts/tdm_bayes.py` | 310 | 13300 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/polars-bio/SKILL.md` | 226 | 12878 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/polars-bio/references/bioframe_migration.md` | 96 | 4887 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/polars-bio/references/configuration.md` | 88 | 4405 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/polars-bio/references/file_io.md` | 210 | 11758 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/polars-bio/references/interval_operations.md` | 151 | 7369 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/polars-bio/references/pileup_operations.md` | 118 | 6008 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/polars-bio/references/sql_processing.md` | 116 | 5714 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/polars/SKILL.md` | 437 | 13139 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/polars/references/best_practices.md` | 662 | 15601 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/polars/references/core_concepts.md` | 387 | 9335 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/polars/references/io_guide.md` | 622 | 15893 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/polars/references/operations.md` | 627 | 14025 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/polars/references/pandas_migration.md` | 424 | 13823 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/polars/references/review.md` | 72 | 5244 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/polars/references/transformations.md` | 598 | 14431 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/SKILL.md` | 296 | 12459 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/assets/generation_dependencies.json` | 5 | 70 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/assets/poster_manifest_template.json` | 154 | 4494 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/assets/poster_quality_checklist.md` | 194 | 8710 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/references/manifest_spec.md` | 300 | 9406 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/references/poster_content_guide.md` | 176 | 7789 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/references/poster_design_principles.md` | 226 | 10566 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/references/poster_layout_design.md` | 201 | 8607 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/references/pptx_security.md` | 202 | 8913 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/references/security_validation.md` | 101 | 4429 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/references/source_ledger.md` | 283 | 14826 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/scripts/_common.py` | 397 | 13542 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/scripts/_manifest.py` | 1324 | 46762 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/scripts/_pptx.py` | 1484 | 54581 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/scripts/check_layout.py` | 179 | 5952 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/scripts/check_palette.py` | 142 | 4856 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/scripts/generate_poster.py` | 432 | 15401 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/scripts/inspect_pptx.py` | 40 | 1254 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/scripts/inventory_images.py` | 252 | 9603 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/scripts/plan_export.py` | 210 | 9265 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pptx-posters/scripts/validate_manifest.py` | 55 | 1646 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primekg/SKILL.md` | 170 | 9659 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primekg/references/data-contract.md` | 135 | 7665 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primekg/scripts/query_primekg.py` | 214 | 9804 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primer-design/SKILL.md` | 278 | 16361 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primer-design/assets/assay-report-template.md` | 56 | 2440 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primer-design/assets/demo-template.fasta` | — | 577 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primer-design/assets/qpcr-config.json` | 19 | 233 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primer-design/assets/requirements.txt` | 1 | 18 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primer-design/references/design-workflows.md` | 177 | 10570 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primer-design/references/input-contract.md` | 206 | 11910 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primer-design/references/sources.md` | 74 | 4552 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primer-design/references/specificity.md` | 181 | 10559 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primer-design/references/thermodynamics.md` | 119 | 7172 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primer-design/scripts/_common.py` | 134 | 5626 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primer-design/scripts/_specificity.py` | 395 | 20595 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primer-design/scripts/check_thermodynamics.py` | 136 | 8742 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primer-design/scripts/design_primers.py` | 262 | 15676 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/primer-design/scripts/screen_specificity.py` | 180 | 11007 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/protocolsio-integration/SKILL.md` | 277 | 13519 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/protocolsio-integration/assets/protocol-snapshot.schema.json` | 213 | 4295 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/protocolsio-integration/references/additional_features.md` | 216 | 10015 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/protocolsio-integration/references/authentication.md` | 138 | 6564 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/protocolsio-integration/references/discussions.md` | 192 | 6562 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/protocolsio-integration/references/file_manager.md` | 270 | 10457 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/protocolsio-integration/references/protocols_api.md` | 280 | 11571 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/protocolsio-integration/references/workspaces.md` | 204 | 8266 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/protocolsio-integration/scripts/__init__.py` | 1 | 76 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/protocolsio-integration/scripts/_common.py` | 614 | 20285 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/protocolsio-integration/scripts/pagination_helper.py` | 248 | 7665 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/protocolsio-integration/scripts/plan_write_request.py` | 698 | 23559 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/protocolsio-integration/scripts/protocols_read.py` | 502 | 15937 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/protocolsio-integration/scripts/validate_auth_config.py` | 128 | 3529 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/protocolsio-integration/scripts/validate_protocol_json.py` | 360 | 12380 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/SKILL.md` | 386 | 15640 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/references/environments.md` | 286 | 10933 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/references/integration.md` | 198 | 9592 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/references/native-5.md` | 146 | 8307 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/references/policies.md` | 185 | 7415 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/references/training.md` | 329 | 13332 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/references/vectorization.md` | 216 | 8899 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/scripts/__init__.py` | 1 | 62 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/scripts/_common.py` | 199 | 6668 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/scripts/benchmark_vectorization.py` | 244 | 8332 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/scripts/env_contract_validator.py` | 198 | 6892 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/scripts/env_template.py` | 210 | 7251 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/scripts/inspect_checkpoint.py` | 229 | 7032 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/scripts/repro_plan.py` | 177 | 6038 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/scripts/train_template.py` | 296 | 10623 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pufferlib/scripts/validate_plan.py` | 577 | 18879 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pybamm/SKILL.md` | 114 | 7285 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pybamm/assets/chen2020-protocol.json` | 13 | 340 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pybamm/references/protocol-and-comparison.md` | 137 | 8330 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pybamm/scripts/simulate_battery.py` | 214 | 13242 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pycalphad/SKILL.md` | 134 | 8194 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pycalphad/assets/equilibrium.json` | 14 | 443 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pycalphad/assets/ideal-cu-ni.tdb` | — | 702 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pycalphad/references/model-and-validation.md` | 169 | 10048 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pycalphad/scripts/equilibrate.py` | 184 | 11112 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydeseq2/SKILL.md` | 179 | 10507 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydeseq2/references/analysis_patterns.md` | 106 | 5188 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydeseq2/references/api_reference.md` | 157 | 8990 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydeseq2/references/core_workflow_steps.md` | 72 | 3493 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydeseq2/references/workflow_guide.md` | 184 | 9179 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydeseq2/scripts/run_deseq2_analysis.py` | 466 | 17909 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydicom/SKILL.md` | 428 | 19041 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydicom/references/common_tags.md` | 299 | 13364 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydicom/references/transfer_syntaxes.md` | 384 | 15166 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydicom/scripts/__init__.py` | 1 | 60 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydicom/scripts/_common.py` | 916 | 29812 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydicom/scripts/anonymize_dicom.py` | 718 | 26110 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydicom/scripts/deidentification_audit.py` | 380 | 13090 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydicom/scripts/dicom_inventory.py` | 405 | 13774 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydicom/scripts/dicom_to_image.py` | 487 | 16946 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydicom/scripts/extract_metadata.py` | 339 | 11846 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydicom/scripts/pixel_frame_planner.py` | 313 | 10659 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydicom/scripts/transfer_syntax_inspector.py` | 245 | 7881 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pydicom/scripts/uid_mapping_validator.py` | 242 | 8681 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyhealth/SKILL.md` | 142 | 8227 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyhealth/assets/starter_pipeline.py` | 108 | 3870 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyhealth/references/datasets.md` | 114 | 5343 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyhealth/references/examples.md` | 155 | 7099 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyhealth/references/installation.md` | 90 | 4524 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyhealth/references/medcode.md` | 77 | 3645 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyhealth/references/models.md` | 100 | 5888 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyhealth/references/tasks.md` | 105 | 6610 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/SKILL.md` | 244 | 11895 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/assets/protocol-manifest.schema.json` | 368 | 8070 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/references/analytical-equipment.md` | 191 | 7501 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/references/hardware-backends.md` | 196 | 7662 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/references/liquid-handling.md` | 229 | 8896 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/references/material-handling.md` | 226 | 8588 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/references/resources.md` | 248 | 9339 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/references/review.md` | 103 | 6406 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/references/visualization.md` | 187 | 6611 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/scripts/__init__.py` | 1 | 72 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/scripts/_common.py` | 742 | 27774 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/scripts/check_deck_geometry.py` | 52 | 1301 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/scripts/generate_simulation_plan.py` | 140 | 4793 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/scripts/inspect_backends.py` | 223 | 7482 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/scripts/plan_transfers.py` | 59 | 1556 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pylabrobot/scripts/validate_manifest.py` | 47 | 1391 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymatgen/SKILL.md` | 454 | 18295 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymatgen/references/analysis_modules.md` | 367 | 11688 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymatgen/references/core_classes.md` | 299 | 9717 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymatgen/references/io_formats.md` | 344 | 12033 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymatgen/references/materials_project_api.md` | 474 | 17959 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymatgen/references/transformations_workflows.md` | 393 | 13175 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymatgen/scripts/_common.py` | 365 | 13462 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymatgen/scripts/artifact_manifest.py` | 172 | 5659 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymatgen/scripts/composition_structure_validator.py` | 301 | 11577 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymatgen/scripts/io_conversion_plan.py` | 204 | 6970 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymatgen/scripts/mp_query.py` | 417 | 15165 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymatgen/scripts/phase_diagram_generator.py` | 416 | 14758 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymatgen/scripts/structure_analyzer.py` | 294 | 11107 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymatgen/scripts/structure_converter.py` | 226 | 7990 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymatgen/scripts/symmetry_sensitivity_report.py` | 212 | 7659 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymc/SKILL.md` | 176 | 10736 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymc/assets/hierarchical_model_template.py` | 114 | 5794 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymc/assets/linear_regression_template.py` | 99 | 4740 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymc/references/distributions.md` | 379 | 14893 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymc/references/model_patterns.md` | 136 | 4627 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymc/references/sampling_inference.md` | 151 | 8044 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymc/references/standard_workflow.md` | 96 | 4889 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymc/references/workflows.md` | 154 | 7753 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymc/scripts/model_comparison.py` | 345 | 14760 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymc/scripts/model_diagnostics.py` | 262 | 9199 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymoo/SKILL.md` | 309 | 14159 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymoo/references/algorithms.md` | 238 | 9405 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymoo/references/constraints_mcdm.md` | 186 | 9168 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymoo/references/lifecycle.md` | 106 | 5353 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymoo/references/operators.md` | 117 | 5031 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymoo/references/parallelization.md` | 59 | 2696 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymoo/references/problems.md` | 267 | 7813 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymoo/references/quick_start_workflows.md` | 182 | 7443 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymoo/references/visualization.md` | 111 | 4835 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymoo/scripts/custom_problem_example.py` | 188 | 5130 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymoo/scripts/decision_making_example.py` | 184 | 6148 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymoo/scripts/many_objective_example.py` | 75 | 2329 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymoo/scripts/multi_objective_example.py` | 63 | 1757 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pymoo/scripts/single_objective_example.py` | 59 | 1641 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/SKILL.md` | 230 | 12447 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/references/data_structures.md` | 119 | 5450 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/references/feature_detection.md` | 134 | 6089 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/references/file_io.md` | 91 | 4030 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/references/identification.md` | 102 | 5532 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/references/metabolomics.md` | 108 | 6179 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/references/signal_processing.md` | 113 | 5800 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/_common.py` | 24 | 1033 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/accurate_mass_search.py` | 103 | 3812 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/align_link_quantify.py` | 147 | 6050 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/consensus_to_matrix.py` | 70 | 2775 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/convert_format.py` | 97 | 3373 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/detect_adducts.py` | 92 | 3988 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/detect_features_centroided.py` | 85 | 3349 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/detect_features_metabo.py` | 113 | 4435 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/digest_protein.py` | 104 | 3651 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/export_gnps_sirius.py` | 106 | 4349 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/extract_chromatograms.py` | 109 | 4035 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/inspect_ms_data.py` | 167 | 5980 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/mass_calculator.py` | 94 | 3609 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/plot_ms_data.py` | 129 | 4026 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/process_identifications.py` | 148 | 6552 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/process_spectra.py` | 108 | 4874 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyopenms/scripts/theoretical_spectrum.py` | 82 | 3195 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pysam/SKILL.md` | 365 | 13610 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pysam/references/alignment_files.md` | 401 | 13484 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pysam/references/api_reference.md` | 439 | 10441 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pysam/references/common_workflows.md` | 472 | 14151 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pysam/references/coordinates_and_indexing.md` | 329 | 9005 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pysam/references/cram_and_performance.md` | 324 | 9630 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pysam/references/migration_to_0_24.md` | 192 | 5554 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pysam/references/sequence_files.md` | 318 | 9531 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pysam/references/sources.md` | 148 | 7635 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pysam/references/variant_files.md` | 416 | 11972 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pysam/scripts/alignment_qc.py` | 337 | 10852 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pysam/scripts/filter_alignments.py` | 387 | 12745 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pysam/scripts/inspect_hts.py` | 497 | 14518 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pysam/scripts/variant_summary.py` | 377 | 11844 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytdc/SKILL.md` | 325 | 14674 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytdc/references/datasets.md` | 277 | 10263 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytdc/references/oracles.md` | 278 | 10103 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytdc/references/sources.md` | 221 | 14244 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytdc/references/utilities.md` | 397 | 14239 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytdc/scripts/_common.py` | 205 | 7346 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytdc/scripts/benchmark_evaluation.py` | 381 | 13327 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytdc/scripts/cache_audit.py` | 146 | 4596 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytdc/scripts/discover_metadata.py` | 174 | 5066 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytdc/scripts/load_and_split_data.py` | 399 | 13849 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytdc/scripts/molecular_generation.py` | 434 | 14254 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytorch-lightning/SKILL.md` | 208 | 10262 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytorch-lightning/references/best_practices.md` | 87 | 5303 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytorch-lightning/references/callbacks.md` | 117 | 5543 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytorch-lightning/references/data_module.md` | 98 | 5430 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytorch-lightning/references/distributed_training.md` | 148 | 7548 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytorch-lightning/references/lightning_module.md` | 126 | 5700 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytorch-lightning/references/logging.md` | 144 | 7934 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytorch-lightning/references/trainer.md` | 90 | 5785 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytorch-lightning/scripts/quick_trainer_setup.py` | 483 | 14481 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytorch-lightning/scripts/template_datamodule.py` | 170 | 6882 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pytorch-lightning/scripts/template_lightning_module.py` | 220 | 6237 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyzotero/SKILL.md` | 158 | 8023 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyzotero/references/authentication.md` | 131 | 5247 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyzotero/references/cli.md` | 121 | 3833 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyzotero/references/collections.md` | 131 | 3938 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyzotero/references/error-handling.md` | 79 | 3995 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyzotero/references/exports.md` | 78 | 4004 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyzotero/references/files-attachments.md` | 107 | 4453 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyzotero/references/full-text.md` | 72 | 2472 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyzotero/references/mcp.md` | 124 | 6294 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyzotero/references/pagination.md` | 79 | 2481 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyzotero/references/read-api.md` | 146 | 4399 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyzotero/references/saved-searches.md` | 95 | 3713 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyzotero/references/search-params.md` | 93 | 3772 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyzotero/references/tags.md` | 94 | 2674 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/pyzotero/references/write-api.md` | 145 | 5699 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiime2-amplicon/SKILL.md` | 132 | 8648 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiime2-amplicon/references/runtime-and-interpretation.md` | 180 | 13632 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiime2-amplicon/scripts/amplicon_workflow.py` | 272 | 15621 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiskit/SKILL.md` | 283 | 13267 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiskit/references/algorithms.md` | 319 | 11197 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiskit/references/backends.md` | 385 | 12325 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiskit/references/circuits.md` | 319 | 9888 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiskit/references/migration.md` | 355 | 11264 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiskit/references/patterns.md` | 389 | 9592 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiskit/references/primitives.md` | 422 | 14331 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiskit/references/setup.md` | 257 | 8736 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiskit/references/sources.md` | 176 | 15202 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiskit/references/testing.md` | 426 | 11055 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiskit/references/transpilation.md` | 333 | 11171 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiskit/references/visualization.md` | 361 | 8346 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiskit/scripts/check_environment.py` | 260 | 7930 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiskit/scripts/inspect_runtime.py` | 224 | 6425 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qiskit/scripts/run_local_primitives.py` | 200 | 5622 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qutip/SKILL.md` | 349 | 14760 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qutip/references/advanced.md` | 452 | 15766 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qutip/references/analysis.md` | 325 | 10738 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qutip/references/core_concepts.md` | 299 | 8483 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qutip/references/time_evolution.md` | 390 | 13786 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qutip/references/visualization.md` | 338 | 8997 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qutip/scripts/_common.py` | 370 | 12072 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qutip/scripts/convergence_sweep.py` | 358 | 12418 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qutip/scripts/qobj_model_validator.py` | 327 | 10979 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qutip/scripts/result_audit.py` | 402 | 12463 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qutip/scripts/solver_config_planner.py` | 326 | 11165 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qutip/scripts/steady_state_spectrum_planner.py` | 245 | 7981 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/qutip/scripts/two_level_simulation.py` | 402 | 13224 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rdkit/SKILL.md` | 140 | 8887 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rdkit/references/api_reference.md` | 458 | 18885 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rdkit/references/core_capabilities.md` | 635 | 18010 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rdkit/references/descriptors_reference.md` | 601 | 12686 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rdkit/references/review.md` | 80 | 5404 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rdkit/references/smarts_patterns.md` | 177 | 8027 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rdkit/references/workflows_and_best_practices.md` | 223 | 8500 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rdkit/scripts/_common.py` | 62 | 2614 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rdkit/scripts/molecular_properties.py` | 235 | 7261 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rdkit/scripts/similarity_search.py` | 295 | 10513 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rdkit/scripts/substructure_filter.py` | 380 | 13036 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/relion/SKILL.md` | 129 | 8095 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/relion/references/acquisition-and-restarts.md` | 89 | 6113 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/relion/references/runtime-and-validation.md` | 103 | 7103 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/relion/scripts/spa_workflow.py` | 260 | 17110 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/relsa-severity-assessment/SKILL.md` | 364 | 20981 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/relsa-severity-assessment/assets/example_cohort.csv` | — | 2166 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/relsa-severity-assessment/references/forecasting.md` | 102 | 6756 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/relsa-severity-assessment/references/relsa-method.md` | 124 | 7532 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/relsa-severity-assessment/references/thresholds-and-zones.md` | 81 | 4910 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/relsa-severity-assessment/scripts/_common.py` | 333 | 14245 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/relsa-severity-assessment/scripts/forecast_relsa.py` | 793 | 31831 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/relsa-severity-assessment/scripts/kde_thresholds.py` | 388 | 15546 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/relsa-severity-assessment/scripts/relsa_score.py` | 534 | 22360 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/SKILL.md` | 337 | 17328 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/assets/budget_justification_template.md` | 139 | 7414 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/assets/nih_specific_aims_template.md` | 58 | 3118 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/assets/nsf_project_summary_template.md` | 47 | 2571 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/references/README.md` | 37 | 2493 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/references/broader_impacts.md` | 398 | 24394 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/references/core_components.md` | 404 | 16469 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/references/darpa_guidelines.md` | 120 | 7145 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/references/doe_guidelines.md` | 116 | 7713 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/references/nih_guidelines.md` | 199 | 13591 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/references/nsf_guidelines.md` | 121 | 7963 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/references/nstc_guidelines.md` | 120 | 7660 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/references/proposal_types_and_resubmission.md` | 54 | 3252 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/references/review_criteria.md` | 51 | 2858 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/references/specific_aims_guide.md` | 464 | 21099 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-grants/references/writing_principles.md` | 99 | 3590 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-lookup/README.md` | 115 | 4213 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-lookup/SKILL.md` | 391 | 17237 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-lookup/references/api-contracts.md` | 104 | 6607 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-lookup/scripts/manuscript_packet.py` | 776 | 28031 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/research-lookup/scripts/research_lookup.py` | 1253 | 48387 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rowan/SKILL.md` | 433 | 17335 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rowan/references/access_and_pricing.md` | 31 | 1595 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rowan/references/batch_and_webhooks.md` | 181 | 8804 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rowan/references/end_to_end_example.md` | 115 | 4886 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rowan/references/troubleshooting.md` | 150 | 5516 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/rowan/references/workflow_catalog.md` | 335 | 14541 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/SKILL.md` | 360 | 20277 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/assets/analysis_template.py` | 298 | 10239 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/assets/celltype_mapping.json` | 10 | 184 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/assets/gene_signatures.json` | 9 | 355 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/assets/pipeline_config.json` | 19 | 380 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/references/analysis_workflow.md` | 251 | 7788 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/references/api_reference.md` | 279 | 9315 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/references/plotting_guide.md` | 376 | 10745 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/references/r_interop.md` | 310 | 12080 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/references/standard_workflow.md` | 238 | 7128 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/references/upstream-review.md` | 114 | 8473 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/scripts/_common.py` | 251 | 10225 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/scripts/annotate.py` | 86 | 3740 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/scripts/batch_correct.py` | 73 | 3133 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/scripts/cluster.py` | 63 | 2523 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/scripts/convert.py` | 43 | 1514 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/scripts/find_markers.py` | 90 | 4427 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/scripts/inspect_data.py` | 86 | 3151 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/scripts/plot.py` | 80 | 3667 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/scripts/preprocess.py` | 79 | 3559 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/scripts/pseudobulk.py` | 91 | 4751 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/scripts/qc_analysis.py` | 112 | 5192 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/scripts/reduce_dimensions.py` | 64 | 2816 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/scripts/run_pipeline.py` | 201 | 9676 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/scripts/score_genes.py` | 86 | 3995 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scanpy/scripts/subset.py` | 65 | 2629 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/SKILL.md` | 318 | 12418 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/assets/evaluation_template.json` | 50 | 1344 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/assets/evidence_manifest_template.json` | 63 | 1841 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/assets/process_checklist_template.json` | 70 | 2130 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/assets/ratings_template.csv` | — | 1762 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/assets/rubric_template.json` | 301 | 12217 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/references/evaluation_framework.md` | 275 | 10599 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/references/local_tooling.md` | 253 | 9341 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/references/responsible_assessment.md` | 208 | 9848 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/references/security_validation.md` | 101 | 4294 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/references/source_ledger.md` | 245 | 14146 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/scripts/_common.py` | 1002 | 36406 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/scripts/calculate_scores.py` | 57 | 1885 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/scripts/check_process.py` | 231 | 8327 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/scripts/check_traceability.py` | 233 | 9118 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/scripts/generate_report_scaffold.py` | 243 | 9657 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/scripts/summarize_agreement.py` | 272 | 11340 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/scripts/validate_rubric.py` | 54 | 1729 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scholar-evaluation/scripts/weight_sensitivity.py` | 270 | 10270 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-brainstorming/SKILL.md` | 304 | 14658 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-brainstorming/references/brainstorming_methods.md` | 297 | 12505 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-brainstorming/references/facilitation_workflows.md` | 284 | 10016 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-brainstorming/references/idea_evaluation.md` | 307 | 12165 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-brainstorming/references/responsible_ai.md` | 233 | 10584 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-brainstorming/references/sources.md` | 371 | 17660 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-brainstorming/scripts/_common.py` | 317 | 9933 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-brainstorming/scripts/evaluate_matrix.py` | 553 | 20137 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-brainstorming/scripts/session_scaffold.py` | 248 | 7930 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-brainstorming/scripts/validate_register.py` | 636 | 20872 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-critical-thinking/SKILL.md` | 235 | 13146 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-critical-thinking/references/common_biases.md` | 381 | 12368 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-critical-thinking/references/core_capabilities.md` | 418 | 16975 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-critical-thinking/references/evidence_hierarchy.md` | 509 | 17435 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-critical-thinking/references/experimental_design.md` | 516 | 18227 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-critical-thinking/references/logical_fallacies.md` | 488 | 18659 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-critical-thinking/references/review_sources.md` | 71 | 7557 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-critical-thinking/references/scientific_method.md` | 185 | 7641 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-critical-thinking/references/statistical_pitfalls.md` | 551 | 21151 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-schematics/SKILL.md` | 393 | 20304 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-schematics/references/best_practices.md` | 552 | 20486 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-schematics/references/iterative_refinement.md` | 324 | 15304 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-schematics/scripts/example_usage.sh` | 92 | 3548 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-schematics/scripts/generate_schematic.py` | 201 | 7782 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-schematics/scripts/generate_schematic_ai.py` | 857 | 35684 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/SKILL.md` | 387 | 21522 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/assets/beamer_template_conference.tex` | — | 10158 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/assets/beamer_template_defense.tex` | — | 26686 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/assets/beamer_template_seminar.tex` | — | 23422 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/assets/powerpoint_design_guide.md` | 702 | 22025 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/assets/timing_guidelines.md` | 555 | 13605 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/references/beamer_guide.md` | 1033 | 20245 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/references/common_pitfalls.md` | 85 | 3335 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/references/data_visualization_slides.md` | 708 | 18110 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/references/presentation_structure.md` | 647 | 22551 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/references/presentation_workflow.md` | 200 | 7586 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/references/prompt_writing.md` | 46 | 2203 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/references/script_reference.md` | 199 | 8434 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/references/slide_capabilities.md` | 357 | 12419 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/references/slide_design_principles.md` | 849 | 23986 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/references/talk_types_guide.md` | 692 | 20477 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/references/visual_review_workflow.md` | 748 | 20368 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/scripts/generate_schematic.py` | 201 | 7782 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/scripts/generate_schematic_ai.py` | 857 | 35684 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/scripts/generate_slide_image.py` | 198 | 7898 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/scripts/generate_slide_image_ai.py` | 824 | 33787 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/scripts/pdf_to_images.py` | 210 | 6921 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/scripts/slides_to_pdf.py` | 237 | 7551 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-slides/scripts/validate_presentation.py` | 412 | 13628 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/SKILL.md` | 307 | 15478 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/assets/color_palettes.py` | 263 | 6756 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/assets/nature.mplstyle` | — | 1624 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/assets/presentation.mplstyle` | — | 1465 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/assets/publication.mplstyle` | — | 1822 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/assets/publisher_profiles.json` | 294 | 10870 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/references/color_palettes.md` | 227 | 9094 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/references/journal_requirements.md` | 170 | 11200 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/references/matplotlib_examples.md` | 356 | 12165 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/references/publication_guidelines.md` | 196 | 12853 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/references/sources.md` | 84 | 10697 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/scripts/_common.py` | 142 | 4618 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/scripts/export_plan.py` | 541 | 19682 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/scripts/figure_export.py` | 670 | 23652 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/scripts/image_metadata.py` | 756 | 26596 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/scripts/palette_audit.py` | 327 | 11654 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/scripts/style_presets.py` | 503 | 16173 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-visualization/scripts/style_preview.py` | 232 | 7762 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/SKILL.md` | 381 | 14897 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/assets/REPORT_FORMATTING_GUIDE.md` | 60 | 2713 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/assets/authorship_template.json` | 56 | 1239 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/assets/claim_evidence_template.csv` | — | 218 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/assets/consistency_manifest_template.json` | 43 | 891 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/assets/manuscript_manifest_template.json` | 37 | 1012 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/assets/manuscript_scaffold.md` | 65 | 1979 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/assets/reporting_coverage_template.json` | 6 | 189 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/assets/reporting_guidelines.json` | 529 | 16009 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/assets/source_manifest_template.json` | 27 | 599 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/references/authorship_ai_confidentiality.md` | 118 | 4919 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/references/citation_styles.md` | 94 | 3945 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/references/cli_reference.md` | 120 | 4101 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/references/evidence_workflow.md` | 110 | 5033 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/references/figures_tables.md` | 94 | 3915 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/references/imrad_structure.md` | 114 | 4512 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/references/journal_policies.md` | 62 | 3010 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/references/professional_report_formatting.md` | 82 | 3230 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/references/reporting_guidelines.md` | 107 | 4785 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/references/research_integrity_open_science.md` | 97 | 4149 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/references/source_ledger.md` | 286 | 11473 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/references/writing_principles.md` | 97 | 3904 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/scripts/_common.py` | 251 | 7977 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/scripts/audit_claims.py` | 272 | 10039 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/scripts/check_consistency.py` | 408 | 14209 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/scripts/check_references.py` | 219 | 7075 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/scripts/lint_manuscript.py` | 171 | 5881 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/scripts/scaffold_manuscript.py` | 143 | 4328 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/scripts/select_reporting_guidelines.py` | 214 | 7580 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/scripts/validate_authorship.py` | 324 | 11518 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scientific-writing/scripts/validate_manifest.py` | 460 | 14393 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-bio/SKILL.md` | 487 | 23908 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-bio/references/api_reference.md` | 778 | 23352 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-bio/references/review.md` | 91 | 8748 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-learn/SKILL.md` | 346 | 13255 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-learn/references/common_workflows.md` | 125 | 3723 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-learn/references/core_capabilities.md` | 140 | 5113 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-learn/references/model_evaluation.md` | 620 | 19482 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-learn/references/pipelines_and_composition.md` | 631 | 15892 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-learn/references/preprocessing.md` | 623 | 18359 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-learn/references/quick_reference.md` | 446 | 12448 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-learn/references/supervised_learning.md` | 387 | 12101 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-learn/references/unsupervised_learning.md` | 530 | 16752 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-learn/scripts/classification_pipeline.py` | 290 | 10293 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-learn/scripts/clustering_analysis.py` | 357 | 11681 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-survival/SKILL.md` | 355 | 16483 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-survival/references/competing-risks.md` | 328 | 10997 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-survival/references/cox-models.md` | 259 | 9123 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-survival/references/data-handling.md` | 290 | 10195 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-survival/references/ensemble-models.md` | 302 | 10880 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-survival/references/evaluation-metrics.md` | 407 | 15814 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-survival/references/svm-models.md` | 291 | 9887 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-survival/scripts/_common.py` | 463 | 15742 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-survival/scripts/competing_risk_cif.py` | 317 | 11938 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-survival/scripts/evaluate_survival_metrics.py` | 322 | 12137 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-survival/scripts/model_report.py` | 303 | 11673 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-survival/scripts/train_survival_model.py` | 586 | 19519 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scikit-survival/scripts/validate_survival_csv.py` | 172 | 5721 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scvelo/SKILL.md` | 219 | 12486 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scvelo/references/velocity_models.md` | 184 | 9438 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scvelo/scripts/rna_velocity_workflow.py` | 251 | 13207 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scvi-tools/SKILL.md` | 194 | 10233 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scvi-tools/references/differential-expression.md` | 141 | 7095 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scvi-tools/references/models-atac-seq.md` | 111 | 5741 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scvi-tools/references/models-multimodal.md` | 169 | 8476 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scvi-tools/references/models-scrna-seq.md` | 178 | 7931 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scvi-tools/references/models-spatial.md` | 196 | 9087 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scvi-tools/references/models-specialized.md` | 137 | 6509 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scvi-tools/references/theoretical-foundations.md` | 92 | 5240 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/scvi-tools/references/workflows.md` | 188 | 9300 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/seaborn/SKILL.md` | 281 | 13464 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/seaborn/references/examples.md` | 866 | 22634 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/seaborn/references/function_reference.md` | 783 | 28833 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/seaborn/references/grids_and_levels.md` | 87 | 2995 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/seaborn/references/objects_interface.md` | 221 | 11394 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/seaborn/references/palettes_and_theming.md` | 112 | 3004 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/seaborn/references/patterns_and_troubleshooting.md` | 156 | 5050 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/seaborn/references/plotting_functions.md` | 180 | 6650 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/shap/SKILL.md` | 315 | 16530 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/shap/references/data-maskers.md` | 288 | 11909 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/shap/references/explainers.md` | 413 | 17931 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/shap/references/migration.md` | 424 | 10054 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/shap/references/modalities.md` | 365 | 12580 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/shap/references/plots.md` | 408 | 12534 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/shap/references/theory.md` | 357 | 12964 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/shap/references/troubleshooting.md` | 460 | 14593 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/shap/references/workflows.md` | 598 | 19742 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/shap/scripts/tabular_report.py` | 348 | 11316 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/SKILL.md` | 314 | 14395 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/references/cli-guide.md` | 291 | 9534 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/references/events.md` | 231 | 7710 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/references/monitoring.md` | 268 | 8960 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/references/process-interaction.md` | 269 | 7719 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/references/real-time.md` | 180 | 5551 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/references/resources.md` | 277 | 8817 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/references/simulation-methodology.md` | 296 | 11962 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/references/sources.md` | 201 | 13046 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/scripts/_common.py` | 478 | 15389 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/scripts/basic_simulation_template.py` | 440 | 14482 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/scripts/bounded_queue_scenario.py` | 126 | 3609 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/scripts/event_trace_summary.py` | 300 | 11178 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/scripts/replication_runner.py` | 197 | 6411 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/scripts/resource_monitor.py` | 489 | 16673 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/simpy/scripts/validate_simulation_config.py` | 111 | 3679 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/stable-baselines3/SKILL.md` | 382 | 14862 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/stable-baselines3/references/algorithms.md` | 368 | 12941 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/stable-baselines3/references/callbacks.md` | 154 | 7041 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/stable-baselines3/references/custom_environments.md` | 543 | 15593 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/stable-baselines3/references/vectorized_envs.md` | 618 | 17956 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/stable-baselines3/scripts/custom_env_template.py` | 325 | 10226 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/stable-baselines3/scripts/evaluate_agent.py` | 92 | 4304 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/stable-baselines3/scripts/train_rl_agent.py` | 99 | 4684 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statistical-analysis/SKILL.md` | 453 | 23585 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statistical-analysis/references/assumptions_and_diagnostics.md` | 377 | 14654 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statistical-analysis/references/bayesian_statistics.md` | 188 | 14557 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statistical-analysis/references/effect_sizes_and_power.md` | 656 | 20907 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statistical-analysis/references/reporting_standards.md` | 487 | 21469 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statistical-analysis/references/test_selection_guide.md` | 133 | 6950 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statistical-analysis/scripts/assumption_checks.py` | 352 | 18387 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statistical-power/SKILL.md` | 225 | 17834 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statistical-power/references/closed_form_recipes.md` | 200 | 11159 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statistical-power/references/effect_sizes.md` | 134 | 6110 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statistical-power/references/simulation_based_power.md` | 144 | 10163 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statistical-power/scripts/power.py` | 453 | 19966 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statistical-power/scripts/simulate_power.py` | 314 | 13193 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statsmodels/SKILL.md` | 256 | 12681 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statsmodels/references/discrete_choice.md` | 660 | 18733 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statsmodels/references/glm.md` | 617 | 18448 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statsmodels/references/linear_models.md` | 451 | 14048 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statsmodels/references/model_selection.md` | 107 | 3500 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statsmodels/references/modeling_capabilities.md` | 168 | 6244 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statsmodels/references/quick_start_guide.md` | 109 | 4850 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statsmodels/references/review.md` | 86 | 7035 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statsmodels/references/stats_diagnostics.md` | 904 | 24066 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/statsmodels/references/time_series.md` | 743 | 21839 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/sympy/SKILL.md` | 408 | 13293 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/sympy/references/advanced-topics.md` | 651 | 14192 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/sympy/references/code-generation-printing.md` | 632 | 15244 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/sympy/references/core-capabilities.md` | 376 | 9601 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/sympy/references/core_capabilities.md` | 195 | 5239 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/sympy/references/matrices-linear-algebra.md` | 531 | 10493 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/sympy/references/physics-mechanics.md` | 630 | 15004 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/sympy/references/review.md` | 88 | 6041 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/tamarind/SKILL.md` | 210 | 13759 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/tamarind/references/api_reference.md` | 189 | 12434 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/tamarind/references/examples.md` | 119 | 5438 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/tamarind/references/tool_catalog.md` | 61 | 3983 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/tamarind/references/workflows.md` | 261 | 11662 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/tellurium/SKILL.md` | 123 | 8100 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/tellurium/assets/experiment.json` | 11 | 195 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/tellurium/assets/first-order.ant` | — | 464 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/tellurium/references/experiments.md` | 100 | 7362 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/tellurium/scripts/kinetic_experiment.py` | 209 | 12598 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/tiledbvcf/SKILL.md` | 282 | 13900 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/tiledbvcf/references/verification.md` | 95 | 6119 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/SKILL.md` | 171 | 9521 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/examples/anomaly-detection/detect_anomalies.py` | 527 | 17923 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/examples/covariates-forecasting/demo_covariates.py` | 545 | 19081 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/examples/global-temperature/README.md` | 30 | 1768 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/examples/global-temperature/generate_animation_data.py` | 57 | 2665 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/examples/global-temperature/generate_gif.py` | 260 | 7332 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/examples/global-temperature/generate_html.py` | 552 | 21918 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/examples/global-temperature/run_example.sh` | 8 | 435 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/examples/global-temperature/run_forecast.py` | 57 | 2628 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/examples/global-temperature/temperature_anomaly.csv` | — | 591 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/examples/global-temperature/visualize_forecast.py` | 133 | 3891 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/references/api_reference.md` | 120 | 6232 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/references/data_preparation.md` | 66 | 3489 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/references/examples_and_validation.md` | 58 | 3206 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/references/output_and_config.md` | 41 | 2372 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/references/performance_tuning.md` | 27 | 1759 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/references/system_requirements.md` | 59 | 3199 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/references/timesfm3.md` | 87 | 4318 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/references/workflows.md` | 59 | 2803 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/scripts/check_system.py` | 501 | 16858 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/timesfm-forecasting/scripts/forecast_csv.py` | 232 | 11263 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torch-geometric/SKILL.md` | 487 | 22474 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torch-geometric/references/custom_datasets.md` | 219 | 10735 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torch-geometric/references/explainability.md` | 227 | 8799 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torch-geometric/references/heterogeneous.md` | 255 | 9334 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torch-geometric/references/link_prediction.md` | 218 | 10826 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torch-geometric/references/message_passing.md` | 127 | 5114 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torch-geometric/references/review.md` | 47 | 7134 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torch-geometric/references/scaling.md` | 265 | 11340 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torchdrug/SKILL.md` | 281 | 12210 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torchdrug/references/core_concepts.md` | 256 | 7524 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torchdrug/references/datasets.md` | 248 | 9144 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torchdrug/references/knowledge_graphs.md` | 232 | 5921 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torchdrug/references/models_architectures.md` | 225 | 5714 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torchdrug/references/molecular_generation.md` | 252 | 6340 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torchdrug/references/molecular_property_prediction.md` | 260 | 7497 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torchdrug/references/protein_modeling.md` | 252 | 8369 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torchdrug/references/retrosynthesis.md` | 265 | 7590 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/torchdrug/references/review.md` | 123 | 7261 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/transformers/SKILL.md` | 214 | 11232 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/transformers/references/generation.md` | 447 | 11339 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/transformers/references/models.md` | 361 | 11279 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/transformers/references/pipelines.md` | 325 | 12074 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/transformers/references/review.md` | 36 | 8332 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/transformers/references/tokenizers.md` | 444 | 11273 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/transformers/references/training.md` | 520 | 15120 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/SKILL.md` | 204 | 12581 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/assets/clinician_authored_intervention_template.json` | 11 | 408 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/assets/goals_monitoring_checkpoint_template.json` | 13 | 446 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/assets/informed_preference_shared_decision_template.json` | 11 | 408 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/assets/intended_use_handoff_template.json` | 83 | 2968 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/assets/source_fact_manifest_template.json` | 11 | 381 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/assets/transition_reconciliation_template.json` | 27 | 880 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/references/README.md` | 19 | 1424 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/references/documentation_workflow.md` | 169 | 7699 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/references/privacy_governance.md` | 121 | 6665 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/references/safety_scope.md` | 101 | 5465 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/references/security_validation.md` | 82 | 5752 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/references/shared_decision_handoff.md` | 140 | 5630 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/references/source_boundaries.md` | 127 | 6508 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/references/source_ledger.md` | 122 | 8912 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/scripts/_common.py` | 1191 | 41037 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/scripts/check_completeness.py` | 573 | 18589 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/scripts/check_consistency.py` | 386 | 12614 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/scripts/generate_template.py` | 133 | 3833 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/scripts/privacy_process_check.py` | 213 | 6583 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/scripts/timeline_generator.py` | 277 | 8615 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/scripts/validate_traceability.py` | 147 | 4596 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/treatment-plans/scripts/validate_treatment_plan.py` | 95 | 2602 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/umap-learn/SKILL.md` | 493 | 21534 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/umap-learn/references/api_reference.md` | 545 | 28544 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/uncertainty-and-units/SKILL.md` | 415 | 21731 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/uncertainty-and-units/references/domain-conversions.md` | 204 | 10142 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/uncertainty-and-units/references/gum-methodology.md` | 238 | 11916 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/uncertainty-and-units/references/pint-recipes.md` | 242 | 9129 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/uncertainty-and-units/references/plausibility-scales.md` | 193 | 11834 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/uncertainty-and-units/references/reporting-rules.md` | 139 | 7152 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/uncertainty-and-units/references/review.md` | 96 | 6939 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/uncertainty-and-units/references/uncertainties-recipes.md` | 184 | 8098 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/uncertainty-and-units/scripts/_common.py` | 685 | 23029 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/uncertainty-and-units/scripts/audit_units.py` | 574 | 21229 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/uncertainty-and-units/scripts/check_plausibility.py` | 911 | 36733 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/uncertainty-and-units/scripts/convert_units.py` | 305 | 11963 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/uncertainty-and-units/scripts/format_result.py` | 327 | 12001 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/uncertainty-and-units/scripts/propagate_uncertainty.py` | 701 | 28632 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/uncertainty-and-units/scripts/uncertainty_budget.py` | 373 | 14044 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/usfiscaldata/SKILL.md` | 205 | 9626 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/usfiscaldata/references/api-basics.md` | 88 | 3953 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/usfiscaldata/references/datasets-debt.md` | 185 | 7109 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/usfiscaldata/references/datasets-fiscal.md` | 191 | 9620 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/usfiscaldata/references/datasets-interest-rates.md` | 190 | 7024 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/usfiscaldata/references/datasets-securities.md` | 264 | 10148 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/usfiscaldata/references/examples.md` | 220 | 9702 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/usfiscaldata/references/parameters.md` | 191 | 6692 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/usfiscaldata/references/response-format.md` | 184 | 6093 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/vaex/SKILL.md` | 141 | 7722 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/vaex/references/core_dataframes.md` | 104 | 4707 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/vaex/references/data_processing.md` | 154 | 7287 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/vaex/references/io_operations.md` | 154 | 7742 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/vaex/references/machine_learning.md` | 194 | 10023 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/vaex/references/performance.md` | 114 | 5191 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/vaex/references/review.md` | 75 | 4620 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/vaex/references/visualization.md` | 105 | 5087 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/SKILL.md` | 297 | 13335 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/examples/cell_summary_example.md` | 60 | 2366 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/examples/medical_structured_abstract.md` | 95 | 3482 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/examples/nature_abstract_examples.md` | 64 | 3167 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/examples/neurips_introduction_example.md` | 59 | 2649 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/grants/nih_specific_aims.tex` | — | 2634 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/grants/nsf_proposal_template.tex` | — | 14550 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/journals/elsarticle-harv.bst` | — | 30002 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/journals/elsarticle-num-names.bst` | — | 28896 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/journals/elsarticle-num.bst` | — | 29462 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/journals/elsarticle-template-harv.tex` | — | 8518 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/journals/elsarticle-template-num-names.tex` | — | 8428 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/journals/elsarticle-template-num.tex` | — | 8424 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/journals/nature_article.tex` | — | 6661 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/journals/neurips_article.tex` | — | 9685 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/journals/plos_one.tex` | — | 12169 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/assets/posters/beamerposter_academic.tex` | — | 4921 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/references/cell_press_style.md` | 108 | 6090 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/references/conferences_formatting.md` | 182 | 8879 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/references/cs_conference_style.md` | 128 | 6442 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/references/current_sources.md` | 94 | 12121 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/references/grants_requirements.md` | 275 | 11765 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/references/journals_formatting.md` | 202 | 10086 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/references/medical_journal_styles.md` | 126 | 7847 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/references/ml_conference_style.md` | 127 | 6573 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/references/nature_science_style.md` | 120 | 5926 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/references/posters_guidelines.md` | 630 | 19037 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/references/reviewer_expectations.md` | 96 | 5372 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/references/venue_writing_styles.md` | 80 | 4370 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/scripts/customize_template.py` | 212 | 7446 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/scripts/query_template.py` | 202 | 8048 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/venue-templates/scripts/validate_format.py` | 340 | 11755 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/waypoint-bio/SKILL.md` | 319 | 16666 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/waypoint-bio/references/cli-reference.md` | 234 | 10874 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/waypoint-bio/references/compass-benchmark.md` | 138 | 8107 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/waypoint-bio/references/data-preparation.md` | 232 | 11155 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/waypoint-bio/references/python-api.md` | 244 | 10681 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/waypoint-bio/references/upstream-review.md` | 64 | 5434 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/waypoint-bio/scripts/profiler_to_waypoint.py` | 520 | 18410 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/waypoint-bio/scripts/vocab_coverage.py` | 257 | 9657 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/what-if-oracle/SKILL.md` | 122 | 11817 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/what-if-oracle/references/scenario-templates.md` | 72 | 8238 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/zarr-python/SKILL.md` | 188 | 8954 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/zarr-python/references/api_reference.md` | 68 | 4931 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/zarr-python/references/chunking_and_compression.md` | 108 | 4732 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/zarr-python/references/integration.md` | 133 | 6382 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/zarr-python/references/performance_and_patterns.md` | 145 | 6580 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/zarr-python/references/review.md` | 37 | 2528 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/zarr-python/references/storage_backends.md` | 113 | 5580 | NOT-REVIEWED |
| مستندات | `docs/skills/scientific-skills/skills/zarr-python/references/v3_migration.md` | 91 | 3993 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/LICENSE` | 21 | 1078 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/UPSTREAM.md` | 10 | 698 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/AI-AND-LLM.md` | 135 | 15520 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/ATTACK-CLASSES.md` | 308 | 51286 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/CLIENT-SIDE.md` | 116 | 11765 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/CLOUD-AND-DEPLOYMENT.md` | 193 | 20075 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/DATA-ISOLATION-AND-LIFECYCLE.md` | 140 | 13973 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/DELEGATION.md` | 121 | 20804 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/DESKTOP-MOBILE-AND-LOCAL-IPC.md` | 154 | 15618 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/DIFF-REVIEW.md` | 189 | 25927 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/FRAMEWORK-DEFAULTS.md` | 225 | 24605 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/HUNTING.md` | 226 | 22897 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/MEMORY-SAFETY-AND-BINARY.md` | 158 | 15941 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/ORG-CONTEXT-TEMPLATE.md` | 30 | 1825 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/PROTOCOLS-RPC-AND-MESSAGING.md` | 145 | 13922 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/RECONNAISSANCE.md` | 172 | 20717 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/RESOURCE-EXHAUSTION-AND-AVAILABILITY.md` | 134 | 13491 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/SKILL.md` | 288 | 39847 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/SUPPLY-CHAIN-AND-RELEASE.md` | 140 | 14117 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/THREAT-MODEL.md` | 106 | 11168 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/UNIT-REVIEW.md` | 393 | 63537 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/VALIDATION-AND-REPORTING.md` | 153 | 19179 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/WEB-PROTOCOL-AND-AUTH.md` | 237 | 27359 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/advise.cjs` | 443 | 37654 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/advise.test.cjs` | 351 | 27160 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/attack-classes.cjs` | 391 | 23695 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/attack-classes.test.cjs` | 320 | 24884 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/delegate/omp-audit-reader.md` | 10 | 662 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/delegate/omp-source.py` | 113 | 4216 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/delegate/omp-source.test.py` | 43 | 1964 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/delegate/run-agents.cjs` | 827 | 55145 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/delegate/run-agents.test.cjs` | 865 | 58549 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/deps/parsers.cjs` | 109 | 9733 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/deps/scan-deps.cjs` | 1186 | 73706 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/deps/scan-deps.test.cjs` | 787 | 68687 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/diff-review/build-packet.cjs` | 987 | 54589 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/diff-review/build-packet.test.cjs` | 1011 | 68737 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/diff-review/examples/github-actions.yml` | 175 | 9737 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/diff-review/examples/gitlab-ci.yml` | 131 | 7605 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/diff-review/gate.cjs` | 1054 | 65410 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/diff-review/gate.test.cjs` | 1277 | 89784 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/diff-review/host-contract.test.cjs` | 46 | 2277 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/diff-review/instructions.host.md` | 110 | 12596 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/diff-review/instructions.md` | 85 | 8124 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/diff-review/review-schema.json` | 39 | 1627 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/diff-review/verify.md` | 53 | 2521 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/examples/sparse-checkout/README.md` | 33 | 2310 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/examples/sparse-checkout/coverage-ledger.json` | 37 | 1524 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/examples/sparse-checkout/create-fixture.sh` | 33 | 1217 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/framework-defaults.cjs` | 93 | 5482 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/framework-defaults.test.cjs` | 182 | 14690 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/org-context.cjs` | 100 | 5227 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/org-context.test.cjs` | 173 | 10932 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/prompt-parts.md` | 138 | 9726 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/report-schema.json` | 461 | 14494 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/safe-git.cjs` | 210 | 12020 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/safe-git.test.cjs` | 337 | 19710 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/safe-open.cjs` | 171 | 7227 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/safe-open.test.cjs` | 380 | 18797 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/scan-deps-zip.test.cjs` | 67 | 3850 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/target-files.cjs` | 188 | 10421 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/target-files.test.cjs` | 496 | 32587 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/candidate-rules.md` | 25 | 2824 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/chain.md` | 60 | 3070 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/cross-unit.cjs` | 1418 | 105078 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/cross-unit.md` | 87 | 9050 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/cross-unit.test.cjs` | 879 | 67549 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/dep-parser.md` | 62 | 4433 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/entry-group.md` | 49 | 3444 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/entry-inventory.md` | 64 | 5508 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/examples/github-actions.yml` | 150 | 8235 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/examples/gitlab-ci.yml` | 110 | 6610 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/final-report.cjs` | 523 | 39408 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/final-report.test.cjs` | 509 | 41124 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/instructions.md` | 73 | 5587 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/lifecycle-flow.md` | 49 | 2693 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/lifecycle-inventory.md` | 51 | 3133 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/merge-units.cjs` | 634 | 47237 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/merge-units.test.cjs` | 641 | 46083 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/plan-units.cjs` | 612 | 39569 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/plan-units.test.cjs` | 453 | 29683 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/variant.md` | 48 | 2735 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/unit-review/verify.md` | 70 | 6713 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/validate-coverage-ledger.cjs` | 1024 | 42299 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/validate-coverage-ledger.test.cjs` | 1406 | 59793 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/validate-findings.cjs` | 973 | 38281 | NOT-REVIEWED |
| مستندات | `docs/skills/security-audit/skills/security-audit/validate-findings.test.cjs` | 1260 | 55296 | NOT-REVIEWED |
| مستندات | `docs/skills/sql-helper/LICENSE` | 21 | 1060 | NOT-REVIEWED |
| مستندات | `docs/skills/sql-helper/UPSTREAM.md` | 10 | 770 | NOT-REVIEWED |
| مستندات | `docs/skills/sql-helper/skills/sql-helper/SKILL.md` | 78 | 5407 | NOT-REVIEWED |
| مستندات | `docs/skills/sql-helper/skills/sql-helper/references/canonical-patterns.md` | 118 | 10553 | NOT-REVIEWED |
| مستندات | `docs/skills/sql-helper/skills/sql-helper/scripts/sql_helper.py` | 184 | 6790 | NOT-REVIEWED |
| مستندات | `docs/skills/sql-helper/skills/sql-helper/skill.json` | 42 | 1475 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/UPSTREAM.md` | 10 | 1163 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/CHANGELOG.md` | 73 | 5684 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/SKILL.md` | 64 | 3231 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/_contributing.md` | 170 | 4113 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/_sections.md` | 39 | 1682 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/_template.md` | 34 | 1040 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/advanced-full-text-search.md` | 55 | 1468 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/advanced-jsonb-indexing.md` | 49 | 1444 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/conn-idle-timeout.md` | 46 | 1282 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/conn-limits.md` | 44 | 1325 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/conn-pooling.md` | 41 | 1382 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/conn-prepared-statements.md` | 46 | 1529 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/data-batch-inserts.md` | 54 | 1287 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/data-n-plus-one.md` | 53 | 1361 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/data-pagination.md` | 50 | 1358 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/data-upsert.md` | 50 | 1390 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/lock-advisory.md` | 56 | 1531 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/lock-deadlock-prevention.md` | 68 | 1855 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/lock-short-transactions.md` | 50 | 1350 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/lock-skip-locked.md` | 54 | 1353 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/monitor-explain-analyze.md` | 45 | 1441 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/monitor-pg-stat-statements.md` | 55 | 1418 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/monitor-vacuum-analyze.md` | 55 | 1506 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/query-composite-indexes.md` | 44 | 1454 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/query-covering-indexes.md` | 40 | 1287 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/query-index-types.md` | 48 | 1521 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/query-missing-indexes.md` | 43 | 1218 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/query-partial-indexes.md` | 45 | 1347 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/schema-constraints.md` | 80 | 1880 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/schema-data-types.md` | 46 | 1453 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/schema-foreign-key-indexes.md` | 59 | 1679 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/schema-lowercase-identifiers.md` | 55 | 1728 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/schema-partitioning.md` | 55 | 1548 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/schema-primary-keys.md` | 61 | 1821 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/security-privileges.md` | 54 | 1566 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/security-rls-basics.md` | 50 | 1372 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase-postgres-best-practices/references/security-rls-performance.md` | 63 | 2103 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase/CHANGELOG.md` | 90 | 7971 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase/SKILL.md` | 155 | 14307 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase/assets/feedback-issue-template.md` | 17 | 459 | NOT-REVIEWED |
| مستندات | `docs/skills/supabase/skills/supabase/references/skill-feedback.md` | 17 | 1035 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/LICENSE` | 21 | 1070 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/UPSTREAM.md` | 10 | 665 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/brainstorming/SKILL.md` | 355 | 17707 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/brainstorming/builder-check-prompt.md` | 23 | 881 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/brainstorming/scripts/frame-template.html` | 215 | 8379 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/brainstorming/scripts/helper.js` | 201 | 7020 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/brainstorming/scripts/server.cjs` | 723 | 25699 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/brainstorming/scripts/start-server.sh` | 244 | 8124 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/brainstorming/scripts/stop-server.sh` | 120 | 3263 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/brainstorming/visual-companion.md` | 311 | 14188 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/SKILL.md` | 121 | 6958 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/prompts/analyst-common.md` | 45 | 2032 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/prompts/cost-and-time.md` | 28 | 1640 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/prompts/plan-adherence.md` | 29 | 1637 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/prompts/quality-evidence.md` | 26 | 1476 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/prompts/repeated-work.md` | 30 | 1469 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/prompts/request-conflicts.md` | 20 | 1011 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/prompts/scrub-audit.md` | 38 | 1602 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/prompts/scrub.md` | 33 | 1684 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/prompts/similar-session.md` | 44 | 2070 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/prompts/skill-timeline.md` | 30 | 1646 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/prompts/stumbles.md` | 28 | 1330 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/references/context-safety.md` | 26 | 1285 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/references/github-issues.md` | 111 | 5109 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/references/redaction-policy.md` | 35 | 2525 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/references/session-discovery.md` | 31 | 1859 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/templates/bundle-README.md` | 77 | 3672 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/templates/case.md` | 64 | 2983 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/templates/issue.md` | 70 | 2734 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/diagnosing-superpowers/templates/report.md` | 82 | 2359 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/dispatching-parallel-agents/SKILL.md` | 167 | 6078 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/executing-plans/SKILL.md` | 346 | 19928 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/executing-plans/scripts/task-done` | 62 | 2222 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/executing-plans/scripts/task-start` | 34 | 1352 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/finishing-a-development-branch/SKILL.md` | 286 | 11376 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/receiving-code-review/SKILL.md` | 205 | 6203 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/requesting-code-review/SKILL.md` | 69 | 2522 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/requesting-code-review/code-reviewer.md` | 198 | 6449 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/SKILL.md` | 344 | 19980 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/implementer-prompt.md` | 156 | 6491 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/re-review-prompt.md` | 116 | 4833 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/references/batching.md` | 11 | 583 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/references/branch-guard.md` | 18 | 967 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/references/cannot-verify.md` | 10 | 513 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/references/final-review.md` | 59 | 3198 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/references/fix-loop.md` | 77 | 4314 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/references/handling-reports.md` | 15 | 1062 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/references/preflight.md` | 26 | 1353 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/references/resuming.md` | 12 | 614 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/scripts/review-package` | 70 | 2620 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/scripts/sdd-repo` | 54 | 2356 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/scripts/sdd-workspace` | 232 | 8634 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/scripts/task-brief` | 343 | 11198 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/subagent-driven-development/task-reviewer-prompt.md` | 209 | 9175 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/systematic-debugging/SKILL.md` | 283 | 9536 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/systematic-debugging/condition-based-waiting-example.ts` | 158 | 5054 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/systematic-debugging/condition-based-waiting.md` | 115 | 3522 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/systematic-debugging/defense-in-depth.md` | 126 | 3828 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/systematic-debugging/find-polluter.sh` | 72 | 1986 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/systematic-debugging/root-cause-tracing.md` | 169 | 5321 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/test-driven-development/SKILL.md` | 330 | 9578 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/test-driven-development/writing-good-tests.md` | 198 | 8268 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/using-git-worktrees/SKILL.md` | 190 | 8671 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/using-superpowers/SKILL.md` | 65 | 3192 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/using-superpowers/references/antigravity-tools.md` | 23 | 1495 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/using-superpowers/references/claude-code-tools.md` | 29 | 1499 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/using-superpowers/references/codex-tools.md` | 109 | 5065 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/using-superpowers/references/gemini-tools.md` | 62 | 4515 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/using-superpowers/references/hermes-tools.md` | 56 | 1968 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/using-superpowers/references/muse-tools.md` | 35 | 1910 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/using-superpowers/references/pi-tools.md` | 16 | 1242 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/verification-before-completion/SKILL.md` | 120 | 3646 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/writing-plans/SKILL.md` | 204 | 10307 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/writing-skills/SKILL.md` | 399 | 16760 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/writing-skills/references/CLAUDE_MD_TESTING.md` | 189 | 5423 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/writing-skills/references/anthropic-best-practices.md` | 1150 | 46197 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/writing-skills/references/bulletproofing.md` | 80 | 2624 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/writing-skills/references/discovery.md` | 206 | 8549 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/writing-skills/references/flowcharts.md` | 37 | 1262 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/writing-skills/references/graphviz-conventions.dot` | — | 5970 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/writing-skills/references/persuasion-principles.md` | 187 | 5901 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/writing-skills/references/testing-skills-with-subagents.md` | 384 | 12620 | NOT-REVIEWED |
| مستندات | `docs/skills/superpowers/skills/writing-skills/render-graphs.js` | 177 | 5096 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/LICENSE` | 21 | 1065 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/UPSTREAM.md` | 10 | 808 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-copywriting/SKILL.md` | 30 | 2332 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/SKILL.md` | 68 | 5875 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/architecture.md` | 304 | 25373 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/backgrounds.md` | 83 | 8354 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/cards.md` | 297 | 24422 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/compose.md` | 295 | 23758 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/copy-moves.md` | 198 | 14772 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/copy-registers.md` | 177 | 11779 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/copy-tells.md` | 162 | 13131 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/copy-voice.md` | 220 | 15616 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/copy.md` | 267 | 18958 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/craft-checklist.json` | 16 | 2665 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/craft.md` | 127 | 17091 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/diagrams.md` | 92 | 6858 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/drawing.md` | 38 | 5170 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/effects-creative.md` | 236 | 18234 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/effects-objects.md` | 276 | 21577 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/effects-usage.md` | 165 | 12091 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/expressive.md` | 94 | 6839 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/frameworks.md` | 93 | 6770 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/gate.md` | 105 | 50946 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/grounds.md` | 95 | 11587 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/icons.md` | 92 | 7293 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/interactions.md` | 35 | 4835 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/kit.md` | 142 | 20001 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/layout-v4.md` | 217 | 26155 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/layouts.md` | 72 | 8806 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/library.md` | 90 | 10665 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/mockups.md` | 13 | 2973 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/moments.md` | 39 | 4938 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/motion.md` | 167 | 36583 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/perf.md` | 53 | 8365 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/photos.md` | 282 | 36947 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/picture-idea.md` | 161 | 14614 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/scene.md` | 142 | 10790 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/scenes.md` | 74 | 10252 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/sections-library.md` | 1074 | 66430 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/sections.md` | 244 | 30605 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/story.md` | 159 | 13509 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/studio.md` | 86 | 8523 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/system.md` | 256 | 24630 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/three.md` | 126 | 11159 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/tools.md` | 33 | 5959 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/type-elements.md` | 77 | 6935 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/references/writing.md` | 22 | 2013 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/aperture.mjs` | 91 | 5358 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/architecture.mjs` | 201 | 21322 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/ask-outcome.mjs` | 411 | 27435 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/blocks-index.mjs` | 150 | 11924 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/button.mjs` | 76 | 4377 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/cast.mjs` | 84 | 4566 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/choice-check.mjs` | 91 | 5942 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/content-deal.mjs` | 80 | 6715 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/copy-lint.mjs` | 1296 | 110352 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/craft-checks.mjs` | 270 | 21575 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/direct.mjs` | 722 | 41493 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/effects.mjs` | 557 | 34485 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/finish-checks.mjs` | 571 | 48039 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/fx-gallery.template.html` | 1328 | 87920 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/fx-lab.template.html` | 389 | 22567 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/gate.mjs` | 1778 | 156574 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/gradient.mjs` | 108 | 5801 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/ground.mjs` | 476 | 35859 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/heading-copy.mjs` | 138 | 11617 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/icons.mjs` | 619 | 45785 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/idea-check.mjs` | 118 | 8485 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/image-size.mjs` | 26 | 1302 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/ink.mjs` | 70 | 3464 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/inspect.mjs` | 1141 | 96088 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/layout.mjs` | 100 | 5999 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/aperture-mask.mjs` | 204 | 8329 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/aperture-plate.mjs` | 159 | 8860 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/aperture-studio.mjs` | 358 | 18415 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/browser.mjs` | 196 | 12935 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/button-actions.mjs` | 98 | 7948 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/button-board.mjs` | 459 | 22095 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/button-fit.mjs` | 62 | 4624 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/button-ink.mjs` | 37 | 2369 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/button-layout.mjs` | 40 | 1526 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/button-shapes.mjs` | 153 | 9115 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/button-source.mjs` | 54 | 3198 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/calm-colour.mjs` | 51 | 4169 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/carry-route.mjs` | 124 | 4507 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/carry-sample.mjs` | 173 | 7981 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/carry.mjs` | 156 | 6370 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/cast-board.mjs` | 413 | 20244 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/cast-light.mjs` | 165 | 6540 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/cast-motion.mjs` | 165 | 6762 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/cast-shape.mjs` | 168 | 6208 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/cast-source.mjs` | 172 | 8531 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/close-callback.mjs` | 29 | 2746 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/composed.mjs` | 155 | 12214 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/deadline.mjs` | 56 | 3646 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/display-name.mjs` | 15 | 1169 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/files.mjs` | 140 | 7748 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/font.mjs` | 267 | 13478 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/frame-desk.mjs` | 210 | 13003 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/frame-engine.mjs` | 161 | 9825 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/frame-sites.mjs` | 872 | 45503 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/gradient-board.mjs` | 354 | 18279 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/gradient-engine.mjs` | 226 | 9735 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/headline-list.mjs` | 20 | 1594 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/help.mjs` | 31 | 1675 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/hero-carry.mjs` | 59 | 4789 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/hero-sig.mjs` | 179 | 16376 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/idea.mjs` | 534 | 43310 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/ink-board.mjs` | 404 | 20013 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/ink-screen.mjs` | 171 | 6228 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/ink-source.mjs` | 100 | 4949 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/kit-manifest.mjs` | 25 | 1512 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/layout-board.mjs` | 319 | 16874 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/layout-engine.mjs` | 441 | 22068 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/lettering-files.mjs` | 85 | 3448 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/lettering-ink.mjs` | 110 | 4460 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/lettering-lines.mjs` | 96 | 4506 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/lettering-stack.mjs` | 84 | 4369 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/lettering.mjs` | 96 | 6414 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/light-arrival.mjs` | 241 | 10831 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/light-css.mjs` | 21 | 622 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/light-layout.mjs` | 82 | 3538 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/light-motion.mjs` | 98 | 4784 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/light-optics.mjs` | 165 | 7678 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/light-source.mjs` | 140 | 7271 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/look-assets.mjs` | 533 | 25743 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/look-motion.mjs` | 191 | 8840 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/look-page.mjs` | 959 | 55263 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/look-reflow.mjs` | 106 | 5034 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/look-report.mjs` | 456 | 25229 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/look-task.mjs` | 325 | 16235 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/mascot-flight.mjs` | 90 | 5407 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/mascot-fold.mjs` | 75 | 4278 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/mascot-forest.mjs` | 76 | 3861 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/mascot-marks.mjs` | 72 | 4125 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/mascot-metal.mjs` | 67 | 3316 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/mascot-player.mjs` | 100 | 4359 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/mascot-rig.mjs` | 93 | 4821 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/mascot-rive.mjs` | 171 | 9267 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/mascot-routes.mjs` | 19 | 922 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/mascot-source.mjs` | 18 | 740 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/mascot-stage.mjs` | 67 | 3422 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/mascot-studio.mjs` | 456 | 20123 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/mascot-svg.mjs` | 43 | 1883 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/mascot-swim.mjs` | 75 | 3966 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/motion-deal.mjs` | 148 | 12975 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/motion-stage.mjs` | 329 | 22576 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/named-items.mjs` | 54 | 3986 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/navigation.mjs` | 280 | 10167 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/net.mjs` | 76 | 5617 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/opening-drift.mjs` | 52 | 4113 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/paint-board.mjs` | 408 | 18990 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/paint-contrast.mjs` | 187 | 9733 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/paint-css.mjs` | 20 | 1020 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/paint-engine.mjs` | 186 | 8468 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/paint-roles.mjs` | 20 | 1106 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/paint-source.mjs` | 36 | 1421 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/parts.mjs` | 113 | 9265 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/pattern-check.mjs` | 168 | 11105 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/perf-big.mjs` | 38 | 2708 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/photo-band.mjs` | 128 | 10754 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/photo-grade.mjs` | 117 | 8475 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/photo-pair.mjs` | 66 | 5313 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/photo-subject.mjs` | 133 | 15207 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/poster-engine.mjs` | 176 | 7737 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/poster-fit.mjs` | 106 | 4328 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/poster-page.mjs` | 124 | 7059 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/poster-source.mjs` | 150 | 6273 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/poster-studio.mjs` | 281 | 13830 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/poster-words.mjs` | 19 | 935 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/proc.mjs` | 106 | 7067 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/rates-css.mjs` | 126 | 7870 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/rates-model.mjs` | 120 | 6453 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/rates-view.mjs` | 130 | 6693 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/scene-checks.mjs` | 105 | 8956 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/scene-stage.mjs` | 52 | 3216 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/script-tags.mjs` | 11 | 1000 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/serve.mjs` | 217 | 13020 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/shader-templates.mjs` | 34 | 1277 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/sheet-board.mjs` | 228 | 10627 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/sheet-source.mjs` | 101 | 4654 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/sign-board.mjs` | 403 | 20491 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/sign-draw.mjs` | 255 | 11572 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/sign-glyphs.mjs` | 161 | 10255 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/sign-motion.mjs` | 91 | 3687 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/sign-profile.mjs` | 106 | 4749 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/sign-ruler.mjs` | 128 | 5559 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/sign-source.mjs` | 97 | 5109 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/sign-stamp.mjs` | 87 | 9016 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/story-art.mjs` | 153 | 13481 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/story-board.mjs` | 640 | 30776 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/story-motion.mjs` | 60 | 4166 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/story-routes.mjs` | 271 | 17504 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/story-sequence.mjs` | 177 | 10268 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/story-shift.mjs` | 303 | 12594 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/study-measure.mjs` | 89 | 6869 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/style-catalogue.mjs` | 37 | 2243 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/style-export.mjs` | 37 | 1669 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/style-folders.mjs` | 17 | 478 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/style-history.mjs` | 74 | 3153 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/style-picture.mjs` | 90 | 4062 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/style-random.mjs` | 10 | 408 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/style-type.mjs` | 32 | 1846 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/watchdog.mjs` | 22 | 1198 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/words-board.mjs` | 268 | 13599 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/words-fit.mjs` | 349 | 16154 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/lib/words-source.mjs` | 53 | 2856 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/library.mjs` | 688 | 63543 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/look.mjs` | 531 | 29131 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/mascot.mjs` | 93 | 4964 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/moments.mjs` | 1014 | 78599 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/motion-lint.mjs` | 510 | 40999 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/move-deal.mjs` | 481 | 44251 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/openings.mjs` | 156 | 12015 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/page-rhythm.mjs` | 92 | 5217 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/paint.mjs` | 57 | 3054 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/part-fixtures.mjs` | 40 | 2444 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/perf.mjs` | 515 | 43242 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/photos.mjs` | 1598 | 156126 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/picture-idea.mjs` | 507 | 52989 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/picture-phone-checks.mjs` | 458 | 36430 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/place-address.mjs` | 15 | 1200 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/poster.mjs` | 120 | 6302 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/rates.mjs` | 53 | 2573 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/rule-checks.mjs` | 823 | 76634 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/scene-deal.mjs` | 820 | 89395 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/scenes-index.mjs` | 79 | 5203 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/screen-checks.mjs` | 918 | 88117 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/section-index.mjs` | 67 | 4379 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/shoot.mjs` | 462 | 37746 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/sign.mjs` | 104 | 5688 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/slip-checks.mjs` | 508 | 46266 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/start.mjs` | 2705 | 286433 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/still-finish.mjs` | 415 | 23231 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/story-check.mjs` | 239 | 21399 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/story-motion.mjs` | 31 | 2014 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/story.mjs` | 133 | 7271 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/studied-import.mjs` | 108 | 7335 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/study-checks.mjs` | 1371 | 132728 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/style.mjs` | 552 | 30642 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/svg-quality.mjs` | 50 | 4301 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/three-poster.mjs` | 122 | 8398 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/scripts/type.mjs` | 699 | 49593 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/brand-mark/SKILL.md` | 20 | 3502 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/brand-mark/check.mjs` | 67 | 3504 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/brand-mark/example/index.html` | 95 | 3830 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/brand-mark/example/style.css` | 338 | 4726 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/character/SKILL.md` | 14 | 1052 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/character/drawing.md` | 51 | 3853 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/data-picture/SKILL.md` | 20 | 4056 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/data-picture/check.mjs` | 52 | 3607 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/data-picture/example/fixture.mjs` | 68 | 4497 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/data-picture/example/index.html` | 41 | 4838 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/data-picture/example/style.css` | 65 | 5260 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/illustrate/SKILL.md` | 28 | 6191 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/illustrate/check.mjs` | 62 | 3152 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/illustrate/example/index.html` | 160 | 12178 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/illustrate/example/style.css` | 379 | 6160 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/image-direction/SKILL.md` | 34 | 5420 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/image-direction/check.mjs` | 46 | 2684 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/image-direction/example/index.html` | 106 | 11652 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/image-direction/example/style.css` | 70 | 4073 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/index/SKILL.md` | 12 | 636 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/mascot/SKILL.md` | 19 | 4354 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/mascot/check.mjs` | 64 | 3103 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/mascot/example/index.html` | 133 | 9353 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/mascot/example/style.css` | 54 | 4905 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/objects/SKILL.md` | 14 | 851 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/operations/SKILL.md` | 16 | 1168 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/photographic/SKILL.md` | 14 | 830 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/print/SKILL.md` | 14 | 868 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/signal/SKILL.md` | 14 | 911 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/space/SKILL.md` | 12 | 572 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/type/SKILL.md` | 18 | 1000 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/subskills/workspace/SKILL.md` | 14 | 913 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/build-lab.mjs` | 26 | 2230 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/chart.mjs` | 3 | 92 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/cli.mjs` | 160 | 10776 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/demo-materials.css` | 13 | 11738 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/demo-palette.css` | 20 | 451 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/demo.html` | 79 | 5592 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/device.mjs` | 3 | 96 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/divider.mjs` | 3 | 94 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/draw.mjs` | 38 | 2566 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/edition-type.css` | 15 | 1185 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/edition.html` | 22 | 2776 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/frame.mjs` | 3 | 92 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/grade.mjs` | 3 | 92 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/gradient.mjs` | 3 | 96 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/grain.mjs` | 3 | 90 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lab-bundle.js` | 1480 | 96480 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lab.html` | 5 | 5396 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lab.js` | 149 | 13587 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/chart.js` | 129 | 9038 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/colour.js` | 62 | 3142 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/common.js` | 66 | 3142 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/contours.js` | 61 | 2383 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/device.js` | 59 | 4990 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/divider.js` | 13 | 1261 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/draw/iso.js` | 75 | 5824 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/draw/map.js` | 92 | 9554 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/draw/mark.js` | 74 | 5663 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/draw/objects.js` | 190 | 13310 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/draw/scene.js` | 288 | 25253 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/draw/style.js` | 88 | 5653 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/frame.js` | 51 | 3418 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/grade.js` | 55 | 3244 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/gradient.js` | 94 | 6007 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/grain.js` | 48 | 2530 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/object.js` | 105 | 6048 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/palette.js` | 73 | 4745 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/pattern.js` | 16 | 1477 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/scribble.js` | 49 | 3215 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/shadow.js` | 42 | 2344 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/shape.js` | 21 | 1411 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/share-marks.js` | 9 | 887 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/share.js` | 112 | 6334 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/show-svg.js` | 77 | 4075 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/show.js` | 144 | 9462 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/surface.js` | 44 | 2858 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/tile.js` | 16 | 975 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/lib/typescale.js` | 62 | 3587 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/object.mjs` | 3 | 96 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/package.json` | 1 | 18 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/palette.mjs` | 3 | 101 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/pattern.mjs` | 3 | 94 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/png.mjs` | 16 | 810 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/route-device.css` | 5 | 1520 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/route-frame.css` | 2 | 1062 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/route-grade.css` | 1 | 107 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/route-mark.css` | 2 | 869 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/route.html` | 30 | 3025 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/scribble.mjs` | 3 | 104 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/shadow.mjs` | 3 | 92 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/shape.mjs` | 3 | 90 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/share.mjs` | 3 | 92 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/surface.mjs` | 3 | 94 | NOT-REVIEWED |
| مستندات | `docs/skills/taste/skills/taste-skill/tools/typescale.mjs` | 3 | 108 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/LICENSE` | 21 | 1075 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/UPSTREAM.md` | 36 | 2886 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/SKILL.md` | 108 | 3926 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/references/approval-checklist.md` | 169 | 4224 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/references/asset-organization.md` | 157 | 5110 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/references/brand-guideline-template.md` | 140 | 3572 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/references/color-palette-management.md` | 188 | 4404 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/references/consistency-checklist.md` | 94 | 1926 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/references/logo-usage-rules.md` | 185 | 5464 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/references/messaging-framework.md` | 85 | 1763 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/references/typography-specifications.md` | 214 | 5060 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/references/update.md` | 129 | 3842 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/references/visual-identity.md` | 96 | 1884 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/references/voice-framework.md` | 88 | 1997 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/scripts/extract-colors.cjs` | 337 | 9182 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/scripts/inject-brand-context.cjs` | 349 | 9677 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/scripts/sync-brand-to-tokens.cjs` | 415 | 15233 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/scripts/tests/test_sync_brand_to_tokens.py` | 368 | 14370 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/scripts/validate-asset.cjs` | 387 | 10173 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/brand/templates/brand-guidelines-starter.md` | 278 | 7076 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/SKILL.md` | 248 | 7458 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/data/slide-backgrounds.csv` | — | 1038 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/data/slide-charts.csv` | — | 8631 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/data/slide-color-logic.csv` | — | 877 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/data/slide-copy.csv` | — | 6427 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/data/slide-layout-logic.csv` | — | 981 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/data/slide-layouts.csv` | — | 8760 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/data/slide-strategies.csv` | — | 8232 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/data/slide-typography.csv` | — | 735 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/references/component-specs.md` | 236 | 6914 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/references/component-tokens.md` | 214 | 4986 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/references/primitive-tokens.md` | 203 | 4562 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/references/semantic-tokens.md` | 215 | 4245 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/references/states-and-variants.md` | 241 | 4789 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/references/tailwind-integration.md` | 251 | 5633 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/references/token-architecture.md` | 224 | 5365 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/scripts/embed-tokens.cjs` | 103 | 2726 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/scripts/generate-tokens.cjs` | 205 | 4968 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/scripts/html-token-validator.py` | 359 | 13178 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/scripts/tests/test_html_token_validator.py` | 20 | 774 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/scripts/tests/test_utf8_io.py` | 76 | 2615 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/scripts/tests/test_validate_tokens.py` | 52 | 1895 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/scripts/validate-tokens.cjs` | 246 | 5942 | NOT-REVIEWED |
| مستندات | `docs/skills/uiux/design-system/templates/design-tokens-starter.json` | 143 | 7184 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/UPSTREAM.md` | 10 | 858 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/composition-patterns/README.md` | 60 | 2143 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/composition-patterns/REFERENCE.md` | 946 | 22627 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/composition-patterns/SKILL.md` | 89 | 2889 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/composition-patterns/metadata.json` | 11 | 530 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/composition-patterns/rules/_sections.md` | 29 | 829 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/composition-patterns/rules/_template.md` | 24 | 329 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/composition-patterns/rules/architecture-avoid-boolean-props.md` | 100 | 2267 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/composition-patterns/rules/architecture-compound-components.md` | 112 | 2600 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/composition-patterns/rules/patterns-children-over-render-props.md` | 87 | 1886 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/composition-patterns/rules/patterns-explicit-variants.md` | 100 | 2395 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/composition-patterns/rules/react19-no-forwardref.md` | 42 | 953 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/composition-patterns/rules/state-context-interface.md` | 191 | 4974 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/composition-patterns/rules/state-decouple-implementation.md` | 113 | 2699 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/composition-patterns/rules/state-lift-state.md` | 125 | 3224 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/deploy-to-vercel/SKILL.md` | 230 | 9721 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/README.md` | 123 | 3375 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/REFERENCE.md` | 3810 | 108261 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/SKILL.md` | 149 | 7254 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/metadata.json` | 15 | 921 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/_sections.md` | 46 | 1554 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/_template.md` | 28 | 631 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/advanced-effect-event-deps.md` | 56 | 1802 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/advanced-event-handler-refs.md` | 55 | 1483 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/advanced-init-once.md` | 42 | 958 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/advanced-use-latest.md` | 39 | 1072 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/async-api-routes.md` | 38 | 1125 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/async-cheap-condition-before-await.md` | 37 | 1220 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/async-defer-await.md` | 82 | 2208 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/async-dependencies.md` | 51 | 1293 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/async-parallel.md` | 28 | 654 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/async-suspense-boundaries.md` | 99 | 2510 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/bundle-analyzable-paths.md` | 63 | 2382 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/bundle-barrel-imports.md` | 60 | 2795 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/bundle-conditional.md` | 31 | 949 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/bundle-defer-third-party.md` | 49 | 920 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/bundle-dynamic-imports.md` | 35 | 791 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/bundle-preload.md` | 50 | 1149 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/client-event-listeners.md` | 74 | 1969 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/client-localstorage-schema.md` | 71 | 1950 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/client-passive-event-listeners.md` | 48 | 1644 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/client-swr-dedup.md` | 56 | 1159 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/js-batch-dom-css.md` | 107 | 3266 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/js-cache-function-results.md` | 80 | 1949 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/js-cache-property-access.md` | 28 | 532 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/js-cache-storage.md` | 70 | 1651 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/js-combine-iterations.md` | 32 | 753 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/js-early-exit.md` | 50 | 1133 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/js-flatmap-filter.md` | 60 | 1411 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/js-hoist-regexp.md` | 45 | 1028 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/js-index-maps.md` | 37 | 837 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/js-length-check-first.md` | 49 | 1747 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/js-min-max-loop.md` | 82 | 2290 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/js-request-idle-callback.md` | 105 | 2647 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/js-set-map-lookups.md` | 24 | 532 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/js-tosorted-immutable.md` | 57 | 1782 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rendering-activity.md` | 26 | 564 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rendering-animate-svg-wrapper.md` | 47 | 1185 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rendering-conditional-render.md` | 40 | 980 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rendering-content-visibility.md` | 38 | 815 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rendering-hoist-jsx.md` | 46 | 1039 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rendering-hydration-no-flicker.md` | 82 | 2308 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rendering-hydration-suppress-warning.md` | 30 | 872 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rendering-resource-hints.md` | 85 | 2549 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rendering-script-defer-async.md` | 68 | 1868 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rendering-svg-precision.md` | 28 | 588 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rendering-usetransition-loading.md` | 75 | 2074 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rerender-defer-reads.md` | 39 | 973 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rerender-dependencies.md` | 45 | 824 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rerender-derived-state-no-effect.md` | 40 | 1201 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rerender-derived-state.md` | 29 | 728 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rerender-functional-setstate.md` | 74 | 2968 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rerender-lazy-state-init.md` | 58 | 2016 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rerender-memo-with-default-value.md` | 38 | 1173 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rerender-memo.md` | 44 | 1148 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rerender-move-effect-to-event.md` | 45 | 1268 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rerender-no-inline-components.md` | 82 | 2135 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rerender-simple-expression-in-memo.md` | 35 | 1018 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rerender-split-combined-hooks.md` | 64 | 1844 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rerender-transitions.md` | 40 | 1055 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rerender-use-deferred-value.md` | 59 | 1846 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/rerender-use-ref-transient-values.md` | 73 | 1742 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/server-after-nonblocking.md` | 73 | 2012 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/server-auth-actions.md` | 96 | 2649 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/server-cache-lru.md` | 41 | 1353 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/server-cache-react.md` | 76 | 2228 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/server-dedup-props.md` | 65 | 2060 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/server-hoist-static-io.md` | 149 | 4423 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/server-no-shared-module-state.md` | 50 | 1766 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/server-parallel-fetching.md` | 83 | 1554 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/server-parallel-nested-fetching.md` | 34 | 992 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-best-practices/rules/server-serialization.md` | 38 | 996 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/README.md` | 165 | 5067 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/REFERENCE.md` | 2897 | 73771 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/SKILL.md` | 121 | 4442 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/metadata.json` | 16 | 896 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/_sections.md` | 86 | 2228 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/_template.md` | 28 | 631 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/animation-derived-value.md` | 53 | 1373 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/animation-gesture-detector-press.md` | 95 | 2559 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/animation-gpu-properties.md` | 65 | 2059 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/design-system-compound-components.md` | 66 | 1625 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/fonts-config-plugin.md` | 71 | 1393 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/imports-design-system-folder.md` | 68 | 1418 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/js-hoist-intl.md` | 61 | 1645 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/list-performance-callbacks.md` | 44 | 1059 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/list-performance-function-references.md` | 132 | 4133 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/list-performance-images.md` | 53 | 1417 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/list-performance-inline-objects.md` | 97 | 2308 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/list-performance-item-expensive.md` | 94 | 2466 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/list-performance-item-memo.md` | 82 | 2250 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/list-performance-item-types.md` | 104 | 2749 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/list-performance-virtualize.md` | 67 | 1742 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/monorepo-native-deps-in-app.md` | 46 | 1091 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/monorepo-single-dependency-versions.md` | 63 | 1351 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/navigation-native-navigators.md` | 188 | 4941 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/react-compiler-destructure-functions.md` | 50 | 1274 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/react-compiler-reanimated-shared-values.md` | 48 | 1268 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/react-state-dispatcher.md` | 91 | 2255 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/react-state-fallback.md` | 56 | 1735 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/react-state-minimize.md` | 65 | 1740 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/rendering-no-falsy-and.md` | 74 | 1812 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/rendering-text-in-text-component.md` | 36 | 697 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/scroll-position-no-state.md` | 82 | 1936 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/state-ground-truth.md` | 80 | 2172 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/ui-expo-image.md` | 66 | 1648 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/ui-image-gallery.md` | 104 | 2546 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/ui-measure-views.md` | 78 | 2232 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/ui-menus.md` | 174 | 4598 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/ui-native-modals.md` | 77 | 1859 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/ui-pressable.md` | 61 | 1534 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/ui-safe-area-scroll.md` | 65 | 1579 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/ui-scrollview-content-inset.md` | 45 | 1317 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-native-skills/rules/ui-styling.md` | 87 | 2212 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-view-transitions/README.md` | 44 | 2234 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-view-transitions/REFERENCE.md` | 1380 | 59091 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-view-transitions/SKILL.md` | 332 | 14505 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-view-transitions/metadata.json` | 12 | 852 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-view-transitions/references/css-recipes.md` | 312 | 8337 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-view-transitions/references/implementation.md` | 170 | 9280 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-view-transitions/references/nextjs.md` | 233 | 10700 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-view-transitions/references/patterns.md` | 274 | 11941 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/react-view-transitions/references/troubleshooting.md` | 47 | 4940 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-cli-with-tokens/SKILL.md` | 353 | 10476 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/CONTRIBUTING.md` | 41 | 2224 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/README.md` | 91 | 4471 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/REFERENCE.md` | 48 | 1964 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/SKILL.md` | 322 | 17311 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/auth-route.mjs` | 23 | 807 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/budget-summary.mjs` | 182 | 7145 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/citations.mjs` | 139 | 4029 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/cost-coverage.mjs` | 143 | 8628 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/dedup-recs.mjs` | 325 | 10151 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/deep-dive.mjs` | 350 | 10458 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/display-labels.mjs` | 185 | 7611 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/extract-claims.mjs` | 550 | 19136 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/framework-support.mjs` | 67 | 2126 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/build-minutes-fanout.mjs` | 69 | 3016 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/cold-start.mjs` | 66 | 2797 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/contract.mjs` | 79 | 3143 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/cwv-poor.mjs` | 87 | 3372 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/external-api-slow.mjs` | 55 | 2173 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/hard-gates.mjs` | 73 | 2543 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/index.mjs` | 45 | 2066 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/isr-overrevalidation.mjs` | 62 | 2442 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/middleware-heavy.mjs` | 51 | 2085 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/observability-events-attribution.mjs` | 56 | 2255 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/platform-bot-protection.mjs` | 115 | 5089 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/platform-fluid-compute.mjs` | 83 | 3630 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/region-misconfig.mjs` | 64 | 3101 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/route-errors.mjs` | 80 | 3101 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/scanner-driven.mjs` | 122 | 5191 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/select-candidates.mjs` | 134 | 4703 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/slow-route.mjs` | 88 | 4384 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/types.d.ts` | 38 | 893 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/uncached-route.mjs` | 93 | 3963 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/gates/usage-spike-triage.mjs` | 121 | 5095 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/grade-recommendation.mjs` | 155 | 6887 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/impact-label.mjs` | 126 | 5344 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/impact-magnitude.mjs` | 60 | 2172 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/investigation-brief.mjs` | 610 | 35165 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/observation-safety.mjs` | 174 | 9486 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/project-facts.mjs` | 99 | 4399 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/queries.mjs` | 315 | 10338 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/reconcile-candidates.mjs` | 372 | 15966 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/render-report.mjs` | 955 | 39131 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/repo-root.mjs` | 86 | 3135 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/route-normalize.mjs` | 220 | 8590 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/sanitizers/bot-protection-certainty.mjs` | 38 | 1988 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/sanitizers/cache-tag-invalidation-certainty.mjs` | 30 | 1522 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/sanitizers/count-correct.mjs` | 52 | 1956 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/sanitizers/function-duration-invocations.mjs` | 38 | 1470 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/sanitizers/index.mjs` | 79 | 3053 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/sanitizers/middleware-conflict.mjs` | 36 | 1586 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/sanitizers/missing-citation.mjs` | 16 | 497 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/sanitizers/pre-release.mjs` | 74 | 2224 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/sanitizers/rate-limit.mjs` | 67 | 2655 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/sanitizers/rendering-mode-mislabel.mjs` | 38 | 1670 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/sanitizers/undeclared-dep.mjs` | 78 | 2833 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/sanitizers/vercel-directive-strip.mjs` | 37 | 1460 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/sanitizers/window-units.mjs` | 32 | 869 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/cache-components-suspense-dedupe.mjs` | 109 | 4367 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/edge-heavy-import.mjs` | 94 | 3740 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/force-dynamic.mjs` | 42 | 1586 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/headers-in-page.mjs` | 44 | 1537 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/index.mjs` | 35 | 1458 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/large-static-asset.mjs` | 92 | 3279 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/max-age-without-s-maxage.mjs` | 42 | 1629 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/middleware-broad-matcher.mjs` | 55 | 1986 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/missing-cache-headers.mjs` | 90 | 3922 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/prisma-include-tree.mjs` | 42 | 1585 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/region-pin-in-config.mjs` | 88 | 3448 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/source-maps-production.mjs` | 36 | 1300 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/sveltekit-prerender-missing.mjs` | 43 | 2127 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/turbo-force-bypass.mjs` | 129 | 4974 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/unoptimized-image.mjs` | 113 | 4516 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/scanners/use-cache-date-stamp.mjs` | 106 | 4040 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/support-topics.mjs` | 355 | 12836 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/throttle.mjs` | 273 | 8992 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/util.mjs` | 17 | 544 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/vercel.mjs` | 864 | 31125 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/verify-claim.mjs` | 1296 | 60992 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/lib/workspace-resolver.mjs` | 521 | 17545 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/metadata.json` | 14 | 903 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/candidates.md` | 176 | 8510 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/data-collection.md` | 218 | 20925 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/docs-library.json` | 683 | 31540 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/doctrine.md` | 105 | 9512 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/observability-plus.md` | 108 | 5329 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/playbooks/README.md` | 53 | 2812 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/playbooks/ai-application.md` | 32 | 3933 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/playbooks/api-service.md` | 30 | 2485 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/playbooks/content-site.md` | 30 | 2502 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/playbooks/ecommerce.md` | 30 | 2737 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/playbooks/marketing.md` | 30 | 2675 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/playbooks/saas.md` | 31 | 2896 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/playbooks/sveltekit.md` | 75 | 4019 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/recommendations.md` | 203 | 10788 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/scanner-patterns.md` | 251 | 13671 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/scoring.md` | 205 | 12505 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/README.md` | 46 | 1785 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/astro-edge-middleware-scope.md` | 22 | 1012 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/astro-output-mode-and-isr.md` | 22 | 1135 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/auth-preserving-parallelization.md` | 22 | 1203 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/bot-protection-product-guardrails.md` | 22 | 1119 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/build-minutes-monorepo-fanout.md` | 23 | 1269 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/cache-components-static-shell-boundaries.md` | 22 | 1162 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/cache-components-suspense-dedupe-pitfall.md` | 23 | 1380 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/cdn-cache-auth-safety.md` | 22 | 1068 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/cold-start-initialization-bundle.md` | 22 | 1159 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/core-web-vitals-client-bottlenecks.md` | 22 | 1037 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/database-egress-pooling-region.md` | 22 | 1015 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/dynamic-rendering-traps.md` | 22 | 1139 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/external-api-critical-path-platform.md` | 22 | 1145 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/external-api-critical-path.md` | 22 | 978 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/fast-data-transfer-payloads.md` | 22 | 1050 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/fluid-compute-caveats.md` | 22 | 1125 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/function-duration-io-and-after.md` | 22 | 1027 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/function-invocation-reduction.md` | 22 | 1181 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/function-region-misconfiguration-ttfb.md` | 23 | 1254 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/image-optimization-cost-control.md` | 22 | 1071 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/isr-revalidation-static-generation.md` | 22 | 1419 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/middleware-proxy-edge-cost.md` | 22 | 991 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/next-fetch-revalidate-floor.md` | 22 | 1059 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/next-font-cls-self-hosting.md` | 23 | 906 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/next-heavy-ui-lazy-load-boundaries.md` | 23 | 1048 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/next-image-lcp-preload-sizes.md` | 23 | 1062 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/next-route-handler-get-cache-defaults.md` | 22 | 1072 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/next-script-third-party-strategy.md` | 23 | 1051 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/nextjs-version-cache-semantics.md` | 22 | 996 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/not-found-catchall-request-waste.md` | 23 | 1273 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/nuxt-route-rules-cache-isr.md` | 22 | 1188 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/observability-events-cost-attribution.md` | 22 | 1155 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/post-response-work-waituntil.md` | 22 | 1009 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/route-error-durable-offload.md` | 22 | 1298 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/route-error-runtime-limits.md` | 22 | 988 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/runtime-cache-reusable-data.md` | 22 | 1180 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/sveltekit-isr-prerender-safety.md` | 22 | 1167 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/sveltekit-split-cold-start-tradeoff.md` | 22 | 1040 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/usage-spike-triage.md` | 22 | 1018 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/use-cache-date-stamp-isr-write-amplifier.md` | 23 | 1189 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/use-cache-remote-shared-origin-data.md` | 22 | 1089 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/support-topics/workflow-resumable-stream-routes.md` | 23 | 1274 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/verification.md` | 102 | 9000 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/references/voice.md` | 76 | 3731 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/scripts/budget-summary.mjs` | 56 | 2096 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/scripts/build-docs.mjs` | 74 | 3414 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/scripts/check-citations.mjs` | 81 | 3531 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/scripts/check-docs-fresh.mjs` | 93 | 3910 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/scripts/collect-signals.mjs` | 576 | 21576 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/scripts/collect-sub-agent-outputs.mjs` | 296 | 10123 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/scripts/deep-dive.mjs` | 319 | 12332 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/scripts/gate-investigations.mjs` | 166 | 6353 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/scripts/merge-signals.mjs` | 192 | 6325 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/scripts/prepare-investigation-brief.mjs` | 231 | 8071 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/scripts/reconcile-candidates.mjs` | 62 | 2442 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/scripts/render-report.mjs` | 437 | 17424 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/scripts/scan-codebase.mjs` | 313 | 11521 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/scripts/verify-and-regen.mjs` | 346 | 15238 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/vercel-optimize/scripts/verify-finding.mjs` | 19 | 698 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/web-design-guidelines/SKILL.md` | 51 | 2077 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/web-design-guidelines/references/command.md` | 191 | 8055 | NOT-REVIEWED |
| مستندات | `docs/skills/vercel/skills/writing-guidelines/SKILL.md` | 39 | 1233 | NOT-REVIEWED |
| گزارش‌های عامل | `.finn/state/DECISIONS.md` | 355 | 61808 | NOT-REVIEWED |
| گزارش‌های عامل | `.finn/state/LEDGER.md` | 202 | 41295 | NOT-REVIEWED |
| گزارش‌های عامل | `.finn/state/REGRESSIONS.md` | 118 | 26695 | NOT-REVIEWED |
| گزارش‌های عامل | `.finn/state/STATE.md` | 892 | 112770 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/FINAL_REPORT.md` | 132 | 10670 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/fixtures/ecc-qa-smoke/README.md` | 15 | 1318 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/fixtures/ecc-qa-smoke/contract.json` | 45 | 911 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/fixtures/ecc-qa-smoke/safe_fixture.py` | 7 | 358 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/fixtures/ecc-qa-smoke/trial_tests.py` | 13 | 945 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/fixtures/ecc-qa-smoke/unsafe_policy.py` | 3 | 209 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/2026-11-16-toolchain-install.md` | 72 | 7379 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M02-code-review.md` | 14 | 846 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M03-code-review.md` | 16 | 1001 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M04-code-review.md` | 17 | 1183 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M05-code-review.md` | 22 | 1369 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M06-code-review.md` | 25 | 1922 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M07-code-review.md` | 17 | 1069 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M08-code-review.md` | 15 | 1250 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M08-security-review.md` | 17 | 1319 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M09-security-review.md` | 18 | 1547 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M10-code-review.md` | 14 | 828 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M11-code-review.md` | 14 | 806 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M12-code-review.md` | 14 | 876 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M13-code-review.md` | 14 | 934 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M14-code-review.md` | 14 | 927 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M15-code-review.md` | 14 | 834 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M16-code-review.md` | 15 | 850 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M18-code-review.md` | 16 | 1576 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M19-code-review.md` | 15 | 1171 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M20-code-review.md` | 15 | 1010 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/M21-code-review.md` | 19 | 701 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/apk-ci/RUN.txt` | 1 | 38 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/apk-ci/step-analyze.txt` | 131 | 30626 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/apk-ci/step-build.txt` | 173 | 11643 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/apk-ci/step-icons.txt` | 12 | 644 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/apk-ci/step-pubget.txt` | 101 | 2940 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/apk-ci/step-test.txt` | 35 | 4019 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/audit/2026-11-14-dataflow-audit.md` | 22 | 1975 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/backend-ci/RUN.txt` | 1 | 28 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/backend-ci/backend-bandit.txt` | 6 | 460 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/backend-ci/backend-lint.txt` | 2 | 47 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/backend-ci/backend-pipaudit.txt` | 4 | 224 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/backend-ci/backend-test.txt` | 52 | 4411 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/ci-follow-up-441922-441942.md` | 110 | 9161 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/ci-run-44176044057.md` | 25 | 2102 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/client-ci/RUN.txt` | 1 | 35 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/client-ci/client-analyze.txt` | 151 | 35175 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/client-ci/client-test.txt` | 422 | 28236 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/codespaces-user-handoff.md` | 51 | 8142 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/ecc-native-setup.md` | 10 | 2552 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/eval/2026-11-14-EVAL-SUMMARY.md` | 45 | 3130 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/eval/2026-11-14-after-fixes.json` | 16 | 383 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/eval/2026-11-14-after-fixes.md` | 16 | 857 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/eval/2026-11-14-after-wrist-fix.json` | 16 | 382 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/eval/2026-11-14-after-wrist-fix.md` | 16 | 832 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/eval/2026-11-14-baseline.json` | 27 | 1435 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/eval/2026-11-14-baseline.md` | 31 | 1924 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/eval/2026-11-14-m35c3-scoring-eval.json` | 28 | 467 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/eval/2026-11-14-m38c3-prescription-eval.json` | 22 | 351 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/eval/2026-11-15-llm-column.json` | 10 | 423 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/eval/2026-11-15-llm-column.md` | 46 | 2227 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/evidence/M33c1-free-exercise-db.rule-evidence.json` | 29 | 1343 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/evidence/M33c3-axis-tagging.rule-evidence.json` | 223 | 6332 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/evidence/M34c1-progression-ladders.rule-evidence.json` | 305 | 7563 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/evidence/M34c2-four-state-decision.rule-evidence.json` | 20 | 1049 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/evidence/M34c3-load-attribution.rule-evidence.json` | 14 | 749 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/evidence/M35c1-norm-tables.rule-evidence.json` | 38 | 1690 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/evidence/M35c2-scoring-engine.rule-evidence.json` | 17 | 942 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/evidence/M36c2-axis-assessment-api.rule-evidence.json` | 20 | 1121 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/evidence/M36c3-review-audit.rule-evidence.json` | 20 | 1106 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/evidence/M39c3-set-feedback.perf.json` | 26 | 1044 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/evidence/M40-pilot-dryrun.rule-evidence.json` | 18 | 1168 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/evidence/M44-churn-risk.rule-evidence.json` | 21 | 1502 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/flutter-sdk-provisioning.md` | 71 | 12333 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/load/M22-smoke-report.md` | 28 | 1897 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/load/M22-smoke_exceptions.csv` | — | 31 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/load/M22-smoke_failures.csv` | — | 198 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/load/M22-smoke_stats.csv` | — | 983 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/load/M22-smoke_stats_history.csv` | — | 3494 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/load/M30-smoke-report.md` | 5 | 420 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/load/M36c2-smoke_exceptions.csv` | — | 31 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/load/M36c2-smoke_failures.csv` | — | 504 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/load/M36c2-smoke_stats.csv` | — | 1349 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/load/M36c2-smoke_stats_history.csv` | — | 1870 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m104-startup-measurement.md` | 40 | 4312 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m106-brand-identity-review.md` | 50 | 5553 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m107-codespaces-rails.md` | 45 | 5077 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m108-ci-pinned-gates.md` | 58 | 9151 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m109-dart-format.md` | 143 | 13377 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m110-sandbox-bank.md` | 88 | 8041 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m112-release-signing-hardening.md` | 53 | 3157 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m64-workflow-audit.md` | 29 | 3734 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m65-qr-security.md` | 27 | 3132 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m67-studio-auth.md` | 38 | 7351 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m70-settings-role-gate.md` | 27 | 3504 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m71-api-coverage.md` | 35 | 4237 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m72-membership-display.md` | 39 | 5342 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m73-food-logging.md` | 51 | 7053 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m74-class-cancel.md` | 45 | 5183 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m75-notifications.md` | 41 | 4341 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m76-readiness.md` | 30 | 3414 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m77-weekly-volume.md` | 26 | 2752 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m78-adaptive-nutrition-client.md` | 39 | 4986 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m79-jp7-crosswalk.md` | 30 | 3630 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m80-member-checkin-history.md` | 30 | 3575 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m81-member-chat.md` | 43 | 6243 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m82-phone-change.md` | 51 | 6676 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m83-wallet-ledger.md` | 44 | 5414 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m84-class-booking-name.md` | 27 | 4178 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m85-screening-scope.md` | 18 | 1576 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m86-offline-contract.md` | 23 | 2543 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m87-android-feedback-outbox.md` | 53 | 9089 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m90-member-receipt.md` | 64 | 10549 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m97-migration-drift.md` | 71 | 10502 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m98-haptics-motion.md` | 84 | 13828 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/m99-closeout-report.md` | 141 | 16373 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/2026-11-15-REA-AUDIT-VERIFY.md` | 77 | 5676 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/2026-11-15-REA-GAP-CLOSURE.md` | 85 | 5486 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/2026-11-15-apk-inventory-summary.json` | 129 | 4837 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/2026-11-15-apk-release-exposure.json` | 1 | 10588 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/2026-11-15-studio-after-m45.json` | 84 | 3479 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/2026-11-15-studio-js-analysis.json` | 315 | 10034 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/REA-AUDIT.md` | 40 | 4647 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/analyze.json` | 1 | 3544 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/cloud-finance-hesabdar-reference-summary.json` | 178 | 4052 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/cloud-finance-openbooks-reference-summary.json` | 178 | 4059 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/ecc-isolated-smoke-metadata.json` | 31 | 1233 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/ecc-task-only-smoke-metadata.json` | 26 | 1105 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/extract-artifact.json` | 1 | 117933 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/free-ecc-alternatives-smoke-metadata.json` | 108 | 2857 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/identify-flutter-build.json` | 1 | 2846 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/inspect-android-package.json` | 1 | 686 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/inspect-artifact.json` | 1 | 413366 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/inspect-dart-aot.json` | 1 | 1118 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/m113-review.md` | 37 | 7242 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/oss-deep-casbin-adapter.json` | 223 | 5035 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/oss-deep-ledgerline.json` | 197 | 4459 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/oss-deep-persiantools.json` | 273 | 6149 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/oss-deep-pgdispatch.json` | 278 | 6478 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/oss-deep-uploadshield.json` | 205 | 4601 | NOT-REVIEWED |
| گزارش‌های عامل | `finn/reports/rea/project-ecc-orchestration-summary.json` | 267 | 12773 | NOT-REVIEWED |
