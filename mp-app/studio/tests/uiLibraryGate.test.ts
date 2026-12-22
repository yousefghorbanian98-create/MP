import { readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { countInCode, stripComments } from "./helpers/scanText";

const ROOT = resolve(__dirname, "..");

interface Dependency {
  name: string;
  version: string;
  license: string;
  why: string;
}

const REQUIRED: Dependency[] = [
  { name: "react-multi-date-picker", version: "4.", license: "MIT", why: "تقویم جلالی/RTL با locale فارسی" },
];

function pkg(): { dependencies?: Record<string, string> } {
  return JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")) as {
    dependencies?: Record<string, string>;
  };
}

function notice(): string {
  return readFileSync(join(ROOT, "..", "..", "NOTICE-THIRD-PARTY.md"), "utf8");
}

interface ControlBudget {
  note?: string;
  total: number;
  files: Record<string, number>;
}

const CONTROL = /<(select|input|textarea)\b|type=["'](checkbox|radio|date)["']/g;

function tsxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? tsxFiles(full) : entry.name.endsWith(".tsx") ? [full] : [];
  });
}

/** شمارش کنترل خام HTML — همان الگوی `scripts/quality/slop_scan.py`. */
function rawControls(text: string): number {
  return stripComments(text).match(CONTROL)?.length ?? 0;
}

describe("Q11 — کتابخانهٔ کنترل‌های UI", () => {
  it("کنترل داخل کامنت شمرده نمی‌شود (رفع GAP ۲۰۲۶-۱۱-۲۷)", () => {
    const documented = `// <select> نمونهٔ مستند\n/* <input type="date"> */\n{/* <textarea /> */}\n<AntSelect />`;
    expect(stripComments(documented)).not.toContain("<select");
    expect(countInCode(documented, /<select\b/g)).toBe(0);
    expect(countInCode(documented, /<input\b/g)).toBe(0);
    expect(countInCode(`<select></select>`, /<select\b/g)).toBe(1);
  });

  it("dependencyهای الزامی با نسخهٔ major قفل‌شده نصب‌اند", () => {
    const deps = pkg().dependencies ?? {};
    const missing = REQUIRED.filter((dep) => {
      const installed = deps[dep.name];
      return !installed || !installed.includes(dep.version);
    }).map((dep) => `${dep.name}@${dep.version}*`);
    expect(missing).toEqual([]);
  });

  it("هر dependency در NOTICE با مجوز ثبت شده است", () => {
    const rows = notice();
    const undocumented = REQUIRED.filter((dep) => !rows.includes(`| ${dep.name} `)).map(
      (dep) => dep.name,
    );
    expect(undocumented).toEqual([]);
  });

  it("بودجهٔ کنترل خام HTML ratchet است: رشد ممنوع، ردیف کهنه قرمز", () => {
    const budget = JSON.parse(
      readFileSync(join(ROOT, "tests", "uiControlBudget.json"), "utf8"),
    ) as ControlBudget;
    const actual: Record<string, number> = {};
    for (const file of tsxFiles(join(ROOT, "src"))) {
      const count = rawControls(readFileSync(file, "utf8"));
      if (count > 0) actual[relative(join(ROOT, "src"), file).replaceAll("\\", "/")] = count;
    }
    const total = Object.values(actual).reduce((sum, n) => sum + n, 0);
    const grown = Object.entries(actual)
      .filter(([file, count]) => count > (budget.files[file] ?? 0))
      .map(([file, count]) => `${file}: ${count} > ${budget.files[file] ?? 0}`);
    const stale = Object.entries(budget.files)
      .filter(([file, count]) => (actual[file] ?? 0) < count)
      .map(([file, count]) => `${file}: بودجه ${count} ولی واقعی ${actual[file] ?? 0}`);
    expect({ grown, stale, total, budgetTotal: budget.total }).toEqual({
      grown: [],
      stale: [],
      total,
      budgetTotal: budget.total,
    });
  });
});
