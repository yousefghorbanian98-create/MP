# LEDGER-AUDIT — آیا جدول وضعیت دو بسته با خودش می‌خواند؟

> تولید‌شده با پارس مستقیم جدول `02-STATE/BUILD-STATE.md` در هر دو زیپ. هیچ عددی دستی وارد نشده.

## ۱) شمارش وضعیت‌ها در برابر «شمارشِ» اعلام‌شده

| بسته | ردیف‌های جدول | اعلام‌شده در بخش «شمارش» | تطابق |
|---|---|---|---|
| v1 | 67 | DONE 12 · UNVERIFIED 14 · PARTIAL 1 · TODO 30 · BACKLOG 3 · BLOCKED 5 · UNKNOWN 1 · جمع 66 | ❌ |
| | واقعی: TODO=31 · 📄 UNVERIFIED=14 · ✅ DONE=12 · ⏸ BACKLOG=3 · 🔴 BLOCKED=2 · 🔴 OPEN=2 · 🟡 ۳/۷۰=1 · 🔴 OWNER=1 · ❓ **UNKNOWN**=1 | | |
| v2 | 36 | DONE 8 · PARTIAL 0 · TODO 26 · BLOCKED 1 · UNKNOWN 0 · جمع 36 | ❌ |
| | واقعی: TODO=28 · ✅ DONE=7 · 🔴 BLOCKED=1 | | |

## ۲) ردیف‌های تکراری (یک ID، دو ردیف)

- **v1**: {'L6-2': ['37', '38']}
- **v2**: هیچ

## ۳) وضعیت‌هایی که بین v1 و v2 «ارتقا» یافتند، بدون شاهد تازه

| ID | v1 | v2 | شاهد در v1 | شاهد در v2 | شاهد تغییر کرد؟ |
|---|---|---|---|---|---|
| `P5` | 📄 UNVERIFIED | ✅ DONE | «نصب نکن» مستند شد | «نصب نکن» مستند شد | خیر (همان متن) |
| `P7-1` | 📄 UNVERIFIED | ✅ DONE | `dembrandt` اجرا شد، ۴ خروجی | `dembrandt` اجرا شد، ۴ خروجی | خیر (همان متن) |
| `P7-2` | 📄 UNVERIFIED | ✅ DONE | `curl :5189/tokens.html` → 200 | `curl :5189/tokens.html` → 200 | خیر (همان متن) |
| `P7-3` | 📄 UNVERIFIED | ✅ DONE | dembrandt روی tokens.html → ۳ رنگ | dembrandt روی tokens.html → ۳ رنگ | خیر (همان متن) |
| `P7-5` | 📄 UNVERIFIED | ✅ DONE | `NOTES.md` ۲۸۲ خط | `NOTES.md` ۲۸۲ خط | خیر (همان متن) |
| `P8-1` | 📄 UNVERIFIED | ✅ DONE | `showcase.html` · صفر خطا | `showcase.html` · صفر خطا | خیر (همان متن) |
| `P8-2` | 📄 UNVERIFIED | ✅ DONE | ۵ باگ مستند در `BUILD-LOG.md` | ۵ باگ مستند در `BUILD-LOG.md` | خیر (همان متن) |

## ۴) ارجاع به ابزارهایی که در بسته نیستند

**v1**
- `02-STATE/BUILD-STATE.md` → `docs/mp-inv-redo/MERGE-SCRIPT.sh`
- `02-STATE/BUILD-STATE.md` → `script/todo-status.sh`

**v2**
- `02-STATE/BUILD-STATE.md` → `script/todo-status.sh`

## ۵) ادعاهای «HEAD / merge» در برابر واقعیت مخزن MP

- **v1**: **آخرین به‌روزرسانی:** ۲۰۲۶-۱۲-۰۲ · **HEAD MP:** `b8f3785` (merge دو تبار) · **HEAD Chat2DB:** `32b8c4f` · **BRANCH MP:** `arena/3c08bfbd-mp`
- **v2**: **آخرین به‌روزرسانی:** ۲۰۲۶-۱۲-۰۲ · **HEAD:** `8875164` · **BRANCH:** `arena/c1fb460b-chat2db`

```bash
# MK: آیا این commit‌ها در مخزن MP وجود دارند؟
cd /home/user/MP && for c in b8f3785 557937f 0d0b62b 8875164 32b8c4f; do printf "%-10s " $c; git cat-file -t $c 2>/dev/null || echo absent; done
```
