# سیستم دیزاین Muscle Paradise — MP Design System

> نسخه: ۱٫۳ (پالت «Vantage: آبی-سیاه + لیمویی») | منبع حقیقت: `mp-app/shared/design-tokens.json` · قرارداد کامل: `mp-app/studio/DESIGN.md`

## ۱. اصول
1. **تاریک، همیشه** — حالت تاریک پیش‌فرض برند است (#04090C)
2. **شیشه‌ای اما خوانا** — glassmorphism فقط با حفظ کنتراست WCAG AA
3. **حرکت با معنا** — طبق `mp-app/shared/motion-spec.md`
4. **فارسی RTL اول** — همه چیز ابتدا برای فارسی طراحی می‌شود؛ Vazirmatn

## ۲. توکن‌ها (همگام: design-tokens.json ↔ tailwind.config.js ↔ Flutter theme)

| دسته | توکن‌ها |
|------|---------|
| رنگ | bg `#04090C` · surface `#091015` · overlay `#1D252B` · primary `#BCF053` · accent `#CCFC76` · ink `#EBEFF2` · ink-dim `#89949A` · danger `#FF6C8B` · warning `#F1C955` · info `#64E0FF` |
| تایپوگرافی | Vazirmatn — display 32 / title 24 / heading 18 / body 14 / caption 12 |
| فاصله | xs 4 / sm 8 / md 16 / lg 24 / xl 32 |
| شعاع | sm 4 / md 6 / lg 8 / full 999 |
| سایه | glow (لیمویی) / glow-accent / glass |

## ۳. کامپوننت‌ها (Studio)
| کامپوننت | کلاس/فایل | قاعده |
|----------|-----------|--------|
| کارت شیشه‌ای | `.glass-card` / `.glass-card-hover` | مرز لیمویی ۱۵٪، blur، hover glow |
| دکمه | `.btn-primary` / `.btn-ghost` | active:scale 0.98 — micro-feedback |
| pill وضعیت | `.pill-green/.pill-gold/.pill-red` | وضعیت‌های سه‌گانه |
| skeleton | `.skeleton` | shimmer |
| شمارنده | `AnimatedCounter` | فقط اعداد فارسی (fa-IR) |
| نشانگر nav | `Sidebar` + layoutId | spring حرکت می‌کند |

**قانون:** فقط یک سیستم کنترل — شیم بومی `src/lib/antdShim.tsx` + Tailwind (بدون `antd` یا کتابخانهٔ UI خارجی در باندل)؛ هرگز antd/shadcn/DaisyUI همزمان. بودجهٔ کنترل خام در `tests/uiControlBudget.json` (گیت Q11) فقط کم می‌شود.

## ۴. کنتراست (WCAG AA — محاسبه‌شده، چرخهٔ M06)
| جفت رنگ | نسبت | حد |
|---------|------|-----|
| متن `#EBEFF2` روی `#04090C` | 17.30:1 | 4.5 ✓ |
| لیمویی `#BCF053` روی `#04090C` | 14.98:1 | 3.0 ✓ |
| تأکید `#CCFC76` روی `#04090C` | 16.19:1 | 3.0 ✓ |
| متن کمکی `#89949A` روی `#04090C` | 6.45:1 | 4.5 ✓ |
| متن روی دکمهٔ برند: `#04090C` روی `#BCF053` | 14.98:1 | 4.5 ✓ |

اعداد با `python3 scripts/quality/contrast_audit.py` روی همین توکن‌ها سنجیده می‌شوند.

## ۵. همگام‌سازی توکن‌ها (مکانیکی)
تست `mp-app/studio/tests/design-tokens.test.ts` تطابق tailwind.config.js با design-tokens.json را چک می‌کند — هرگونه واگرایی = تست قرمز = چرخه قبول نیست.
