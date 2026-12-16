import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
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
});
