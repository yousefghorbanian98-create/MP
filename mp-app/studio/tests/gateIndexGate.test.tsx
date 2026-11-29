/**
 * GATE_INDEX_COMPLETE — G11 (دور ۹) + بازنویسی P0 دور ۱۰.
 *
 * # شکافی که داور پیدا کرد (دور ۹)
 *
 * نسخهٔ اول یک فهرست دستی داشت: `EXPECTED_GATE_TEST_FILES = [...۱۱ مسیر...]`.
 * پس فقط می‌سنجید «این ۱۱ نام در جدول هستند»، نه «هر گیت موجود در مخزن در جدول
 * ثبت شده». اثبات داور: ساخت `zzNewGate.test.tsx` ⇒ گیت **سبز** ماند.
 *
 * # قفل تازه (دو طرفه، پویا)
 *
 *   ۱. کشف: هر `tests/*Gate.test.ts(x)` باید در `GATES-INDEX.md` باشد.
 *   ۲. هر ردیف فهرست باید فایل موجود و ≥۲ تست داشته باشد.
 *   ۳. هر ردیف Studio باید نامش الگوی `*Gate.test.ts(x)` را رعایت کند (یکدستی).
 *   ۴. پوشش نباید بی‌صدا کوچک شود: تعداد فایل‌های کشف‌شده ≥ ۱۰.
 *   ۵. رگرسیون خودِ گیت: با ورودی سنتتیک (`zzNewGate.test.tsx`) باید قرمز شود.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { coverageProblems, discoverGateFiles, parseIndex } from "./helpers/gateIndex";

const ROOT = join(process.cwd(), "..", "..");
const TESTS_DIR = join(process.cwd(), "tests");
const INDEX = join(ROOT, "docs", "MuscleParadise", "GATES-INDEX.md");
const BACKEND_GATE = "mp-app/backend/tests/integration/test_staff_ownership_gate.py";

const discovered = discoverGateFiles(TESTS_DIR, "mp-app/studio/tests");
const rows = parseIndex(readFileSync(INDEX, "utf8"));
const exists = (path: string) => existsSync(join(ROOT, path));

function testCount(file: string): number {
  const source = readFileSync(join(ROOT, file), "utf8");
  // TS: `it(` — Python: `def test_`.
  return file.endsWith(".py")
    ? (source.match(/^def test_/gm) ?? []).length
    : (source.match(/\bit\(/g) ?? []).length;
}

describe("GATE_INDEX_COMPLETE", () => {
  it("هر گیت کشف‌شده در فهرست است و هر ردیف فایل موجود دارد (دو طرفه)", () => {
    expect(coverageProblems(discovered, rows, exists)).toEqual([]);
  });

  it("پوشش کوچک نمی‌شود: حداقل ۱۰ فایل گیت و ۱۱ ردیف، بدون شناسهٔ تکراری", () => {
    expect(discovered.length).toBeGreaterThanOrEqual(10);
    expect(rows.length).toBeGreaterThanOrEqual(11);
    const ids = rows.map((row) => row.id);
    expect(new Set(ids).size).toBe(ids.length);
    // گیت بک‌اند (pytest) در پوشهٔ Studio نیست ولی باید ثبت و موجود باشد.
    expect(rows.map((row) => row.file)).toContain(BACKEND_GATE);
    expect(exists(BACKEND_GATE)).toBe(true);
  });

  it("هر ردیف ≥۲ تست واقعی و ستون جهش غیرخالی دارد", () => {
    const thin: string[] = [];
    const mutationless: string[] = [];
    for (const row of rows) {
      if (testCount(row.file) < 2) thin.push(`${row.id}: ${row.file}`);
      if (!row.mutations) mutationless.push(row.id);
    }
    expect(thin).toEqual([]);
    expect(mutationless).toEqual([]);
  });

  it("رگرسیون خودِ گیت: فایل تازهٔ ثبت‌نشده باید قرمز شود", () => {
    // همان آزمایش دستیِ داور، خودکار و بدون نوشتن فایل روی دیسک.
    const synthetic = [...discovered, "mp-app/studio/tests/zzNewGate.test.tsx"];
    const problems = coverageProblems(synthetic, rows, exists);
    expect(problems.some((p) => p.includes("zzNewGate.test.tsx"))).toBe(true);
    // و کشف واقعی نباید همچین فایلی ببیند.
    expect(discovered.some((file) => file.includes("zzNewGate"))).toBe(false);
    expect(readdirSync(TESTS_DIR).some((name) => name.startsWith("zzNewGate"))).toBe(false);
  });
});
