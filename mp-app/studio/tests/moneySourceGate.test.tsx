/**
 * MONEY_SERVER_SOURCE — G11 (دور ۷/۹، STAFF-06 / PWA-45).
 *
 * کلاس خطا: عدد مالی از جمع کلاینتی یا از «صفر فرض‌شده» بیاید، به‌جای فیلد سرور.
 * قواعد ثابت پروژه: عدد همیشه منبع سروری دارد؛ مقدار نامعلوم «—» است نه ۰.
 *
 * قفل‌ها:
 *   ۱. هیچ‌کدام از سطوح مالی مبلغ را با `reduce`/جمع دستی نمی‌سازند.
 *   ۲. `Expenses` وقتی سرور `total_rial` را نمی‌دهد «—» نشان می‌دهد، نه ۰.
 *   ۳. `Expenses` جمع را از `by_category` سرور نمایش می‌دهد و ردیف نمونه نمی‌سازد.
 *   ۴. `PeriodReportPanel` وقتی سرور `profit_rial` را null می‌دهد، سود قطعی نشان نمی‌دهد.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Expenses } from "../src/pages/Expenses";
import { PeriodReportPanel } from "../src/components/PeriodReportPanel";

const MONEY_SURFACES = [
  "src/pages/Expenses.tsx",
  "src/pages/Analytics.tsx",
  "src/pages/Finance.tsx",
  "src/components/PeriodReportPanel.tsx",
  "src/components/LedgerPanel.tsx",
];

function stripComments(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/[^\n]*/g, "$1");
}

function reply(status: number, body: unknown): Response {
  return { ok: status >= 200 && status < 300, status, json: async () => body } as Response;
}

function stubApi(payload: unknown) {
  const calls: string[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const raw = input instanceof Request ? input.url : String(input);
      calls.push(`${(init?.method ?? "GET").toUpperCase()} ${new URL(raw, window.location.href).pathname}`);
      return reply(200, payload);
    }),
  );
  return calls;
}

if (typeof window.matchMedia !== "function") {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList,
  });
}

beforeEach(() => {
  localStorage.setItem("mp_token", "t");
});

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe("MONEY_SERVER_SOURCE", () => {
  it("هیچ سطح مالی جمع دستی مبلغ نمی‌سازد", () => {
    const offenders = MONEY_SURFACES.filter((rel) => {
      const source = stripComments(readFileSync(join(process.cwd(), rel), "utf8"));
      return /\.reduce\(/.test(source) || /total_rial\s*[+-]/.test(source);
    });
    expect(offenders).toEqual([]);
  });

  it("Expenses با total_rial غایب «—» نشان می‌دهد، نه صفر", async () => {
    stubApi({ count: 0, by_category: [], items: [] });
    render(<Expenses />);

    const total = await screen.findByText(/جمع هزینهٔ دوره:/);
    expect(total.textContent).toContain("— ریال");
    // «۰ ردیف» شمارِ سرور است و مجاز؛ ادعای «۰ ریال» مبلغ ممنوع است.
    expect(total.textContent).not.toContain("۰ ریال");
  }, 15000);

  it("Expenses جمع را از by_category سرور نمایش می‌دهد", async () => {
    stubApi({
      count: 2,
      total_rial: 1_000_000,
      by_category: [{ category: "rent", label: "اجاره", count: 1, total_rial: 700_000 }],
      items: [],
    });
    render(<Expenses />);

    await screen.findByText(/اجاره/);
    expect(await screen.findByText("۷۰۰٬۰۰۰")).toBeTruthy();
    expect(screen.getByText(/جمع هزینهٔ دوره:/).textContent).toContain("۱٬۰۰۰٬۰۰۰");
  }, 15000);

  it("PeriodReportPanel سود را فقط وقتی سرور کامل و عددی داده باشد نشان می‌دهد", async () => {
    stubApi({
      kind: "month",
      label: "ماه جاری",
      timezone: "Asia/Tehran",
      start: "2026-11-01",
      end_exclusive: "2026-12-01",
      start_jalali: "1405/09/01",
      received_rial: 0,
      received_count: 0,
      refunds_rial: 0,
      refunds_count: 0,
      net_income_rial: 0,
      expenses_rial: 0,
      expenses_count: 0,
      profit_rial: null,
      undated_refunds_count: 2,
      complete: false,
    });
    render(<PeriodReportPanel />);

    // ناقص ⇒ «نامعلوم»، نه ۰ ریال.
    expect(await screen.findByText(/سود این دوره قطعی نیست/)).toBeTruthy();
    const body = document.body.textContent ?? "";
    expect(body).toContain("نامعلوم");
  }, 15000);

  it("PeriodReportPanel با complete=true و profit_rial=null «—» نشان می‌دهد", async () => {
    stubApi({
      kind: "month",
      label: "ماه جاری",
      timezone: "Asia/Tehran",
      start: "2026-11-01",
      end_exclusive: "2026-12-01",
      start_jalali: "1405/09/01",
      received_rial: 1000,
      received_count: 1,
      refunds_rial: 0,
      refunds_count: 0,
      net_income_rial: 1000,
      expenses_rial: 0,
      expenses_count: 0,
      profit_rial: null,
      undated_refunds_count: 0,
      complete: true,
    });
    render(<PeriodReportPanel />);

    const dd = await screen.findByText("سود خالص");
    expect(dd.parentElement?.textContent).toContain("—");
    expect(dd.parentElement?.textContent).not.toContain("۰ ریال");
  }, 15000);
});
