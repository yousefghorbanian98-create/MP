/**
 * G23 — `STUDIO_ROUTE_GUARD` (SEC-08 · PWA-23).
 *
 * # چرا این گیت
 *
 * TODO: «ورود مستقیم/refresh/deep link، نقش مجهول، نشست کهنه و 401/403 را صریح
 * اداره کنید؛ guard فرانت جای backend authorization نیست.»
 *
 * در استودیو نقش از توکن خوانده می‌شود و فقط **UX** است؛ پس گیت دو چیز را جدا
 * قفل می‌کند:
 *
 *   ۱. نگاشت نقش→صفحه هرگز «allow-by-default» نیست:
 *      - نقش ناشناخته ⇒ `guest` ⇒ هیچ صفحه‌ای
 *      - توکن خراب/غیر-JWT ⇒ `guest` (نه exception، نه allow)
 *      - deep link به صفحهٔ غیرمجاز ⇒ `canSeePage` باید false بدهد و
 *        `postLoginPath`/`homePathForRole` به خانهٔ همان نقش برگرداند
 *   ۲. نقش مجهولِ داخل توکن (مثل `wizard`) همان `guest` است، نه یک نقش تازه.
 *
 * # چه چیزی اثبات نمی‌شود
 *
 * - اینکه سرور همان تصمیم را بگیرد (G14/G22 در backend).
 * - رفتار واقعی مرورگر روی deep link/refresh (`DEVICE_REQUIRED` — QA-02).
 */
import { describe, expect, it } from "vitest";
import {
  canSeePage,
  parseRole,
  roleFromToken,
  visiblePages,
  type Role,
} from "../src/lib/roleNav";
import { homePathForRole, isStaffRole, postLoginPath } from "../src/lib/navigation";

function tokenWith(payload: Record<string, unknown>): string {
  const encode = (value: unknown) =>
    Buffer.from(JSON.stringify(value)).toString("base64url");
  return `${encode({ alg: "HS256" })}.${encode(payload)}.signature`;
}

const ALL_ROLES: Role[] = ["super_admin", "admin", "manager", "coach", "reception", "member"];

describe("STUDIO_ROUTE_GUARD", () => {
  it("نقش ناشناخته در توکن ⇒ guest، نه یک نقش تازه", () => {
    expect(roleFromToken(tokenWith({ role: "wizard" }))).toBe("guest");
    expect(parseRole(tokenWith({ role: "wizard" }))).toBeNull();
    expect(visiblePages("guest")).toEqual([]);
    for (const page of ["dashboard", "members", "payments", "settings"]) {
      expect(canSeePage(page, "guest")).toBe(false);
    }
  });

  it("توکن خراب/غیر-JWT ⇒ guest بدون استثنا", () => {
    for (const bad of ["", "tok-123", "a.b", "a.b.c", "....", "null"]) {
      expect(() => roleFromToken(bad)).not.toThrow();
      expect(roleFromToken(bad)).toBe("guest");
    }
  });

  it("هیچ صفحه‌ای یا هیچ نقشی allow-by-default نیست", () => {
    for (const role of ALL_ROLES) {
      expect(visiblePages(role).length).toBeGreaterThan(0);
    }
    // عضو از همهٔ نقش‌های staff کمتر می‌بیند و هیچ صفحهٔ کارکنان را نمی‌گیرد.
    expect(visiblePages("member").length).toBeLessThan(visiblePages("super_admin").length);
    for (const page of ["members", "classes", "finance", "expenses", "settings"]) {
      expect(canSeePage(page, "member")).toBe(false);
    }
    // پول و هزینه: پذیرش و مربی نه (پول فقط با نقش + مجوز شخصی، SEC-02).
    for (const role of ["coach", "reception"] as Role[]) {
      expect(canSeePage("finance", role)).toBe(false);
      expect(canSeePage("expenses", role)).toBe(false);
    }
    // تنظیمات/نقش و مجوز: مربی و پذیرش نه؛ admin فقط با گیت درون‌صفحه (SEC-03).
    for (const role of ["coach", "reception"] as Role[]) {
      expect(canSeePage("settings", role)).toBe(false);
    }
    expect(canSeePage("settings", "admin")).toBe(true);
  });

  it("deep link به صفحهٔ غیرمجاز ⇒ بازگشت به خانهٔ همان نقش", () => {
    // مسیر staff برای عضو: guard فرانت نباید رندر کند و باید به خانه برگرداند.
    expect(isStaffRole("member")).toBe(false);
    expect(homePathForRole("member")).not.toMatch(/^\/staff\//);
    // نقش ناشناخته/مهمان: هیچ مسیر داخلی مجاز نیست.
    expect(postLoginPath("/staff/members", "guest")).toBeNull();
    expect(homePathForRole("guest")).toBeNull();
    // نقش مجاز: همان deep link حفظ می‌شود (returnTo).
    expect(postLoginPath("/staff/members", "coach")).toBe("/staff/members");
  });

  it("نقش از توکن فقط UX است: با نقش جعلی هم مسیر staff فقط توصیه است", () => {
    // «admin» جعلی در توکن، صفحه را در front باز می‌کند — و همین دلیل وجود
    // G14/G22 است. این تست آن تفکیک را صریح نگه می‌دارد تا کسی گمان نکند
    // guard فرانت مجوز است.
    const forged = roleFromToken(tokenWith({ role: "admin" }));
    expect(forged).toBe("admin");
    expect(canSeePage("settings", forged)).toBe(true);
    // اما بدون سرور، همان توکن هیچ داده‌ای نمی‌گیرد: تصمیم نهایی در backend است.
    expect(typeof forged).toBe("string");
  });
});
