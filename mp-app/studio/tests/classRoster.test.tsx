import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

import { Classes } from "../src/pages/Classes";

/**
 * F10-13 — فهرست نام‌دار رزروها و لیست انتظار کلاس از `GET /classes/{id}/roster`.
 * فقط با درخواست کاربر خوانده می‌شود و نام/وضعیت/ترتیب از پاسخ سرور می‌آید.
 */

function reply(body: unknown): Response {
  return { ok: true, status: 200, json: async () => body } as Response;
}

const CLASSES = [
  {
    id: 3,
    name: "کراس‌فیت صبح",
    capacity: 1,
    schedule_text: "شنبه ۰۷:۰۰",
    coach_id: 9,
    confirmed: 1,
    waitlisted: 1,
    seats_left: 0,
  },
];

const ROSTER = {
  class_id: 3,
  name: "کراس‌فیت صبح",
  capacity: 1,
  confirmed_count: 1,
  waitlisted_count: 1,
  seats_left: 0,
  confirmed: [
    {
      booking_id: 10,
      member_id: 1,
      full_name: "سارا اول",
      status: "confirmed",
      booked_at: "2026-12-27T06:00:00Z",
    },
  ],
  waitlisted: [
    {
      booking_id: 11,
      member_id: 2,
      full_name: "امیر دوم",
      status: "waitlisted",
      booked_at: "2026-12-27T06:05:00Z",
    },
  ],
  rule_version: "class-roster-1.0",
};

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("mp_token", `header.${btoa(JSON.stringify({ role: "coach" }))}.signature`);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  localStorage.clear();
});

describe("Classes roster (F10-13)", () => {
  it("loads the named roster on demand and shows waitlist order from the server", async () => {
    const calls: string[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = input instanceof Request ? input.url : String(input);
        calls.push(url);
        if (url.includes("/classes/3/roster")) return reply(ROSTER);
        if (url.includes("/classes")) return reply(CLASSES);
        if (url.includes("/admin/checkins")) return reply({ items: [], rule_version: "x", generated_at: "x" });
        throw new Error(`Unexpected request: ${url}`);
      }),
    );

    render(<Classes />);
    await screen.findByText("کراس‌فیت صبح");
    expect(calls.some((c) => c.includes("/roster"))).toBe(false);

    fireEvent.click(screen.getByTestId("roster-3"));

    await waitFor(() => expect(screen.getByText("سارا اول — تأییدشده")).toBeTruthy());
    expect(calls.some((c) => c.includes("/api/v1/classes/3/roster"))).toBe(true);
    expect(screen.getByText("امیر دوم — لیست انتظار")).toBeTruthy();
    expect(screen.getByText(/۱ تأییدشده/)).toBeTruthy();
    expect(screen.getByText(/۱ در انتظار/)).toBeTruthy();

    // دوباره کلیک = بستن فهرست بدون درخواست تازه.
    fireEvent.click(screen.getByTestId("roster-3"));
    await waitFor(() => expect(screen.queryByTestId("roster-panel-3")).toBeNull());
  });
});
