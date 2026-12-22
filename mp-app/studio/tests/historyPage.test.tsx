import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { History } from "../src/pages/History";
import {
  HISTORY_ROLE_POLICY,
  historyPolicyFor,
  validateHistoryFilters,
  visiblePresets,
  type HistoryFilters,
} from "../src/lib/historyPolicy";
import { canSeePage } from "../src/lib/roleNav";

/**
 * WC-407 / G-04 — تاریخچهٔ یکپارچه.
 *
 * چه چیزی را قفل می‌کند:
 * - گیت نقش صفحه (عضو نمی‌بیند؛ پذیرش/مربی/سرپرست/ادمین/مالک می‌بینند).
 * - UI فقط بازه/رویداد/روش مجاز نقش را پیشنهاد می‌دهد (مربی: فقط ۷ روز و ورود).
 * - بازهٔ ممنوع هرگز به سرور فرستاده نمی‌شود و پیام روشن می‌دهد.
 * - درخواست با پارامترهای درست و هدر نشست ارسال می‌شود.
 * - ۴۰۳ سرور و حالت خالی درست نمایش داده می‌شوند.
 */

type Call = { url: string; method: string; auth: string | null };

function stub(routes: { match: RegExp; body: unknown; status?: number }[]) {
  const calls: Call[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === "string" ? input : input.toString();
      const method = (init?.method ?? "GET").toUpperCase();
      const headers = (init?.headers ?? {}) as Record<string, string>;
      calls.push({ url, method, auth: headers.Authorization ?? headers.authorization ?? null });
      const hit = routes.find((r) => r.match.test(`${method} ${url}`));
      if (!hit) throw new Error(`unexpected ${method} ${url}`);
      return new Response(JSON.stringify(hit.body), { status: hit.status ?? 200 });
    }),
  );
  return calls;
}

const tokenFor = (role: string) => `h.${btoa(JSON.stringify({ role }))}.s`;

const paymentEvent = {
  event_type: "payment",
  id: 11,
  member_id: 7,
  member_name: "سارا تست",
  occurred_at: "2026-12-20T09:00:00+00:00",
  method: "card_to_card",
  amount_rial: 2_500_000,
  status: "paid",
  reference_id: "REF-11",
  description: "اشتراک ماهانه",
  result: null,
  denial_reason: "",
  checked_out_at: null,
};

const response = (items: unknown[]) => ({
  items,
  count: items.length,
  from_date: "2026-12-15",
  to_date: "2026-12-21",
  event_type: "all",
  method: null,
  member_id: null,
  limits: { max_range_days: null, events: ["payment", "checkin"], methods: [] },
  rule_version: "history-1.0",
  generated_at: "2026-12-21T09:00:00+00:00",
});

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
  localStorage.setItem("mp_token", tokenFor("super_admin"));
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  localStorage.clear();
});

describe("History — گیت نقش و سیاست", () => {
  it("عضو صفحهٔ تاریخچه را نمی‌بیند و هیچ درخواستی نمی‌فرستد", async () => {
    localStorage.setItem("mp_token", tokenFor("member"));
    const calls = stub([{ match: /GET .*\/history/, body: response([]) }]);
    render(<History />);
    expect(screen.getByRole("alert").textContent).toContain("تاریخچه برای نقش شما مجاز نیست");
    expect(calls.length).toBe(0);
    expect(canSeePage("history", "member")).toBe(false);
    expect(canSeePage("history", "reception")).toBe(true);
    expect(canSeePage("history", "coach")).toBe(true);
  });

  it("سیاست نقش با سرور هم‌خوان است: مربی ۷ روز/فقط حضور، پذیرش ۳۰، سرپرست ۹۰", () => {
    expect(HISTORY_ROLE_POLICY.super_admin.maxRangeDays).toBeNull();
    expect(HISTORY_ROLE_POLICY.admin.maxRangeDays).toBeNull();
    expect(HISTORY_ROLE_POLICY.manager.maxRangeDays).toBe(90);
    expect(HISTORY_ROLE_POLICY.reception.maxRangeDays).toBe(30);
    expect(HISTORY_ROLE_POLICY.coach.maxRangeDays).toBe(7);
    expect(HISTORY_ROLE_POLICY.coach.events).toEqual(["checkin"]);
    expect(visiblePresets(historyPolicyFor("coach")).map((p) => p.days)).toEqual([1, 7]);
    expect(visiblePresets(historyPolicyFor("reception")).map((p) => p.days)).toEqual([1, 7, 30]);
  });

  it("اعتبارسنجی UI بازهٔ ممنوع/آینده/معکوس را رد می‌کند و بازهٔ مجاز را می‌پذیرد", () => {
    const base: HistoryFilters = {
      from: "2026-12-15",
      to: "2026-12-21",
      eventType: "all",
      method: "",
      memberId: "",
    };
    const coach = historyPolicyFor("coach");
    expect(validateHistoryFilters({ ...base, from: "2026-12-14" }, coach, "2026-12-21")).toContain(
      "حداکثر ۷ روز",
    );
    expect(validateHistoryFilters(base, coach, "2026-12-21")).toBeNull();
    expect(
      validateHistoryFilters({ ...base, eventType: "payment" }, coach, "2026-12-21"),
    ).toContain("نوع رویداد");
    expect(
      validateHistoryFilters({ ...base, method: "cash" }, coach, "2026-12-21"),
    ).toContain("روش");
    expect(
      validateHistoryFilters({ ...base, from: "2026-12-21", to: "2026-12-20" }, coach, "2026-12-21"),
    ).toContain("قبل یا مساوی");
    expect(
      validateHistoryFilters({ ...base, to: "2026-12-22" }, coach, "2026-12-21"),
    ).toContain("بعد از امروز");
    expect(
      validateHistoryFilters({ ...base, memberId: "abc" }, coach, "2026-12-21"),
    ).toContain("عدد مثبت");
  });
});

describe("History — درخواست و نمایش", () => {
  it("درخواست با هدر نشست و پارامترهای فیلتر ارسال می‌شود و ردیف نمایش داده می‌شود", async () => {
    const calls = stub([{ match: /GET .*\/history\?/, body: response([paymentEvent]) }]);
    render(<History />);

    await waitFor(() => expect(screen.getByText("سارا تست")).toBeTruthy());
    expect(calls[0].auth).toBe(`Bearer ${tokenFor("super_admin")}`);
    expect(calls[0].url).toContain("/api/v1/history?");
    expect(calls[0].url).toContain("from=");
    expect(calls[0].url).toContain("to=");
    expect(screen.getByText(/۲٬۵۰۰٬۰۰۰/)).toBeTruthy();
    expect(screen.getByText(/پرداخت‌شده/)).toBeTruthy();
    expect(screen.getByText("REF-11")).toBeTruthy();

    fireEvent.change(screen.getByLabelText("شناسهٔ عضو"), { target: { value: "7" } });
    fireEvent.click(screen.getByRole("button", { name: "نمایش تاریخچه" }));

    await waitFor(() => expect(calls.length).toBeGreaterThan(1));
    expect(calls[calls.length - 1].url).toContain("member_id=7");
  }, 20000);

  it("مربی گزینه‌های پرداخت و بازه‌های بلندتر از ۷ روز را نمی‌بیند", async () => {
    localStorage.setItem("mp_token", tokenFor("coach"));
    stub([{ match: /GET .*\/history/, body: response([]) }]);
    render(<History />);

    await waitFor(() => expect(screen.getByText(/رخدادی ثبت نشده/)).toBeTruthy());
    expect(screen.queryByRole("button", { name: "پرداخت" })).toBeNull();
    expect(screen.queryByRole("button", { name: "۹۰ روز" })).toBeNull();
    expect(screen.queryByRole("button", { name: "نقدی" })).toBeNull();
    expect(screen.getByRole("button", { name: "۷ روز" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "QR" })).toBeTruthy();
    expect(screen.getByText(/حداکثر ۷ روز/)).toBeTruthy();
  }, 20000);

  it("۴۰۳ سرور عیناً نمایش داده می‌شود، نه موفقیت خاموش", async () => {
    stub([
      {
        match: /GET .*\/history/,
        status: 403,
        body: { error: { message: "بازهٔ تاریخ برای این نقش حداکثر ۳۰ روز است" } },
      },
    ]);
    render(<History />);

    await waitFor(() =>
      expect(screen.getByText(/بازهٔ تاریخ برای این نقش حداکثر ۳۰ روز است/)).toBeTruthy(),
    );
  }, 20000);
});
