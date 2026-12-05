import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { ScheduleTimeline } from "../src/components/ScheduleTimeline";

/**
 * قراردادِ `GET /classes` — تست منفی برای همان باگی که در ۲۰۲۶-۱۱-۲۷ پیدا شد.
 *
 * باگ: کد بدون بررسی، `await r.json()` را `as ClassRow[]` می‌گرفت. با پاسخِ
 * شیء ({items: []})، `rows.length` عدد نبود و `undefined.toLocaleString`
 * رخ می‌داد؛ چون ErrorBoundary هم نبود، کل SPA سفید می‌شد.
 *
 * ایندو تست قفل می‌کنند که:
 *   • پاسخ غیرآرایه → پیام قابل‌خواندن، بدون استثنای رهاشده
 *   • پاسخ آرایه → همان رفتار قبلی (کارت با تعداد کلاس)
 */

function jsonResponse(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

describe("ScheduleTimeline — قرارداد پاسخ", () => {
  beforeEach(() => {
    localStorage.setItem("mp_token", "header.e30.signature");
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it("پاسخ غیرآرایه را به پیام کاربر تبدیل می‌کند، نه کرش", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => jsonResponse({ items: [] })));

    render(<ScheduleTimeline />);

    expect(await screen.findByText("پاسخ کلاس‌ها قالب درست ندارد")).toBeTruthy();
  });

  it("آرایهٔ خالی را صادقانه «هیچ کلاسی» نشان می‌دهد", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => jsonResponse([])));

    render(<ScheduleTimeline />);

    expect(await screen.findByText(/هیچ کلاسی تعریف نشده/)).toBeTruthy();
    expect(screen.getByText("۰ کلاس")).toBeTruthy();
  });
});
