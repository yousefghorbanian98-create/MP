/**
 * M60/R3 — تست قاعدهٔ «چه نقشی چه صفحه‌ای را می‌بیند».
 *
 * چرا این تست لازم است: قاعده دو بار در دو زبان نوشته شده (اینجا و در
 * `mp-app/backend/security/rbac.py`) و اگر از هم دور شوند، دوباره به همان
 * حالت قبل می‌رسیم: منویی که صفحه‌ای باز می‌کند که سرور همهٔ درخواست‌هایش را
 * ۴۰۳ می‌دهد.
 *
 * نکتهٔ مهمی که در این جلسه یاد گرفتیم: نسخهٔ اول `roleFromToken` هر حالت
 * خرابی را «guest» می‌کرد و نتیجه‌اش منوی خالی برای توکن غیر-JWT بود. تست‌های
 * زیر همین را قفل می‌کنند: «توکن خراب ≠ بدون توکن».
 */
import { render, screen } from "@testing-library/react";
import { beforeEach, afterEach, describe, expect, it } from "vitest";
import { Sidebar } from "../src/components/Sidebar";
import {
  PAGE_RULES,
  ROLE_LABELS,
  canSeePage,
  financeAccess,
  parseRole,
  paymentActions,
  roleFromToken,
  visiblePages,
  type Role,
} from "../src/lib/roleNav";

const tokenFor = (role: string) => `h.${btoa(JSON.stringify({ role }))}.s`;

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  localStorage.clear();
});

describe("roleNav — قاعدهٔ دسترسی", () => {
  it("نقش را از payload توکن می‌خواند", () => {
    localStorage.setItem("mp_token", tokenFor("reception"));
    expect(roleFromToken()).toBe("reception");
    expect(parseRole()).toBe("reception");
  });

  it("توکن ناموجود → نقش ناشناخته، نه member", () => {
    expect(roleFromToken()).toBe("guest");
    expect(parseRole()).toBeNull();
  });

  it("توکن خراب/غیر-JWT → ناشناخته (null)، نه یک نقش حدسی", () => {
    localStorage.setItem("mp_token", "tok-123"); // همان چیزی که تست‌های قدیمی می‌گذارند
    expect(parseRole()).toBeNull();
    expect(roleFromToken()).toBe("guest");
  });

  it("نقش ناشناخته در payload → ناشناخته، نه عبور", () => {
    localStorage.setItem("mp_token", tokenFor("hacker"));
    expect(parseRole()).toBeNull();
  });

  it("صفحهٔ ناشناخته برای هیچ نقشی باز نیست (fail-closed)", () => {
    for (const role of Object.keys(ROLE_LABELS) as Role[]) {
      expect(canSeePage("does-not-exist", role)).toBe(false);
    }
  });

  // ── قواعد صریح کارفرما و یافتهٔ M60/R3 ──
  it("مالی برای reception/coach/member بسته و برای manager/admin پیش‌فرض خاموش است", () => {
    for (const role of ["reception", "coach", "member", "manager", "admin"] as Role[]) {
      expect(canSeePage("finance", role)).toBe(false);
      expect(canSeePage("expenses", role)).toBe(false);
    }
    expect(canSeePage("finance", "super_admin")).toBe(true);
    expect(canSeePage("expenses", "super_admin")).toBe(true);
  });

  it("مجوز شخصی خواندن و نوشتن مستقل است و نقش به‌تنهایی اجازه نمی‌دهد", () => {
    for (const role of ["manager", "admin"] as Role[]) {
      expect(financeAccess(role, { read: true, write: false })).toEqual({ read: true, write: false });
      expect(financeAccess(role, { read: false, write: true })).toEqual({ read: false, write: true });
      expect(canSeePage("finance", role, { read: true, write: false })).toBe(true);
      expect(canSeePage("expenses", role, { read: false, write: true })).toBe(true);
      expect(visiblePages(role, { read: true, write: false })).toContain("finance");
      expect(visiblePages(role, { read: false, write: false })).not.toContain("expenses");
    }
    expect(financeAccess("super_admin")).toEqual({ read: true, write: true });
    expect(financeAccess("reception", { read: true, write: true })).toEqual({ read: false, write: false });
  });

  it("پرداخت عملیاتی از گزارش مالی جداست؛ پذیرش بازگشت وجه ندارد", () => {
    expect(canSeePage("payments", "reception")).toBe(true);
    expect(canSeePage("payments", "admin")).toBe(true);
    expect(canSeePage("payments", "manager")).toBe(true);
    expect(canSeePage("payments", "coach")).toBe(false);
    expect(paymentActions("reception")).toEqual({ verify: true, refund: false });
    expect(paymentActions("manager")).toEqual({ verify: false, refund: false });
    expect(paymentActions("admin", { read: true, write: false })).toEqual({ verify: false, refund: false });
    expect(paymentActions("manager", { read: false, write: true })).toEqual({ verify: true, refund: true });
    expect(paymentActions("super_admin")).toEqual({ verify: true, refund: true });
  });

  it("تنظیمات فقط برای super_admin و admin", () => {
    expect(canSeePage("settings", "manager")).toBe(false);
    expect(canSeePage("settings", "coach")).toBe(false);
    expect(canSeePage("settings", "admin")).toBe(true);
    expect(canSeePage("settings", "super_admin")).toBe(true);
  });

  it("هر صفحهٔ تعریف‌شده دست‌کم یک نقش دارد (قاعدهٔ تهی = صفحهٔ مرده)", () => {
    for (const [page, rule] of Object.entries(PAGE_RULES)) {
      expect(rule.roles.length, page).toBeGreaterThan(0);
      expect(rule.why.length, page).toBeGreaterThan(5);
    }
  });

  it("super_admin همهٔ صفحه‌ها را می‌بیند", () => {
    expect(visiblePages("super_admin")).toEqual(Object.keys(PAGE_RULES));
  });

  it("member به مالی/تنظیمات/اعضا دسترسی ندارد", () => {
    const pages = visiblePages("member");
    expect(pages).not.toContain("finance");
    expect(pages).not.toContain("settings");
    expect(pages).not.toContain("members");
    expect(pages).toContain("programs");
  });
});

describe("Sidebar — منو تابع نقش", () => {
  it("پذیرش منوی مالی را نمی‌بیند (باگ M60/R3)", () => {
    localStorage.setItem("mp_token", tokenFor("reception"));
    render(<Sidebar />);
    expect(screen.queryByText("مالی")).toBeNull();
    expect(screen.queryByText("تنظیمات")).toBeNull();
    expect(screen.getByText("داشبورد")).toBeTruthy();
  });

  it("مالک مالی و تنظیمات را می‌بیند", () => {
    localStorage.setItem("mp_token", tokenFor("super_admin"));
    render(<Sidebar />);
    expect(screen.getByText("مالی")).toBeTruthy();
    expect(screen.getByText("تنظیمات")).toBeTruthy();
  });

  it("admin/manager بدون پروفایل تأییدشده منوی مالی را نمی‌بینند", () => {
    localStorage.setItem("mp_token", tokenFor("manager"));
    render(<Sidebar />);
    expect(screen.queryByText("مالی")).toBeNull();
    expect(screen.queryByText("هزینه‌ها")).toBeNull();
  });

  it("بدون توکن منو خالی نمی‌شود، ولی مالی/تنظیمات پنهان است", () => {
    render(<Sidebar />);
    expect(screen.getByText("داشبورد")).toBeTruthy();
    expect(screen.queryByText("مالی")).toBeNull();
    expect(screen.queryByText("تنظیمات")).toBeNull();
  });
});
