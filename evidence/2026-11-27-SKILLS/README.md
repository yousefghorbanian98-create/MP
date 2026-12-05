# evidence — ۲۰۲۶-۱۱-۲۷ · مهارت‌های بیرونی و دلتای بستهٔ handoff

این پوشه شاهدِ دو کارِ امروز است: نصب مهارت‌های بیرونی، و تحلیل دلتای دو بستهٔ `MP-HANDOFF.zip`.
همهٔ اعداد این پوشه **از اجرا** آمده‌اند، نه از حافظه.

| فایل | چیست |
|---|---|
| [INVENTORY-OUTPUT.txt](INVENTORY-OUTPUT.txt) | خروجی خام `bash scripts/dev/sandbox/skills_inventory.sh`: SHA/مجوز سه مخزن، شمارش فایل‌های نصب‌شده، پروب وجود فایل‌ها در این شاخه، فقدان وابستگی‌های پیشنهادی بسته |
| [PACK-DIFF.md](PACK-DIFF.md) | مقایسهٔ زیپِ شاخهٔ `handoff-v1` با زیپِ شاخهٔ `arena/c1fb460b-chat2db`: حجم، تعداد فایل، sha256، فایل‌های فقط-در-v1، فایل‌های با حجم متفاوت، شمارش گیت اعلام‌شده در برابر فهرست‌شده |
| [LEDGER-AUDIT.md](LEDGER-AUDIT.md) | پارس مستقیم جدول `02-STATE/BUILD-STATE.md` در هر دو بسته: شمارش وضعیت‌ها در برابر ادعا، ID تکراری، ارتقاهای بدون شاهد، ارجاع به ابزار غایب، ادعاهای HEAD |

## بازتولید

```bash
cd /home/user/MP
bash scripts/dev/sandbox/skills_inventory.sh        # ← INVENTORY-OUTPUT.txt

git clone --depth 1 --filter=blob:none --sparse -b handoff-v1 https://github.com/yousefghorbanian98-create/Chat2DB.git /tmp/hv1
git clone --depth 1 --filter=blob:none --sparse -b arena/c1fb460b-chat2db https://github.com/yousefghorbanian98-create/Chat2DB.git /tmp/c2db
git -C /tmp/hv1 sparse-checkout set docs && git -C /tmp/c2db sparse-checkout set docs
unzip -q -o /tmp/hv1/docs/MP-HANDOFF.zip -d /tmp/z1 && unzip -q -o /tmp/c2db/docs/MP-HANDOFF.zip -d /tmp/z2
# ← PACK-DIFF.md و LEDGER-AUDIT.md از همین دو درخت ساخته شدند
```

## نتیجه در یک نگاه

- مهارت‌ها: ۲ مخزن نصب شد (emilkowalski/skills کامل، ui-ux-pro-max گزینشی)، ۱ مخزن رد شد (Flame-Code-VLM).
- دو زیپ: v1 (۵۴ فایل، ۱٬۰۳۲٬۱۶۳ بایت) **ابرمجموعهٔ** v2 (۱۹ فایل، ۵۵٬۹۷۷ بایت) است؛ هیچ فایلی فقط در v2 نیست.
- دفتر وضعیت بسته با خودش نمی‌خواند: ادعای `TODO 30 / BLOCKED 5 / جمع 66` در برابر واقعیت `TODO 31 / BLOCKED 2 / ۶۷ ردیف`؛ و ۷ آیتم بین v1 و v2 بدون شاهد تازه DONE شده‌اند.
- پنج commit که بسته ادعا می‌کند در MP هست (`b8f3785`, `557937f`, `0d0b62b`, `8875164`, `32b8c4f`) در این مخزن **وجود ندارند**.

تحلیل کامل و TODO: [TODO-HANDOFF-DELTA-2026-11-27.md](../../docs/MuscleParadise/TODO-HANDOFF-DELTA-2026-11-27.md) · بازبینی مخازن: [THIRD-PARTY-SKILLS-REVIEW-2026-11-27.md](../../docs/MuscleParadise/THIRD-PARTY-SKILLS-REVIEW-2026-11-27.md)
