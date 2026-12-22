# INV-02 — crosswalk عضو (v2)

> **وضعیت:** `PARTIAL / NOT_ACCEPTED`. این نسخه سه false-negative نسخهٔ اول را
> رفع می‌کند (تمپلیت `${base}`, alias نقش‌ها, مسیرهای پویا) — طبق یافته‌های
> `review.md` خودِ اجرای قبلی. هیچ ردیفی CURRENT نمی‌شود.

- SHA: `b1a1104b02eca4dd8bdefa1041e90447b8b326ac` · branch: `freebuff/c97621d2232973110ae83d6c` · tracked-dirty: `False` · untracked: `0`
- `backend/api/routes.json` → `sha256_b64:CmMpEpWqzQizAxOuPmNZzZvY3uXcsJ7MrHkc1oy7or0`
- `backend/security/rbac.py` → `sha256_b64:CUJKeOLHUiicCOEjBSzYtpvy3Jq83Fb35Ur_7sJc_Rc`
- `studio/src/lib/roleNav.ts` → `sha256_b64:NxY9Z5xOw8RBEVwl-gQRUHXjXst3AaCbKPjd7pEqaJ8`
- `studio/src/lib/api.ts` → `sha256_b64:0CzBNU83yZiGVtsJMdsVUEEoi2EsQOmkUOUbgJ3_oUQ`
- `studio/src/lib/adminApi.ts` → `sha256_b64:dWCEOf4j3lhpOfiDe-JZRKWVwOFR4FiH4eIqKxAxSz0`
- `studio/src/lib/navigation.ts` → `sha256_b64:w2N_abs9EsTYrfSyAYYGhlYggaqlRwz4SotWt4hU7Ls`
- call-site: `{'template-base': 32, 'helper': 76, 'literal': 3}` · پویا: **0**
- شمارش: `GAP=2` · `PARTIAL_REVIEW=15`

| وضعیت | معنا |
|---|---|
| `PARTIAL_REVIEW` | route/نقش + call-site + اشارهٔ تستی؛ مجوز اثبات نشده |
| `GAP` | call-site یا تست همان مسیر نیست |
| `DYNAMIC_UNCOVERED` | فقط call پویا؛ اسکنر استاتیک نمی‌تواند نگاشت کند — بررسی دستی |
| `BLOCKED` | مسیر/نقشهٔ دامنه وجود ندارد |
| `CURRENT` | **هرگز در این نسخه صادر نمی‌شود** |

| # | کلید | فایل | route | نقش‌ها (alias حل‌شده) | API مصرف‌شده/کل | call-site | پویای پوشش‌داده‌نشده | اشارهٔ تستی | وضعیت |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `assessment14` | 2 فایل | — | — | 2 / 7 | `api.ts` | — | `apiCoverage.test.ts`<br>`test_api_contract.py`<br>`test_battle.py`<br>`test_e2e_adaptive_loop.py` | **PARTIAL_REVIEW** |
| 2 | `auth` | 1 فایل | — | — | 8 / 10 | `api.ts`<br>`session.ts` | — | `a11y.test.tsx`<br>`apiCoverage.test.ts`<br>`authFlow.test.tsx`<br>`deviceSessions.test.tsx` | **PARTIAL_REVIEW** |
| 3 | `bodycomp` | 1 فایل | — | — | 2 / 8 | `api.ts` | — | `apiCoverage.test.ts`<br>`test_api_contract.py`<br>`test_battle.py`<br>`test_e2e_adaptive_loop.py` | **PARTIAL_REVIEW** |
| 4 | `chat` | 2 فایل | — | super_admin, admin, manager, coach, reception, member | 1 / 3 | `api.ts` | — | `a11y.test.tsx`<br>`memberChatGate.test.tsx`<br>`test_e2e_adaptive_loop.py`<br>`test_m51_chat.py` | **PARTIAL_REVIEW** |
| 5 | `checkin` | 2 فایل | — | super_admin, admin, manager, coach, reception, member | 3 / 12 | `api.ts`<br>`offlinePolicy.ts` | — | `a11y.test.tsx`<br>`locustfile_full.py`<br>`memberCheckin.test.tsx`<br>`staffClassesGate.test.tsx` | **PARTIAL_REVIEW** |
| 6 | `classes` | 1 فایل | — | super_admin, admin, manager, coach, reception | 3 / 3 | `ScheduleTimeline.tsx`<br>`api.ts` | — | `a11y.test.tsx`<br>`a11yRatchetGate.test.tsx`<br>`apiCoverage.test.ts`<br>`authFlow.test.tsx` | **PARTIAL_REVIEW** |
| 7 | `feedback` | 3 فایل | — | — | 3 / 10 | `api.ts`<br>`offlinePolicy.ts` | — | `apiCoverage.test.ts`<br>`locustfile_full.py`<br>`offlineCacheWiring.test.tsx`<br>`offlineScopeGate.test.ts` | **PARTIAL_REVIEW** |
| 8 | `home` | 1 فایل | — | — | 2 / 11 | `AuthContext.tsx`<br>`api.ts`<br>`offlinePolicy.ts` | — | `a11y.test.tsx`<br>`a11yRatchetGate.test.tsx`<br>`api.test.ts`<br>`authFlow.test.tsx` | **PARTIAL_REVIEW** |
| 9 | `intake` | 2 فایل | — | — | 0 / 3 | — | — | — | **GAP** |
|  |  |  |  |  |  |  |  |  | ↳ هیچ call-site استاتیکی برای مسیرهای این دامنه نیست |
| 10 | `notifications` | 1 فایل | — | — | 1 / 4 | `api.ts` | — | `apiCoverage.test.ts`<br>`memberInbox.test.tsx`<br>`test_api_contract.py`<br>`test_m75_notifications.py` | **PARTIAL_REVIEW** |
| 11 | `nutrition` | 2 فایل | — | super_admin, admin, manager, coach, member | 3 / 8 | `api.ts` | — | `test_e2e_adaptive_loop.py`<br>`test_m49_adaptive_nutrition.py`<br>`test_m49_food_logging.py`<br>`test_m78_adaptive_nutrition_client.py` | **PARTIAL_REVIEW** |
| 12 | `profile` | 2 فایل | — | — | 5 / 10 | `AuthContext.tsx`<br>`api.ts`<br>`offlinePolicy.ts`<br>`session.ts` | — | `a11y.test.tsx`<br>`a11yRatchetGate.test.tsx`<br>`api.test.ts`<br>`authFlow.test.tsx` | **PARTIAL_REVIEW** |
| 13 | `progress` | 1 فایل | — | — | 2 / 7 | `api.ts` | — | `apiCoverage.test.ts`<br>`test_api_contract.py`<br>`test_battle.py`<br>`test_e2e_adaptive_loop.py` | **PARTIAL_REVIEW** |
| 14 | `shell` | 1 فایل | — | — | 8 / 10 | `api.ts`<br>`session.ts` | — | `a11y.test.tsx`<br>`apiCoverage.test.ts`<br>`authFlow.test.tsx`<br>`deviceSessions.test.tsx` | **PARTIAL_REVIEW** |
| 15 | `shop` | 3 فایل | — | super_admin, admin, manager, coach, reception, member | 8 / 15 | `api.ts` | — | `apiCoverage.test.ts`<br>`memberShop.test.tsx`<br>`test_card_to_card_gate.py`<br>`test_m59_shop.py` | **PARTIAL_REVIEW** |
| 16 | `today` | 4 فایل | — | — | 0 / 4 | — | — | — | **GAP** |
|  |  |  |  |  |  |  |  |  | ↳ هیچ call-site استاتیکی برای مسیرهای این دامنه نیست |
| 17 | `wallet` | 2 فایل | — | — | 5 / 25 | `api.ts` | — | `a11yKeyboardGate.test.tsx`<br>`locustfile_full.py`<br>`memberPayments.test.tsx`<br>`paymentPanel.test.tsx` | **PARTIAL_REVIEW** |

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
