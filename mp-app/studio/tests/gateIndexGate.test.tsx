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
 *   ۱. کشف **دو-ریشه**: هر `studio/tests/*Gate.test.ts(x)` و هر
 *      `backend/tests/integration/test_*_gate.py` باید در `GATES-INDEX.md` باشد.
 *   ۲. هر ردیف فهرست باید فایل موجود و ≥۲ تست داشته باشد.
 *   ۳. هر ردیف Studio باید نامش الگوی `*Gate.test.ts(x)` را رعایت کند (یکدستی).
 *   ۴. پوشش نباید بی‌صدا کوچک شود: ≥۱۰ فایل Studio و ≥۵ فایل Backend.
 *   ۵. رگرسیون خودِ گیت: با ورودی سنتتیک (`zzNewGate.test.tsx`) باید قرمز شود.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  BACKEND_PREFIX,
  STUDIO_PREFIX,
  coverageProblems,
  discoverAllGateFiles,
  discoverGateFiles,
  parseIndex,
  reservedProblems,
} from "./helpers/gateIndex";

const ROOT = join(process.cwd(), "..", "..");
const TESTS_DIR = join(process.cwd(), "tests");
const INDEX = join(ROOT, "docs", "MuscleParadise", "GATES-INDEX.md");
const BACKEND_TESTS_DIR = join(ROOT, "mp-app", "backend", "tests", "integration");
const BACKEND_GATE = "mp-app/backend/tests/integration/test_staff_ownership_gate.py";

// دو ریشه، یک فهرست. ریشهٔ Backend در دور ۱۳ اضافه شد: پیش‌تر چهار گیت pytest
// (G12…) بیرون از کشف بودند و حذفشان گیت را سبز می‌گذاشت.
const studioDiscovered = discoverGateFiles(TESTS_DIR, STUDIO_PREFIX);
const backendDiscovered = discoverGateFiles(
  BACKEND_TESTS_DIR,
  BACKEND_PREFIX,
  /^test_.*_gate\.py$/,
);
const discovered = discoverAllGateFiles({
  studioAbs: TESTS_DIR,
  backendAbs: BACKEND_TESTS_DIR,
});
const rows = parseIndex(readFileSync(INDEX, "utf8"));
const exists = (path: string) => existsSync(join(ROOT, path));

/** ۰۱۲۳… → 0..9 — ستون «تست» در فهرست با ارقام فارسی نوشته می‌شود. */
const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
function toNumber(value: string): number {
  const ascii = [...value.trim()]
    .map((char) => (FA_DIGITS.includes(char) ? String(FA_DIGITS.indexOf(char)) : char))
    .join("");
  return Number(ascii);
}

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

  it("پوشش کوچک نمی‌شود: ≥۱۰ Studio و ≥۵ Backend، بدون شناسهٔ تکراری", () => {
    expect(studioDiscovered.length).toBeGreaterThanOrEqual(10);
    // ۵ گیت pytest: staff-ownership، role-matrix، retention، policy، sensitive-field.
    expect(backendDiscovered.length).toBeGreaterThanOrEqual(5);
    expect(discovered.length).toBe(studioDiscovered.length + backendDiscovered.length);
    expect(rows.length).toBeGreaterThanOrEqual(15);
    const ids = rows.map((row) => row.id);
    expect(new Set(ids).size).toBe(ids.length);
    // گیت بک‌اند (pytest) در پوشهٔ Studio نیست ولی باید ثبت و موجود باشد.
    expect(rows.map((row) => row.file)).toContain(BACKEND_GATE);
    expect(exists(BACKEND_GATE)).toBe(true);
  });

  it("ستون «تست» با شمارش واقعی فایل می‌خواند (کم‌گویی/بیش‌گویی = قرمز)", () => {
    // دور ۲۲: G36 در فهرست ۵ نوشته شده بود و واقعیت ۶ بود؛ هیچ‌چیز قرمز نشد.
    // عددی که «شمارش» را ادعا می‌کند باید از فایل شمرده شود، نه از حافظه.
    const drift: string[] = [];
    for (const row of rows) {
      if (row.reserved) continue;
      const declared = toNumber(row.tests);
      const actual = testCount(row.file);
      const source = readFileSync(join(ROOT, row.file), "utf8");
      const parametrized = /parametrize|it\.each/.test(source);
      if (!Number.isFinite(declared) || declared <= 0) {
        drift.push(`${row.id}: عدد نامعتبر «${row.tests}»`);
        continue;
      }
      if (declared < actual) drift.push(`${row.id}: declared ${declared} < actual ${actual}`);
      if (declared > actual && !parametrized) {
        drift.push(`${row.id}: declared ${declared} > actual ${actual} بدون parametrize`);
      }
    }
    expect(drift).toEqual([]);
  });

  it("هر ردیف ≥۲ تست واقعی و ستون جهش غیرخالی دارد", () => {
    const thin: string[] = [];
    const mutationless: string[] = [];
    for (const row of rows) {
      if (row.reserved) continue; // رزرو تست/جهش ندارد و ادعا نمی‌کند
      if (testCount(row.file) < 2) thin.push(`${row.id}: ${row.file}`);
      if (!row.mutations) mutationless.push(row.id);
    }
    expect(thin).toEqual([]);
    expect(mutationless).toEqual([]);
  });

  it("ردیف RESERVED مستند است، تست ادعا نمی‌کند و پوشش فعال را بزرگ نمی‌کند", () => {
    expect(reservedProblems(discovered, rows)).toEqual([]);
    // پوشش فعال = کشف‌شده‌ها؛ ردیف رزرو نباید آن را جعل کند.
    const active = rows.filter((row) => !row.reserved);
    expect(active.length).toBe(discovered.length);
    // رگرسیون: رزرو بدون دلیل باید قرمز شود.
    const synthetic = [
      ...rows,
      {
        id: "G99",
        gate: "ZZ",
        file: "",
        tests: "—",
        mutations: "—",
        reserved: true,
        reservedReason: "",
      },
    ];
    expect(reservedProblems(discovered, synthetic).some((p) => p.includes("G99"))).toBe(true);
    // و رزروی که فایلش کشف می‌شود = پنهان‌کردن گیت ⇒ قرمز.
    const hidden = [
      ...rows,
      {
        id: "G98",
        gate: "ZZ",
        file: "",
        tests: "—",
        mutations: "—",
        reserved: true,
        reservedReason: "دلیل ساختگی برای آزمون",
      },
    ];
    expect(
      reservedProblems([...discovered, "mp-app/studio/tests/G98Gate.test.tsx"], hidden).some((p) =>
        p.includes("G98"),
      ),
    ).toBe(true);
  });

  it("رگرسیون خودِ گیت: فایل تازهٔ ثبت‌نشده باید قرمز شود (هر دو ریشه)", () => {
    // همان آزمایش دستیِ داور، خودکار و بدون نوشتن فایل روی دیسک.
    const synthetic = [...discovered, "mp-app/studio/tests/zzNewGate.test.tsx"];
    const problems = coverageProblems(synthetic, rows, exists);
    expect(problems.some((p) => p.includes("zzNewGate.test.tsx"))).toBe(true);
    // ریشهٔ دوم هم باید همین‌قدر کور نباشد: گیت pytest تازه و ثبت‌نشده.
    const syntheticBackend = [...discovered, "mp-app/backend/tests/integration/test_zz_new_gate.py"];
    const backendProblems = coverageProblems(syntheticBackend, rows, exists);
    expect(backendProblems.some((p) => p.includes("test_zz_new_gate.py"))).toBe(true);
    // و کشف واقعی نباید همچین فایلی ببیند.
    expect(discovered.some((file) => file.includes("zzNewGate"))).toBe(false);
    expect(readdirSync(TESTS_DIR).some((name) => name.startsWith("zzNewGate"))).toBe(false);
    expect(readdirSync(BACKEND_TESTS_DIR).some((name) => name.includes("zz_new"))).toBe(false);
  });
});
