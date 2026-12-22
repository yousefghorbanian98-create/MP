import { existsSync, readFileSync, readdirSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * G57 `BUNDLE_BUDGET_RATCHET` — F10-11.
 *
 * بودجهٔ حجم باندل پیش از این فقط در ممیزی کامل audit دیده می‌شد و ردیف‌هایش
 * هم کهنه بودند (`vendor-antd` دیگر ساخته نمی‌شود، `index` از ۹۰ به ~۳۲ رسیده).
 * این گیت سه چیز را قفل می‌کند:
 *   ۱. هر خانوادهٔ چانک که `vite.config.ts` می‌سازد بودجه دارد و هیچ ردیف کهنه‌ای
 *      (vendor حذف‌شده) در فایل بودجه نیست.
 *   ۲. الگوها بیش از حد گشاد نیستند (نه `dist/assets/*.js`) و فشرده‌سازی gzip است.
 *   ۳. اسکریپت `scripts/quality/bundle_budget.py` وجود دارد و در هر دو مسیر
 *      CI بعد از build اجرا می‌شود؛ و اگر `dist` ساخته شده باشد، اندازهٔ واقعی
 *      همین حالا هم از سقف‌ها بیشتر نیست.
 */

const STUDIO = resolve(__dirname, "..");
const REPO = resolve(STUDIO, "..", "..");
const BUDGET = join(REPO, "tools", "audit", "bundlewatch.config.json");
const SCRIPT = join(REPO, "scripts", "quality", "bundle_budget.py");
const VITE_CONFIG = join(STUDIO, "vite.config.ts");
const CI = join(REPO, ".github", "workflows", "ci.yml");
const PERF = join(REPO, ".github", "workflows", "perf-budget.yml");

interface BudgetFile {
  defaultCompression: string;
  files: { path: string; maxSize: string }[];
}

function budget(): BudgetFile {
  return JSON.parse(readFileSync(BUDGET, "utf8")) as BudgetFile;
}

function sizeKb(text: string): number {
  const match = /^\s*([0-9]+(?:\.[0-9]+)?)\s*(kb|b)\s*$/i.exec(text);
  if (!match) return NaN;
  const value = Number(match[1]);
  return match[2].toLowerCase() === "b" ? value / 1024 : value;
}

function viteChunkFamilies(): string[] {
  const source = readFileSync(VITE_CONFIG, "utf8");
  return [...source.matchAll(/return\s+"(vendor-[a-z-]+)"/g)].map((match) => match[1]);
}

describe("G57 · بودجهٔ حجم باندل ratchet است", () => {
  it("هر خانوادهٔ چانک vite بودجه دارد و ردیف کهنه در بودجه نیست", () => {
    const config = budget();
    const patterns = config.files.map((file) => file.path);
    const families = viteChunkFamilies();
    expect(families.length).toBeGreaterThanOrEqual(4);
    const missing = families.filter((family) => !patterns.includes(`dist/assets/${family}-*.js`));
    expect(missing, "خانوادهٔ چانک بدون بودجه").toEqual([]);

    // vendor-* که vite نمی‌سازد = ردیف کهنه؛ مثال واقعی: vendor-antd حذف شد.
    const stale = patterns.filter((pattern) => {
      const match = /^dist\/assets\/(vendor-[a-z-]+)-\*\.js$/.exec(pattern);
      return match !== null && !families.includes(match[1]);
    });
    expect(stale, "ردیف vendor که vite نمی‌سازد").toEqual([]);
    expect(patterns).toContain("dist/assets/index-*.js");
    expect(patterns).toContain("dist/assets/*.css");
  });

  it("الگوها گشاد نیستند، سقف‌ها عدد مثبت‌اند و فشرده‌سازی gzip است", () => {
    const config = budget();
    expect(config.defaultCompression).toBe("gzip");
    expect(config.files.length).toBeGreaterThanOrEqual(6);
    for (const file of config.files) {
      if (file.path.endsWith(".js")) {
        // الگوی «همهٔ JSها» یعنی یک ردیف به‌جای بودجهٔ هر چانک — ممنوع.
        expect(file.path, `${file.path}: الگوی JS باید نام چانک داشته باشد`).not.toBe("dist/assets/*.js");
        expect(file.path).toMatch(/-[^/]*\.js$/);
      }
      expect(sizeKb(file.maxSize), `${file.path}: سقف نامعتبر`).toBeGreaterThan(0);
    }
  });

  it("اسکریپت بودجه در هر دو مسیر CI بعد از build اجرا می‌شود", () => {
    expect(existsSync(SCRIPT), "scripts/quality/bundle_budget.py نیست").toBe(true);
    const ci = readFileSync(CI, "utf8");
    const perf = readFileSync(PERF, "utf8");
    const run = "python3 scripts/quality/bundle_budget.py";
    expect(ci).toContain(run);
    expect(perf).toContain(run);
    // ترتیب: گام بودجه باید بعد از گام Build بیاید، نه قبل از وجود dist.
    expect(ci.indexOf(run)).toBeGreaterThan(ci.indexOf("npm run build"));
    expect(perf.indexOf(run)).toBeGreaterThan(perf.indexOf("npx vite build"));
  });

  it("اگر dist ساخته شده باشد، اندازهٔ واقعی در سقف‌هاست", () => {
    const assets = join(STUDIO, "dist", "assets");
    if (!existsSync(assets)) return; // تست‌ها در CI پیش از build اجرا می‌شوند؛ گام CI جایش می‌سنجد.
    const config = budget();
    for (const entry of config.files) {
      const pattern = entry.path;
      const regex = new RegExp(
        "^" + pattern.replace(/^dist\/assets\//, "").replace(/[.+?^${}()|[\]\\]/g, "\\$&").replaceAll("*", ".*") + "$",
      );
      const matched = readdirSync(assets).filter((name) => regex.test(name));
      expect(matched.length, `${pattern}: no built file`).toBeGreaterThan(0);
      for (const name of matched) {
        const gzKb = gzipSync(readFileSync(join(assets, name)), { level: 9 }).length / 1000;
        expect(gzKb, `${name}: ${gzKb.toFixed(2)} kB > ${entry.maxSize}`).toBeLessThanOrEqual(sizeKb(entry.maxSize));
      }
    }
  });
});
