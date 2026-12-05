# PACK-DIFF — مقایسهٔ بستهٔ v1 و v2 (MP-HANDOFF.zip)

> تولید‌شده در ۲۰۲۶-۱۱-۲۷ با دستورهای زیر؛ هیچ عددی دستی تایپ نشده است.

```bash
git clone --depth 1 --filter=blob:none --sparse -b handoff-v1 https://github.com/yousefghorbanian98-create/Chat2DB.git /tmp/hv1
git -C /tmp/hv1 sparse-checkout set docs && unzip -q /tmp/hv1/docs/MP-HANDOFF.zip -d /tmp/z1
# برای v2: شاخهٔ arena/c1fb460b-chat2db، همان مسیر docs/MP-HANDOFF.zip → /tmp/z2
```

## ۱) هویت دو زیپ

| شاخه | حجم زیپ | تعداد فایل | sha256 (۱۶ رقم اول) | مسیر ریشه در زیپ |
|---|---|---|---|---|
| `handoff-v1` | 1032163 B | 54 | `1d97ace8eb84f5c9` | mp-inv-redo |
| `arena/c1fb460b-chat2db` | 55977 B | 19 | `cd125fdcfafb5e46` | HANDOFF |

## ۲) فایل‌های فقط-در-v1 (در v2 نیست)

| فایل (نسبت به ریشهٔ بستهٔ v1) | بایت |
|---|---|
| `04-REVIEW-SYSTEM/run-sloplint.sh` | 2612 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/AX-1/EVIDENCE.md` | 4311 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/CRASH-2/EVIDENCE.md` | 3603 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/DB-1/EVIDENCE.md` | 3016 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/DB-2/EVIDENCE.md` | 4773 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/DB-2/decisions-page.png` | 639435 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/DB-3/EVIDENCE.md` | 3473 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/DB-4/EVIDENCE.md` | 3656 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/DB-4/landing.png` | 255211 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/F1-1/EVIDENCE.md` | 2877 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/L6-1/EVIDENCE.md` | 3684 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/LN-1/EVIDENCE.md` | 5596 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/MB-1/EVIDENCE.md` | 2782 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/METER-1/EVIDENCE.md` | 4465 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/SK-1/DESIGN.md` | 11549 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/SK-1/EVIDENCE.md` | 4862 |
| `06-EVIDENCE-TEMPLATES/evidence/2026-12-02/VC-1/EVIDENCE.md` | 2439 |
| `08-SESSION-2026-12-02/BOARDUI-EVALUATION.md` | 12085 |
| `08-SESSION-2026-12-02/FRONTEND-REWRITE-PLAN.md` | 21974 |
| `08-SESSION-2026-12-02/HALLMARK-EVALUATION.md` | 10620 |
| `08-SESSION-2026-12-02/REAL-PROBLEM-FOUND.md` | 14220 |
| `08-SESSION-2026-12-02/SESSION-2-FINDINGS.md` | 5493 |
| `08-SESSION-2026-12-02/SESSION-ACHIEVEMENTS.md` | 11834 |
| `08-SESSION-2026-12-02/THREE-LINKS-EVALUATION.md` | 11924 |
| `08-SESSION-2026-12-02/code/App.tsx` | 11973 |
| `08-SESSION-2026-12-02/code/components/AttendanceChart.tsx` | 3091 |
| `08-SESSION-2026-12-02/code/components/ErrorBoundary.tsx` | 5624 |
| `08-SESSION-2026-12-02/code/components/ScheduleTimeline.tsx` | 4629 |
| `08-SESSION-2026-12-02/code/components/Sidebar.tsx` | 7768 |
| `08-SESSION-2026-12-02/code/components/VolumePanel.tsx` | 7181 |
| `08-SESSION-2026-12-02/code/pages/Dashboard.tsx` | 5407 |
| `08-SESSION-2026-12-02/code/tests/axe-app.test.tsx` | 4821 |
| `08-SESSION-2026-12-02/code/tests/axe-gate.test.tsx` | 1568 |
| `08-SESSION-2026-12-02/code/tests/errorBoundary.test.tsx` | 3479 |
| `08-SESSION-2026-12-02/code/tests/volumeMeterA11y.test.tsx` | 4090 |

## ۳) فایل‌های فقط-در-v2

| فایل | بایت |
|---|---|

## ۴) فایل‌های مشترک با حجم متفاوت (v2 کوچک‌تر ⇒ محتوا حذف شده)

| فایل | v1 بایت | v2 بایت | اختلاف |
|---|---|---|---|
| `00-START-HERE/INDEX.txt` | 6015 | 4334 | +1681 |
| `00-START-HERE/PROMPT.txt` | 12020 | 11077 | +943 |
| `00-START-HERE/START.md` | 7337 | 5574 | +1763 |
| `02-STATE/BUILD-STATE.md` | 12085 | 6189 | +5896 |
| `03-MICRO-LOOP/LOOP.md` | 7781 | 7061 | +720 |
| `04-REVIEW-SYSTEM/GATES-REFERENCE.md` | 14308 | 10141 | +4167 |
| `05-RESOURCES/PROJECTS.md` | 7636 | 6590 | +1046 |
| `05-RESOURCES/SOURCES.md` | 9598 | 8115 | +1483 |
| `06-EVIDENCE-TEMPLATES/STATE-CARD.md` | 3568 | 3281 | +287 |
| `07-APPENDIX/TRAPS.md` | 11087 | 8918 | +2169 |
| `README.md` | 4818 | 3168 | +1650 |

## ۵) شمارش گیتِ اعلام‌شده در برابر گیتِ فهرست‌شده

| v1 | ادعای تیتر: `۱۸ گیت` | عناوین `### L`: 21 |
| v2 | ادعای تیتر: `۱۸ گیت` | عناوین `### L`: 18 |
