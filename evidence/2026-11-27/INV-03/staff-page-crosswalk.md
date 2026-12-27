# INV-03 — crosswalk صفحات کارکنان (v2)

> **وضعیت:** `PARTIAL / NOT_ACCEPTED`. این نسخه سه false-negative نسخهٔ اول را
> رفع می‌کند (تمپلیت `${base}`, alias نقش‌ها, مسیرهای پویا) — طبق یافته‌های
> `review.md` خودِ اجرای قبلی. هیچ ردیفی CURRENT نمی‌شود.

- SHA: `1ed7061355a92edccbf5a4d337df4db3ca20a0b7` · branch: `arena/f28af0aa-mp` · tracked-dirty: `False` · untracked: `44`
- `backend/api/routes.json` → `sha256_b64:-4-lwdwrX6mqO17SLGaxpl2n0TWmnDODZJB8hbe0lKI`
- `backend/security/rbac.py` → `sha256_b64:rSYoSFw1_RMdBlz0PR6Xgb77XQbCFf24UQxGxAh7SAc`
- `studio/src/lib/roleNav.ts` → `sha256_b64:pvWAdIr5CjST0Q20ftb81gORS85AnRhWgU_gE-SCmA4`
- `studio/src/lib/api.ts` → `sha256_b64:2yOFUN8XWPaDp4C766SlrnGF4JE49me3fB14wQFi3aA`
- `studio/src/lib/adminApi.ts` → `sha256_b64:IXnXj9HhJgWIhm4o5ioti95CNLpB67r-fmAOI6qCKpY`
- `studio/src/lib/navigation.ts` → `sha256_b64:abS_DTaaBLRCjtPKbsEOgujspXmAgecxQv_oW71N8DA`
- call-site: `{'template-base': 34, 'helper': 83, 'literal': 3}` · پویا: **0**
- شمارش: `BLOCKED=1` · `PARTIAL_REVIEW=15`

| وضعیت | معنا |
|---|---|
| `PARTIAL_REVIEW` | route/نقش + call-site + اشارهٔ تستی؛ مجوز اثبات نشده |
| `GAP` | call-site یا تست همان مسیر نیست |
| `DYNAMIC_UNCOVERED` | فقط call پویا؛ اسکنر استاتیک نمی‌تواند نگاشت کند — بررسی دستی |
| `BLOCKED` | مسیر/نقشهٔ دامنه وجود ندارد |
| `CURRENT` | **هرگز در این نسخه صادر نمی‌شود** |

| # | کلید | فایل | route | نقش‌ها (alias حل‌شده) | API مصرف‌شده/کل | call-site | پویای پوشش‌داده‌نشده | اشارهٔ تستی | وضعیت |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `dashboard` | 1 فایل | `/staff/dashboard` | super_admin, admin, manager, coach, reception, member | 3 / 4 | `api.ts` | — | `a11y.test.tsx`<br>`a11yRatchetGate.test.tsx`<br>`api.test.ts`<br>`authFlow.test.tsx` | **PARTIAL_REVIEW** |
| 2 | `members` | 1 فایل | `/staff/members` | super_admin, admin, manager, coach, reception | 6 / 13 | `AuthContext.tsx`<br>`api.ts`<br>`offlinePolicy.ts` | — | `a11y.test.tsx`<br>`a11yRatchetGate.test.tsx`<br>`api.test.ts`<br>`authFlow.test.tsx` | **PARTIAL_REVIEW** |
| 3 | `programs` | 1 فایل | `/staff/programs` | super_admin, admin, manager, coach, member | 7 / 10 | `api.ts`<br>`offlinePolicy.ts` | — | `apiCoverage.test.ts`<br>`authFlow.test.tsx`<br>`locustfile_full.py`<br>`memberAccountPage.test.tsx` | **PARTIAL_REVIEW** |
| 4 | `nutrition` | 1 فایل | `/staff/nutrition` | super_admin, admin, manager, coach, member | 6 / 9 | `api.ts` | — | `memberNutrition.test.tsx`<br>`test_e2e_adaptive_loop.py`<br>`test_m49_adaptive_nutrition.py`<br>`test_m49_food_logging.py` | **PARTIAL_REVIEW** |
| 5 | `assessment` | 1 فایل | `/staff/assessment` | super_admin, admin, manager, coach, member | 5 / 8 | `api.ts` | — | `memberJp7Trend.test.tsx`<br>`test_ai_kpis.py`<br>`test_api_contract.py`<br>`test_battle.py` | **PARTIAL_REVIEW** |
| 6 | `chat` | 1 فایل | `/staff/chat` | super_admin, admin, manager, coach, reception, member | 3 / 3 | `api.ts` | — | `a11y.test.tsx`<br>`memberChatGate.test.tsx`<br>`test_e2e_adaptive_loop.py`<br>`test_m51_chat.py` | **PARTIAL_REVIEW** |
| 7 | `checkin` | 1 فایل | `/staff/checkin` | super_admin, admin, manager, coach, reception, member | 3 / 11 | `api.ts` | — | `a11y.test.tsx`<br>`locustfile_full.py`<br>`memberCheckin.test.tsx`<br>`staffClassesGate.test.tsx` | **PARTIAL_REVIEW** |
| 8 | `classes` | 1 فایل | `/staff/classes` | super_admin, admin, manager, coach, reception | 5 / 5 | `ScheduleTimeline.tsx`<br>`api.ts` | — | `a11y.test.tsx`<br>`a11yRatchetGate.test.tsx`<br>`apiCoverage.test.ts`<br>`authFlow.test.tsx` | **PARTIAL_REVIEW** |
| 9 | `payments` | 1 فایل | `/staff/payments` | super_admin, admin, manager, reception | 13 / 22 | `api.ts` | — | `a11yKeyboardGate.test.tsx`<br>`apiCoverage.test.ts`<br>`financeAccess.test.tsx`<br>`locustfile_full.py` | **PARTIAL_REVIEW** |
| 10 | `finance` | 1 فایل | `/staff/finance` | super_admin, admin, manager | 13 / 22 | `api.ts` | — | `a11yKeyboardGate.test.tsx`<br>`apiCoverage.test.ts`<br>`financeAccess.test.tsx`<br>`locustfile_full.py` | **PARTIAL_REVIEW** |
| 11 | `expenses` | 1 فایل | `/staff/expenses` | super_admin, admin, manager | 2 / 3 | `api.ts` | — | `financeAccess.test.tsx`<br>`test_phase5_admin_permissions.py`<br>`test_phase6c_expenses.py`<br>`test_phase8_release_sweep.py` | **PARTIAL_REVIEW** |
| 12 | `history` | 1 فایل | `/staff/history` | super_admin, admin, manager, coach, reception | 1 / 1 | `api.ts` | — | `historyPage.test.tsx`<br>`test_history_wc407.py` | **PARTIAL_REVIEW** |
| 13 | `analytics` | 1 فایل | `/staff/analytics` | super_admin, admin, manager, coach | 4 / 4 | `adminApi.ts` | — | `a11y.test.tsx`<br>`controlCenter.test.tsx`<br>`locustfile_full.py`<br>`test_admin_analytics.py` | **PARTIAL_REVIEW** |
| 14 | `settings` | 1 فایل | `/staff/settings` | super_admin, admin | 21 / 22 | `adminApi.ts`<br>`api.ts`<br>`update.ts` | — | `a11y.test.tsx`<br>`a11yRatchetGate.test.tsx`<br>`adminPermissions.test.tsx`<br>`api.test.ts` | **PARTIAL_REVIEW** |
| 15 | `shop` | 1 فایل | `/staff/shop` | super_admin, admin, manager, coach, reception, member | 8 / 15 | `api.ts` | — | `apiCoverage.test.ts`<br>`memberShop.test.tsx`<br>`test_card_to_card_gate.py`<br>`test_m59_shop.py` | **PARTIAL_REVIEW** |
| 16 | `control` | 0 فایل | `/staff/control` | super_admin | 0 / 0 | — | — | — | **BLOCKED** |
|  |  |  |  |  |  |  |  |  | ↳ هیچ مسیر API در routes.json برای این دامنه نیست |

## چه چیزی این نسخه هنوز اثبات نمی‌کند

- مجوز سمت سرور؛ `routes.json`/`rbac.py` شاهد قرارداد است، نه اجرا.
- مالکیت: تست منفی (عضو A → دادهٔ عضو B) در همین اجرا اجرا نشده.
- تمایز «مصرف‌کنندهٔ صفحهٔ عضو» از «پنل کارکنان»: فایل مشترک است (`api.ts`,
  `adminApi.ts`)؛ تفکیک کامپوننتی نیاز به مرور دستی دارد.
- مرورگر/دستگاه/نصب‌پذیری و reviewer مستقل.

## بازتولید

```bash
python3 scripts/crosswalk_v2.py --repo . --kind staff --out evidence/<DATE>/INV-03
```
