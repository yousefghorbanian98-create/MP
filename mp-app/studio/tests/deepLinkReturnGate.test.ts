/**
 * G27 `DEEP_LINK_AND_RETURN` — WEB-02: deep link، returnTo و مسیر ناشناخته.
 *
 * # چرا این گیت
 *
 * `?returnTo=` یک ورودی کاربر است که تصمیم ناوبری می‌گیرد. اگر فقط «با / شروع شود»
 * کافی باشد، `//evil.example` یک open-redirect است و `\\` در بعضی مرورگرها به `/`
 * تبدیل می‌شود. هم‌چنین deep link یک نقش باید راهی به صفحهٔ نقش دیگر ندهد.
 *
 * # چه چیزی قفل می‌شود
 *
 * ۱. `normalizeReturnTo` نمونه‌های off-site/کنترل‌کاراکتری را رد می‌کند.
 * ۲. `parseStudioRoute` مسیر ناشناخته ⇒ `not-found` (نه مهمان با منو)، `origin` بیگانه
 *    ⇒ `not-found`.
 * ۳. `postLoginPath` نقش را می‌سنجد: عضو به `/staff/*` نمی‌رود، staff به `/member` نمی‌رود،
 *    و deep link مجاز عیناً حفظ می‌شود.
 */
import { describe, expect, it } from "vitest";
import {
  canonicalRouteHref,
  loginPath,
  normalizeReturnTo,
  parseStudioRoute,
  postLoginPath,
} from "../src/lib/navigation";

const HOSTILE_RETURN_TO = [
  "//evil.example/steal",
  // مسیر بیرونی که *داخل* معتبر است: بدون سنجش origin، «//host/staff/members» به صفحهٔ
  // داخلی تبدیل می‌شود و مرز نشت می‌کند. این نمونه اولین نسخهٔ گیت را لو داد.
  "//evil.example/staff/members",
  "//evil.example/member/wallet",
  "///evil.example",
  "https://evil.example/steal",
  "http://evil.example",
  "\\\\evil.example",
  "/ok\\..\\evil",
  "/line\nbreak",
  "/nul\u0000byte",
  "javascript:alert(1)",
  "relativ/path",
  "",
];

describe("DEEP_LINK_AND_RETURN", () => {
  it("هر returnTo بیرونی یا مخدوش رد می‌شود", () => {
    for (const candidate of HOSTILE_RETURN_TO) {
      expect(normalizeReturnTo(candidate), candidate).toBeNull();
    }
    // و مسیر داخلی سالم حفظ می‌شود (گیت با «همه را رد کن» سبز نمی‌شود).
    expect(normalizeReturnTo("/staff/members")).toBe("/staff/members");
    expect(loginPath("//evil.example")).toBe("/login");
  });

  it("مسیر ناشناخته و origin بیگانه ⇒ not-found", () => {
    expect(parseStudioRoute("/staff/does-not-exist")).toEqual({
      type: "not-found",
      path: "/staff/does-not-exist",
    });
    expect(parseStudioRoute("https://evil.example/staff/members").type).toBe("not-found");
    expect(parseStudioRoute("/member/nope").type).toBe("not-found");
  });

  it("deep link فقط در محدودهٔ نقش خودش باز می‌شود", () => {
    // member → صفحهٔ کارکنان ممنوع
    expect(postLoginPath("/staff/finance", "member")).toBe("/member");
    // staff → مسیر عضو ممنوع
    expect(postLoginPath("/member/wallet", "coach")).toBe("/staff/dashboard");
    // مجاز: همان مسیر می‌ماند
    expect(postLoginPath("/staff/members", "reception")).toBe("/staff/members");
    expect(postLoginPath("/member/wallet", "member")).toBe("/member/wallet");
    // مهمان: هیچ مقصد داخلی مجاز نیست
    expect(postLoginPath("/staff/members", "guest")).toBeNull();
    expect(postLoginPath("//evil.example", "admin")).toBe("/staff/dashboard");
  });

  it("login با returnTo سالم قابل بازپخش است (round-trip)", () => {
    const href = loginPath("/staff/members");
    expect(href).toBe("/login?returnTo=%2Fstaff%2Fmembers");
    const route = parseStudioRoute(href);
    expect(route.type).toBe("login");
    if (route.type === "login") {
      expect(route.returnTo).toBe("/staff/members");
      expect(canonicalRouteHref(route)).toBe(href);
    }
  });
});
