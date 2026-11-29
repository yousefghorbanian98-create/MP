// G35 WEB_SHELL_CONTRACT — WEB-05 (تقویم/عدد)، WEB-06 (motion)، WEB-08 (manifest).
//
// # چرا یک گیت و سه قرارداد
//
// این سه، سه «قراردادِ پوسته»اند و با یک باگ می‌شکنند: یک `Intl.DateTimeFormat` تازه در
// یک کامپوننت (تاریخ ناموافق)، یک `animation` بی‌احترام به `prefers-reduced-motion`
// (کاربر حساس به حرکت)، یا یک آیکن manifest که فایلش نیست (نصب خراب در مرورگر).
//
// # چه چیزی را نمی‌سنجد
//
// نصب واقعی، رندر مرورگر و درک screen reader ⇒ QA-02/QA-04 (`DEVICE_REQUIRED`).

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = join(__dirname, "..");
const SRC = join(ROOT, "src");
const PUBLIC = join(ROOT, "public");

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return walk(path);
    return /\.(ts|tsx|css)$/.test(name) ? [path] : [];
  });
}

const SOURCES = walk(SRC).map((path) => ({ path, rel: relative(ROOT, path), text: readFileSync(path, "utf8") }));

describe("manifest (WEB-08)", () => {
  const manifest = JSON.parse(readFileSync(join(PUBLIC, "manifest.webmanifest"), "utf8"));

  it("فیلدهای لازم نصب را دارد", () => {
    expect(manifest.name).toBeTruthy();
    expect(manifest.short_name).toBeTruthy();
    expect(manifest.start_url).toBe("/");
    expect(manifest.scope).toBe("/");
    expect(manifest.display).toBe("standalone");
    expect(manifest.lang).toBe("fa");
    expect(manifest.dir).toBe("rtl");
    expect(manifest.theme_color).toBeTruthy();
    expect(manifest.background_color).toBeTruthy();
  });

  it("هر آیکنِ اعلام‌شده واقعاً در public هست و اندازه‌اش درست است", () => {
    expect(manifest.icons.length).toBeGreaterThanOrEqual(3);
    for (const icon of manifest.icons) {
      const file = join(PUBLIC, icon.src.replace(/^\//, ""));
      expect(existsSync(file), `آیکن غایب: ${icon.src}`).toBe(true);
      const declared = icon.sizes.split("x")[0];
      expect(["192", "512"]).toContain(declared);
    }
    // حداقل یک maskable برای اندروید
    expect(manifest.icons.some((icon: { purpose?: string }) => icon.purpose === "maskable")).toBe(true);
  });

  it("ایندکس با manifest و آیکن‌ها پیوند دارد", () => {
    const html = readFileSync(join(ROOT, "index.html"), "utf8");
    expect(html).toMatch(/rel="manifest"/);
    expect(html).toMatch(/theme-color/);
  });
});

describe("قالب‌بندی تاریخ/عدد (WEB-05)", () => {
  it("هیچ Intl.DateTimeFormat(\"fa-IR\") بیرون از src/lib نیست", () => {
    const offenders = SOURCES.filter(
      (file) => !file.rel.startsWith("src/lib/") && /Intl\.DateTimeFormat\(\s*["']fa-IR/.test(file.text),
    ).map((file) => file.rel);
    expect(offenders).toEqual([]);
  });

  it("toLocaleDateString(\"fa-IR\") هم بیرون از lib ممنوع است", () => {
    const offenders = SOURCES.filter(
      (file) => !file.rel.startsWith("src/lib/") && /toLocaleDateString\(\s*["']fa-IR/.test(file.text),
    ).map((file) => file.rel);
    expect(offenders).toEqual([]);
  });

  it("ورودی خالی و نامعتبر متن صریح می‌گیرد، نه «Invalid Date»", async () => {
    const { formatShopDateTime, formatShopDateTimeOr, formatShopDate } = await import("../src/lib/format");
    expect(formatShopDateTime("not-a-date")).toBe("زمان نامعتبر");
    expect(formatShopDateTimeOr(null, "بدون زمان")).toBe("بدون زمان");
    expect(formatShopDate("not-a-date")).toBe("تاریخ نامعتبر");
    expect(formatShopDateTime("2026-03-21T08:30:00Z")).not.toContain("Invalid");
  });
});

describe("motion (WEB-06)", () => {
  it("کتابخانهٔ motion احترام به prefers-reduced-motion را دارد", () => {
    const motion = readFileSync(join(SRC, "lib", "motion.ts"), "utf8");
    expect(motion).toContain("(prefers-reduced-motion: reduce)");
    expect(motion).toMatch(/matchMedia/);
  });

  it("CSS سراسری یک بلوک reduce-motion دارد", () => {
    const css = readFileSync(join(SRC, "styles", "index.css"), "utf8");
    expect(css).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)/);
    // داخل همان بلوک باید انیمیشن/ترنزیشن‌ها خنثی شوند
    const block = css.slice(css.indexOf("prefers-reduced-motion: reduce"));
    expect(block).toMatch(/animation[^;]*none|transition[^;]*none|animation-duration/);
  });

  it("هیچ فایل JSX مقدار ثابت animation/transition اینلاین را دور نمی‌زند", () => {
    const offenders = SOURCES.filter(
      (file) => /\.tsx$/.test(file.rel) && /style=\{\{[^}]*\b(animation|transition)\s*:/.test(file.text),
    ).map((file) => file.rel);
    // اگر روزی لازم شد، باید از lib/motion بیاید و گیت به‌روز شود — نه استثنای بی‌صدا.
    expect(offenders).toEqual([]);
  });
});
