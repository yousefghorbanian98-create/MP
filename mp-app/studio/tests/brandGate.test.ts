import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { stripComments } from "./helpers/scanText";

/**
 * G56 `BRAND_SINGLE_SOURCE` — نشان برند یک منبع دارد و کپی، کلیشه ندارد.
 *
 * # چرا (Wave 4.1، T-28/T-29)
 *
 * پیش از این علامت برند سه نسخه داشت: حرف «MP» روی کاشی بنفش در `Sidebar`،
 * SVG صاعقهٔ درون‌خطی در `App`، و آیکون antd در `Login` — هر سه با گرادیان
 * تکرارشده. سه نسخه یعنی سه جا برای واگرایی، و هیچ تستی نمی‌دید.
 * هم‌زمان سایدبار یک چراغ سبز داشت که می‌گفت «همه‌چیز فعال است» و «داده‌ها
 * به‌طور زنده به‌روز می‌شوند»، درحالی‌که هیچ منبعی آن را نمی‌سنجید.
 *
 * # چه چیزی را می‌سنجد
 *
 *   ۱. کلاس `mp-brand-mark` فقط در کامپوننت BrandMark و CSS آن است.
 *   ۲. هیچ سطحی علامت را از نو نمی‌سازد (`>MP<` یا `ThunderboltFilled`).
 *   ۳. سه سطح برند (ورود، سایدبار، پوستهٔ عضو) از همان ماژول می‌خوانند.
 *   ۴. عبارت‌های تزئینی فهرست‌شده در کد رابط نیستند (کامنت‌ها مستثنا).
 *
 * # چه چیزی را نمی‌سنجد
 *
 * خودِ ظاهر (اندازه/گرادیان در مرورگر). آن با `preview.html` و بازبینی چشمی
 * سنجیده می‌شود؛ این گیت فقط «یک منبع» را قفل می‌کند.
 */

const STUDIO = resolve(__dirname, "..");
const SRC = join(STUDIO, "src");
const rel = (file: string) => relative(STUDIO, file).split("\\").join("/");

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    // آزمایشگاه مفهوم (`visual-concepts/`) یک نمونهٔ جدا و غیرمحصولی است.
    if (dir === SRC && entry === "visual-concepts") continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      walk(full, out);
      continue;
    }
    if (/\.(tsx?|css)$/.test(entry)) out.push(full);
  }
  return out;
}

const files = walk(SRC);
const code = (file: string) => stripComments(readFileSync(file, "utf8"));

/** عبارت‌هایی که DESIGN.md §۷ ممنوع می‌کند یا ادعای بی‌منبع می‌کنند. */
const BANNED_COPY = [
  "همه‌چیز فعال است",
  "داده‌ها به‌طور زنده به‌روز می‌شوند",
  "ساخته‌شده با عشق",
  "جادوی هوش مصنوعی",
  "بهترین تجربه",
];

describe("G56 · نشان برند یک منبع + کپی پاک", () => {
  it("کلاس mp-brand-mark فقط در کامپوننت BrandMark و CSS آن است", () => {
    const owners = files.filter((file) => code(file).includes("mp-brand-mark")).map(rel).sort();
    expect(owners).toEqual([
      "src/components/brand/BrandMark.tsx",
      "src/styles/liquid-glass.css",
    ]);
  });

  it("هیچ سطحی علامت را از نو نمی‌سازد (badge پراکنده = ۰)", () => {
    const offenders = files
      .filter((file) => file.endsWith(".tsx"))
      .filter((file) => />MP<|ThunderboltFilled/.test(code(file)))
      .map(rel);
    expect(offenders).toEqual([]);
  });

  it("سه سطح برند از همان ماژول می‌خوانند", () => {
    const source = (path: string) => readFileSync(join(SRC, path), "utf8");
    expect(source("pages/Login.tsx")).toContain('from "../components/brand/BrandMark"');
    expect(source("App.tsx")).toContain('from "./components/brand/BrandMark"');
    expect(source("components/Sidebar.tsx")).toContain('from "./brand/BrandMark"');
    expect(source("pages/Login.tsx")).toContain("<BrandMark");
    expect(source("App.tsx")).toContain("<BrandMark");
    expect(source("components/Sidebar.tsx")).toContain("<BrandLockup");
  });

  it("وردمارک ورود از ماژول برند می‌آید، نام دسترس‌پذیر دارد و vendor غیر-OSI ندارد", () => {
    const login = readFileSync(join(SRC, "pages/Login.tsx"), "utf8");
    expect(login).toContain('from "../components/brand/BrandWordmark"');
    expect(login).toContain("<BrandWordmark");
    expect(login).toContain("glow={false}");
    expect(login).not.toContain("TechText");

    const wordmark = code(join(SRC, "components/brand/BrandWordmark.tsx"));
    expect(wordmark).toContain('const ACCESSIBLE_NAME = "Muscle Paradise"');
    expect(wordmark).toContain("aria-label={ACCESSIBLE_NAME}");
    expect(wordmark).toContain("useMotionPreset");
    expect(wordmark).toContain("if (reduced)");
    expect(wordmark).toContain('data-motion="static"');
    expect(wordmark).not.toContain("TechText");
  });

  it("وردمارک یک‌بار intro دارد، outline را روی hover نشان می‌دهد و در reduced-motion ساکن است", () => {
    const css = readFileSync(join(SRC, "styles", "liquid-glass.css"), "utf8");
    expect(css).toMatch(/\.mp-wordmark\s*\{[^}]*animation:\s*mp-wordmark-intro 450ms[^;]*\s1 both/s);
    expect(css).toMatch(/\.mp-wordmark:hover \.mp-wordmark-outline\s*\{[^}]*opacity:\s*1/s);
    expect(css).toContain("@keyframes mp-wordmark-intro");
    const reduced = css.slice(css.indexOf("@media (prefers-reduced-motion: reduce)"));
    expect(reduced).toMatch(/\.mp-wordmark\s*\{[^}]*animation:\s*none !important/s);
    expect(reduced).toMatch(/\.mp-wordmark-outline\s*\{[^}]*transition:\s*none !important/s);
  });

  it("عبارت تزئینی فهرست‌شده در کد رابط نیست", () => {
    const hits: string[] = [];
    for (const file of files) {
      const body = code(file);
      for (const phrase of BANNED_COPY) {
        if (body.includes(phrase)) hits.push(`${rel(file)}: ${phrase}`);
      }
    }
    expect(hits).toEqual([]);
  });
});
