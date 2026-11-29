RETENTION_POLICY_HONOURED — G13 (دور ۱۰ · PRIV)
==============================================

## وضعیت: اجرا برای سیاست‌های موجود · `SKIPPED (OWNER_DECISION)` برای ADR-008

ADR-008 (`Proposed`) پنجرهٔ نگهداری جدول `phone_change_challenges` را تعیین نکرده،
پس **سیاست واقعی ساخته نشد**. اما سکوت هم مجاز نیست؛ گیت هر دو جهت را می‌بندد:

| # | تست | وضعیت | چه چیزی را قفل می‌کند |
|---|---|---|---|
| ۱ | `test_adr_status_matches_retention_code` | PASS | ADR `Proposed` ⇒ سیاستی برای جدول challenge **نباشد**؛ `Accepted` ⇒ **باشد** |
| ۲ | `test_existing_retention_policy_is_honoured` | PASS | QF-28 واقعاً اجرا می‌شود: ردیف کهنه حذف، ردیف تازه دست‌نخورده |
| ۳ | `test_phone_change_challenge_retention_contract` | **SKIP** | قرارداد آینده: ردیف کهنه redact (نه حذف کامل)، ردیف تازه سالم |

## جهش‌ها (`mutation-proof.txt`)

- **M29** افزودن `phone_change_challenges` به `POLICIES` در حالی که ADR Proposed است
  ⇒ تست ۱ قرمز (تصویب‌نشده پیاده شد).
- **M30** بی‌اثر کردن حذف در `run()` ⇒ تست ۲ قرمز (سیاست موجود اجرا نمی‌شود).

## چرا SKIP و نه XFAIL

`xfail` یعنی «انتظار شکست»؛ این‌جا شکستی وجود ندارد — تصمیم مالک نیامده است.
`skip` با دلیلِ صریح `OWNER_DECISION` هم در گزارش CI دیده می‌شود و هم در
`GATES-INDEX.md` ثبت است. بدنهٔ تست کامل نوشته شده تا روز تصویب، آماده باشد.
