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

const TOKEN_STORAGE_ALLOWLIST: { file: string; fragment: string; why: string }[] = [
  {
    file: "mp-app/studio/src/lib/session.ts",
    fragment: "localStorage.setItem(ACCESS_TOKEN_KEY, pair.access_token);",
    why: "ذخیرهٔ توکن دسترسی برای زنده‌ماندن نشست؛ تاریخ انقضا کوتاه دارد.",
  },
  {
    file: "mp-app/studio/src/lib/session.ts",
    fragment: "localStorage.setItem(REFRESH_TOKEN_KEY, pair.refresh_token);",
    why: "OWNER_DECISION (WEB-05/PRIV-02): مرورگر بسته/بازپخش باید نشست را نگه دارد؛ هزینه‌اش XSS است — تصمیم مالک، نه فرض مهندس.",
  },
];

describe("PRIVACY_NO_SECRET_LOGGING", () => {
  it("هیچ console.* در src نیست", () => {
    const offenders = FILES.filter((file) =>
      /console\.(log|info|warn|error|debug)\s*\(/.test(file.text),
    ).map((file) => file.rel);
    expect(offenders).toEqual([]);
  });

  it("ذخیرهٔ توکن فقط در allowlist دلیل‌دار است", () => {
    const offenders = FILES.filter(
      (file) =>
        /localStorage\.setItem\([^)]*token/i.test(file.text) &&
        !TOKEN_STORAGE_ALLOWLIST.some(
          (allowed) => allowed.file === file.rel && file.text.includes(allowed.fragment),
        ),
    ).map((file) => file.rel);
    expect(offenders).toEqual([]);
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

  it("ADR-008 همچنان Proposed است (پیاده‌سازی نه، فقط گیت)", () => {
    const adr = join(ROOT, "docs", "MuscleParadise", "adr", "008-phone-change-challenge-retention.md");
    expect(existsSync(adr)).toBe(true);
    const text = readFileSync(adr, "utf8");
    expect(text).toContain("**Proposed**");
    expect(text).not.toContain("**Accepted**");
  });
});
