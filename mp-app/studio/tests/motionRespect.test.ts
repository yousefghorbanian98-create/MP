import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { buildPreset, DURATION, EASE } from "../src/lib/motion";

/**
 * حرکت — «کاهش حرکت» باید در کد قابل‌اثبات باشد، نه در حرف.
 *
 * سه چیز قفل می‌شود:
 *   ۱. هیچ فایلی در `src` مستقیم از framer-motion استفاده نمی‌کند مگر از پریست
 *      عبور کرده باشد (`useMotionPreset`/`motionPreset`). فایل تازه‌ای که
 *      مستقیم `transition={{ duration: 0.4 }}` بگذارد، این تست را قرمز می‌کند.
 *   ۲. `buildPreset(true)` هیچ transform ندارد و stagger را صفر می‌کند.
 *   ۳. مدت‌ها از یک منبع می‌آیند (DURATION) و منحنی یکتاست (EASE).
 *
 * منبع قاعده: `mp-app/shared/motion-spec.md` + گیت L3-4 بستهٔ handoff
 * (`prefers-reduced-motion`). استثنا: `src/visual-concepts/` نمونهٔ طراحی
 * است، نه محصول، و از اسکن بیرون است.
 */

const ROOT = resolve(__dirname, "..");
const SRC = join(ROOT, "src");
const SKIP = new Set(["visual-concepts"]);

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (!SKIP.has(entry)) walk(full, out);
    } else if (/\.tsx?$/.test(entry)) {
      out.push(full);
    }
  }
  return out;
}

const IMPORTS_MOTION = /from\s+"framer-motion"/;

describe("حرکت — پریست و کاهش حرکت", () => {
  it("هر مصرف‌کنندهٔ framer-motion از پریست عبور می‌کند", () => {
    const bare = walk(SRC)
      .map((file) => ({ rel: relative(ROOT, file).split("\\").join("/"), text: readFileSync(file, "utf8") }))
      .filter((file) => IMPORTS_MOTION.test(file.text))
      .filter((file) => !/useMotionPreset|motionPreset/.test(file.text))
      .map((file) => file.rel);

    expect(bare).toEqual([]);
  });

  it("buildPreset(true) هیچ transform و هیچ stagger ندارد", () => {
    const reduced = buildPreset(true);
    expect(reduced.reduced).toBe(true);
    for (const entry of [reduced.rise, reduced.fade, reduced.slide]) {
      const animate = entry.animate as Record<string, unknown>;
      expect(animate.y).toBeUndefined();
      expect(animate.x).toBeUndefined();
      expect(animate.scale).toBeUndefined();
    }
    expect(reduced.press).toEqual({});
    expect(reduced.hover).toEqual({});
    expect(reduced.stagger(5)).toBe(0);
  });

  it("buildPreset(false) همان حرکتِ امضاست و stagger سقف دارد", () => {
    const full = buildPreset(false);
    expect(full.reduced).toBe(false);
    expect(full.rise.animate).toEqual({ opacity: 1, y: 0 });
    expect(full.rise.transition).toMatchObject({ duration: DURATION.enter, ease: EASE });
    expect(full.stagger(0)).toBe(0);
    expect(full.stagger(100)).toBeLessThanOrEqual(full.stagger(1000));
    expect(full.stagger(1000)).toBe(full.stagger(100));
  });

  it("مدت‌ها و منحنی از یک منبع می‌آیند و در بازهٔ معقول‌اند", () => {
    for (const value of Object.values(DURATION)) {
      expect(value).toBeGreaterThan(0);
      expect(value).toBeLessThanOrEqual(0.6);
    }
    expect(EASE).toHaveLength(4);
  });
});
