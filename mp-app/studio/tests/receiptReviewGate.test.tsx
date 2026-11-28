/**
 * RECEIPT_REVIEW_CONTRACT (دور ۵/۹، STAFF-05/PWA-44) — دروازهٔ برداری.
 *
 * کلاس خطایی که این گیت می‌بندد: «بررسی فیش» به مسیر نوشتنیِ بی‌دلیل/بی‌بازخوانی
 * یا به `verify` (که نه دلیل می‌گیرد و نه actor/audit دارد) بلغزد، یا UI ردیف را
 * خوش‌بینانه حذف کند و وضعیت را از خودش بگوید.
 *
 * قفل‌ها:
 *   ۱. مسیر بررسی فیش هرگز `verifyPayment` را صدا نمی‌زند (تأیید/رد، نه verify).
 *   ۲. تأیید و رد، همیشه بعد از خودشان یک بازخوانی صف دارند (`await load()`).
 *   ۳. بدنهٔ رد دلیل ≥۳ کاراکتر دارد و بدنهٔ تأیید دلیل جعلی ندارد.
 *   ۴. متن نتیجهٔ نمایشی از `status` پاسخ سرور ساخته می‌شود، نه از فرض کلاینت.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ReceiptQueue } from "../src/components/ReceiptQueue";

const SRC = join(process.cwd(), "src", "components", "ReceiptQueue.tsx");

function stripComments(source: string): string {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/[^\n]*/g, "$1");
}

const ROW = {
  id: 42,
  member_id: 7,
  amount_rial: 2_500_000,
  method: "card_to_card",
  status: "in_review",
  reference_id: "",
  description: "",
  paid_at: null,
};

interface Call {
  method: string;
  path: string;
  body: string | null;
}

function reply(status: number, body: unknown): Response {
  return { ok: status >= 200 && status < 300, status, json: async () => body } as Response;
}

function stubApi(state: { rows: unknown[]; rejectStatus?: string }) {
  const calls: Call[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const raw = input instanceof Request ? input.url : String(input);
      const url = new URL(raw, window.location.href);
      const method = (init?.method ?? "GET").toUpperCase();
      calls.push({
        method,
        path: `${url.pathname}${url.search}`,
        body: typeof init?.body === "string" ? init.body : null,
      });
      if (url.pathname === "/api/v1/payments" && method === "GET") return reply(200, state.rows);
      if (url.pathname.endsWith("/approve") && method === "POST") {
        state.rows = [];
        return reply(200, { id: 42, status: "paid", membership_id: null });
      }
      if (url.pathname.endsWith("/reject") && method === "POST") {
        state.rows = [];
        return reply(200, {
          payment_id: 42,
          status: state.rejectStatus ?? "failed",
          review_id: "rv-1",
        });
      }
      return reply(404, { error: { message: "unexpected" } });
    }),
  );
  return calls;
}

// jsdom این API را ندارد و antd (Table/Modal) هنگام mount صدایش می‌زند.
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

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("RECEIPT_REVIEW_CONTRACT", () => {
  it("منبع کامپوننت verify را صدا نمی‌زند و بعد از هر نوشتن بازخوانی دارد", () => {
    const source = stripComments(readFileSync(SRC, "utf8"));
    expect(source).not.toContain("verifyPayment");
    // یک `load` تعریف و دو فراخوانی (approve/reject) ⇒ حداقل سه ظهور.
    expect(source.match(/load\(\)/g)?.length ?? 0).toBeGreaterThanOrEqual(3);
    expect(source).toContain("fetchReviewQueue");
  });

  it("تأیید: POST بدون دلیل، سپس بازخوانی صف و نمایش وضعیت سرور", async () => {
    const calls = stubApi({ rows: [ROW] });
    render(<ReceiptQueue />);

    await screen.findByText("۲٬۵۰۰٬۰۰۰ ریال");
    fireEvent.click(screen.getByRole("button", { name: "تأیید" }));
    fireEvent.click(await screen.findByRole("button", { name: "تأیید کن" }));

    const result = await screen.findByTestId("review-result-42");
    expect(result.textContent).toContain("paid");

    const postIndex = calls.findIndex((c) => c.method === "POST" && c.path.endsWith("/approve"));
    expect(postIndex).toBeGreaterThanOrEqual(0);
    expect(calls[postIndex].body ?? "{}").not.toContain("reason");
    const getAfter = calls.findIndex(
      (c, i) => i > postIndex && c.method === "GET" && c.path.startsWith("/api/v1/payments"),
    );
    expect(getAfter).toBeGreaterThan(postIndex);
  }, 15000);

  it("رد: دلیل ≥۳ کاراکتر در بدنه و نتیجه از status سرور", async () => {
    const calls = stubApi({ rows: [ROW], rejectStatus: "failed" });
    render(<ReceiptQueue />);

    await screen.findByText("۲٬۵۰۰٬۰۰۰ ریال");
    fireEvent.click(screen.getByRole("button", { name: "رد" }));
    fireEvent.change(await screen.findByLabelText("دلیل رد فیش"), {
      target: { value: "مبلغ فیش با تراکنش بانکی نمی‌خواند" },
    });
    fireEvent.click(screen.getByRole("button", { name: "ثبت رد" }));

    const result = await screen.findByTestId("review-result-42");
    expect(result.textContent).toContain("failed");

    const post = calls.find((c) => c.method === "POST" && c.path.endsWith("/reject"));
    expect(post).toBeDefined();
    const body = JSON.parse(post!.body ?? "{}") as { reason?: string };
    expect((body.reason ?? "").length).toBeGreaterThanOrEqual(3);
    await waitFor(() =>
      expect(
        calls.filter((c) => c.method === "GET" && c.path.startsWith("/api/v1/payments")).length,
      ).toBeGreaterThanOrEqual(2),
    );
  }, 15000);

  it("دلیل کوتاه هیچ درخواستی نمی‌فرستد", async () => {
    const calls = stubApi({ rows: [ROW] });
    render(<ReceiptQueue />);

    await screen.findByText("۲٬۵۰۰٬۰۰۰ ریال");
    fireEvent.click(screen.getByRole("button", { name: "رد" }));
    const field = await screen.findByLabelText("دلیل رد فیش");
    fireEvent.change(field, { target: { value: "بد" } });
    const submit = screen.getByRole("button", { name: "ثبت رد" });
    fireEvent.click(submit);

    expect(calls.some((c) => c.method === "POST")).toBe(false);
    expect(screen.queryByTestId("review-result-42")).toBeNull();
  }, 15000);
});
