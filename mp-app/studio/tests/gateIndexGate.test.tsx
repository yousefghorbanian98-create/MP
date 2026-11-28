/**
 * GATE_INDEX_COMPLETE — G13 (دور ۹/۹، بستن استیج).
 *
 * کلاس خطا: دروازهٔ برداری در سکوت حذف/خالی شود. فهرست `docs/MuscleParadise/GATES-INDEX.md`
 * مرجع است؛ این گیت هر ردیف را به فایل واقعی و شمار تست واقعی وصل می‌کند.
 *
 * قفل‌ها:
 *   ۱. هر فایل فهرست‌شده موجود است و ≥۲ تست (`it(`) دارد.
 *   ۲. فهرست کامل است: ۱۱ گیت و همهٔ فایل‌های جهش‌دار در جدول هستند.
 *   ۳. فهرست تکراری/مسیر ناموجود ندارد.
 *   ۴. فایل‌های جهش (evidence) برای هر گیت نام‌برده شده‌اند.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = join(process.cwd(), "..", "..");
const INDEX = join(ROOT, "docs", "MuscleParadise", "GATES-INDEX.md");

interface Row {
  id: string;
  gate: string;
  file: string;
}

function parseIndex(): Row[] {
  const text = readFileSync(INDEX, "utf8");
  const rows: Row[] = [];
  for (const line of text.split("\n")) {
    const cells = line.split("|").map((c) => c.trim());
    // | G1 | `GATE` | `path` | n | mutations |
    if (cells.length >= 6 && /^G\d+$/.test(cells[1])) {
      rows.push({ id: cells[1], gate: cells[2].replace(/`/g, ""), file: cells[3].replace(/`/g, "") });
    }
  }
  return rows;
}

/** فایل‌های تست گیت که باید در فهرست باشند (ratchet صریح، نه کشف پویا). */
const EXPECTED_GATE_TEST_FILES = [
  "mp-app/backend/tests/integration/test_staff_ownership_gate.py",
  "mp-app/studio/tests/staffRouteMap.test.ts",
  "mp-app/studio/tests/uiLibrary.test.ts",
  "mp-app/studio/tests/memberChat.test.tsx",
  "mp-app/studio/tests/paymentNoApproveGate.test.ts",
  "mp-app/studio/tests/staffClasses.test.tsx",
  "mp-app/studio/tests/receiptReviewGate.test.tsx",
  "mp-app/studio/tests/programReviewGate.test.tsx",
  "mp-app/studio/tests/moneySourceGate.test.tsx",
  "mp-app/studio/tests/a11yKeyboardGate.test.tsx",
  "mp-app/studio/tests/gateIndexGate.test.tsx",
];

describe("GATE_INDEX_COMPLETE", () => {
  const rows = parseIndex();

  it("هر ردیف فهرست به فایل موجود و ≥۲ تست اشاره می‌کند", () => {
    const problems: string[] = [];
    for (const row of rows) {
      const abs = join(ROOT, row.file);
      if (!existsSync(abs)) {
        problems.push(`${row.id}: فایل ناموجود ${row.file}`);
        continue;
      }
      const source = readFileSync(abs, "utf8");
      // TS: `it(` — Python: `def test_`.
      const tests = row.file.endsWith(".py")
        ? (source.match(/^def test_/gm) ?? []).length
        : (source.match(/\bit\(/g) ?? []).length;
      if (tests < 2) problems.push(`${row.id}: فقط ${tests} تست در ${row.file}`);
    }
    expect(problems).toEqual([]);
  });

  it("فهرست کامل است و ردیف تکراری ندارد", () => {
    expect(rows.length).toBeGreaterThanOrEqual(11);
    const ids = rows.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    const files = rows.map((r) => r.file);
    for (const expected of EXPECTED_GATE_TEST_FILES) {
      expect(files).toContain(expected);
    }
  });

  it("هر گیت ستون جهش دارد (اثبات قرمز) و ستون خالی نیست", () => {
    const text = readFileSync(INDEX, "utf8");
    const mutationRows = text.split("\n").filter((l) => /^\|\s*G\d+\s*\|/.test(l));
    expect(mutationRows.length).toBeGreaterThanOrEqual(11);
    for (const line of mutationRows) {
      const cells = line.split("|").map((c) => c.trim());
      const mutations = cells[5] ?? "";
      expect(mutations.length).toBeGreaterThan(0);
    }
  });
});
