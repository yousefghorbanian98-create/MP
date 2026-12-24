# سیستم دیزاین Muscle Paradise — MP Design System

> نسخه: ۱٫۲ (پالت «گرافیت + زمرد + طلا»، WC-001) | منبع حقیقت: `mp-app/shared/design-tokens.json` · قرارداد کامل: `mp-app/studio/DESIGN.md`

## ۱. اصول
1. **تاریک، همیشه** — حالت تاریک پیش‌فرض برند است (#070B0A)
2. **شیشه‌ای اما خوانا** — glassmorphism فقط با حفظ کنتراست WCAG AA
3. **حرکت با معنا** — طبق `mp-app/shared/motion-spec.md`
4. **فارسی RTL اول** — همه چیز ابتدا برای فارسی طراحی می‌شود؛ Vazirmatn

## ۲. توکن‌ها (همگام: design-tokens.json ↔ tailwind.config.js ↔ Flutter theme)

| دسته | توکن‌ها |
|------|---------|
| رنگ | bg `#070B0A` · surface `#0E1412` · overlay `#162019` · primary `#10B981` · accent `#F5C451` · ink `#F2F7F4` · ink-dim `#8B9E96` · danger `#FF6B9D` · warning `#FFC857` · info `#4DE8FF` |
| تایپوگرافی | Vazirmatn — display 32 / title 24 / heading 18 / body 14 / caption 12 |
| فاصله | xs 4 / sm 8 / md 16 / lg 24 / xl 32 |
| شعاع | sm 8 / md 12 / lg 16 / full 999 |
| سایه | glow (زمردی) / glow-gold / glass |

## ۳. کامپوننت‌ها (Studio)
| کامپوننت | کلاس/فایل | قاعده |
|----------|-----------|--------|
| کارت شیشه‌ای | `.glass-card` / `.glass-card-hover` | مرز زمردی ۱۵٪، blur، hover glow |
| دکمه | `.btn-primary` / `.btn-ghost` | active:scale 0.98 — micro-feedback |
| pill وضعیت | `.pill-green/.pill-gold/.pill-red` | وضعیت‌های سه‌گانه |
| skeleton | `.skeleton` | shimmer |
| شمارنده | `AnimatedCounter` | فقط اعداد فارسی (fa-IR) |
| نشانگر nav | `Sidebar` + layoutId | spring حرکت می‌کند |

**قانون:** فقط یک سیستم کنترل — شیم بومی `src/lib/antdShim.tsx` + Tailwind (بدون `antd` یا کتابخانهٔ UI خارجی در باندل)؛ هرگز antd/shadcn/DaisyUI همزمان. بودجهٔ کنترل خام در `tests/uiControlBudget.json` (گیت Q11) فقط کم می‌شود.

## ۴. کنتراست (WCAG AA — محاسبه‌شده، چرخهٔ M06)
| جفت رنگ | نسبت | حد |
|---------|------|-----|
| متن `#F2F7F4` روی `#070B0A` | 18.27:1 | 4.5 ✓ |
| زمرد `#10B981` روی `#070B0A` | 7.80:1 | 3.0 ✓ |
| طلا `#F5C451` روی `#070B0A` | 12.15:1 | 3.0 ✓ |
| متن کمکی `#8B9E96` روی `#070B0A` | 7.00:1 | 4.5 ✓ |
| متن روی دکمهٔ برند: `#070B0A` روی `#10B981` | 7.80:1 | 4.5 ✓ |

اعداد با `python3 scripts/quality/contrast_audit.py` روی همین توکن‌ها سنجیده می‌شوند.

## ۵. همگام‌سازی توکن‌ها (مکانیکی)
تست `mp-app/studio/tests/design-tokens.test.ts` تطابق tailwind.config.js با design-tokens.json را چک می‌کند — هرگونه واگرایی = تست قرمز = چرخه قبول نیست.
