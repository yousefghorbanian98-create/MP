# وضعیت اجرای PWA — دفتر چرخه‌ها و شواهد

CURRENT_BRANCH=arena/3c08bfbd-mp
MAIN_HEAD=ebebef3ad153277f0223c2011efc4f9a9c855654 (PR #30 MERGED 2026-11-27T16:49:20Z)
PR30=MERGED — the older OPEN/DRAFT statements below are history, not current state
BRANCH_BASE=ebebef3ad153277f0223c2011efc4f9a9c855654
LAST_KNOWN_EVIDENCE=evidence/2026-11-27/MEM-03/current-run.md و فایل‌های همین پوشه: digest-gate-before.txt، secret-scan-redacted.txt، guard-mutation-test.txt، gitleaks-policy-test.txt (local worktree on arena/3c08bfbd-mp; local test/live-contract passes only); evidence/2026-11-23/MEM-01/member-account-slice.md, evidence/2026-11-27/INV-02-v2, INV-03-v2, INV-02-v3, INV-03-v3, CROSSWALK-v2-v3-comparison.md, SEC-01/current-run.md, WEB-02…11/browser-*.txt, WEB-browser-run-summary.md are separate/historical

> **نوع سند:** دفتر اجراییِ افزایشی؛ نه ADR، نه مرجع مستقل برای تعریف acceptance، و نه ادعای QA/release. شناسه‌ها و معیارهای هر کارت از tracker و backlog canonical پیروی می‌کنند.
> **تاریخ مرجع:** ۲۰۲۶-۱۱-۲۳ UTC. این تاریخ با timestampهای GitHub آینده‌نما که در handoff ثبت شده‌اند تعارض دارد؛ آن تعارض حل‌نشده باقی می‌ماند.

## منابع canonical و تقدم

- **تصمیم محصول:** [ADR-006](adr/006-shared-react-pwa.md) و [ADR-007](adr/007-pwa-primary-release.md)، همراه [دفتر تصمیم‌های مالک](OWNER-DECISIONS.md).
- **پذیرش و ترتیب کارت‌ها:** [TODO اجرایی انتشار PWA](TODO-PWA-RELEASE-2026-11-23.fa.md) و [backlog canonical پنجاه parent](TODO-2026-11-16.md#pwa-ui-ux-full-backlog-2026-11-23).
- **خلاصهٔ نشست:** [SESSION_HANDOFF](SESSION_HANDOFF.md)؛ این فایل وضعیت بین چرخه‌ها را ثبت می‌کند و جایگزین آن دو صف نمی‌شود.
- **شواهد:** مسیرهای پالایش‌شدهٔ `../../evidence/<تاریخ-مرجع>/<ID>/`؛ تاریخ مرجع پوشه را با marker زمان واقعی اجرا (و محدودیت‌های آن) جدا ثبت کنید؛ هر نتیجه فقط به همان command، toolchain، checkout و SHA/worktree fingerprint تعلق دارد.

در تعارض، تصمیم scope با ADR/تصمیم مالک، متن acceptance با کارت canonical، رفتار با کد و تست همان مسیر، و status اجرایی با آخرین شاهد پالایش‌شده تعیین می‌شود. Snapshotهای تاریخی، دیاگرام‌ها، screenshotها، artifact package، mock، skipped test و CI روی SHA دیگر acceptance محصول را ثابت نمی‌کنند.

## ROUND 10 — فاز C: کشف پویا (P0) · SEC-09 ۹۷۸ سلول · گیت PRIV

```text
SEC_GATED=978 · NEW_GATES=2 (G12, G13) · GATE_COVERAGE=13/13 · DYNAMIC=yes
backend 2408 passed | 3 skipped | 0 failed · studio 517 passed | 15 skipped
```

- `gateIndexGate` بازنویسی شد: کشف پویا، دو طرفه، با رگرسیون سنتتیک (`zzNewGate`).
- `SEC-09`: هر ۱۶۳ operation × ۶ نقش با درخواست واقعی؛ یافتهٔ واقعی: policy و کد روی
  `/members/me/checkins` نمی‌خواندند ⇒ DENY برای پنج نقش کارکنان.
- `RETENTION_POLICY_HONOURED`: ADR-008 همچنان `Proposed`؛ سیاست ساخته نشد، گیت دوطرفه
  + تست قرارداد `SKIP` آمادهٔ روز تصویب.
- تصحیح مهم: «خطای از پیش موجود» دور ۹ واقعی نبود؛ interaction-map کهنه بود و اکنون ۰ خطا.
- شاهد: `evidence/2026-11-29/{GATE-INDEX-DYNAMIC,SEC-09,PRIV-RETENTION,ROUND-10}`.

## STAGE 9 CLOSED — دور ۹/۹: GATE_INDEX_COMPLETE + گزارش پایان

```text
NEW_GATES=11 (G1…G11) · MUTATIONS_PROVEN=26 · STAFF_GATED=66 · STAFF_PAGES=12 · RELEASE=NO-GO
studio 76 files / 516 passed | 15 skipped · backend 1426 passed | 1 pre-existing failure
```

- `GATES-INDEX.md` فهرست یکتای ۱۱ دروازه؛ `gateIndexGate.test.tsx` آن را به کد وصل می‌کند.
- گزارش کامل پایان استیج: [`STAGE-9-RELEASE-REPORT.md`](./STAGE-9-RELEASE-REPORT.md).
- باز/ادعانشده: MEM-16 (policy آفلاین)، تأیید حضور مربی، roster نام‌دار، ADR-008، audit `verify`.

## ROUND 8/9 — گیت کیبورد/RTL (STAFF-08)

```text
NEW_GATES=1 (A11Y_KEYBOARD_AND_RTL) · MUTATIONS_PROVEN=2
```

- `lang=fa`/`dir=rtl` قفل شد؛ Esc دیالوگ‌های رد برنامه/رد فیش را می‌بندد؛ دکمه‌ها نام دارند.
- `DEVICE_REQUIRED`: screen reader، zoom، focus-visible روی دستگاه.
- شاهد: `evidence/2026-11-27/{A11Y-KEYBOARD,ROUND-8}`.

## ROUND 7/9 — گیت منبع سروری عدد مالی (STAFF-06)

```text
NEW_GATES=1 (MONEY_SERVER_SOURCE) · MUTATIONS_PROVEN=2
```

- صفر `reduce`/جمع دستی مبلغ در Expenses/Finance/Analytics/PeriodReport/Ledger.
- نامعلوم «—» نه صفر؛ سود فقط با `complete=true` و عدد سرور.
- شاهد: `evidence/2026-11-27/{MONEY-SOURCE,ROUND-7}`.

## ROUND 6/9 — گیت حقیقت سرور در بازبینی برنامه (STAFF-03)

```text
NEW_GATES=1 (PROGRAM_REVIEW_SERVER_TRUTH) · MUTATIONS_PROVEN=2 · STAFF_GATED=66 · STAFF_PAGES=12
```

- `ProgramReviewActions`: تأیید/رد با Modal/Popconfirm کتابخانه‌ای، متن از `status`/`approved_by`/`reject_reason`.
- صفر `window.prompt|confirm|alert` در `src/` (PaymentPanel.refund هم Popconfirm شد).
- شاهد: `evidence/2026-11-27/{PROGRAM-REVIEW,ROUND-6}`.

## ROUND 5/9 — گیت بررسی فیش (STAFF-05)

```text
NEW_GATES=1 (RECEIPT_REVIEW_CONTRACT) · MUTATIONS_PROVEN=2 · STAFF_GATED=66 · STAFF_PAGES=12
```

- بررسی فیش فقط از `approve`/`reject` می‌گذرد؛ `verify` (بی‌actor/بی‌دلیل) ممنوع.
- بازخوانی صف بعد از هر نوشتن؛ دلیل رد ≥۳؛ متن نتیجه از `status` سرور.
- شاهد: `evidence/2026-11-27/RECEIPT-REVIEW/` و `evidence/2026-11-27/ROUND-5/gates.txt`.

## Latest continuation — ROUND 4/9: gate چت، gate مالی، رزرو کلاس

```text
MEMBER_ROUTES=11 · MEMBER_SCREENS=11 · STAFF_GATED=66 · STAFF_PAGES=12 · TODO_DONE=7 · OPEN_TESTIDS=0
NEW_GATES=3 (CHAT_NO_OPTIMISTIC · PAYMENT_NO_APPROVE · BOOKING_STATUS_FROM_SERVER) + گسترش sweep
MUTATIONS_PROVEN=5 · NEW_ENDPOINTS=0 · TESTS_ADDED=9 · RELEASE=NO-GO
```

- چت: هر POST پیام با بازخوانی GET همراه است و متن نمایشی متن سرور است (`M12b` قرمز).
- مالی: «رسید تأیید شد/پرداخت شد» در UI ممنوع؛ نوشتن مالی بدون بازخوانی ممنوع (`M13a/M13b` قرمز).
- کلاس: رزرو/لغو با `POST /classes/book|cancel` و وضعیت از پاسخ سرور (`confirmed|waitlisted|cancelled`)؛ شمارش‌ها فقط بازخوانی سرور (`M14/M15b` قرمز).
- گیت‌ها: `evidence/2026-11-27/ROUND-4/gates.txt` · جمع‌بندی: `evidence/2026-11-27/MEM-CLOSE/round-4.md`.

## Latest continuation — ROUND 3/9 (phase B): STAFF-02 detail/edit · STAFF-04 classes

```text
MEMBER_ROUTES=11 · MEMBER_SCREENS=11 · STAFF_GATED=57 · STAFF_PAGES=12 · TODO_DONE=7 · OPEN_TESTIDS=0
STAFF-02/PWA-41=PARTIAL (detail+edit+limit+stale) · STAFF-04/PWA-43=PARTIAL (صفحهٔ classes)
NEW_GATES=5 · MUTATIONS_PROVEN=4 · NEW_ENDPOINTS=0 · TESTS_ADDED=10 · RELEASE=NO-GO
```

- detail از `GET /members/{id}`، ویرایش با `PATCH` و **بازخوانی از سرور**؛ «ذخیره شد» پیش از بازخوانی گفته نمی‌شود.
- صفحهٔ `classes`: ظرفیت/رزرو از `GET /classes`، حضور از `GET /admin/checkins`؛ هیچ دکمهٔ «حاضر شد» و هیچ POST.
- `GAP`: offset صفحه‌بندی، roster نام‌دار، تأیید حضور توسط مربی — هر سه endpoint ندارند.
- گیت‌ها: `evidence/2026-11-27/ROUND-3/gates.txt` · جمع‌بندی: `evidence/2026-11-27/MEM-CLOSE/round-3.md`.

## Latest continuation — ROUND 2/9 (phase B): SEC-01, STAFF-01(ب), STAFF-02

```text
MEMBER_ROUTES=11 · MEMBER_SCREENS=11 · STAFF_GATED=23 · TODO_DONE=7 · OPEN_TESTIDS=0
SEC-01=ANSWERED (convertible: yes — ماتریس دوم ساخته نشد)
STAFF-01(ب)/PWA-40=DONE (این بند) — ۲۳ مسیر staff-only با تست ۴۰۳ واقعی · ۲ mutation
STAFF-02/PWA-41=PARTIAL — جست‌وجوی سرور (q با escape) · ۱۰ تست · ۳ mutation
STAFF-07/QF-03=PARTIAL — permission-user/permission-expiry بسته شد · ۲ mutation
NEW_ENDPOINTS=0 · TESTS_ADDED=37 · MUTATIONS_PROVEN=7
RELEASE=NO-GO
```

- پاسخ تبدیل‌پذیری: `evidence/2026-11-27/SEC-01/convertibility.txt` (۱۶۳ operation زنده == artifact).
- گیت مالکیت: `evidence/2026-11-27/STAFF-01/ownership-gate.md` + `ownership-mutation-proof.txt`.
- سرور جست‌وجو: `GET /api/v1/admin/members-summary?q=` (نام/تلفن، `%`/`_` escape، ≤۸۰ کاراکتر).
- جمع‌بندی دور: `evidence/2026-11-27/MEM-CLOSE/round-2.md`.

## Latest continuation — ROUND 1/9 (phase A): MEM-14 chat, MEM-02 review, MEM-CLOSE

```text
MEMBER_ROUTES=11 · MEMBER_SCREENS=11 · STAFF_GATED=5 · TODO_DONE=7
MEM-14/PWA-3D=PARTIAL/NOT_ACCEPTED — ۶ تست، ۳ mutation؛ ارسال فقط با بازخوانی؛ بدون realtime
MEM-02/PWA-31=PARTIAL/NOT_ACCEPTED — بازبینی + ۲ mutation (unknown≠active، expired≠active)
MEM-16/PWA-3F=BLOCKED (policy)  ·  MEM-01=PARTIAL (نیازمند مرورگر)
NEW_ENDPOINTS=0 · TESTS_ADDED=6 · MUTATIONS_PROVEN=5
RELEASE=NO-GO
```

- **MEM-14:** `MemberChat` روی `/member/chat`. قرارداد: پنج مسیر REST (`chat_router.py:24-53`)، ownership سمت سرور (`chat_service.py:26-44` ⇒ ۴۰۳)، ارسال با فرستنده از توکن و رد پیام خالی/بلند/گفتگوی بسته (`:99-125`). پیام‌ها فقط از بازخوانی می‌آیند (تست با سروری که پیام را ذخیره نمی‌کند)، خوانده‌شدن با `marked_read` سرور و بازخوانی، `GAP: idempotency ارسال`.
- **MEM-02:** منطق پنج‌حالته از قبل در `memberAccount.ts:44-59` بود؛ این دور فقط اثبات شد که گیت است: `unknown→active` و `expired→active` هر دو تست را قرمز کردند.
- **MEM-CLOSE:** جدول ۱۶ ردیفی MEM با mutation/تست/وضعیت در `evidence/2026-11-27/MEM-CLOSE/summary.md`.
- **BLOCKED:** MEM-16 (policy آفلاین) · تأیید فیش با مرجع بانکی · تأیید حضور مربی · device/browser/reviewer.
- شاهد: [`MEM-14`](../../evidence/2026-11-27/MEM-14/current-run.md) · [`MEM-02`](../../evidence/2026-11-27/MEM-02/current-run.md).

## Latest continuation — MEM-15 inbox + STAFF-01 completeness gate

```text
MEMBER_ROUTES=10 · MEMBER_SCREENS=10 · TODO_DONE=7 (بدون تیک)
MEM-15/PWA-3E=PARTIAL/NOT_ACCEPTED — کانال inapp صریح؛ «خوانده شد» فقط با تأیید+بازخوانی؛ صفر ارسال اعلان
STAFF-01/PWA-40=PARTIAL/NOT_ACCEPTED — گیت route/render/test برای ۱۲ صفحه، baseline ratchet (members، analytics)
CHECKIN_CONTRACT: replay=yes expiry=yes other-member=yes
NEW_ENDPOINTS=0 · TESTS_ADDED=10 · MUTATIONS_PROVEN=5
CROSSWALK_DIRTY=yes (یک بار در پایان دور)
RELEASE=NO-GO
```

- **MEM-15:** `MemberInbox` روی `/member/inbox`؛ `GET /notifications/member/{id}` با `id desc` و `ensure_member_scope`، خواندن با `POST /notifications/{id}/read` (ایدمپوتنت) و بازخوانی اجباری. `channel` پیش‌فرض `inapp` است و صفحه می‌گوید این «push/SMS تحویل شد» نیست؛ هیچ `POST /notifications` صدا زده نمی‌شود.
- **STAFF-01 (الف):** `tests/staffRouteCompletenessGate.test.ts` برای هر `PAGE_IDS` سه چیز می‌سنجد: مسیر `/staff/<page>`، کلید نقشهٔ `pages` در `App.tsx` با import واقعی، و تست اختصاصی. بدهی موجود (`members`, `analytics`) در `tests/staffRouteMapBaseline.json` ثبت و ratchet شده است.
- **CHECKIN_CONTRACT:** replay=yes (`test_m65_qr_security.py:144/:156` + ایندکس یکتا `qr_jti_hash`) · expiry=yes (`:160`) · other-member=yes (`:131`).
- **BLOCKED:** MEM-16 (outbox آفلاین) تا policy مصوب؛ تأیید فیش و فعال‌سازی اشتراک (مالی)؛ تأیید حضور توسط مربی (ایمنی).
- **شاهد:** [`MEM-15`](../../evidence/2026-11-27/MEM-15/current-run.md) · [`STAFF-01`](../../evidence/2026-11-27/STAFF-01/current-run.md) · [`CHECKIN`](../../evidence/2026-11-27/MEM-10/checkin-contract.txt).

## Latest continuation — MEM-12 manual card-to-card receipt, member side

```text
MEM-12/PWA-3B=PARTIAL/NOT_ACCEPTED — ارسال فیش عضو با 202/in_review، بدون ادعای تأیید
NEW_ENDPOINTS=0 · TESTS_ADDED=7 · MUTATIONS_PROVEN=3
BACKEND_REVERIFIED=test_phase6_card_to_card + test_manual_transfer_policy ⇒ 66 passed
BLOCKED=تأیید فیش با مرجع بانکی مستقل و فعال‌سازی اشتراک (مالی/مجاز)
TODO_DONE=7/104 ثابت · SLICES_LANDED=6
RELEASE=NO-GO
```

- **قرارداد:** آپلود فقط `card_to_card` + `pending` با `ensure_record_scope` (`receipts.py:100-104`)، سقف ۵ مگابایت (`app/config.py:58`)، سه قالب تصویری با سنجش محتوا (`receipts.py:49-82`)، پاسخ **202** و `status=in_review`.
- **دامنه:** `GET /payments` برای نقش member خودش به عضو محدود می‌شود (`service.py:414-427`)؛ تست ثابت می‌کند کلاینت `member_id` نمی‌فرستد.
- **UI:** `MemberPayments` روی `/member/payments`؛ مبلغ سرور با واحد ریال و منبع، ورودی فیش فقط برای `pending`، وضعیت `in_review` با کد پیگیری و مهلت، و متن «آپلود فیش ≠ تأیید بانک». هیچ دکمهٔ تأیید/رد ندارد و هیچ مسیر `approve|reject|verify|refund|wallet|start|callback` را صدا نمی‌زند (تست).
- **Q11:** کنترل فایل با `Upload` کتابخانه‌ای antd — بودجهٔ کنترل دست‌ساز باد نکرد.
- **BLOCKED:** تأیید فیش و فعال‌سازی اشتراک (پول/مجوز انسانی). مسیر کارکنان از قبل هست (`src/pages/Finance.tsx:135` → `ReceiptQueue`).
- **شاهد:** [`MEM-12`](../../evidence/2026-11-27/MEM-12/current-run.md).

## Latest continuation — MEM-10 QR check-in, MEM-11 wallet, MEM-13 shop display

```text
CURRENT_BRANCH=arena/3c08bfbd-mp
MEM-10/PWA-39=PARTIAL/NOT_ACCEPTED — QR check-in؛ سه حالت پشتیبان (replay 409 qr_replayed، منقضی، عضو دیگر 403) دوباره اجرا شد: 7 pass
MEM-11/PWA-3A=PARTIAL/NOT_ACCEPTED — موجودی از سرور، تطبیق کیف پول/دفتر، بدون صفحه‌بندی ساختگی
MEM-13/PWA-3C=PARTIAL/NOT_ACCEPTED — فقط نمایش؛ نوشتن سمت سرور fail-closed (409)
NEW_ENDPOINTS=0
TESTS_ADDED=14 · MUTATIONS_PROVEN=6
BLOCKED=تأیید حضور توسط مربی (MEM-10) · تصمیم مالی (MEM-11/MEM-13)
TODO_DONE=7/104 بدون تغییر · SLICES_LANDED=5
RELEASE=NO-GO
```

- **MEM-10:** `MemberCheckin` روی `/member/checkin`. قرارداد: ثبت، **INSERT تازه** در `checkins` است و یکتایی روی `qr_jti_hash` (`db/models/face_id.py:52`، migration `c5d6e7f8a9b0_m65_qr_replay_guard.py:21`) ⇒ replay در سطح DB بسته است. توکن فقط در `state` می‌ماند؛ هیچ فراخوانی بازشناسی چهره نیست؛ متن «حضور شما برای این نشست ثبت شد؛ تأیید نهایی توسط مربی/سیستم.» جای «حضور ثبت شد ✅».
- **MEM-11:** `MemberWallet` روی `/member/wallet`. موجودی از `balance_rial` سرور (`modules/payments/ledger.py:97`)، اختلاف `reconcile.matches=false` با هشدار قرمز و هر دو عدد، ردیف‌ها با `kind` واقعی (`charge|pay|refund|reversal`) و `reversed_by_entry_id`. UI می‌گوید سرور صفحه‌بندی ندارد (`ledger.py:86-95`: `id desc`, limit 200, بدون offset).
- **MEM-13:** `MemberShop` روی `/member/shop`. خواندن `GET /shop/status|products`؛ هیچ `POST /shop/cart|checkout` (تست همهٔ درخواست‌ها را ثبت می‌کند)؛ موجودی صفر = «ناموجود»؛ تصویر اختراع نمی‌شود.
- **mutation:** ۶ شکست عمدی ⇒ ۶ تست قرمز و بازگشت سبز (`evidence/2026-11-27/MEM-10|MEM-11|MEM-13/mutation-proof.txt`).
- **BLOCKED:** تأیید نهایی حضور (ایمنی/پوشش) و هر تصمیم مالی؛ ثبت شد و به مورد بعدی رفتیم.
- **شاهد:** [`MEM-10`](../../evidence/2026-11-27/MEM-10/current-run.md) · [`MEM-11`](../../evidence/2026-11-27/MEM-11/current-run.md) · [`MEM-13`](../../evidence/2026-11-27/MEM-13/current-run.md).

## Latest continuation — MEM-08 nutrition and MEM-09 classes/booking on the member path

```text
CURRENT_BRANCH=arena/3c08bfbd-mp
BRANCH_VS_MAIN=ahead=18 behind=0 files=36 · main@7c4771f is ancestor → yes · tree differs (expected)
MEM-08/PWA-37=PARTIAL/NOT_ACCEPTED — plan/meal/food-log جدا؛ meals خالی و nothing_logged و target_source=none هر سه گیت دارند
MEM-09/PWA-38=PARTIAL/NOT_ACCEPTED — ظرفیت از سرور؛ بازخوانی پس از رزرو/لغو؛ پیام از status سرور
NEW_ENDPOINTS=0
MUTATIONS_PROVEN=6 این دور (۳+۳)
RELEASE=NO-GO
```

- **MEM-08:** `MemberNutrition` روی `/member/nutrition`. قرارداد با `grep -n`: `PlanOut` در `modules/nutrition/schemas.py:38-51`، `list_member_plans` با `ensure_member_scope` در `service.py:60-70`، و `daily_summary` (`service.py:169-284`) که خودش `data_state` (`logged`/`nothing_logged`)، `target_source` (`approved_plan`/`none`) و `reason` را می‌دهد. سه گیت در تست: `meals: []` ⇒ «برنامهٔ کامل نیست»؛ `nothing_logged` ⇒ هیچ عدد مصرفی؛ `target_source=none` ⇒ هیچ مقایسه‌ای. هر عدد واحد (`کیلوکالری`/`گرم`) و منبع دارد.
- **MEM-09:** `MemberClasses` روی `/member/classes`. فیلدهای ظرفیت از `modules/classes/service.py:198-211` و رفتار رزرو (قفل، `already_booked`، `waitlisted`) از `service.py:66-120`. طبق TODO «دکمهٔ disabled اثبات عدم overbooking نیست»: بعد از هر رزرو/لغو، فهرست از سرور دوباره خوانده می‌شود (تست دو `GET /classes` را می‌شمارد) و پیام از `status` پاسخ سرور می‌آید.
- **mutation:** ۶ شکست عمدی ⇒ ۶ تست قرمز و بازگشت سبز (`evidence/2026-11-27/MEM-08|MEM-09/mutation-proof.txt`).
- **اصلاح متن:** ادعای برابری درخت با main به‌کلی حذف و با `ahead=18 behind=0 files=36 · ancestor=yes` جایگزین شد.
- **شاهد:** [`MEM-08`](../../evidence/2026-11-27/MEM-08/current-run.md) · [`MEM-09`](../../evidence/2026-11-27/MEM-09/current-run.md).

## Latest continuation — digest-gate blind spot, Markdown gates on PRs, MEM-07 member trend

```text
CURRENT_BRANCH=arena/3c08bfbd-mp
BRANCH_VS_MAIN=ahead=16 behind=0 · tree_differs=yes (19 files) · main@7c4771f is ancestor → yes
DIGEST_GATE_BLIND_SPOT=fixed — STALE artifact با «digest خراب + فایل غایب» دیگر pass نمی‌شود (۳ تست رگرسیون)
DOC_GATES_ON_PR=4 — pwa00-doc-quality از هفت مسیر به docs/MuscleParadise/**+evidence/**+.finn/** گسترش یافت
MEM-07/PWA-36=PARTIAL/NOT_ACCEPTED — unit/measured_at/comparable هر سه در قرارداد هست
MEM07_GATE=عدد پیشرفت فقط با data_state=="trend_available" و trend!=null؛ بقیه ⇒ «قابل مقایسه نیست»، نه صفر
RELEASE=NO-GO
```

- **P0 — حالت کور گیت:** در `inspect_stale()` اگر هم digest ثبت‌شده خراب بود و هم منبع از checkout حذف شده بود، `None == None` می‌شد و artifact «سالم» گزارش می‌شد؛ با `git rm` می‌شد گیت را بی‌صدا خاموش کرد. حالا همان دو بررسی `check()` اضافه شده و `scripts/tests/test_digest_gate.py` چهار حالت را قفل می‌کند (۴/۴ pass؛ با حذف دو خط، ۳ تست قرمز).
- **اصلاح ادعای قبلی:** جملهٔ «درخت شاخه بایت‌به‌بایت برابر main است» نادرست بود — آن اندازه‌گیری لحظهٔ merge بود. اندازهٔ واقعی: `ahead=16 behind=0`، ۱۹ فایل تفاوت، `main@7c4771f` ancestor است. از این پس فقط با `rev-list --count` و tree SHA گزارش می‌شود.
- **DOC gates:** `pwa00-doc-quality.yml` فقط هفت مسیر PWA-00 را trigger می‌کرد، پس تغییرات `docs/MuscleParadise/**` و `evidence/**` و `.finn/**` روی PRها هیچ گیت Markdown نداشتند. اکنون هر سه دامنه trigger هستند و `FILTER_REGEX_INCLUDE`/reviewdog هم همان دامنه را lint می‌کنند (۴ چک).
- **MEM-07:** قرارداد با `grep -n` پاسخ گرفت: `measured_at` در `modules/assessment/service.py:193`، واحد ضمنی در نام فیلدها (`sum_mm:194`، `delta_mm:281`، `threshold_mm:292`)، و «قابل مقایسه بودن» صریح (`trend: null` + `data_state` در `204/211/300`). `MemberJp7Trend.tsx` روی مسیر تازهٔ `/member/progress` فقط در `trend_available` عدد پیشرفت می‌سازد؛ `stale`/`insufficient`/سری خالی ⇒ متن صریح «قابل مقایسه نیست» و «پیشرفت صفر نیست»؛ درصد چربی قفل «قفل» گفته می‌شود و عکس بدن نه پیاده‌سازی و نه رندر می‌شود.
- **شاهد:** [`GATE-P0`](../../evidence/2026-11-27/GATE-P0/regression-proof.txt) · [`MEM-07 contract`](../../evidence/2026-11-27/MEM-07/contract-answer.txt) · [`MEM-07 run`](../../evidence/2026-11-27/MEM-07/current-run.md).

## Latest continuation — MEM-06 / PWA-35 safety gate on the member path

```text
CURRENT_BRANCH=arena/3c08bfbd-mp (base main@7c4771f; tree identical to main)
MAIN_CI=7c4771f 9/9 pass (run 46074253433) — release branch checked, not assumed
MEM-06/PWA-35=PARTIAL/NOT_ACCEPTED (canonical checkbox open) — no independent safety reviewer
MEM06_SAFETY_STATES=blocked|needs_review|unknown|clear — چهار متن و چهار رنگ جدا در مسیر عضو
MEM06_GATE=safe_to_generate=false ⇒ «شروع تمرین» disabled + دلیل دیده‌شدنی؛ فهرست حرکات و فرم ثبت رندر نمی‌شود
EXECUTABLE_RULE=status=="clear" AND safe_to_generate==true
NEW_ENDPOINT=no — ProgramOut.safety_flags از قبل کل پرچم را به عضو می‌داد
STALE_HEX_REMAINING=0 — هر دو *.STALE.json با همان تبدیل base64 بازنویسی شدند و گیت همچنان «کهنه» گزارش می‌کند
FILE_REF_FIX=0 در مخزن (مسیر غلط فقط در گزارش چت بود)؛ ۲ ارجاع MEM-05 با grep -n بازتولید شد
RELEASE=NO-GO
```

- **یافتهٔ اصلی:** `MemberTodayProgram` سه وضعیت را به **یک** پیام تبدیل می‌کرد («غربالگری ایمنی این برنامه خالی نیست»). `blocked` هم به‌عنوان برنامهٔ قابل‌اجرا ارائه می‌شد؛ `SafetyBadge` فقط در shell کارکنان بود. حالا `ProgramSafetyPanel` (تازه) تفکیک را به مسیر عضو می‌آورد: `blocked` ⇒ پیام قرمز با نام محدودیت، حرکات مسدود، جایگزین و توصیه؛ `needs_review` ⇒ «نیازمند بازبینی مربی» + یادداشت موتور؛ `unknown`/`{}` ⇒ «غربالگری نشده — نه بی‌خطر»؛ `clear` ⇒ تنها حالتی که «بدون ناسازگاری» می‌گوید.
- **دروازهٔ اجرا:** در هر سه وضعیت غیرمجاز، `<button disabled>شروع تمرین</button>` با `aria-describedby` به متن دلیل رندر می‌شود و فهرست حرکات/فرم ثبت وجود ندارد؛ دلیل **متن دیده‌شدنی** است، نه tooltip. برای `clear` هیچ دکمهٔ مرده‌ای ساخته نمی‌شود.
- **دادهٔ ساختگی صفر:** `ProgramOut.safety_flags` (`modules/programs/schemas.py:49`) از قبل `status`، `blocked[]`، `safe_to_generate`، `disclaimer_fa` و `rule_version` را برای عضو برمی‌گرداند، پس نیازی به endpoint تازه یا mock نبود.
- **شاهد:** [`MEM-06 current run`](../../evidence/2026-11-27/MEM-06/current-run.md) · [`mutation proof`](../../evidence/2026-11-27/MEM-06/mutation-proof.txt) · [`main CI`](../../evidence/2026-11-27/MEM-06/main-ci-7c4771f.txt) · [`file-ref audit`](../../evidence/2026-11-27/MEM-06/file-ref-audit.txt).

## Latest continuation — MEM-05 / PWA-34 set feedback, CI flake triage, STALE reporting

```text
CURRENT_BRANCH=arena/3c08bfbd-mp
MEM-05/PWA-34=PARTIAL/NOT_ACCEPTED (canonical checkbox open) — NOT blocked: an idempotent contract already existed
MEM05_IDEMPOTENCY=NO for POST /programs/set-feedback (no key/version; duplicates on retry) · YES for POST /programs/sync/set-feedback (device_id:client_id + updated_at, LWW)
WRITE_PATH=UI writes only to /programs/sync/set-feedback; the keyless endpoint is never called
SERVER_TRUTH=after a write the page re-reads readiness/feedback counts from the API (no local counting)
TIMEOUT=abort ⇒ explicit «ثبت نشد»; retry reuses the same client_id/updated_at
CLIENT_JOB_FLAKY=yes — two historical failures (e22d8db attempt 1, 107968d event=push); the first push after hardening (6e69767) was green; root cause NOT proven (job log unreachable); job hardened (cache + no-daemon + bounded heap + full build-log artifact)
STALE_ARTIFACTS=now inspected, not ignored: tracked_dirty=true ⇒ error; digests reported as `STALE <path> recorded=… actual=…`; summary line «N artifact بررسی شد، M STALE (گزارش‌شده)»
CORRECTION_2026-11-27=ادعای قبلی «پیشوند sha256: ریشهٔ finding گیتلکس را بست» نادرست بود؛ آنچه finding را بست خطوط fingerprint بود
CI_6E69767=pass on BOTH levels — PR 12/12 and the push run 46071739713 all success (secret-scan 17s with the same 10 ignore lines)
RELEASE=NO-GO
```

- **اصلاح صریح ادعای قبلی:** در گزارش پیشین نوشته شده بود پیشوند `sha256:` «الگوی key/value را می‌شکند تا artifact آینده match نشود». تست مالک نشان داد قاعدهٔ `generic-api-key` مقدار `sha256:<64-hex>` را هم match می‌کند؛ تنها چیزی که finding را بست خطوط fingerprint در `.gitleaksignore` بود. ریشهٔ واقعی در این دور عوض شد: digestها اکنون `sha256_b64:<44>` هستند (base64url، نه ۶۴-hex) تا بازتولیدهای آینده **بدون** خط ignore تازه انجام شوند؛ سنجه‌ها و دلیل نگه‌داشتن ۱۰ خط تاریخی در [`secret-scan-root-fix.txt`](../../evidence/2026-11-27/MEM-03/secret-scan-root-fix.txt).
- **ده خط fingerprint فعلی حذف نشد** و دلیلش فنی است: آن‌ها به commitهای `ebebef3…` و `6593cb4b…` گره خورده‌اند و `gitleaks git` کل تاریخ را اسکن می‌کند؛ حذفشان همان یافته‌های تاریخی را برمی‌گرداند. ادعای درست این است: «خطوط ثابت می‌مانند (۱۰) و رشد نمی‌کنند».
- **STALE بدون بازرسی نیست:** گیت `scripts/verify_crosswalk_digests.py` فایل‌های `*.STALE.json` را داوری نمی‌کند ولی بازرسی می‌کند: `tracked_dirty=true` در آن‌ها خطاست و کهنگی با خط `STALE <path> recorded=… actual=…` گزارش می‌شود؛ خلاصه هم به `$GITHUB_STEP_SUMMARY` می‌رود. سنجش سه‌حالته (تمیز/مین digest/dirty) در [`stale-artifact-report.txt`](../../evidence/2026-11-27/MEM-03/stale-artifact-report.txt).
- **MEM-05:** پرسش گیت با فایل/خط پاسخ گرفت (`schemas.py:103-106`, `service.py:183-197`) — مسیر بدون کلید در ارسال دوباره ردیف تازه می‌سازد (تست اجراشده: ۲ ردیف). قرارداد idempotent موجود (`router.py:134-143`, `service.py:584-700`, ستون‌های `client_id`/`device_id`/`client_updated_at` در `db/models/programs.py:113-116`) مبنای نوشتن شد. شاهد: [`MEM-05 current run`](../../evidence/2026-11-27/MEM-05/current-run.md).
- **CI flake:** `gh pr checks` فقط سطح PR را می‌دهد؛ روی `107968d` run سطح push (`46055611570`) در `Android debug compile` شکست خورد. لاگ job از API قابل‌دانلود نبود؛ job حالا کش Gradle، `org.gradle.daemon=false`، heap محدود و artifact لاگ کامل build دارد. جزئیات و سه نمونه: [`client-job-triage.txt`](../../evidence/2026-11-27/CI-FLAKE/client-job-triage.txt).

## Latest continuation — MEM-04 / PWA-33 today program on the real contract

```text
CURRENT_BRANCH=arena/3c08bfbd-mp
STATE_LAST_UPDATED=2026-11-27T19:05:00Z
MEM-04/PWA-33=PARTIAL/NOT_ACCEPTED (canonical checkbox open)
MEM04_ROUTE_ACCESS=member=yes — api/routes.json:3369-3385 · modules/programs/router.py:31-37 · app/security/ownership.py:23-29
SURFACE=/member/today now renders MemberTodayProgram on GET /programs/member/{id} + /readiness
NUMBERS=هر عدد یک منبع مکتوب دارد؛ هیچ محاسبه‌ای در کلاینت نیست؛ KPI/کالری/ادعای پزشکی ساخته نشد
EMPTY_STATE=بدون برنامهٔ approved → پیام تهی + شمارش در انتظار تأیید؛ readiness=null → فقط reason سرور
AUTHORIZATION_PROOF=۳ تست تازه: عضو A روی /programs/member/B، /readiness، /volume و /programs/{id} → 403
LOCAL_GATES=Studio ۴ تست تازه؛ کل ۳۹۹ pass/۱۵ skip؛ tsc/eslint/build پاک؛ backend ۹ pass؛ interaction map pass
CI=پاس روی tip 27ef138 (۱۲ check، شامل secret-scan و گیت digest در job docs)؛ REVIEWER/DEVICE=NOT_RUN؛ release=NO-GO
```

- قرارداد از قبل وجود داشت و چیزی ساخته نشد: `GET /api/v1/programs/member/{member_id}`، `/readiness`، `/volume` و `GET /api/v1/programs/{program_id}`.
- دو شکاف واقعی قرارداد که UI به‌جای حدس زدن، صریح می‌نویسد: برنامه **شمارهٔ نسخهٔ عددی** و **تاریخ شروع/پایان** ندارد؛ تنها نسخه `engine_version` و تنها تاریخ `approved_at` است. پس «امروز» از روی شمارهٔ هفته حدس زده نمی‌شود.
- `safety_flags = "{}"` یعنی غربالگری انجام نشده، نه «بی‌خطر»؛ همین جمله روی صفحه است و برنامهٔ با فلگ غیرخالی هشدار «پیش از اجرا با مربی مرور کنید» می‌گیرد.
- شاهد: [`MEM-04 current run`](../../evidence/2026-11-27/MEM-04/current-run.md) و [`route-access`](../../evidence/2026-11-27/MEM-04/route-access.txt).

## Latest continuation — MEM-03 / PWA-32 phone change, device sessions and late-response guard

```text
CURRENT_BRANCH=arena/3c08bfbd-mp
BRANCH_BASE=ebebef3ad153277f0223c2011efc4f9a9c855654 (merged PR #30)
STATE_LAST_UPDATED=2026-11-27T17:10:00Z
EVIDENCE_DATE_DIRS=2026-11-23, 2026-11-27
MEM-03/PWA-32=PARTIAL/NOT_ACCEPTED (canonical checkbox open)
PRODUCT_SURFACE=member home now exposes phone change, own device sessions and logout-all
LATE_RESPONSE_GUARD=covered by unit tests; a late confirm reply can no longer clear/revoke another account's session
LIVE_PHONE_CHANGE_CONTRACT=PASS locally: 1 file / 1 test against synthetic Uvicorn + SQLite with DevSmsProvider echo
CI_WORKFLOW=updated (dev-only OTP echo for the synthetic job + new live phone-change/logout-all step)
PUSHED=3170b6a80029102dafbc28128f2997ee0df5b3f7 (run 46043582882: seven green + secret-scan red); earlier e22d8db, a5e4517, 7deb122
CI_E22D8DB=seven jobs success (studio, backend, docs, live-contract, e2e-api, client-flutter, client-pinned); secret-scan failed
CI_A5E4517=same result; one client-pinned attempt on e22d8db failed in the Android compile step and passed on rerun (transient infra)
SECRET_SCAN=RED/REMEDIATED-IN-CODE (run 46044835110 @d71dbe0): 5 findings، همه `generic-api-key` روی digestهای source در crosswalk JSON؛ رفع با دو مسیر مجاز — پیشوند `sha256:` در generator و ۱۰ خط fingerprint دقیق؛ نتیجهٔ CI روی SHA بعدی هنوز دیده نشده
CROSSWALK_DIGEST_GATE=NEW: scripts/verify_crosswalk_digests.py — در job `docs`؛ پیش از بازتولید روی d71dbe0 قرمز بود (۶ خطا در ۲ artifact)، پس از بازتولید روی درخت تمیز در 9ea9a24 **PASS** (۲ artifact، ۶ منبع، tracked_dirty=false)
CROSSWALK_STALE=v1 artifactها به `*.STALE.{md,json}` تغییر نام دادند (git mv؛ محتوا دست‌نخورده) چون v1 byte-for-byte بازتولیدشدنی نیست
FINISH_PHONE_CHANGE_TEST=ADDED+PASS (3 tests)؛ با mutation تأیید شد که invariant را می‌گیرد
ADR_008=PROPOSED (retention/redaction for phone_change_challenges); owner must set the window
PR31=DRAFT/open، merge ممنوع
REAL_SMS/DEVICE/BROWSER/NOT_RUN; release=NO-GO
```

- Scope review first: the backend contract was already complete (`/auth/phone-change/*`, `/auth/sessions`, `/auth/logout-all`), so no endpoint was invented. The real gaps were member-facing (no phone-change entry or device management in `MemberShell`, and `logout-all` had no UI consumer) plus one untested client race.
- The race: a successful `confirm` reply arriving after another account signed in on the same browser used to call `signOut()`, which cleared that newer session and revoked its refresh token server-side. `PhoneChangeDialog` now captures a `SessionGuard` (account id from the token `sub`, which is not an authorization decision) before sending `confirm`; `clearSessionForAccount` returns `ended`, `different-account`, or `signed-out`, and only `ended` touches storage.
- Evidence: [`MEM-03 current run`](../../evidence/2026-11-27/MEM-03/current-run.md) with raw files `studio-focused-tests.txt` (6 files / 42 tests), `studio-full-tests.txt` (55 files pass / 4 skip; 392 pass / 15 skip), `studio-gates.txt` (tsc/eslint/build), `backend-focused-tests.txt` (18 passed), `live-contract-phone-change.raw.txt`, `api-request-log.txt`, `db-state-after-run.txt`.
- Limits: every HTTP result came from a local synthetic API with the development SMS provider; no real SMS, device, browser, screen-reader or human review was performed, and CI has not run for this branch. The live suite mutates the synthetic fixture's login number, so it must be the last consumer of that account in a job.
- CI on `e22d8db` (and on `a5e4517`): seven jobs green, including `live-contract`, which executed the new phone-change/logout-all step; `secret-scan` was red on this branch **and equally red on main at `ebebef3`** (run `46036816362`). The five hits are 64-hex `source_digests` values in the merged crosswalk evidence JSON, i.e. file SHA-256 digests, not credentials. Raw metadata: [`pr-ci-a5e4517.txt`](../../evidence/2026-11-27/MEM-03/pr-ci-a5e4517.txt).
- **Secret-scan fix (owner-approved, two allowed routes only):** (i) `scripts/crosswalk_v2.py` wrote every source digest as `sha256:<hex>` (**اصلاح ۲۰۲۶-۱۱-۲۷: این کار finding را نمی‌بست — قاعدهٔ `generic-api-key` مقدار `sha256:<64-hex>` را هم match می‌کند؛ قالب جاری `sha256_b64:` است**)؛ (ii) `.gitleaksignore` gained exactly **five** exact fingerprint lines for commit `ebebef3…`; the five `6593cb4b…` lines for the same findings already existed because a fingerprint is commit-scoped — both sets are anchored to [`secret-scan-redacted.txt`](../../evidence/2026-11-27/MEM-03/secret-scan-redacted.txt). Nothing was allowlisted by rule or path. The CI job now prints `Fingerprint` only and uploads `/tmp/gitleaks-findings.json` as an artifact, so the next failure is readable without log download. Only `File`/`RuleID`/`Line`/`Commit`/`Fingerprint` are ever published.
- **Digest gate (new):** `scripts/verify_crosswalk_digests.py` runs in the `docs` job and fails when a crosswalk artifact's recorded digest differs from the current source file, or when it was generated on a dirty tree. On `d71dbe0` it is **red** — `INV-02` and `INV-03` are stale on two sources (`api.ts`, `navigation.ts`) and carry `tracked_dirty=true`. Widening vs the owner's one-file report is recorded in [`digest-gate-before.txt`](../../evidence/2026-11-27/MEM-03/digest-gate-before.txt). Regenerated on a clean tree at `9ea9a24` (the fix commit): both artifacts now record `tracked_dirty=false`, `untracked=0` and `sha256:` digests, and the gate prints `Crosswalk digest gate passed: 2 artifact`. Note the generator refuses a dirty tracked tree with `exit 4`, so the two artifacts were generated into `/tmp/cw/*` on one clean tree and copied in — writing the first artifact in place would dirty the tree and block the second run.
- **v1 artifacts are now `*.STALE.*`:** the four `INV-02-v1`/`INV-03-v1` files were renamed with `git mv` (content byte-identical) because no v1 generator exists in the repo, so they can never be reproduced byte-for-byte; the gate therefore ignores `*.STALE.json`, and both `review.md` files say so.
- **New guard test:** three tests in `mp-app/studio/tests/session.test.ts` cover `finishPhoneChange`'s decision point — `different-account` (storage untouched, no `/auth/logout` call), `ended` (own refresh token revoked), `signed-out`. A deliberate mutation that hoists `logoutSession` above the guard fails two of them, so the test is not vacuous: [`guard-mutation-test.txt`](../../evidence/2026-11-27/MEM-03/guard-mutation-test.txt). Studio evidence this round: 24/24 in that file, full run 55 files passed / 4 skipped (395 passed / 15 skipped), `tsc -b`, `eslint .`, `npm run build` clean.
- **STATE rule (no exception):** any artifact whose digest/HEAD differs from current HEAD is either regenerated on a clean tree or renamed with `STALE`; digests are never produced from a dirty tree.
- Retention of the old/new phone numbers and code hashes inside `phone_change_challenges` is now an explicit [ADR-008 proposal](adr/008-phone-change-challenge-retention.md) (`Proposed`, not implemented); the retention window stays an owner decision.
- `MEM-01`, `MEM-02`/`PWA-30/31` stay `PARTIAL/NOT_ACCEPTED`; `INV-02/03`, `SEC-01` remain partial; `PWA-01=PROPOSED/NOT_RUN`; release=`NO-GO`. Next: run CI on this branch, then judge MEM-04 only from code and evidence on that SHA.

## Latest continuation — MEM-01 live member-account contract and identity-negative

```text
CURRENT_BRANCH=arena/5e0f64cf-mp
BASE_REMOTE_HEAD=9cdd96554108d8438fe906a82b233d68e21e0fd8
STATE_LAST_UPDATED=2026-11-27T15:41:18Z
EVIDENCE_DATE_DIRS=2026-11-23, 2026-11-27
NOTE: reference date 2026-11-23 is the program start date, not the STATE update date.
MEM-01=PARTIAL/NOT_ACCEPTED (canonical checkbox open)
LIVE_MEMBER_CONTRACT=PASS locally: 1 file / 4 tests / 0 skipped against synthetic local Uvicorn + SQLite
IDENTITY_NEGATIVE=PASS locally: 3 TestClient tests; User.id substitution and B-member read denied
TODAY_EMPTY_STATE_TEST=PASS (honest no-mock placeholder and non-member denial only)
CI_WORKFLOW=updated to seed isolated A/B members and execute the new live suite with a member fixture token
PUSH/REMOTE_CI=not yet verified for this follow-up at this record timestamp
PR30=OPEN/DRAFT/unmerged; release=NO-GO
INDEX_GUARD=60 unrelated pre-existing staged paths preserved; no receipt/untracked paths touched
```

- `fetchMe` and `fetchMemberMemberships` were already present in `src/lib/api.ts`; that file required no product change. The new live test checks `/members/me`, role/token identity, exact self-profile field allowlist, member history via server `Member.id`, rejection of the wrong `User.id`, unknown status, and the 23:30 UTC `Asia/Tehran` Persian-calendar boundary. Synthetic raw results: [`live-contract-member.txt`](../../evidence/2026-11-27/MEM-01/live-contract-member.txt) and [`identity-negative.txt`](../../evidence/2026-11-27/MEM-01/identity-negative.txt).
- Studio lint passed; the updated `memberAccountPage.test.tsx` passed 6/6, including the new honest no-mock `/member/today` state and non-member `AccessDenied` route test. The live member suite passed 4/4 against local Uvicorn + temporary SQLite; backend focused identity suite passed 3/3 (one existing Starlette/httpx deprecation warning). Touched-file Ruff/format and workflow YAML/shell syntax passed. Local docs gate passed 38 Markdown / 611 links / 15 Mermaid; project guide and interaction map passed (32 surfaces / 163 routes / 0 drift); `git diff --check` passed. Always verify push and GitHub CI against the exact final branch SHA; local passes do not imply remote CI.
- `/member/today` remains the existing static no-fabrication placeholder, not a data-backed page. Its test ensures no sample program or unconnected program API is used. There is no configured support destination or Today API in this slice, so a support link and API-error/retry UI remain unimplemented; this small test is not acceptance of the Today flow.
- Preserve `MEM-01` and `PWA-30/31` as `PARTIAL/NOT_ACCEPTED`; `INV-02/03` and `SEC-01` remain partial, `PWA-01=PROPOSED/NOT_RUN`, release=`NO-GO`. PR #30 must remain draft/unmerged. Next requested work: begin MEM-03 phone-change/OTP scope review; no such product flow is claimed complete here.

## Previous continuation snapshot — MEM-01 / member account API slice (reference date: 2026-11-23 UTC; before live-identity follow-up)

```text
CURRENT_BRANCH=arena/5e0f64cf-mp
HEAD_BEFORE_DIRTY_SOURCE_PATCH=5828c94c9d875fa5a4c58740611bf800324649f8
MEM-01=PARTIAL/NOT_ACCEPTED (canonical checkbox remains open)
MEM-02/PWA-31=local account/history implementation + synthetic evidence; PARTIAL/NOT_ACCEPTED; canonical checkbox stays open
MEM-03…MEM-16=NOT_STARTED in this slice
CODE_OR_TEST_CHANGED_THIS_CYCLE=yes
CODE_CHANGED=mp-app/studio/src/App.tsx; src/lib/api.ts; src/lib/memberAccount.ts; src/pages/MemberAccount.tsx
TEST_CHANGED=Studio api/auth/navigation/member-account tests; backend test_m46_whoami.py and test_ownership.py
BROWSER_AVAILABLE=no — libnspr4.so/libnss3.so missing (apt/npm verified)
BROWSER_ALTERNATIVE=live-contract (CI job) + backend TestClient flow
LIVE_CONTRACT=PASS — 1 file; 9 passed; local synthetic API; raw log evidence/2026-11-27/MEM-01/live-contract.raw.txt
PENDING_PUSH=no
PUSHED=7833508b2c8dde4d7cb3f86754af71aa6d47815c روی arena/5e0f64cf-mp (remote branch and evidence API verified)
MEM01_COMMIT_ALLOWLISTED_COUNT=40
STAGE_SLICE_COMMIT_ALLOWLISTED_COUNT=10
INTERACTION_MAP_FIX_ALLOWLISTED_COUNT=10
INDEX_ALLOWLISTED_COUNT=0 (no changed path from the allowlists remains staged; 60 unrelated staged paths remain untouched)
PR30_CHECKS_E06=FAIL: backend + Documentation links/handoff; failure report retained
PR30_CHECKS_7833508=PASS: all main and supplemental checks; e2e-api passed
INTERACTION_MAP_LOCAL=PASS after regeneration — 32 surfaces; 163 routes; 0 drift; 6 existing untested surfaces
BACKEND_CI_LOCAL_REPRO=PASS — 1338 passed; 2 skipped; 2 warnings; 91% total; GitHub failure details unavailable (EOF)
BROWSER_RUN_THIS_CYCLE=no — no Chromium/browser/device assertions in this cycle.
LOOP_STALLED=no
```

- **Implementation:** `/member` home now renders a data-backed account slice: authenticated `GET /members/me`, followed only for a valid `role=member` identity by `GET /members/{Member.id}/memberships`. It displays the server profile/constraints and own membership history; it does not use a client-selected ID or staff summary. Unknown status/data remain unknown, empty history is not “expired”, and naive backend ISO datetimes are treated as UTC before Persian-calendar/`Asia/Tehran` formatting. Loading/error/session-expiry and retry are explicit. `/member/today` remains a no-fabricated-program placeholder; shell/session navigation and staff role gate remain in place.
- **Synthetic Studio coverage:** focused run across `memberAccount.test.ts`, `memberAccountPage.test.tsx`, `api.test.ts`, `authFlow.test.tsx`, and `navigation.test.tsx`: **5 files / 33 passed** ([result](../../evidence/2026-11-23/MEM-01/member-account-focused-studio.txt)). It includes the member OTP-to-home screen with stubbed `fetch`, server `Member.id` rather than `User.id`, bearer header, no history request on invalid identity/role, loading, retry after 503, empty history, expiry/status and timezone cases. Full Studio: **54 files passed, 2 skipped; 379 passed, 10 skipped**; existing JSDOM `getComputedStyle`, React `act` and Recharts warnings persist, skips are not passes ([summary](../../evidence/2026-11-23/MEM-01/member-account-studio-full-summary.txt)).
- **Backend ownership / Studio / live contract:** targeted FastAPI TestClient tests with temporary SQLite cover `/members/me` ID/role/constraints, own membership response, and member A→B denial: **9 passed, 1 Starlette/httpx deprecation warning** ([current log](../../evidence/2026-11-27/MEM-01/backend-focused-tests.txt); earlier evidence in `2026-11-23/MEM-01/`). Studio focused account/auth/API/navigation suite reran at **5 files / 33 passed** ([log](../../evidence/2026-11-27/MEM-01/studio-focused-tests.txt)). Existing `liveContract.test.ts` ran against local Uvicorn + synthetic temporary SQLite and passed **1 file / 9 tests**, exit 0 ([raw](../../evidence/2026-11-27/MEM-01/live-contract.raw.txt)); synthetic fixture token value was not recorded. This validates existing API contracts, not the new account page's `/members/me` → owner-scoped history flow. Studio build (Vite 5.4.21, 4048 modules) and selected ESLint/Ruff passed in the earlier source run; current evidence: [`MEM-01 account slice`](../../evidence/2026-11-23/MEM-01/member-account-slice.md) and [`2026-11-27 live-contract run`](../../evidence/2026-11-27/MEM-01/current-run.md).
- **Browser/build limits:** `BROWSER_AVAILABLE=no — libnspr4.so/libnss3.so missing (apt/npm verified)`. No headless browser/device run in this follow-up; no real user account/data, SMS/OTP delivery, physical Android/OS, manual screen-reader/contrast review, independent reviewer or full member journey was accepted. Browser alternative: existing live-contract CI job + local synthetic API and backend TestClient flow.
- **Documentation / evidence:** docs gate after the final handoff/evidence update passed (**38 Markdown / 609 local links / 15 Mermaid**); current run and CI diagnostics are in `../../evidence/2026-11-27/MEM-01/`.
- **Evidence / release:** source was tested from baseline HEAD `5828c94c9d875fa5a4c58740611bf800324649f8`; MEM-01 commit `a7aa5b715de3da021934152b75e17ef67f6f19a5`, stage-slice helper commit `cdc989b198737e1d2235eaf570fb023e9306e264`, map/CI diagnostic commit `1afab65839b325b6a2013443f4d211f899e58c87`, and final status record `7833508b2c8dde4d7cb3f86754af71aa6d47815c` were pushed. GitHub API confirmed 7833508 as branch head and the evidence directory (15 entries). `gh pr checks 30` on e06a716 first failed backend/docs; after map refresh, `gh pr checks 30 --watch --interval 10` on 7833508 exited 0 and all main plus supplemental checks passed, including backend, docs and `e2e-api`. The map gate passes locally (32 surfaces/163 routes/0 drift/6 baseline untested); the remote backend log on the earlier failed run was unavailable (EOF), while local `coverage_run.sh` passed 1338 tests, 2 skipped, 2 warnings, 91% total. `PENDING_PUSH=no`; 60 unrelated staged entries remain untouched. Keep `MEM-01=PARTIAL/NOT_ACCEPTED`, canonical `PWA-30/31=PARTIAL/NOT_ACCEPTED`, `INV-02/03=PARTIAL/NOT_ACCEPTED`, `SEC-01=PARTIAL/NOT_ACCEPTED`, `PWA-01=PROPOSED/NOT_RUN`, release=`NO-GO`; do not check canonical boxes or merge PR #30. Preserve private receipts and unrelated files; no bulk staging.

## Historical run snapshot — headless WEB + SEC-01 + crosswalk delta (مرجع Arena: ۲۰۲۶-۱۱-۲۳ UTC)

```text
CURRENT_BRANCH=arena/5e0f64cf-mp
HEAD_AT_BROWSER_BUILD_AND_TESTS=5828c94c9d875fa5a4c58740611bf800324649f8
BROWSER_AVAILABLE=yes (headless Chromium only; no physical OS/device assertion)
WEB_CHECKED_BY_BROWSER=WEB-02…WEB-11 (separate evidence files; WEB-11 API backend unavailable)
CODE_OR_TEST_CHANGED_THIS_CYCLE=yes
CODE_CHANGED=scripts/crosswalk_v2.py
TEST_CHANGED=scripts/test_crosswalk_v2.py; mp-app/backend/tests/integration/test_ownership.py; mp-app/backend/tests/integration/test_phase5_admin_permissions.py; mp-app/backend/tests/integration/test_qf10_period_report.py
LOOP_STALLED=no
```

- **Build/browser:** `npm run build` (`tsc -b && vite build`) passed on the real Studio source tree; Vite 5.4.21 transformed 4046 modules. Headless Chromium `153.0.8010.0`, Playwright Core `1.65.1`, axe-core `4.14.1`. Browser results are under [`WEB-02…11`](../../evidence/2026-11-27/WEB-browser-run-summary.md), with individual `browser-<view>.txt` files. Authenticated-page data was synthetic; WEB-11 directly hit the local Vite preview.
- **Browser findings:** WEB-02 deep-link redirect/reload and history were observed; WEB-03 and WEB-05 have 569px document width at 390px viewport (mobile overflow); WEB-04 had zero axe violations, but `color-contrast` severity `serious` remained incomplete on 5 login / 43 analytics nodes; WEB-06 used reduced-motion emulation; WEB-07 Space selected `هفته`; WEB-08 root-scope worker/manifest/icon fetches passed (OS install not asserted); WEB-09 synthetic A/B found no `/api` or private marker in Cache Storage and logout cleared tokens; WEB-10 a same-URL `/sw.js` update waited, exposed the update button, activated and reloaded; WEB-11 deep-link returned SPA shell `200`, while `/api/v1/members/me` returned `500 text/plain`/empty due proxy `ECONNREFUSED 127.0.0.1:8000`. Full roll-up: `evidence/2026-11-27/WEB-browser-run-summary.md`; build log: `studio-build.txt`.
- **SEC-01 focused HTTP tests:** 26 passed, 0 failed, one Starlette/httpx deprecation warning. The slice includes exact A→B `403`, A→A positive `200`, new anonymous `401` checks for sensitive routes, and finance period grant expiry/revocation (`403 permission_required`; active grant `200`) with synthetic DB actors. This is not the full backend suite or all route×role×resource coverage. [`current-run.md`](../../evidence/2026-11-27/SEC-01/current-run.md).
- **Crosswalk same-HEAD comparison:** v2 member `16 PARTIAL_REVIEW / 1 GAP`, staff `12 PARTIAL_REVIEW`; 82 Studio API call-sites, 24 dynamic paths, 0 current manifest-shape misses. Same-file import mapping: 15 page records (`member=1`, `staff=12`, `shared=2`); edges `0/69/6`, ratios `0.0/5.75/3.0`. v3 member `13 PARTIAL_REVIEW / 4 GAP` (17 Flutter features, 141 server routes, 47 Studio paths); staff `11 PARTIAL_REVIEW / 1 GAP` (12/12 pages routed). The changed v2 script has four synthetic regression tests; all pass, including a no-route dynamic path becoming `DYNAMIC_UNCOVERED`. Full counts/deltas: [`crosswalk comparison`](../../evidence/2026-11-27/CROSSWALK-v2-v3-comparison.md).
- **Validation:** `scripts/test_crosswalk_v2.py` 4/4 ([raw](../../evidence/2026-11-27/crosswalk-v2-unittest.txt)); focused backend tests 26/26 ([raw](../../evidence/2026-11-27/SEC-01/pytest-focused.txt)); Studio Vitest 52 files passed / 2 skipped, 362 passed / 10 skipped; build passed (`studio-build.txt`); Ruff touched paths and `git diff --check` passed ([Ruff](../../evidence/2026-11-27/ruff-touched-python.txt)); docs gate 38 Markdown / 606 links / 15 Mermaid passed ([log](../../evidence/2026-11-27/docs-gate.txt)). Existing JSDOM/React `act`/Recharts and one backend deprecation warning remain; skips are not PASS.
- **Status / guardrails:** `PWA-01=PROPOSED/NOT_RUN`, `SEC-01=PARTIAL/NOT_ACCEPTED`, INV-02/03 remain partial/non-accepted, all relevant checkboxes stay open, release=`NO-GO`. Current repository HEAD during runs was `5828c94c9d875fa5a4c58740611bf800324649f8`; the worktree was dirty, so this is not clean-commit evidence. Commit/push are pending at this note; do not merge PR #30. Preserve pre-existing untracked files/receipts. After this report continue MEM-01…16 without routine confirmation.

## Historical snapshot — INV-02/03 v2 and SEC-01 matrix (۲۰۲۶-۱۱-۲۷ UTC)

- **شاخه و همگام‌سازی:** `CURRENT_BRANCH=arena/5e0f64cf-mp`; `origin/main=352781043ad2ba202d8b3b459df1ce7e3d914ef7`. پس از fetch، `git merge --no-edit origin/main` پاسخ `Already up to date` داد؛ تعارض صفر و main از قبل در ancestry شاخه بود. STATE checkpoint `f06f2a95305082e01e33b157396f0dfc0128613d` و package evidence `6593cb4bc7f42c9ada4ca7e499fe60124bf00703` روی همان شاخه push شدند. PR #29 با squash merge ادغام شد؛ عدم ancestry commitهای شاخه به‌تنهایی به معنی حذف محتوا از main نیست. PR #30 draft ساخته شد؛ گزارش checkهای SHA=`6593cb4...` ثبت شده و بعد از commit همین گزارش، checkها فقط به همان SHA پیشین تعلق دارند. تاریخچه rewrite نشد.
- **INV-02/03 v2:** [crosswalkهای خام](../../evidence/2026-11-27/INV-02/member-capability-crosswalk.md) و [کارکنان](../../evidence/2026-11-27/INV-03/staff-page-crosswalk.md) با `scripts/crosswalk_v2.py` روی SHA=`f06f2a95305082e01e33b157396f0dfc0128613d` اجرا شدند؛ هر دو worktree با tracked docs dirty و untracked بوده، product tracked source تغییر نداشت. v1 byte-for-byte در `INV-02-v1/` و `INV-03-v1/` حفظ شد. شمارش‌ها: member `PARTIAL_REVIEW=14/GAP=3`; staff `PARTIAL_REVIEW=12/GAP=0`.
- **حد v2:** Analytics در `adminApi.ts` و alias `ALL_STAFF` اکنون در output دیده می‌شوند. ولی `dynamic_sites=0` و هیچ `DYNAMIC_UNCOVERED` تولید نشد؛ regex در template interpolation قطع می‌شود و check-in نمونهٔ prompt در source فعلی وجود ندارد (Flutter route در scope scanner TS نیست). مرور دستی فقط در reviewهای جدا ثبت شد؛ rawها patch نشدند. هر دو crosswalk `PARTIAL/NOT_ACCEPTED` می‌مانند؛ تفکیک consumer عضو از پنل کارکنان دستی است؛ اشارهٔ تستی، اجرای تست یا مجوز نیست.
- **SEC-01 matrix:** [`rbac-matrix.txt`](../../evidence/2026-11-27/SEC-01/rbac-matrix.txt) همهٔ `163` operation / `141` path در `routes.json` را با شش نقش در تابع `security.rbac.enforce` سنجید؛ `978` تصمیم policy در همان SHA=`f06f2a9...`. این جدول static policy است، نه HTTP پاسخ، grant/owner scope یا anonymous matrix.
- **SEC-01 negative و full pytest:** سه TestClient integration تست منفی عضو A→B در `members`, `assessments`, `payments`, `chat`, `checkin` را پاس کردند (`3 passed/0 failed`, یک warning). کل suite در `mp-app/backend` روی `claimed_sha=tested_sha=f06f2a95305082e01e33b157396f0dfc0128613d` اجرا شد: `1336 passed, 2 skipped, 2 warnings`, exit `0`. گزارش‌ها در [`SEC-01`](../../evidence/2026-11-27/SEC-01/role-server-slice-v2.md) هستند. SEC-01 فقط `PARTIAL` است؛ ماتریس static جای test HTTP برای تمام route×role/resource را نمی‌گیرد و checkbox باز می‌ماند.
- **سابقه و گاردریل:** slice قدیمی `90 passed/2 warnings` در `evidence/2026-11-23/SEC-01/` مربوط به اجرای ثبت‌شده در `2026-11-23 UTC` روی SHA=`352781043ad2ba202d8b3b459df1ce7e3d914ef7` است؛ آن شاهد از run فعلی جداست. هیچ role/grant/API/DB/Flutter/native source تغییر نکرد. `PWA-01=PROPOSED/NOT_RUN`, checkboxهای INV/SEC باز و release `NO-GO` هستند.
- **گیت‌های مستندات:** `python3 scripts/docs_gate.py` پس از ثبت و stage خروجی‌ها PASS شد: ۳۸ Markdown، ۶۰۶ local links، ۱۵ Mermaid؛ `git diff --check` و `git diff --cached --check` نیز PASS. transcript در `evidence/2026-11-27/SEC-01/docs-gate.txt` و `diff-check.txt` است. این گیت‌ها فقط کیفیت مستندات را می‌سنجند، نه acceptance محصول.
- **PR #30 و CI:** آخرین head آزموده‌شده هنگام ثبت این snapshot=`3e49232d2118e8212a4d1ddea20fc982da5cd13a`. `gh pr checks 30` روی همان SHA `12 pass / 0 fail / 0 pending` داد؛ `mp-ci` pull_request=`45998409658`, push=`45998396424`, و `pwa00-doc-quality`=`45998409713` همگی `completed/success`. Gitleaks تست fixture synthetic و full-history scan هر دو pass؛ PWA-00 patch/apply/cmp نیز pass. CI اولیه روی `6593cb4...` `10/2` بود و علت/اصلاح مستند در `evidence/2026-11-27/SEC-01/pr-30-checks-review.md`; خلاصهٔ اجرا در `pr-30-checks-3e49232.txt`. تغییرات snapshot بعد از این head evidence/docs-only هستند و CI برای commit بعدی باید جداگانه بررسی شود؛ PR draft و ادغام‌نشده است.
- **گام بعدی:** مرور source/unit برای `WEB-01…WEB-11` ثبت شد، اما هیچ parent پذیرفته نشده و checkboxها بازند. تکمیل فقط با browser/OS/device و review مستقل برای معیارهای کارت ممکن است؛ تا نبود آن‌ها runtime gates=`BLOCKED/NOT_RUN` می‌مانند. صرف green CI status را بالا نمی‌برد؛ `PWA-01=PROPOSED/NOT_RUN`, crosswalkها `PARTIAL/NOT_ACCEPTED`, SEC-01 حداکثر `PARTIAL` و release=`NO-GO` باقی می‌مانند.

## Snapshot پیشین — بازنشانی اجرا پس از بررسی remote (۲۰۲۶-۱۱-۲۳ UTC)

- **شاخه/گراف مشاهده‌شده:** شاخهٔ فعال `arena/5e0f64cf-mp`؛ `HEAD=e0ae95f48bf8451bd59b972a92c55fed404e6a92`؛ `origin/arena/5e0f64cf-mp=3f26e1d6ea05920a23236b368abd4c4ee0580799`؛ `origin/main=352781043ad2ba202d8b3b459df1ce7e3d914ef7`. HEAD در هیچ remote-tracking ref مشاهده‌شده نیست؛ tip شاخهٔ مجاز و `origin/main` هر دو ancestor آن هستند؛ والدهای HEAD همان دو tip و tree آن عیناً با tree `origin/main` برابر است. این فقط اثبات ancestry/tree است، نه remote witness برای مستندات/evidence محلی.
- **Worktree تازه:** ۲۴ tracked تغییر، همه README/docs؛ index خالی؛ ۳۰۹ untracked پیش از افزودن snapshot جاری و ۳۱۰ شامل همان snapshot؛ صفر tracked diff زیر `mp-app/`. مسیرهای untracked، به‌ویژه receiptها، عمداً در transcript منتشر نشده‌اند و دست‌نخورده می‌مانند. fingerprint و شمارش sanitized در [`INV-01/current-snapshot.txt`](../../evidence/2026-11-23/INV-01/current-snapshot.txt).
- **معنای «STATE از صفر»:** این چرخه statusهای قبلی را خودکار به ارث نمی‌برد. محتوای موجود فقط در workspace محلی است؛ هیچ فایل/شاهدی از روی حافظه بازسازی یا به‌عنوان شاهد remote معرفی نمی‌شود. ثبت‌های قبلی حفظ‌اند، اما `DONE/PASS` مستنداتی هم تا اجرای دوبارهٔ gate مربوط در این چرخه فقط سابقه‌اند. checkboxهای canonical دست‌نخورده می‌مانند؛ status محصول/release ارتقا نمی‌یابد. cursor جاری از اولین مورد باز پس از snapshot، یعنی `INV-02`، ادامه می‌دهد.
- هیچ checkout/reset/clean/branch switch، stage انبوه، commit یا push در preflight انجام نشد؛ شاخهٔ نشست تغییر نمی‌کند. `PR #29` قبلاً `MERGED` است و دوباره ادغام نمی‌شود؛ release همچنان `NO-GO` است.
- **گاردریل ثابت:** یک PWA مشترک React در `mp-app/studio/`؛ Flutter/Android، Electron و همهٔ workflow/testهای native حفظ شوند؛ شش نقش و تک‌باشگاه، SQLite فعلی، کارت‌به‌کارت با تطبیق انسانی، Shop نمایش‌محور، QR با اعتبارسنجی server-side و بدون face recognition، فقط fixture ساختگی و UI کتابخانهٔ موجود.

## صف و وضعیت

| ترتیب | شناسه/گروه | وضعیت این دفتر | شاهد/یادداشت |
|---:|---|---|---|
| 1 | `DOC-01…DOC-04` | `DONE` در tracker پیشین | رجیستر تصمیم‌های باز و اصلاحات تاریخی ثبت شده‌اند؛ این دفتر status آن‌ها را دوباره ارزیابی نمی‌کند. |
| 2 | `DOC-05` — ردیابی تصمیم‌ها و مرز شاهد | `PASS — docs-only, local; remote-DONE pending` | Re-run در 2026-11-27 UTC (directory baseline `2026-11-23`) در `../../evidence/2026-11-23/DOC-05/docs-gates-reset-rerun.txt`: traceability ۲۴ سند، docs/guide/map/hygiene/diff و Mermaid syntax ۲۷/۲۷ PASS؛ هیچ پذیرش محصولی ادعا نشده. |
| 3 | `DOC-06` — عدم حدس در تصمیم‌های حساس | `PASS — مرزبندی مستنداتی محلی; Ruff blocker ثبت‌شده` | Re-run در `../../evidence/2026-11-23/DOC-06/current-cycle-backend-revalidation.txt`: ۳۴ تست synthetic پاس/۱ warning؛ Ruff check همان ۹ فایل ۹ finding و exit=1؛ format پاس؛ هیچ policy یا approval انسانی حدس/اجرا نشد. remote-DONE pending. |
| 4 | `INV-01` — snapshot غیرمخرب | `PASS local — snapshot only; remote-DONE pending` | [`current-snapshot.txt`](../../evidence/2026-11-23/INV-01/current-snapshot.txt): HEAD=`e0ae95f…` در remote شاخه نیست؛ tree با `origin/main` برابر؛ ۲۴ tracked docs change، index خالی، ۳۰۹ untracked پیش از self-record؛ ۰ tracked product diff. هیچ فایل private فهرست/باز نشد. |
| 5 | `INV-02` — crosswalk کامل عضو (`PWA-01`) | `PARTIAL — crosswalk draft / NOT_ACCEPTED` | Crosswalk ۲۱ ردیفی/۱۷ feature؛ v3 rerun=۶۰/۶۰ literal shape-match (`../../evidence/2026-11-23/INV-02/member-static-inventory-v3-rerun.txt`). Studio روی dirty worktree با tracked product-source diff=0: `npm ci`, lint, build PASS؛ ۵۲ فایل/۳۶۲ تست PASS و ۲ فایل/۱۰ test skip (`studio-current-cycle-validation.txt`). این clean-tree/provenance claim نیست: snapshot جاری ۱۱۷ untracked path entry زیر `mp-app` دارد (نام‌ها حذف، محتوا بررسی‌نشده؛ `../../evidence/2026-11-23/INV-06/local-state-sanitized.txt`). Flutter toolchain، browser/device و reviewer در این crosswalk اجرا نشدند؛ در snapshot آن زمان `/member` placeholder بود و برش حساب محلی بعدی به‌عنوان current-source crosswalk محسوب نمی‌شود. policy/safety blockers پابرجا؛ checkbox باز، canonical `PWA-01=PROPOSED/NOT_RUN`. |
| 6 | `INV-03` — crosswalk کارکنان | `PARTIAL — static route/API/role inventory / NOT_ACCEPTED` | Script rerun: ۱۲ Studio page، ۵۹ endpoint shape، map ۳۱ surface/۱۶۳ operation، state field ندارد و `members`/`analytics` test ref ندارند؛ DB owner/error/persistence و action behavior هنوز ناقص. شاهد جاری `../../evidence/2026-11-23/INV-03/staff-crosswalk-static-rerun.txt`; checkbox باز. |
| 7 | `INV-04…INV-09` — وضعیت چهارگانه و inventory/acceptance باقی‌مانده | `INV-04/05/06 PARTIAL — scoped slices verified; full cards open` | `../../evidence/2026-11-23/INV-04/member-status-slice.txt`; `../../evidence/2026-11-23/INV-05/dashboard-current-cycle-test.txt`; `../../evidence/2026-11-23/INV-06/dashboard-actor-data-slice.txt` (۳۴ backend tests/۲ warnings). Staff/data surfaces و field-level ownership gaps بازند؛ همهٔ checkboxes باز؛ next independent `INV-07` CI baseline capture for exact candidate. |
| 8 | `SEC-01…SEC-10` | `NOT_STARTED` در این چرخه | fixture و source محلی فقط؛ policy/independent review بیرونی جدا می‌ماند. |
| 9 | `WEB-01…WEB-11` | `PARTIAL/NOT_ACCEPTED` review slices؛ همهٔ checkboxes باز | مرورهای ترتیبی [WEB-01](../../evidence/2026-11-27/WEB-01/runtime-boundary-review.md)، [WEB-02](../../evidence/2026-11-27/WEB-02/deep-link-review.md) و [WEB-03…11](../../evidence/2026-11-27/WEB-03-11/queue-review.md). Electron/browser/Nginx runtime و device/OS/reviewer غایب، بنابراین parentها هنوز پذیرفته نیستند. |
| 10 | `MEM-01…MEM-16`, `STAFF-01…STAFF-08`, `QA-01…QA-09` | `MEM-01=PARTIAL/NOT_ACCEPTED`; account/history `MEM-02/PWA-31=PARTIAL/NOT_ACCEPTED`; later slices not started | [Current member slice](../../evidence/2026-11-23/MEM-01/current-run.md) connects profile/history source to existing API and has synthetic Studio + TestClient tests. No live UI→backend/browser/device/reviewer acceptance; canonical checkboxes remain open. Continue sequence by each acceptance/dependency. |
| 11 | `OPS-01…OPS-14`, `PRIV-01/02` | `NOT_STARTED` در این چرخه | محیط/اپراتور/مقصد واقعی یا reviewer غایب ⇒ `BLOCKED/UNKNOWN`، نه PASS. |

Statusهای product-parent از tracker تغییر نمی‌کنند مگر evidence مستقیم همان کارت روی candidate ثبت شود: `PWA-04`, `PWA-11` و `PWA-17` همچنان `PARTIAL`; `PWA-00` فقط ثبت تصمیم است. شواهد Nginx build‌شده با upstream ساختگی، unit/mock/headless یا CI روی commit دیگر هیچ‌یک این statusها را به acceptance کامل ارتقا نمی‌دهد.

## ثبت چرخه‌ها

### DOC-05 — ردیابی تصمیم‌ها

- **Acceptance canonical:** در اسناد جاری به ADR/TODO مربوط لینک شود؛ دیاگرام، screenshot، handoff package و Option 03 به‌صراحت طراحی/مرجع، نه شاهد پیاده‌سازی، باشند؛ اسناد تاریخی بی‌صدا حذف/بازنویسی نشوند.
- **دامنهٔ مرور:** tracker و backlog PWA، ADR-006/007، handoff، docs/architecture index، اسناد Option 03 و PWA تاریخی، برنامهٔ تولید، و crosswalkهای PWA/Motion که برای وضعیت جاری ارجاع می‌شوند. اسناد تاریخی با الحاقیهٔ تاریخ‌دار cross-link می‌شوند؛ متن snapshot و خود assetها حفظ می‌شوند.
- **وضعیت چرخهٔ صفر:** `PASS local — مستندات فقط; remote-DONE pending`. ۲۴ سند PWA/تصمیم/راهنما به ADR/TODO/tracker/state مربوط cross-link شدند؛ Option 03 و نمودارها/screenshotها مرجع طراحی، نه شاهد اجرای PWA، برچسب خوردند. متن تاریخی دست‌نخورده ماند و فقط الحاقیهٔ تاریخ‌دار افزوده شد.
- **Traceability audit:** [`traceability_audit.py`](../../evidence/2026-11-23/DOC-05/traceability_audit.py) فقط marker-presence را روی ۲۴ سند PASS گزارش کرد؛ مقصد لینک‌ها و Mermaid/SVG جداگانه با `docs_gate.py` سنجیده شدند. نخستین audit نبودن block تازهٔ handoff را یافت؛ پس از افزودن block دوباره PASS شد. خروجی نهایی پس از اصلاح handoff در `../../evidence/2026-11-23/DOC-05/doc-gates-after-handoff-fix.txt` است؛ اجرای پیشین با شکست marker در handoff حفظ شده است.
- **گیت‌های مستندات:** روی worktree dirty با `HEAD=e0ae95f48bf8451bd59b972a92c55fed404e6a92`: ۳۸ Markdown، ۶۰۵ لینک محلی، ۱۵ Mermaid؛ project-guide `--check`, interaction-map (۳۱ سطح/۱۶۳ مسیر/رانش صفر), hygiene و `git diff --check` همگی PASS. raw/fingerprint در `../../evidence/2026-11-23/DOC-05/doc-gates-after-handoff-fix.txt`؛ نتیجه فقط مستندات است، نه product QA.
- **Revalidation چرخهٔ صفر (local-only; run 2026-11-27 UTC):** `docs-gates-reset-rerun.txt` روی همان HEAD و worktree مستنداتی dirty: traceability ۲۴ سند PASS؛ `docs_gate.py` ۳۸ Markdown/۶۰۵ لینک/۱۵ Mermaid PASS؛ project-guide `--check`, interaction-map ۳۱/۱۶۳/drift=0، repo hygiene و `git diff --check` PASS؛ Mermaid syntax gate با Node `v22.22.3`, npm `10.9.8`, Mermaid `11.17.2`، ۲۷/۲۷ diagram PASS. نسخهٔ کامل command/output در `../../evidence/2026-11-23/DOC-05/docs-gates-reset-rerun.txt`. این gateها فقط مستندات‌اند.
- **نتیجهٔ پذیرش:** `PASS local — DOC-05 scope only`; تا commit/push و شاهد remote `DONE` نیست؛ هیچ implementation/browser/device/release claim.

### DOC-06 — تصمیم‌های حساس را حدس نزنید

- **Acceptance canonical:** نگهداری داده، مشاهده/حذف سلامت، تعریف سود/درآمد، تطبیق بانکی، مدت اعتبار QR و مجوزهای جزئی فقط از منبع مصوب اجرا شوند؛ جزئیات ناکافی ⇒ `BLOCKED/UNKNOWN`.
- **وضعیت چرخهٔ صفر:** `PASS local — ثبت no-guess boundary; Ruff failure disclosed; remote-DONE pending`؛ مواردی که نیاز به مالک، reviewer یا پذیرش کارت مستقل دارند صریحاً باز می‌مانند. این بسته نه approval حقوقی/مالی است و نه مجوز تغییر code policy.

| حوزه | منبع/شاهد مشاهده‌شده | حکم امن / وضعیت |
|---|---|---|
| Retention و حذف سلامت | `DATA-RETENTION.md` خودش را پیش‌نویس مهندسی می‌نامد؛ جدول ثابت ۳۶ماهه/سایر مدت‌ها مجوز حقوقی نیست. `modules/privacy/retention.py` فقط audit/inbox/read notifications/report runs را کد می‌کند؛ comment همان module و سربرگ `test_phase8_privacy.py` می‌گویند report runs حذف نمی‌شود، اما implementation قدیمی‌تر از ۷۳۰ روز را حذف می‌کند و fixture تست این ردیف را نمی‌آزماید. | تعارض سند/code/test و نبود review حقوقی/حریم (`OD-05=BLOCKED`)؛ policy واقعی نگهداری، right-to-erasure و دادهٔ سلامت `BLOCKED/UNKNOWN`. هیچ retention/delete تازه‌ای اجرا نشد. |
| مشاهده/حذف سلامت و بیومتریک | test privacy صریحاً حذف به درخواست عضو را خارج از scope می‌گذارد؛ کلید `reports.confidential` در code وجود دارد اما ماتریس کامل دسترسی/حذف نیست. عکس پیشرفت بدن در ADR-007 از scope انتشار اول خارج است و face recognition سروری نیز خارج scope است. | دسترسی/مدت/درخواست حذف دادهٔ سلامت تا review مجاز `BLOCKED`; سیاست بیومتریک قدیمی authority فعال نیست؛ هیچ مسیر face/health تازه‌ای فعال نشد. |
| تعریف درآمد/سود | `TODO-CLOUD-FINANCE-ACCESS.md` تعریف حسابدار برای درآمد شناسایی‌شده/هزینه/سود را باز می‌گذارد. `modules/reports/period.py` امروز paid/refunded/expenses را طبق کد جمع و `profit=net−expenses` می‌کند؛ UI `PeriodReportPanel` در `complete=false` سود را unknown می‌کند، اما این فرمول code behavior است نه accounting sign-off. | تعریف حسابداری/مالی رسمی `BLOCKED`; incomplete را سود قطعی/صفر نخوان؛ test fixture پذیرش حسابدار یا بانک نیست. |
| تطبیق بانکی | تصمیم محصول کارت‌به‌کارت با بررسی انسانی و منبع بانکی مستقل است؛ رسید به‌تنهایی proof واریز نیست. مقصد/منبع/ساعات/اپراتور عملیاتی در `OD-07=OPEN` هستند و live merchant در scope نیست. | تطبیق واقعی و فعال‌سازی مالی `BLOCKED` تا actor/مرجع مستقل مجاز؛ هیچ حساب/بانک/provider واقعی استفاده نشد. |
| TTL QR | source `create_checkin_qr_token` در `jwt.py` زمان `exp=now+2 minutes` می‌سازد و TODO canonical M65 دو دقیقه ثبت کرده است؛ Option 03 قدیمی `30s` را نادرست می‌گوید. integration tests expiration/replay/ownership را می‌آزمایند، نه TTL دقیق token تازه‌ساخته‌شده. | **رفتار فعلی source:** دو دقیقه؛ **مدت پذیرفته‌شدهٔ محصول:** `UNKNOWN/BLOCKED` تا `MEM-10`/QA. erratum تاریخی ثبت شد، کد تغییر نکرد. |
| مجوزهای جزئی | ADR-007/OQ-03 شش نقش را نگه می‌دارند؛ `grants.py`/`route_policy.py` و تست‌های مربوط بخشی از guardها را می‌پوشانند، نه inventory کامل route×role×permission×ownership. `OD-02=OPEN`, `PWA-02=NOT_RUN`. | نقش/grant تغییر نمی‌کند؛ ماتریس و پذیرش کامل `BLOCKED/UNKNOWN` تا کارت/تصمیم مربوط. |

- **آزمون محدود مرتبط (همه synthetic):** از `mp-app/backend/` روی `HEAD=e0ae95f48bf8451bd59b972a92c55fed404e6a92`, Python `3.11.2`, pytest `9.2.0`: پنج فایل `test_phase8_privacy.py`, `test_m65_qr_security.py`, `test_qf10_period_report.py`, `test_phase5_admin_permissions.py`, `test_routes_effective_guards.py` ⇒ `34 passed, 1 warning`. raw اجرای بازتولیدشده: `../../evidence/2026-11-23/DOC-06/backend-privacy-qr-tests-rerun.txt`. این testها سطح‌های اشاره‌شده را پوشش می‌دهند؛ policy/owner/reviewer/device/live-bank پذیرش نمی‌شود؛ diff محصول backend خالی ماند.
- **Ruff شفافیت:** `ruff 0.17.6` روی ۹ فایل مرتبط: `ruff check` **failed** با ۹ finding (`TC001/TC002` import-type rules، `RUF059` متغیر استفاده‌نشده)؛ `ruff format --check` روی همان ۹ فایل **pass**. هیچ source/test تغییر نکرد و fix ناامن خارج از DOC-06 اجرا نشد؛ بنابراین lint را PASS گزارش نکن. raw: `../../evidence/2026-11-23/DOC-06/backend-ruff-check-final.txt`, `backend-ruff-format-check-final.txt`.
- **محل شواهد:** `../../evidence/2026-11-23/DOC-06/`؛ شامل test raw، source crosswalk، Ruff stdout/stderr/exit code و marker audit.
- **Revalidation چرخهٔ صفر (همه synthetic):** Python `3.11.2`, pytest `9.2.0`: ۵ integration file ⇒ `34 passed, 1 warning`؛ Ruff `0.17.6`: `check` همان ۹ فایل `exit=1` با ۹ finding موجود (`TC001/TC002`, `RUF059`)، `format --check` `exit=0` (۹ فایل). هیچ Ruff auto-fix یا source/test edit انجام نشد. Raw: `../../evidence/2026-11-23/DOC-06/current-cycle-backend-revalidation.txt`; Ruff failure مانع ادعای lint PASS است، نه مجوز تضعیف گیت.
- **نتیجهٔ پذیرش:** `PASS local — ثبت مرز و blockerها برای DOC-06`; تا push و remote witness `DONE` نیست. تمام approvalهای سیاستی/حساس `BLOCKED/UNKNOWN/OPEN` و release `NO-GO` باقی‌اند.

### INV-01 — snapshot غیرمخرب

- **Acceptance canonical:** branch/HEAD، وضعیت tracked و untracked، نسخهٔ ابزارها و CI ثبت شوند؛ secret/PII چاپ نشود؛ هیچ `pull/reset/clean` یا stage/delete روی untracked خصوصی انجام نشود.
- **وضعیت چرخهٔ صفر:** `PASS local — snapshot only; remote-DONE pending`. branch=`arena/5e0f64cf-mp` (base اعلام‌شده `35d4b35184b4148c658b415bd009fc076bf24e00`)، `HEAD=e0ae95f48bf8451bd59b972a92c55fed404e6a92`, `origin/main=352781043ad2ba202d8b3b459df1ce7e3d914ef7`؛ relation کامل در snapshot تازه ثبت شد.
- **Worktree زمان snapshot پیشین (تاریخی):** ۲۴ tracked path تغییرکرده، همه در README/docs؛ index خالی؛ ۲۹۳ untracked غیر از خود فایل snapshot. عددهای قدیمی ۱۵۷ artifact/۱۱۲ زیرپوشهٔ receipt به همان زمان محدودند؛ هیچ نامی در این دفتر نمی‌آید.
- **Snapshot تازهٔ چرخهٔ صفر:** ۲۴ tracked change همگی README/docs، index خالی؛ ۳۰۹ untracked پیش از افزودن `current-snapshot.txt` و ۳۱۰ دربرگیرندهٔ همان فایل؛ صفر tracked product diff. فهرست و محتوا باز/چاپ نشدند؛ شاهد sanitized در `../../evidence/2026-11-23/INV-01/current-snapshot.txt`. HEAD local در remote ref نیست؛ ancestry و tree-equality در همان transcript مستند شده‌اند.
- **Toolchain ثبت‌شده:** Git `2.39.5`, Node `v22.22.3`, npm `10.9.8`, Python `3.11.2`, pytest `9.2.0`, Ruff `0.17.6`, gh `2.23.0`.
- **CI query چرخهٔ صفر:** GitHub CLI `2.23.0` از `gh run list --commit` پشتیبانی نمی‌کند (exit=1)؛ fallback `gh run list --branch arena/5e0f64cf-mp --limit 100 ... --jq 'map(select(.headSha == e0ae95f…))'` موفق شد و `[]` داد. بنابراین در ۱۰۰ run اخیرِ شاخه، run منطبق با local HEAD دیده نشد؛ هیچ workflowای dispatch نشد. خام: `../../evidence/2026-11-23/INV-01/ci-current-sha-query.txt`. پس از push باید روی SHA ریموت، `gh pr checks` و `gh run list` دوباره اجرا شوند.
- **محل شاهد:** `../../evidence/2026-11-23/INV-01/snapshot.txt`؛ خروجی status به‌شکل aggregate امن و فهرست فقط tracked docs در آن ثبت است. هیچ pull/reset/clean/stage/commit/push/deploy در INV-01 انجام نشد.
- **نتیجهٔ پذیرش:** `PASS — non-destructive snapshot only`; inventory crosswalk، QA و release جدا هستند.

### INV-02 — crosswalk عضو (`PWA-01`)

- **Acceptance canonical:** تمام قابلیت‌های Flutter به رفتار، API، صفحه/route React موجود یا `GAP`، role/data-owner، test/evidence و یکی از `CURRENT/GAP/TARGET/BLOCKED` وصل شوند. canonical `PWA-01` هنوز `PROPOSED/NOT_RUN` است.
- **Crosswalk draft:** [`member-capability-crosswalk.md`](../../evidence/2026-11-23/INV-02/member-capability-crosswalk.md) همهٔ ۱۷ directory عضو را در ردیف‌های رفتاری map می‌کند، policy targetهای ADR-007 را از وضع فعلی جدا می‌سازد، و routeهای تأییدنشده را `TBD` می‌گذارد. نتیجه `PARTIAL / NOT_ACCEPTED`; tracker checkbox باز می‌ماند.
- **Source evidence:** v3 literal scan ۱۷ directory، ۳۱ فایل/۹٬۵۰۱ خط feature، ۱۴ GoRouter path، ۲۸ test file موجود و ۶۰ call-site را به method/path shape manifest تطبیق داد؛ `api/routes.json` دارای ۱۴۱ path/۱۶۳ operation است. v2 چهار `ref.watch(apiClientProvider)` را از دست می‌داد و به‌عنوان baseline coverage superseded است. raw: `../../evidence/2026-11-23/INV-02/member-static-inventory-v3.txt`; manifest/source/test hashes همان‌جا.
- **React و ownership boundary:** `/member` هنوز `MemberRoutePending` بدون member-data است؛ guard برنامه، member را از `/staff/*` رد می‌کند. Manifest roles/scopes با handler/service/model برای ownership cross-read شده، اما `owner_scope` اثبات runtime/negative authorization نیست. پنج/چند ردیف policy/safety حساس `BLOCKED` مانده‌اند؛ staff pages، diagrams و test-file presence معادل flow/member acceptance نیستند.
- **گیت‌های audit ایستای اولیه:** هنگام ساخت crosswalk، Flutter/React/backend tests/build، browser/device، error/persistence E2E و reviewer/product-owner sign-off اجرا نشدند؛ این گزاره به همان snapshot اولیه محدود است.
- **Revalidation چرخهٔ صفر:** scan v3 دوباره اجرا شد؛ نتیجه همچنان ۱۷ feature directory، ۳۱ فایل/۹٬۵۰۱ خط، ۱۴ route، ۲۸ test-file presence و ۶۰/۶۰ literal API shape-match (`member-static-inventory-v3-rerun.txt`). `npm ci`, `npm run lint`, `npm run build` و کل `npm test -- --reporter=dot` روی Studio با product-source diff صفر موفق شدند: ۵۲ test file PASS/۲ SKIP، ۳۶۲ test PASS/۱۰ SKIP؛ warnings JSDOM/React `act`/Recharts بدون layout باقی‌اند. raw شامل install audit (۴ advisory) و خروجی کامل در `studio-current-cycle-validation.txt` است؛ هیچ dependency/source/lockfile تغییر نکرد.
- **گیت‌های پذیرش باز:** Flutter/Dart و browser binary/Playwright موجود نیست؛ Flutter/browser/device، member route/ownership/error/persistence E2E و reviewer acceptance `NOT_RUN/BLOCKED`. `/member` هنوز placeholder؛ بنابراین `INV-02=PARTIAL/NOT_ACCEPTED`, checkbox باز و `PWA-01=PROPOSED/NOT_RUN` بدون تغییر. هیچ تغییر Flutter/native، role, DB, checkout یا biometric انجام نشد.

### INV-03 — crosswalk کارکنان

- **وضعیت:** `PARTIAL — static route/API/role/test inventory, NOT_ACCEPTED`; مسیر مستقل staff باقی می‌ماند و checkbox باز است. اسکریپت corrected `../../evidence/2026-11-23/INV-03/staff_crosswalk_audit.py` route keyها را با kind+name جدا می‌کند تا collision با Flutter surface هم‌نام رخ ندهد؛ raw `staff-crosswalk-static.txt` شامل ۱۲ Studio page، route، endpoint/manifest roles و test reference است.
- **گیت فعلی:** `interaction_map.py --check` PASS با ۳۱ surface/۱۶۳ contract/drift صفر. اعضا و role-restricted APIs در map دیده می‌شوند، اما map برای هر صفحه state/loading/empty/error/persistence و DB-owner ندارند. `members` و `analytics` test reference ندارند؛ سایر testها فقط در scan حاضر شمرده شدند، اجرا نشدند. ۶۹ operation manifest در هیچ interaction surface ثبت نشده‌اند؛ این absence dead-code proof نیست.
- **Revalidation چرخهٔ صفر:** `staff_crosswalk_audit.py` دوباره اجرا شد؛ ۱۲ Studio page، ۵۹ endpoint shape و manifest map ۳۱ surface/۱۶۳ operation، ۶۹ operation بدون surface (absence به‌تنهایی dead-code نیست)، `interaction_map_has_state_field=False` و دو صفحهٔ `members`/`analytics` بدون test reference. خروجی `../../evidence/2026-11-23/INV-03/staff-crosswalk-static-rerun.txt`; فقط static/source scan است.
- **باقی‌مانده:** behavior-level actor/role→route/API/permission→model/ownership→state/error→test-ID matrix، test negative/evidence و reviewer acceptance. PWA-01 canonical/status از این static inventory تغییر نمی‌کند؛ full `INV-04…INV-09` هنوز باز است.
- **بازتولید و بازبینی source در ادامهٔ جاری:** [`INV-02 raw + review`](../../evidence/2026-11-27/INV-02/review.md) و [`INV-03 raw + review`](../../evidence/2026-11-27/INV-03/review.md) از SHA جداشدهٔ `352781043ad2ba202d8b3b459df1ce7e3d914ef7` ثبت شدند. خروجی خام و hashها حفظ شده‌اند؛ بازبینی دستی false-negativeهای dynamic template را تشخیص داد، اما هیچ تست محصول یا مجوزی اجرا نشد. هردو کارت partial/non-accepted و checkbox باز؛ `PWA-01=PROPOSED/NOT_RUN`.

### INV-04 — برش ساختاری statusهای عضو (کل کارت باز)

- **Acceptance canonical:** برای هر capability یکی از `CURRENT/GAP/TARGET/BLOCKED` به‌همراه owner/scope، test موجود/لازم، فایل/line و منبع داده؛ صرف وجود صفحه/API کافی نیست.
- **برش انجام‌شده:** [`member-status-slice.txt`](../../evidence/2026-11-23/INV-04/member-status-slice.txt) روی crosswalk `INV-02` تأیید کرد ۲۱/۲۱ ردیف member یک status دارند و ستون‌های Flutter source/API/owner/React/test-reference خالی نیستند: `CURRENT=0`, `GAP=12`, `TARGET=4`, `BLOCKED=5`. این یک structural status slice است، نه full `INV-04`.
- **Blocker:** crosswalk فیلد row-specific «test لازم» ندارد، test-referenceها فقط presence هستند، صفحه‌های کادر در این slice پوشش داده نشده‌اند و ownership/runtime منفی/positives اجرا نشده؛ `INV-04` و checkbox باز می‌ماند.

### INV-05 — Dashboard KPI/fallback (برش مستقل؛ کل inventory باز)

- **Acceptance canonical:** hard-coded/mock data، silent fallback، controls بی‌اثر، local-only state و KPI بی‌منبع شناسایی شوند؛ fixture با دادهٔ واقعی اشتباه نشود.
- **برش بررسی‌شده:** `Dashboard.tsx` از `fetchKpis` و `fetchAttendance` استفاده می‌کند؛ KPI از `/admin/kpis`، حضور از `/admin/attendance`; `useApi` سه حالت loading/error/data و `needsSession` را جدا نگه می‌دارد. `null` برای ظرفیت «نامعلوم» است؛ پیام zero attendance فقط پس از پاسخ حاوی عدد صفر می‌آید؛ خطا به‌صورت متن خطا می‌ماند. fixtureهای تست صرفاً synthetic هستند و هیچ مقدارشان در evidence کپی نشده.
- **تست:** `npm test -- tests/dashboard.test.tsx --reporter=dot` روی `HEAD=e0ae95f48bf8451bd59b972a92c55fed404e6a92`: ۱ فایل/۳ تست PASS، یک سری React `act(...)` warnings؛ raw `../../evidence/2026-11-23/INV-05/dashboard-current-cycle-test.txt`.
- **Blocker/حد:** فقط Dashboard KPI/fallback/error بررسی شد؛ سایر ۱۲ Studio page، Flutter/member, backend data provenance و source-less KPIها هنوز inventory نشده‌اند. `INV-05`/checkbox باز می‌ماند.

### INV-06 — Dashboard actor/data/route slice (کل کارت باز)

- **Acceptance canonical:** actor، داده، scope/ownership، مجوز و مسیر direct API برای هر view/mutation/file/export/job/event map شود.
- **برش بررسی‌شده:** [`dashboard-actor-data-slice.txt`](../../evidence/2026-11-23/INV-06/dashboard-actor-data-slice.txt) سه GET dashboard/KPI/attendance/member-summary را با endpoint-specific guards/roles، router permission dependency، model/source و single-club scope کنار هم می‌گذارد. KPI از `Member/Membership/Payment/GymClass/ClassBooking` و حضور از `CheckIn` aggregate می‌شود؛ `members-summary` روی `Member/User/Membership` staff list است. هیچ row-owner claim برای club-wide staff endpoint ساخته نشد.
- **تست منفی/مثبت همان برش:** `dashboard-actor-data-tests.txt`, rerun در 2026-11-27 UTC؛ Python 3.11.2/pytest 9.2.0: ۳ فایل، ۳۴ passed/۲ warning (Starlette/httpx deprecation و InsecureKeyLengthWarning برای JWT تستی)؛ temp SQLite فقط. anonymous/member denial و چند positive staff read، KPI admin/null-capacity و empty attendance پوشش دارند؛ کل نقش‌ها×مسیرها آزموده نشده‌اند. فایل خام header تاریخ مرجع مسیر evidence را دارد، نه زمان اجرای آزمون.
- **Blocker/حد:** component `Dashboard.tsx` بدون role gate، `fetchKpis` را فراخوانی می‌کند؛ اگر برای coach/reception render شود، current `security/rbac.py` policy برای آنان KPI allow ندارد و `require_permission()` route/method enforcement را انجام می‌دهد؛ پاسخ باید fail-closed شود. page reachability و error UI از UI تا API به‌صورت E2E تأیید نشده؛ تغییر grant/policy انجام نشد. باقی Studio/Flutter/member, download/export/file/event/job و field-level ownership هنوز map/test نشده؛ `INV-06` و checkbox باز؛ next مستقل `INV-07` CI evidence per-job روی exact SHA.
- **Snapshot Git پالایش‌شده (2026-11-27 UTC):** [`local-state-sanitized.txt`](../../evidence/2026-11-23/INV-06/local-state-sanitized.txt): همان branch/HEAD، index خالی، ۲۴ tracked worktree changes، ۳۲۲ untracked path entry (۱۱۷ زیر `mp-app`؛ نام‌ها عمداً حذف و محتوا بررسی‌نشده)، tracked product-source diff صفر. untrackedها را نمی‌توان به candidate پاک یا source بی‌تغییر نسبت داد؛ stage/commit انجام نشد.

## قرارداد شواهد و checkpoint

- برای هر چرخه raw output پالایش‌شده در `evidence/2026-11-23/<ID>/` نگه‌داری شود؛ secret، PII، token، receipt، دادهٔ واقعی و فهرست مسیرهای خصوصی وارد سند یا evidence نشود.
- هر PASS باید command، نتیجهٔ دقیق، SHA و نسخهٔ ابزار را داشته باشد؛ skip/mock، preview، آزمون تاریخی یا CI روی SHA دیگر PASS نیست. برای worktree dirty، همان محدودیت و hash/fingerprint تغییرات ثبت شود.
- بعد از هر ۵ آیتم یا پیش از push، این دفتر، handoff و tracker با شواهد همان revision همگام شوند. هیچ CI، browser/device، reviewer، operator، staging، SMS/provider، bank reconciliation، backup/restore یا production evidence که اجرا نشده `UNKNOWN/NOT_RUN/BLOCKED` می‌شود.
- در هر مشکل واحد، پس از سه تلاش ناموفق پیاپی آن را `BLOCKED` و دلیل دقیق را ثبت کن و سراغ کار مستقل بعدی برو؛ گیت یا تست را تضعیف نکن.

## گیت‌های بیرونی باز

Browser/OS/device فیزیکی، screen reader، نسخه/مدل دقیق، reviewer مستقل حقوقی/پزشکی/مالی، SMS/provider واقعی، تطبیق بانکی، میزبان/staging، backup خارج‌میزبان و آزمون restore/RPO/RTO، secret/key عملیاتی، deploy/rollback و release همچنان `UNKNOWN/BLOCKED/NOT_RUN` تا ثبت شاهد مجاز همان موردند. این فایل مجوز دسترسی، ایجاد secret، استفاده از دادهٔ واقعی، deploy، release یا merge نیست.

## دور ۱۴ — پایان بستهٔ A (SEC-02…08)

BATCH=A · NEW_GATES=5 (G19…G23) · MUTATIONS_PROVEN=5 · GATE_COVERAGE=23/23 · SEC_GATED=978/978 ·
CONTENT_SCANNED=340 · RELEASE=NO-GO · PR #40

- **حفرهٔ واقعی بسته شد:** سه مسیر مالی (`finance/summary`, `finance/export.csv`, `finance/commission`)
  guard مجوز نداشتند ⇒ manager بدون grant روی پول باشگاه ۲۰۰ می‌گرفت. سه `require_grant` اضافه شد.
- **ابزار تست ابطال نشست خراب بود:** auth-state با بدنهٔ خالی ۴۲۲ می‌گرفت و probe ابطال هرگز اجرا
  نمی‌شد؛ G20 آن را با نشست واقعی (`hash_token(refresh)`) جایگزین کرد.
- `SEC-10` = `DEVICE_REQUIRED`. · backend 2459 passed / 3 skipped · studio 522 passed / 15 skipped.
