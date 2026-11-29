/**
 * منطق خالصِ فهرست دروازه‌ها — GATE (دور ۱۰، دو-ریشه از دور ۱۳).
 *
 * جدا از تست است تا بتوان **سنتتیک** آزمودنش: همان کاری که داور دستی کرد
 * (ساخت `zzNewGate.test.tsx` و دیدن سبزماندن گیت) این‌جا به یک تابع تبدیل شده
 * تا رگرسیونِ خودِ گیت هم تست داشته باشد.
 *
 * قاعدهٔ نام‌گذاری — دو ریشه، دو الگو، صفر استثنا:
 *   • Studio:  `mp-app/studio/tests/*Gate.test.ts(x)`
 *   • Backend: `mp-app/backend/tests/integration/test_*_gate.py`
 * استثنا در این فهرست وجود ندارد؛ فایلی که الگو را رعایت نکند «کشف نمی‌شود» و
 * فایلی که کشف شود ولی در جدول نباشد گیت را قرمز می‌کند. (دور ۱۰ گیت فقط ریشهٔ
 * Studio را می‌دید؛ در دور ۱۳ چهار ردیف backend از قلم افتادند و همین باعث شد
 * قاعدهٔ نام‌گذاری backend یکدست شود: `test_sec09_role_matrix.py` ⇒ `_gate.py`.)
 */
import { readdirSync } from "node:fs";

export interface IndexRow {
  id: string;
  gate: string;
  file: string;
  tests: string;
  mutations: string;
}

/** ریشهٔ Studio — الگوی نام. */
export const STUDIO_GATE_FILE = /Gate\.test\.tsx?$/;
/** ریشهٔ Backend — الگوی نام (pytest). */
export const BACKEND_GATE_FILE = /^test_.*_gate\.py$/;

export const STUDIO_PREFIX = "mp-app/studio/tests";
export const BACKEND_PREFIX = "mp-app/backend/tests/integration";

/** فایل‌های دروازه که در یک پوشه کشف می‌شوند (مسیر نسبی به ریشهٔ مخزن). */
export function discoverGateFiles(
  testsDirAbs: string,
  repoRelativeDir: string,
  pattern: RegExp = STUDIO_GATE_FILE,
): string[] {
  return readdirSync(testsDirAbs)
    .filter((name) => pattern.test(name))
    .sort()
    .map((name) => `${repoRelativeDir}/${name}`);
}

/** کشف در **هر دو ریشه** — تنها راه مجازِ ساخت فهرست کشف‌شده در گیت. */
export function discoverAllGateFiles(dirs: {
  studioAbs: string;
  backendAbs: string;
}): string[] {
  return [
    ...discoverGateFiles(dirs.studioAbs, STUDIO_PREFIX, STUDIO_GATE_FILE),
    ...discoverGateFiles(dirs.backendAbs, BACKEND_PREFIX, BACKEND_GATE_FILE),
  ];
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
 *   • ردیف Studio/Backend که نامش الگوی همان ریشه را ندارد ⇒ ناهم‌سانی نام‌گذاری
 *   • ردیفی که به هیچ‌کدام از دو ریشه تعلق ندارد         ⇒ مسیر ناشناخته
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
    if (row.file.startsWith(`${STUDIO_PREFIX}/`)) {
      if (!STUDIO_GATE_FILE.test(row.file)) {
        problems.push(`${row.id}: نام فایل با الگوی *Gate.test.ts(x) نمی‌خواند: ${row.file}`);
      }
    } else if (row.file.startsWith(`${BACKEND_PREFIX}/`)) {
      if (!BACKEND_GATE_FILE.test(row.file.slice(BACKEND_PREFIX.length + 1))) {
        problems.push(`${row.id}: نام فایل با الگوی test_*_gate.py نمی‌خواند: ${row.file}`);
      }
    } else {
      problems.push(`${row.id}: مسیر خارج از دو ریشهٔ گیت است: ${row.file}`);
    }
  }
  return problems;
}
