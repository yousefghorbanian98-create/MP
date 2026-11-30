"""G45 `GITLEAKS_IGNORE_WELL_FORMED` — هر خط `.gitleaksignore` یک fingerprint دقیق است.

# چرا این گیت — دور ۲۶ الف

`CI-CVE-02` گفت: «گذشته را قبول کن (در `.gitleaksignore` با دلیل)، فقط جلوی
رمزهای تازه را بگیر». کل این قرارداد روی دو چیز سوار است: فایل ignore، و
اسکنر. در دور ۲۵ یک خط به آن فایل اضافه شد که **۴۰ نویسهٔ کامیت نداشت**
(`path:rule:line`). نتیجه زنجیره‌ای:

```
یک خط ناقص در .gitleaksignore
  → `scripts/test_retired_signing_scan.py` قبل از اجرای اسکنر AssertionError داد
  → step ۵ (تنها اسکن واقعی تاریخچه) همیشه `skipped` شد
  → job قرمز بود، ولی به دلیل «قاعدهٔ شکست»، نه «رمز پیدا شد»
  → و همه یاد می‌گیرند قرمزی را نادیده بگیرند: اسکنر مرده، ولی در فهرست «زنده»
```

یعنی `CI-CVE-02` عملاً **صفر** بود، نه پیاده‌شده. هیچ‌کدام از ۴۴ گیت قبلی این را
نگرفتند، چون همه کدی را می‌سنجیدند که **اجرا می‌شد**؛ این باگ در کدی بود که
**اجرا نمی‌شد**. تنها چیزی که می‌تواند بگیرد، گیتی است که خودِ فایل را می‌خواند
(نه اسکنر را) — همین.

# چه چیزی را می‌سنجد

۱. هر خط مؤثر یک fingerprint کامل `<40-hex>:<path>:<rule>:<line>` است.
   (`.gitleaksignore` **دقیق** است: یک fingerprint فقط یک finding را خاموش می‌کند؛
   الگوی ناقص، کل اسکن را می‌شکند، نه یک finding را خاموش می‌کند.)
۲. تکراری نیست (خط تکیِ تکراری یعنی دو کامیتِ متفاوت با یک متن — بی‌معنا).
۳. تعداد خطوط بی‌دلیل کوچک نمی‌شود: حذف یک exception یعنی آن finding دوباره
   قرمز می‌شود؛ اگر عمدی بود باید با تغییر همین عدد و دلیل مکتوب باشد.

# چه چیزی را نمی‌سنجد

- درستیِ **دلیل** هر خط: این‌که آن finding واقعاً بی‌خطر است، بازبینی انسانی است
  و شاهدش در `.gitleaksignore` و `SECURITY-REVIEW-QUEUE.md` نوشته شده.
- این‌که اسکنر اجرا می‌شود: آن را `scripts/test_retired_signing_scan.py` و step ۵
  در `secret-scan` می‌سنجند. این گیت **پیش‌شرط** آن‌ها را نگه می‌دارد.
"""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
POLICY = ROOT / ".gitleaksignore"
FINGERPRINT = re.compile(r"^[0-9a-f]{40}:[^:]+:[a-zA-Z0-9_-]+:[1-9][0-9]*$")

# خطوط مؤثرِ بازبینی‌شده تا ۲۰۲۶-۱۱-۳۰. عدد از فایل گرفته شده، و **باید** با هر
# حذف عمدی، به‌همراه دلیل، به‌روز شود. (در دور ۲۵ عدد ۵۰۲ بود چون یک خط ناقص
# هم شمرده می‌شد؛ با اصلاح همان خط، ۵۰۱ خط معتبر ماند.)
REVIEWED_BASELINE = 501


def _entries() -> list[str]:
    return [
        line.strip()
        for line in POLICY.read_text(encoding="utf-8").splitlines()
        if line.strip() and not line.lstrip().startswith("#")
    ]


def test_every_entry_is_an_exact_fingerprint():
    bad = [line for line in _entries() if not FINGERPRINT.fullmatch(line)]
    assert bad == [], (
        "خط ناقص در .gitleaksignore — این خط کل اسکن تاریخچه را می‌شکند "
        f"(نه یک finding را خاموش می‌کند): {bad[:5]}"
    )


def test_no_duplicate_entries():
    entries = _entries()
    duplicates = sorted({line for line in entries if entries.count(line) > 1})
    assert not duplicates, f"خط تکراری در .gitleaksignore: {duplicates[:3]}"


def test_entry_count_is_at_least_the_reviewed_baseline():
    entries = _entries()
    assert len(entries) >= REVIEWED_BASELINE, (
        f"تعداد خطوط از {REVIEWED_BASELINE} به {len(entries)} کم شد — "
        "حذف exception یعنی آن finding دوباره قرمز می‌شود؛ اگر عمدی است دلیلش را ثبت کنید"
    )
