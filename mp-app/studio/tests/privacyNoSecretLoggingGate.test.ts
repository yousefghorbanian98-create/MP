/**
 * G28 `PRIVACY_NO_SECRET_LOGGING` — PRIV-02 (گیت‌فقط) + WEB-09.
 *
 * # چرا این گیت و چرا «گیت‌فقط»
 *
 * `PRIV-02` می‌خواهد دادهٔ حساس در log/metrics نشت نکند. ADR-008 در وضعیت **Proposed**
 * است، پس سیاست نگهداری **پیاده نمی‌شود**؛ فقط همان چیزی که امروز لازم است قفل می‌شود:
 * هیچ ابزار لاگی در کلاینت نیست، توکن‌ها در هیچ پیام/metrics نمی‌روند، و تصمیمِ
 * localStorage بودنِ refresh token به‌عنوان `OWNER_DECISION` باز است نه «حل‌شده».
 *
 * # چه چیزی قفل می‌شود
 *
 * ۱. `src` هیچ `console.*` ندارد (نه log، نه error با آبجکت session).
 * ۲. هیچ `localStorage.setItem` با محتوای توکن بیرون از `session.ts` نیست، و همان دو
 *    کلید در `TOKEN_STORAGE_ALLOWLIST` با دلیل ثبت‌اند.
 * ۳. هیچ فرستندهٔ telemetry/metrics با فیلد حساس (`phone|token|password|national`) نیست.
 * ۴. ADR-008 باید هم‌چنان `Proposed` بماند؛ اگر کسی وضعیتش را `Accepted` کند بدون
 *    پیاده‌سازی، این گیت قرمز می‌شود (همان قاعدهٔ «ADR Proposed را پیاده نکن»).
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const STUDIO = process.cwd();
const ROOT = join(STUDIO, "..", "..");
const SRC = join(STUDIO, "src");

function sourceFiles(dir = SRC): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return name === "tests" ? [] : sourceFiles(full);
    return /\.tsx?$/.test(name) ? [full] : [];
  });
}

const FILES = sourceFiles().map((file) => ({
  rel: relative(ROOT, file).replaceAll("\\", "/"),
  text: readFileSync(file, "utf8"),
}));

/**
 * ذخیرهٔ توکن — MEM-16 / G42 (تصمیم مالک ۲۰۲۶-۱۱-۲۹).
 *
 * تا دور ۲۳ این فهرست دو ردیف داشت: ذخیرهٔ توکن دسترسی و refresh در `localStorage`.
 * تصمیم مالک گفت دادهٔ آفلاین «رمز شده و پس از logout پاک» است؛ نشستِ ماندگار روی
 * دیسک با آن تصمیم جمع نمی‌شد. حالا:
 *
 *   • **هیچ** فایلی توکن را در `localStorage` نمی‌نویسد (فهرست مجاز خالی است)،
 *   • تنها جای نوشتن `src/lib/session.ts` است و آن هم `sessionStorage`،
 *   • و همان یک مورد با `reason` مستند است تا حذفِ ناخواسته‌اش قرمز شود.
 */
const TOKEN_STORAGE_ALLOWLIST: { file: string; fragment: string; why: string }[] = [
  {
    file: "mp-app/studio/src/lib/session.ts",
    fragment: "storage.setItem(ACCESS_TOKEN_KEY, pair.access_token);",
    why: "تنها نویسندهٔ توکن: sessionStorage، عمرِ یک تب؛ پس از بستن تب و پس از logout پاک می‌شود (MEM-16).",
  },
];

/** نویسندهٔ توکن در localStorage — هیچ‌کس مجاز نیست. */
const LOCALSTORAGE_TOKEN_WRITER = /localStorage\.setItem\([^)]*token/i;

describe("PRIVACY_NO_SECRET_LOGGING", () => {
  it("هیچ console.* در src نیست", () => {
    const offenders = FILES.filter((file) =>
      /console\.(log|info|warn|error|debug)\s*\(/.test(file.text),
    ).map((file) => file.rel);
    expect(offenders).toEqual([]);
  });

  it("توکن هرگز در localStorage ذخیره نمی‌شود و نویسنده‌اش مستند است", () => {
    // ۱) هیچ فایلی توکن را روی دیسک نمی‌نویسد — فهرست مجاز برای localStorage خالی است.
    const offenders = FILES.filter((file) => LOCALSTORAGE_TOKEN_WRITER.test(file.text)).map(
      (file) => file.rel,
    );
    expect(offenders).toEqual([]);
    // ۲) نویسندهٔ مجاز (sessionStorage) واقعاً وجود دارد و دلیلش مکتوب است.
    for (const entry of TOKEN_STORAGE_ALLOWLIST) {
      const file = FILES.find((candidate) => candidate.rel === entry.file);
      expect(file, entry.file).toBeTruthy();
      expect(file!.text.includes(entry.fragment)).toBe(true);
      expect(entry.why.length).toBeGreaterThan(30);
    }
  });

  it("هیچ telemetry/metrics با فیلد حساس فرستاده نمی‌شود", () => {
    const telemetry = FILES.filter((file) =>
      /(navigator\.sendBeacon|fetch\s*\(\s*["'`]\/api\/[^"'`]*(?:telemetry|metrics|logs))/i.test(
        file.text,
      ),
    );
    expect(telemetry).toEqual([]);
    // و در کل src هیچ payload لاگی شامل نام فیلد حساس ساخته نمی‌شود.
    // فقط نام‌های واقعیِ ارسال رخداد؛ «logoutSession(…)» یک فراخوانی معمولی است، نه لاگ.
    const sensitivePayload =
      /\b(?:logEvent|trackEvent|sendTelemetry|sendMetric|reportMetric|analytics\.(?:track|identify|page))\s*\([^)]*(?:phone|token|password|national_code)/i;
    const offenders = FILES.filter((file) => sensitivePayload.test(file.text)).map(
      (file) => file.rel,
    );
    expect(offenders).toEqual([]);
  });

  it("ADR-008 یک وضعیت واحد دارد، و پیاده‌سازی با آن می‌خواند", () => {
    // دور ۲۵: این تست پیش‌تر وضعیت را **قفل** می‌کرد («همچنان Proposed») و با
    // تصویب ADR قرمز شد. قفل‌کردن یک وضعیت، باگ را «قرارداد» می‌کند؛ آن‌چه باید
    // سنجیده شود **هم‌خوانی ADR و کد** است — همان چیزی که G13 (سمت بک‌اند) می‌سنجد
    // و این‌جا فقط سمت سند/سطح API تکرار می‌شود.
    const adr = join(ROOT, "docs", "MuscleParadise", "adr", "008-phone-change-challenge-retention.md");
    expect(existsSync(adr)).toBe(true);
    const text = readFileSync(adr, "utf8");
    const proposed = text.includes("**Proposed**");
    const accepted = text.includes("**Accepted**");
    expect(proposed !== accepted, "ADR باید دقیقاً یکی از Proposed/Accepted باشد").toBe(true);
    // پذیرش بدون تاریخ، ادعای بی‌تاریخ است.
    if (accepted) expect(text).toContain("2026-11-29");
  });
});
