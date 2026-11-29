/**
 * G26 `WEB_RUNTIME_BOUNDARY` — WEB-01: مرز اجرای کلاینت.
 *
 * # چرا این گیت
 *
 * TODO (WEB-01): «runtime واحد … مرز اجرا نشت نکند». کلاینت باید تنها از **همان origin**
 * صحبت کند؛ هر URL مطلق (`http://host`) در `src` یعنی مرز شکسته — چه به `localhost`
 * اشاره کند (روی دستگاه کاربر هیچ معنایی ندارد) چه به یک دامنهٔ دیگر (CORS/نشت توکن).
 *
 * # چه چیزی قفل می‌شود
 *
 * ۱. هیچ رشتهٔ `http://`/`https://` در `src` نیست، مگر در فهرست کوتاه و **دلیل‌دار**
 *    (origin ساختگی برای تجزیه، namespaceهای XML، لینک مستندات در متن UI).
 * ۲. هیچ `fetch(`/`apiFetch(` با آدرس مطلق نیست: مسیرها `/api/…` نسبی‌اند.
 * ۳. هیچ `localhost`/`127.0.0.1` در `src` نیست (حتی به‌عنوان پایهٔ `new URL`).
 *
 * # چه چیزی اثبات نمی‌شود
 *
 * اینکه پروکسی واقعی در runtime مسیرها را درست سرو می‌کند (`DEVICE_REQUIRED` · WEB-11).
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const SRC = join(process.cwd(), "src");

function sourceFiles(dir = SRC): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return name === "tests" ? [] : sourceFiles(full);
    return /\.tsx?$/.test(name) ? [full] : [];
  });
}

const FILES = sourceFiles().map((file) => ({
  rel: relative(join(process.cwd(), "..", ".."), file).replaceAll("\\", "/"),
  text: readFileSync(file, "utf8"),
}));

/** URLهای مجاز، با دلیل. هر مدخل باید عیناً در همان فایل باشد. */
const ALLOWED_ABSOLUTE_URLS: { file: string; fragment: string; why: string }[] = [
  {
    file: "mp-app/studio/src/lib/navigation.ts",
    fragment: 'const ROUTE_ORIGIN = "https://studio.invalid";',
    why: "origin ساختگی فقط برای این‌که `new URL` نسبی‌ها را تجزیه کند؛ هیچ درخواستی به آن نمی‌رود.",
  },
  {
    file: "mp-app/studio/src/visual-concepts/VisualConcepts.tsx",
    fragment: '<a href="https://github.com/ant-design/ant-design"',
    why: "لینک مستندات در صفحهٔ «مفاهیم بصری» است، نه فراخوانی شبکه؛ با target=_blank و rel=noreferrer.",
  },
  {
    file: "mp-app/studio/src/visual-concepts/VisualConcepts.tsx",
    fragment: '<a href="https://github.com/motiondivision/motion"',
    why: "لینک مستندات در صفحهٔ مفاهیم بصری است، نه فراخوانی شبکه؛ rel=noreferrer دارد.",
  },
  {
    file: "mp-app/studio/src/visual-concepts/VisualConcepts.tsx",
    fragment: '<a href="https://github.com/vercel-labs/web-interface-guidelines"',
    why: "لینک مستندات در صفحهٔ مفاهیم بصری است، نه فراخوانی شبکه؛ rel=noreferrer دارد.",
  },
  {
    file: "mp-app/studio/src/visual-concepts/VisualConcepts.tsx",
    fragment: '<a href="https://github.com/GoogleChrome/modern-web-guidance"',
    why: "لینک مستندات در صفحهٔ مفاهیم بصری است، نه فراخوانی شبکه؛ rel=noreferrer دارد.",
  },
  {
    file: "mp-app/studio/src/lib/session.ts",
    fragment: 'typeof window === "undefined" ? "https://studio.invalid" : window.location.href',
    why: "پایهٔ تجزیهٔ pathname برای تشخیص endpointهای auth؛ آدرس شبکه نیست.",
  },
];

const URL_PATTERN = /https?:\/\//;

describe("WEB_RUNTIME_BOUNDARY", () => {
  it("هیچ URL مطلق بی‌دلیل در src نیست", () => {
    const offenders = FILES.filter(
      (file) =>
        URL_PATTERN.test(file.text) &&
        !ALLOWED_ABSOLUTE_URLS.some(
          (allowed) => allowed.file === file.rel && file.text.includes(allowed.fragment),
        ),
    ).map((file) => file.rel);
    expect(offenders).toEqual([]);
  });

  it("هیچ ارجاعی به localhost/127.0.0.1 نیست", () => {
    const offenders = FILES.filter((file) => /localhost|127\.0\.0\.1/.test(file.text)).map(
      (file) => file.rel,
    );
    expect(offenders).toEqual([]);
  });

  it("هر درخواست شبکه نسبی است (بدون host)", () => {
    const absoluteCall = /(?:fetch|apiFetch)\s*\(\s*[`"']https?:/;
    const offenders = FILES.filter((file) => absoluteCall.test(file.text)).map((file) => file.rel);
    expect(offenders).toEqual([]);
    // و دست‌کم یک مسیر نسبی واقعاً استفاده می‌شود (گیت با «هیچ درخواستی» سبز نمی‌شود).
    const apiCalls = FILES.filter((file) => /["'`]\/api\//.test(file.text));
    expect(apiCalls.length).toBeGreaterThan(0);
  });

  it("allowlist خودش زنده است: هر مدخل واقعاً در فایل هست و دلیل دارد", () => {
    for (const entry of ALLOWED_ABSOLUTE_URLS) {
      const file = FILES.find((candidate) => candidate.rel === entry.file);
      expect(file, `${entry.file} پیدا نشد`).toBeTruthy();
      expect(file!.text.includes(entry.fragment), `${entry.file}: قطعهٔ مجاز پیدا نشد`).toBe(true);
      expect(entry.why.length).toBeGreaterThan(30);
    }
  });
});
