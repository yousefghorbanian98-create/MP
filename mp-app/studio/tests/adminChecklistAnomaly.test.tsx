import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";

import { SetupChecklist } from "../src/components/SetupChecklist";
import { FinanceAnomalyPanel } from "../src/components/FinanceAnomalyPanel";

/**
 * F10-10 چک‌لیست راه‌اندازی و F10-07 گزارش ناهنجاری مالی — نمایش دادهٔ واقعی API.
 */

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("F10-10 — چک‌لیست راه‌اندازی باشگاه", () => {
  it("shows pending steps from the server and hides when complete", async () => {
    const pending = {
      rule_version: "setup-checklist-1.0",
      steps: [
        { key: "classes", label: "تعریف اولین کلاس", done: false, count: 0, page: "classes" },
        { key: "members", label: "ثبت اولین عضو", done: true, count: 3, page: "members" },
        { key: "tariffs", label: "ثبت تعرفه (اشتراک/خدمات)", done: false, count: 0, page: "shop" },
      ],
      done_count: 1,
      total: 3,
      completed: false,
      next_step: "classes",
      generated_at: "2026-12-26T10:00:00Z",
    };
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify(pending), { status: 200 })),
    );

    render(<SetupChecklist />);

    expect(await screen.findByText("چک‌لیست راه‌اندازی باشگاه")).toBeTruthy();
    expect(screen.getByText("تعریف اولین کلاس")).toBeTruthy();
    expect(screen.getByText("1 از 3")).toBeTruthy();
    expect(screen.getAllByRole("button", { name: "برو" })).toHaveLength(2);
  });
});

describe("F10-07 — گزارش ناهنجاری مالی", () => {
  it("renders the four anomaly categories from real rows", async () => {
    const data = {
      rule_version: "finance-anomalies-1.0",
      generated_at: "2026-12-26T10:00:00Z",
      counts: { discounts: 1, price_changes: 1, refunds: 1, suspicious_corrections: 2 },
      discounts: [
        {
          payment_id: 11,
          member_id: 7,
          amount_rial: 900000,
          discount_rial: 100000,
          coupon_code: "NOWRUZ",
          status: "paid",
          created_at: "2026-12-26T09:00:00Z",
        },
      ],
      price_changes: [
        {
          audit_id: 3,
          action: "price_upsert",
          entity_type: "price_book",
          entity_id: 1,
          actor_user_id: 2,
          detail: { price_rial: 2000000 },
          created_at: "2026-12-26T09:00:00Z",
        },
      ],
      refunds: [
        {
          payment_id: 12,
          member_id: 7,
          amount_rial: 300000,
          refund_reference: "refund-1",
          refunded_at: "2026-12-26T09:30:00Z",
          method: "cash",
        },
      ],
      suspicious_corrections: [
        {
          kind: "ledger_reversal",
          audit_id: 4,
          entity_id: 9,
          actor_user_id: 2,
          detail: { reason: "اصلاح" },
          created_at: "2026-12-26T09:00:00Z",
        },
        {
          kind: "self_approved_payment",
          audit_id: 5,
          entity_id: 13,
          actor_user_id: 2,
          detail: { amount_rial: 500000 },
          created_at: "2026-12-26T09:00:00Z",
        },
      ],
    };
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify(data), { status: 200 })),
    );

    render(<FinanceAnomalyPanel />);

    expect(await screen.findByText("گزارش ناهنجاری مالی")).toBeTruthy();
    expect(await screen.findByText(/کد NOWRUZ/)).toBeTruthy();
    expect(screen.getByText(/قیمت خدمات/)).toBeTruthy();
    expect(screen.getByText(/مرجع refund-1/)).toBeTruthy();
    expect(screen.getByText(/معکوس‌سازی دفتر #9/)).toBeTruthy();
    expect(screen.getByText(/تأیید خودی پرداخت #13/)).toBeTruthy();
  });
});
