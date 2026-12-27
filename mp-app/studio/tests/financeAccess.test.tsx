import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "../src/App";
import { useAppStore } from "../src/stores/appStore";

const token = (role: string) => `header.${btoa(JSON.stringify({ role, sub: "42" }))}.signature`;

function response(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status });
}

function setup(role: string, path: string, grants?: { read: boolean; write: boolean }) {
  sessionStorage.setItem("mp_token", token(role));
  sessionStorage.setItem("mp_refresh", "refresh");
  window.history.replaceState({}, "", path);
  useAppStore.setState({ page: "dashboard" });
  const calls: string[] = [];
  vi.stubGlobal("fetch", vi.fn(async (input: RequestInfo | URL) => {
    const url = new URL(input instanceof Request ? input.url : String(input), window.location.href);
    const key = `${url.pathname}${url.search}`;
    calls.push(key);
    if (url.pathname === "/api/v1/members/me") {
      return response({
        id: 42, user_id: 42, role, full_name: "کاربر آزمون", phone: "09120000000",
        goal: "", gender: "male", height_cm: null, constraints: "[]",
        ...(grants ? { finance_permissions: grants } : {}),
      });
    }
    if (url.pathname === "/api/v1/updates/manifest") {
      return response({ update_available: false, latest: "0.1.0", current: "0.1.0", min_supported: "0.1.0", notes: "" });
    }
    if (url.pathname === "/api/v1/payments/finance/summary") {
      return response({ total_paid_rial: 123000, total_pending_rial: 0, paid_count: 1, generated_at: "2026-01-01T00:00:00Z" });
    }
    if (url.pathname === "/api/v1/payments/finance/anomalies") {
      return response({ rule_version: "finance-anomalies-1.0", generated_at: "2026-01-01T00:00:00Z", counts: { discounts: 0, price_changes: 0, refunds: 0, suspicious_corrections: 0 }, discounts: [], price_changes: [], refunds: [], suspicious_corrections: [] });
    }
    if (url.pathname === "/api/v1/finance/reports/period") {
      return response({ kind: "month", label: "ماه", timezone: "Asia/Tehran", start: "2026-01-01", end_exclusive: "2026-02-01", start_jalali: "1404/10/01", received_rial: 0, received_count: 0, refunds_rial: 0, refunds_count: 0, net_income_rial: 0, expenses_rial: 0, expenses_count: 0, profit_rial: 0, undated_refunds_count: 0, complete: true });
    }
    if (url.pathname === "/api/v1/payments" || url.pathname === "/api/v1/payments/coupons") return response([]);
    if (url.pathname === "/api/v1/expenses") {
      return response({ from_date: "2026-01-01", to_date: "2026-01-31", count: 0, total_rial: 0, by_category: [], items: [] });
    }
    return response({});
  }));
  return calls;
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  sessionStorage.clear();
  localStorage.clear();
  window.history.replaceState({}, "", "/");
});

describe("F10-20 finance access in Studio", () => {
  it("denies a manager without a grant before rendering finance or fetching reports", async () => {
    const calls = setup("manager", "/staff/finance", { read: false, write: false });
    render(<App />);
    await screen.findByText(/برای دسترسی به مالی یا هزینه‌ها مجوز شخصی لازم است/);
    expect(screen.queryByRole("button", { name: "مالی" })).toBeNull();
    expect(screen.queryByRole("button", { name: "خلاصهٔ مالی" })).toBeNull();
    expect(calls).not.toContain("/api/v1/payments/finance/summary");
    expect(calls).not.toContain("/api/v1/payments/finance/anomalies");
  });

  it("shows reports and CSV to a manager with read only, not write controls", async () => {
    const calls = setup("manager", "/staff/finance", { read: true, write: false });
    render(<App />);
    await screen.findByRole("heading", { name: "گزارش مالی" });
    expect(screen.getByRole("button", { name: "مالی" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "دانلود CSV حسابداری" })).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "کمیسیون مربی" })).toBeNull();
    expect(screen.getByRole("heading", { name: "پرداخت حضوری" })).toBeTruthy();
    expect(await screen.findByRole("heading", { name: "گزارش ناهنجاری مالی" })).toBeTruthy();
    await waitFor(() => expect(calls).toContain("/api/v1/payments/finance/summary"));
    await waitFor(() => expect(calls).toContain("/api/v1/payments/finance/anomalies"));
  });

  it("shows write actions and ledger but not aggregate reports for write only", async () => {
    const calls = setup("admin", "/staff/finance", { read: false, write: true });
    render(<App />);
    await screen.findByRole("heading", { name: "کمیسیون مربی" });
    expect(screen.getByRole("heading", { name: "دفتر پول عضو" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "پرداخت حضوری" })).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "گزارش مالی" })).toBeNull();
    expect(screen.queryByRole("heading", { name: "گزارش ناهنجاری مالی" })).toBeNull();
    expect(calls).not.toContain("/api/v1/payments/finance/summary");
    expect(calls).not.toContain("/api/v1/payments/finance/anomalies");
  });

  it("shows expense creation for write only without fetching the protected list", async () => {
    const calls = setup("admin", "/staff/expenses", { read: false, write: true });
    render(<App />);
    await screen.findByRole("heading", { name: "ثبت هزینهٔ تازه" });
    expect(screen.queryByRole("heading", { name: "هزینه‌های باشگاه" })).toBeNull();
    expect(screen.queryByRole("heading", { name: "ریز هزینه‌های دوره" })).toBeNull();
    expect(calls.some((path) => path.startsWith("/api/v1/expenses?"))).toBe(false);
  });

  it("keeps owner access without a grant field", async () => {
    setup("super_admin", "/staff/finance");
    render(<App />);
    await screen.findByRole("heading", { name: "گزارش مالی" });
    expect(screen.getByRole("button", { name: "دانلود CSV حسابداری" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "کمیسیون مربی" })).toBeTruthy();
  });

  it("keeps ordinary payments accessible to reception without exposing reports", async () => {
    const calls = setup("reception", "/staff/payments");
    render(<App />);
    await screen.findByRole("heading", { name: "پرداخت حضوری" });
    expect(screen.getByRole("button", { name: "پرداخت‌ها" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "مالی" })).toBeNull();
    expect(screen.queryByRole("heading", { name: "گزارش مالی" })).toBeNull();
    expect(calls).not.toContain("/api/v1/payments/finance/summary");
  });

  it("rechecks a personal grant without requiring logout", async () => {
    const grants = { read: false, write: false };
    setup("manager", "/staff/finance", grants);
    render(<App />);
    const retry = await screen.findByRole("button", { name: "بررسی دوبارهٔ مجوز مالی" });
    grants.read = true;
    fireEvent.click(retry);
    await screen.findByRole("heading", { name: "گزارش مالی" });
    expect(screen.getByRole("button", { name: "مالی" })).toBeTruthy();
  });

  it("keeps ordinary payments accessible to an ungranted manager", async () => {
    const calls = setup("manager", "/staff/payments", { read: false, write: false });
    render(<App />);
    await screen.findByRole("heading", { name: "پرداخت حضوری" });
    expect(screen.getByRole("button", { name: "پرداخت‌ها" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "مالی" })).toBeNull();
    expect(calls).not.toContain("/api/v1/payments/finance/summary");
  });
});
