import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * رجیستری تابع‌های درخواست — منبع یکتا برای همهٔ پارسرها.
 *
 * # چرا این تست
 *
 * افزودن یک تابع درخواست (`getJsonArray`) در دور ۲۶ سه جا را هم‌زمان شکست، چون
 * هر پارسر فهرست خودش را داشت:
 *
 *   ۱. `tests/apiCoverage.test.ts` دو مسیر را «بدون مصرف‌کننده» دید؛
 *   ۲. `scripts/crosswalk_v2.py` از ۷۳ call-site به ۵۱ افتاد و
 *      `/api/v1/auth/sessions` را از artifact حذف کرد — artifact دروغ گفت و
 *      «سبز» ماند؛
 *   ۳. تولید دوبارهٔ crosswalk همان دروغ را تثبیت می‌کرد.
 *
 * قاعده (R-10): فهرست دستی از منبع جدا می‌افتد. پس یک فایل JSON، و این تست که
 * نمی‌گذارد تابع تازه بی‌ثبت بماند.
 */

const ROOT = resolve(__dirname, "..");
const registryPath = join(ROOT, "..", "shared", "api-request-functions.json");
const registered = new Set<string>(
  (JSON.parse(readFileSync(registryPath, "utf8")) as { functions: string[] }).functions,
);

const API_DIR = join(ROOT, "src", "lib");

function sourceFiles(): string[] {
  return readdirSync(API_DIR)
    .filter((name) => name.endsWith(".ts"))
    .map((name) => join(API_DIR, name));
}

describe("رجیستری تابع‌های درخواست", () => {
  it("هیچ تابعِ مسیرگیرِ بی‌ثبت در لایهٔ transport نیست", () => {
    // تعریف دقیق: تابعی که یکی از پارامترهایش «مسیر» است و بدنه‌اش transport را
    // صدا می‌زند. تابع‌های سطح‌بالا (`fetchUsers`) عمداً ثبت نمی‌شوند: پارسرها
    // مسیر را از آرگومان اولِ همین helperها می‌خوانند، نه از نام endpointها.
    const offenders: string[] = [];
    for (const file of sourceFiles()) {
      const source = readFileSync(file, "utf8");
      for (const match of source.matchAll(/^(?:export\s+)?(?:async\s+)?function\s+([A-Za-z_$][\w$]*)[^(]*\(([^)]*)\)/gms)) {
        const name = match[1];
        const params = match[2];
        if (!/\bpath\s*:\s*string/.test(params)) continue;
        const body = source.slice(match.index ?? 0, (match.index ?? 0) + 4000);
        if (!/\b(sessionFetch|window\.fetch)\s*\(/.test(body)) continue;
        if (!registered.has(name)) offenders.push(`${file.replace(ROOT + "/", "")}:${name}`);
      }
    }
    expect(
      offenders,
      `تابع مسیرگیرِ ثبت‌نشده در mp-app/shared/api-request-functions.json: ${offenders.join(", ")}`,
    ).toEqual([]);
    // و همان‌هایی که واقعاً هستند، باید در رجیستری باشند:
    for (const name of ["getJson", "getJsonArray", "getBlob", "postJson", "sendJson"]) {
      expect(registered.has(name), `${name} باید در رجیستری باشد`).toBe(true);
    }
  });

  it("هر عضو رجیستری واقعاً جایی صدا زده می‌شود (بدون عضو مرده)", () => {
    const corpus = sourceFiles()
      .map((file) => readFileSync(file, "utf8"))
      .join("\n");
    const unused = [...registered].filter((name) => !corpus.includes(`${name}(`) && !corpus.includes(`${name}<`));
    // `fetch`/`request` ممکن است فقط به‌صورت سراسری صدا زده شوند؛ بقیه باید دیده شوند.
    expect(unused.filter((name) => !["fetch", "request"].includes(name))).toEqual([]);
  });

  it("فایل رجیستری معتبر و بدون تکرار است", () => {
    const functions = [...registered];
    expect(functions.length).toBeGreaterThanOrEqual(6);
    expect(new Set(functions).size).toBe(functions.length);
    expect(functions).toContain("getJsonArray");
  });

  it("پارسر crosswalk همان فهرست را می‌خواند (نه فهرست دستی دوم)", () => {
    const script = readFileSync(join(ROOT, "..", "..", "scripts", "crosswalk_v2.py"), "utf8");
    expect(script).toContain("api-request-functions.json");
    expect(script).not.toMatch(/getJson\|postJson\|putJson/);
  });
});
