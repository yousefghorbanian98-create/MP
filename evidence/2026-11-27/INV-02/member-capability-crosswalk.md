# INV-02 — crosswalk عضو (v2)

> **وضعیت:** `PARTIAL / NOT_ACCEPTED`. این نسخه سه false-negative نسخهٔ اول را
> رفع می‌کند (تمپلیت `${base}`, alias نقش‌ها, مسیرهای پویا) — طبق یافته‌های
> `review.md` خودِ اجرای قبلی. هیچ ردیفی CURRENT نمی‌شود.

- SHA: `51bbde70c2a702756a11ba45f670eeb7588e2a4c` · branch: `arena/f28af0aa-mp` · tracked-dirty: `False` · untracked: `44`
- `backend/api/routes.json` → `sha256_b64:-4-lwdwrX6mqO17SLGaxpl2n0TWmnDODZJB8hbe0lKI`
- `backend/security/rbac.py` → `sha256_b64:rSYoSFw1_RMdBlz0PR6Xgb77XQbCFf24UQxGxAh7SAc`
- `studio/src/lib/roleNav.ts` → `sha256_b64:pvWAdIr5CjST0Q20ftb81gORS85AnRhWgU_gE-SCmA4`
- `studio/src/lib/api.ts` → `sha256_b64:2yOFUN8XWPaDp4C766SlrnGF4JE49me3fB14wQFi3aA`
- `studio/src/lib/adminApi.ts` → `sha256_b64:IXnXj9HhJgWIhm4o5ioti95CNLpB67r-fmAOI6qCKpY`
- `studio/src/lib/navigation.ts` → `sha256_b64:abS_DTaaBLRCjtPKbsEOgujspXmAgecxQv_oW71N8DA`
- call-site: `{'template-base': 34, 'helper': 83, 'literal': 3}` · پویا: **0**
- شمارش: `GAP=1` · `PARTIAL_REVIEW=16`

| وضعیت | معنا |
|---|---|
| `PARTIAL_REVIEW` | route/نقش + call-site + اشارهٔ تستی؛ مجوز اثبات نشده |
| `GAP` | call-site یا تست همان مسیر نیست |
| `DYNAMIC_UNCOVERED` | فقط call پویا؛ اسکنر استاتیک نمی‌تواند نگاشت کند — بررسی دستی |
| `BLOCKED` | مسیر/نقشهٔ دامنه وجود ندارد |
| `CURRENT` | **هرگز در این نسخه صادر نمی‌شود** |

| # | کلید | فایل | route | نقش‌ها (alias حل‌شده) | API مصرف‌شده/کل | call-site | پویای پوشش‌داده‌نشده | اشارهٔ تستی | وضعیت |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `assessment14` | 2 فایل | — | — | 4 / 7 | `api.ts` | — | `memberJp7Trend.test.tsx`<br>`test_api_contract.py`<br>`test_battle.py`<br>`test_e2e_adaptive_loop.py` | **PARTIAL_REVIEW** |
| 2 | `auth` | 1 فایل | — | — | 8 / 10 | `api.ts`<br>`session.ts` | — | `a11y.test.tsx`<br>`apiCoverage.test.ts`<br>`authFlow.test.tsx`<br>`deviceSessions.test.tsx` | **PARTIAL_REVIEW** |
| 3 | `bodycomp` | 1 فایل | — | — | 5 / 8 | `api.ts` | — | `memberJp7Trend.test.tsx`<br>`test_api_contract.py`<br>`test_battle.py`<br>`test_e2e_adaptive_loop.py` | **PARTIAL_REVIEW** |
| 4 | `chat` | 2 فایل | — | super_admin, admin, manager, coach, reception, member | 3 / 3 | `api.ts` | — | `a11y.test.tsx`<br>`memberChatGate.test.tsx`<br>`test_e2e_adaptive_loop.py`<br>`test_m51_chat.py` | **PARTIAL_REVIEW** |
| 5 | `checkin` | 2 فایل | — | super_admin, admin, manager, coach, reception, member | 4 / 12 | `api.ts`<br>`offlinePolicy.ts` | — | `a11y.test.tsx`<br>`locustfile_full.py`<br>`memberCheckin.test.tsx`<br>`staffClassesGate.test.tsx` | **PARTIAL_REVIEW** |
| 6 | `classes` | 1 فایل | — | super_admin, admin, manager, coach, reception | 4 / 4 | `ScheduleTimeline.tsx`<br>`api.ts` | — | `a11y.test.tsx`<br>`a11yRatchetGate.test.tsx`<br>`apiCoverage.test.ts`<br>`authFlow.test.tsx` | **PARTIAL_REVIEW** |
| 7 | `feedback` | 3 فایل | — | — | 7 / 10 | `api.ts`<br>`offlinePolicy.ts` | — | `apiCoverage.test.ts`<br>`authFlow.test.tsx`<br>`locustfile_full.py`<br>`memberAccountPage.test.tsx` | **PARTIAL_REVIEW** |
| 8 | `home` | 1 فایل | — | — | 6 / 12 | `AuthContext.tsx`<br>`api.ts`<br>`offlinePolicy.ts` | — | `a11y.test.tsx`<br>`a11yRatchetGate.test.tsx`<br>`api.test.ts`<br>`apiCoverage.test.ts` | **PARTIAL_REVIEW** |
| 9 | `intake` | 2 فایل | — | — | 0 / 3 | — | — | — | **GAP** |
|  |  |  |  |  |  |  |  |  | ↳ هیچ call-site استاتیکی برای مسیرهای این دامنه نیست |
| 10 | `notifications` | 1 فایل | — | — | 3 / 4 | `api.ts` | — | `apiCoverage.test.ts`<br>`memberInbox.test.tsx`<br>`test_e2e_adaptive_loop.py`<br>`test_m55_reminders.py` | **PARTIAL_REVIEW** |
| 11 | `nutrition` | 2 فایل | — | super_admin, admin, manager, coach, member | 6 / 8 | `api.ts` | — | `memberNutrition.test.tsx`<br>`test_e2e_adaptive_loop.py`<br>`test_m49_adaptive_nutrition.py`<br>`test_m49_food_logging.py` | **PARTIAL_REVIEW** |
| 12 | `profile` | 2 فایل | — | — | 5 / 11 | `AuthContext.tsx`<br>`api.ts`<br>`offlinePolicy.ts`<br>`session.ts` | — | `a11y.test.tsx`<br>`a11yRatchetGate.test.tsx`<br>`api.test.ts`<br>`authFlow.test.tsx` | **PARTIAL_REVIEW** |
| 13 | `progress` | 1 فایل | — | — | 4 / 7 | `api.ts` | — | `memberJp7Trend.test.tsx`<br>`test_api_contract.py`<br>`test_battle.py`<br>`test_e2e_adaptive_loop.py` | **PARTIAL_REVIEW** |
| 14 | `shell` | 1 فایل | — | — | 8 / 10 | `api.ts`<br>`session.ts` | — | `a11y.test.tsx`<br>`apiCoverage.test.ts`<br>`authFlow.test.tsx`<br>`deviceSessions.test.tsx` | **PARTIAL_REVIEW** |
| 15 | `shop` | 3 فایل | — | super_admin, admin, manager, coach, reception, member | 8 / 15 | `api.ts` | — | `apiCoverage.test.ts`<br>`memberShop.test.tsx`<br>`test_card_to_card_gate.py`<br>`test_m59_shop.py` | **PARTIAL_REVIEW** |
| 16 | `today` | 4 فایل | — | — | 4 / 4 | `api.ts` | — | `authFlow.test.tsx`<br>`locustfile_full.py`<br>`memberAccountPage.test.tsx`<br>`memberTodayProgram.test.tsx` | **PARTIAL_REVIEW** |
| 17 | `wallet` | 2 فایل | — | — | 13 / 26 | `api.ts` | — | `a11yKeyboardGate.test.tsx`<br>`apiCoverage.test.ts`<br>`financeAccess.test.tsx`<br>`locustfile_full.py` | **PARTIAL_REVIEW** |

## چه چیزی این نسخه هنوز اثبات نمی‌کند

- مجوز سمت سرور؛ `routes.json`/`rbac.py` شاهد قرارداد است، نه اجرا.
- مالکیت: تست منفی (عضو A → دادهٔ عضو B) در همین اجرا اجرا نشده.
- تمایز «مصرف‌کنندهٔ صفحهٔ عضو» از «پنل کارکنان»: فایل مشترک است (`api.ts`,
  `adminApi.ts`)؛ تفکیک کامپوننتی نیاز به مرور دستی دارد.
- مرورگر/دستگاه/نصب‌پذیری و reviewer مستقل.

## بازتولید

```bash
python3 scripts/crosswalk_v2.py --repo . --kind member --out evidence/<DATE>/INV-02
```
