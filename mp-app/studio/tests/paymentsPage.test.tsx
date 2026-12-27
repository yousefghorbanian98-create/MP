import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Payments } from "../src/pages/Payments";

const auth = vi.hoisted(() => ({ profile: null as null | { role: string; finance_permissions?: { read: boolean; write: boolean } } }));
vi.mock("../src/auth/AuthContext", () => ({ useAuth: () => ({ profile: auth.profile }) }));

const token = (role: string) => `header.${btoa(JSON.stringify({ role }))}.signature`;
const payment = { id: 7, member_id: 41, amount_rial: 500000, method: "cash", status: "pending", reference_id: "", description: "", paid_at: null };

function setup(role: string, grants?: { read: boolean; write: boolean }, row = payment) {
  sessionStorage.setItem("mp_token", token(role));
  auth.profile = grants ? { role, finance_permissions: grants } : null;
  vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify(row))));
  return userEvent.setup();
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  sessionStorage.clear();
  localStorage.clear();
  auth.profile = null;
});

describe("staff operational payments", () => {
  it("allows reception to create and verify an ordinary payment without a finance grant", async () => {
    const user = setup("reception");
    render(<Payments />);
    await user.type(screen.getByLabelText("شناسهٔ عضو"), "41");
    await user.click(screen.getByRole("button", { name: "ساخت تراکنش" }));
    expect(await screen.findByRole("button", { name: "تأیید دریافت نقدی/کارت‌خوان" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "ثبت شکست تراکنش" })).toBeTruthy();
  });

  it("does not show verification or refund to an ungranted manager", async () => {
    const user = setup("manager", { read: false, write: false });
    render(<Payments />);
    await user.type(screen.getByLabelText("شناسهٔ عضو"), "41");
    await user.click(screen.getByRole("button", { name: "ساخت تراکنش" }));
    expect(await screen.findByText(/تراکنش #7/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "تأیید دریافت نقدی/کارت‌خوان" })).toBeNull();
    expect(screen.queryByRole("button", { name: "بازگشت وجه" })).toBeNull();
  });

  it("shows verification to a manager with personal finance.write", async () => {
    const user = setup("manager", { read: false, write: true });
    render(<Payments />);
    await user.type(screen.getByLabelText("شناسهٔ عضو"), "41");
    await user.click(screen.getByRole("button", { name: "ساخت تراکنش" }));
    expect(await screen.findByRole("button", { name: "تأیید دریافت نقدی/کارت‌خوان" })).toBeTruthy();
  });

  it("does not offer refunds to reception even for a paid gateway payment", async () => {
    const row = { ...payment, status: "paid", gateway_authority: "AUTH-1" };
    const user = setup("reception", undefined, row);
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify([row]))));
    render(<Payments />);
    await user.type(screen.getByLabelText("شناسهٔ پرداخت موجود"), "7");
    await user.click(screen.getByRole("button", { name: "بارگذاری پرداخت" }));
    expect(await screen.findByText("paid")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "بازگشت وجه" })).toBeNull();
  });
});
