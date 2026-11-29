/**
 * منطق خالصِ فهرست دروازه‌ها — GATE (دور ۱۰).
 *
 * جدا از تست است تا بتوان **سنتتیک** آزمودنش: همان کاری که داور دستی کرد
 * (ساخت `zzNewGate.test.tsx` و دیدن سبزماندن گیت) این‌جا به یک تابع تبدیل شده
 * تا رگرسیونِ خودِ گیت هم تست داشته باشد.
 *
 * قاعدهٔ نام‌گذاری: هر دروازهٔ Studio در `tests/` نامش به `Gate.test.ts(x)`
 * ختم می‌شود. کشف **پویا** است؛ هیچ فهرست دستی‌ای در تست وجود ندارد.
 */
import { readdirSync } from "node:fs";

export interface IndexRow {
  id: string;
  gate: string;
  file: string;
  tests: string;
  mutations: string;
}

const GATE_FILE = /Gate\.test\.tsx?$/;

/** فایل‌های دروازه که در پوشهٔ تست‌ها کشف می‌شوند (مسیر نسبی به ریشهٔ مخزن). */
export function discoverGateFiles(testsDirAbs: string, repoRelativeDir: string): string[] {
  return readdirSync(testsDirAbs)
    .filter((name) => GATE_FILE.test(name))
    .sort()
    .map((name) => `${repoRelativeDir}/${name}`);
}

/** ردیف‌های `| G1 | … |` از سند فهرست. */
export function parseIndex(markdown: string): IndexRow[] {
  const rows: IndexRow[] = [];
  for (const line of markdown.split("\n")) {
    const cells = line.split("|").map((cell) => cell.trim());
    // | G1 | `GATE` | `path` | n | mutations |
    if (cells.length >= 6 && /^G\d+$/.test(cells[1])) {
      rows.push({
        id: cells[1],
        gate: cells[2].replace(/`/g, ""),
        file: cells[3].replace(/`/g, ""),
        tests: cells[4],
        mutations: cells[5] ?? "",
      });
    }
  }
  return rows;
}

/**
 * مشکلات پوشش، **دو طرفه**:
 *   • فایل کشف‌شده‌ای که در فهرست نیست  ⇒ «گیت ثبت‌نشده» (شکافِ P0 دور ۱۰)
 *   • ردیفی که فایلش وجود ندارد          ⇒ «گیت ناموجود»
 *   • ردیف Studio که نامش الگوی Gate را ندارد ⇒ ناهم‌سانی نام‌گذاری
 */
export function coverageProblems(
  discovered: string[],
  rows: IndexRow[],
  exists: (repoRelativePath: string) => boolean,
): string[] {
  const problems: string[] = [];
  const listed = new Set(rows.map((row) => row.file));
  for (const file of discovered) {
    if (!listed.has(file)) problems.push(`گیت کشف‌شده در فهرست نیست: ${file}`);
  }
  for (const row of rows) {
    if (!exists(row.file)) problems.push(`${row.id}: فایل ناموجود ${row.file}`);
    if (row.file.startsWith("mp-app/studio/tests/") && !GATE_FILE.test(row.file)) {
      problems.push(`${row.id}: نام فایل با الگوی *Gate.test.ts(x) نمی‌خواند: ${row.file}`);
    }
  }
  return problems;
}
