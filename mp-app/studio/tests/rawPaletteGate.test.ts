import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * G54 `RAW_PALETTE_RATCHET` — رنگ خامِ Tailwind فقط کم می‌شود، زیاد نمی‌شود.
 *
 * # چرا (دور ۲۶، تصمیم D-6)
 *
 * وقتی پالت از سبز به بنفش عوض شد، «همه‌چیز» عوض نشد: بنر به‌روزرسانی هنوز
 * `emerald-500/30` و `gray-900/90` داشت. این کلاس‌ها به فایل توکن وصل نیستند،
 * پس هیچ تستی هم آن‌ها را نمی‌بیند و رنگ برند بی‌صدا دو‌تکه می‌شود.
 *
 * # چرا ratchet و نه صفر
 *
 * ۱۲۲ مورد در ۲۸ فایل بود؛ تبدیل یک‌شبه‌شان یعنی دست‌زدن به معنا (سبز در جایی
 * «موفقیت» است، در جایی «امتیاز خوب»). قاعدهٔ این گیت همان قاعدهٔ دروازهٔ a11y
 * است: سقف پایین می‌آید، هیچ‌وقت بالا نمی‌رود. فایلی که کمتر می‌کند، سقفش را
 * پایین می‌آورد؛ فایلی که اضافه می‌کند، همین‌جا قرمز می‌شود.
 *
 * T-27 (Wave 4.0): خانوادهٔ `emerald-*` (۳۹ مورد) با توکن معنایی `success-*`
 * جایگزین شد، پس سقف ۱۲۲ → ۸۳ آمد.
 *
 * # چه چیزی را نمی‌سنجد
 *
 * این‌که رنگ خامِ باقی‌مانده «درست» است یا نه — آن با چشم و با
 * `scripts/quality/contrast_audit.py` سنجیده می‌شود.
 */

const STUDIO = resolve(__dirname, "..");
const SRC = join(STUDIO, "src");

/**
 * سقف فعلی — ۸ کلاس رنگ خام Tailwind برای موارد مشروع (مثل نمودارهای
 * چند-سری، برچسب‌های رنگ‌کد‌دار دامنه‌ای، گرادیان‌های تزئینی).
 *
 * # معیارهای استثنا (Exception Criteria)
 *
 * کلاس‌های رنگ خام Tailwind (bg-red-500 و…) فقط در این موارد مجازند:
 *
 * ۱. **نمایش داده (Data Visualization):** نمودارها با ۳+ سری که هر سری
 *    نیاز به رنگ متمایز دارد و توکن‌های معنایی (success/warning/danger/info)
 *    کافی نیستند.
 * ۲. **برچسب‌های رنگ‌کد‌دار دامنه‌ای:** رنگ نشان‌دهندهٔ مفهوم دامنه‌ای
 *    (مثل گروه عضلانی، ناحیهٔ بدن) که معنای وضعیتی (خوب/بد) ندارد.
 * ۳. **گرادیان‌های تزئینی:** گرادیان‌های برند/پس‌زمینه که از توکن‌ها
 *    قابل بیان نیستند.
 *
 * در این موارد مجاز نیستند:
 *
 * - وضعیت‌ها (success/warning/danger/info) — از توکن‌های معنایی استفاده کن.
 * - هشدارها، بنرها، بج‌ها — از توکن‌های معنایی استفاده کن.
 * - هر جایی که رنگ معنای "خوب/بد/احتیاط" دارد.
 *
 * # ratchet
 *
 * هر کاهشی باید همین عدد را پایین بیاورد (و در PR توضیح داده شود).
 * بالا بردن سقف فقط با تصمیم مالک و مستندسازی مجاز است.
 */
const PINNED_TOTAL = 8;

const PALETTE =
  /\b(?:bg|text|border|from|to|via|ring|shadow|divide|placeholder|fill|stroke)-(emerald|green|indigo|violet|purple|pink|rose|amber|orange|sky|cyan|blue|slate|gray|zinc|neutral|stone|red|yellow|lime|teal|fuchsia)-[0-9]{2,3}\b/g;

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      out.push(...walk(full));
      continue;
    }
    if (/\.(tsx?|css)$/.test(entry)) out.push(full);
  }
  return out;
}

function count(source: string): number {
  PALETTE.lastIndex = 0;
  return source.match(PALETTE)?.length ?? 0;
}

describe("raw palette ratchet", () => {
  const files = walk(SRC);
  const offenders = files
    .map((file) => ({ file: file.slice(STUDIO.length + 1), count: count(readFileSync(file, "utf-8")) }))
    .filter((entry) => entry.count > 0)
    .sort((a, b) => b.count - a.count);

  it("تعداد کلاس‌های رنگ خام از سقف پایین‌تر نرفته باشد (بالا نرفتن ممنوع)", () => {
    const total = offenders.reduce((sum, entry) => sum + entry.count, 0);
    const top = offenders
      .slice(0, 5)
      .map((entry) => `${entry.count}× ${entry.file}`)
      .join("\n");
    expect(
      total,
      `رنگ خام Tailwind زیاد شد (${total} > ${PINNED_TOTAL}). از توکن‌های bg/primary/ink/success استفاده کن.\nبیشترین فایل‌ها:\n${top}`,
    ).toBeLessThanOrEqual(PINNED_TOTAL);
  });

  it("بنر به‌روزرسانی (اولین مهاجرت) کاملاً روی توکن است", () => {
    const banner = readFileSync(join(SRC, "components", "UpdateBanner.tsx"), "utf-8");
    expect(count(banner)).toBe(0);
    expect(banner).toContain("border-primary/30");
  });
});
