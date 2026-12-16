import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { buildPreset, DURATION, EASE, MOTION_TIERS, SCAN_LOOP } from "../src/lib/motion";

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

/** ردیف‌های source که در آن‌ها duration عددی غیرصفر یا ease رشته‌ای باشد. */
const MANUAL_DURATION = /\bduration:\s*([0-9]*\.?[0-9]+)/g;
const MANUAL_EASE = /\bease:\s*["']/;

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

  it("رده‌های حرکت T1/T2/T3 منبع یکتای مدت‌اند و در reduced صفر می‌شوند (T-33)", () => {
    expect(Object.keys(MOTION_TIERS)).toEqual(["T1", "T2", "T3"]);
    expect(MOTION_TIERS.T1.duration).toBe(DURATION.press);
    expect(MOTION_TIERS.T2.duration).toBe(DURATION.enter);
    expect(MOTION_TIERS.T3.duration).toBe(DURATION.page);
    expect(MOTION_TIERS.T1.duration).toBeLessThan(MOTION_TIERS.T2.duration);
    expect(MOTION_TIERS.T2.duration).toBeLessThan(MOTION_TIERS.T3.duration);
    for (const tier of Object.values(MOTION_TIERS)) {
      expect(tier.ease).toEqual(EASE);
    }
    expect(buildPreset(true).tier("T3")).toEqual({ duration: 0 });
    expect(buildPreset(false).tier("T2")).toEqual(MOTION_TIERS.T2);
    expect(SCAN_LOOP.duration).toBeGreaterThan(0);
  });

  it("هیچ صفحه/کامپوننتی duration عددی غیرصفر یا ease دستی ندارد (T-33)", () => {
    const offenders: string[] = [];
    for (const file of walk(SRC)) {
      const rel = relative(ROOT, file).split("\\").join("/");
      // motion.ts خودِ منبع است؛ فایل‌های .tsx محصول باید از tier بخوانند.
      if (!rel.endsWith(".tsx") || rel.endsWith("src/lib/motion.ts")) continue;
      const lines = readFileSync(file, "utf8").split("\n");
      lines.forEach((line, index) => {
        MANUAL_DURATION.lastIndex = 0;
        for (const match of line.matchAll(MANUAL_DURATION)) {
          if (Number(match[1]) !== 0) offenders.push(`${rel}:${index + 1} duration=${match[1]}`);
        }
        if (MANUAL_EASE.test(line)) offenders.push(`${rel}:${index + 1} ease literal`);
      });
    }
    expect(offenders).toEqual([]);
  });
});
