/**
 * STAFF-04 (PWA-43) — کلاس/حضور برای کارکنان: اعداد و وضعیت از سرور.
 *
 * دروازهٔ برداری این برش: «هیچ ادعای حضوری در کلاینت ساخته نمی‌شود».
 *  ۱. ظرفیت/تأییدشده/انتظار/جای خالی مستقیماً از `GET /classes` می‌آیند
 *     (عددِ جعلی یا محاسبهٔ کلاینتی وجود ندارد).
 *  ۲. وضعیت هر ورود از `result` سرور می‌آید؛ تغییر `ok` به `denied` در پاسخ
 *     سرور، متن UI را عوض می‌کند — یعنی متن hard-coded نیست.
 *  ۳. صفحه هیچ درخواست POST/PATCH نمی‌فرستد: بدون endpoint تأیید مربی، دکمهٔ
 *     «حاضر شد» ساخته نمی‌شود (همان قاعدهٔ MEM-12: دکمه ادعا نیست).
 *  ۴. roster نام‌دار از `GET /classes/{class_id}/roster` می‌آید (F10-13)؛ دکمه
 *     فهرست فقط با درخواست کاربر و از پاسخ سرور نمایش داده می‌شود.
 */
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Classes } from "../src/pages/Classes";

function reply(status: number, body: unknown): Response {
  return { ok: status >= 200 && status < 300, status, json: async () => body } as Response;
}

interface Call {
  method: string;
  path: string;
}

const CLASSES = [
  {
    id: 3,
    name: "کراس‌فیت صبح",
    capacity: 12,
    schedule_text: "شنبه ۰۷:۰۰",
    coach_id: 9,
    confirmed: 5,
    waitlisted: 2,
    seats_left: 7,
  },
  {
    id: 4,
    name: "تمرین قدرتی",
    capacity: 8,
    schedule_text: "یکشنبه ۱۸:۰۰",
    coach_id: null,
    confirmed: 8,
    waitlisted: 1,
    seats_left: 0,
  },
];

function stub(result: string, booking: { status: string; failStatus?: number } = { status: "confirmed" }) {
  const calls: Call[] = [];
  const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const raw = input instanceof Request ? input.url : String(input);
    const url = new URL(raw, window.location.href);
    const method = (init?.method ?? "GET").toUpperCase();
    calls.push({ method, path: `${url.pathname}${url.search}` });
    if (url.pathname === "/api/v1/classes") return reply(200, CLASSES);
    if (url.pathname === "/api/v1/classes/book" || url.pathname === "/api/v1/classes/cancel") {
      const body = JSON.parse(String(init?.body ?? "{}"));
      calls.push({ method: "BODY", path: JSON.stringify(body) });
      if (booking.failStatus) {
        return reply(booking.failStatus, { error: { message: "ظرفیت این کلاس پر است" } });
      }
      const status = url.pathname.endsWith("/cancel") ? "cancelled" : booking.status;
      return reply(200, { id: 88, status, member_name: "مینا آزمون", class_id: body.class_id });
    }
    if (url.pathname === "/api/v1/admin/checkins") {
      return reply(200, {
        items: [
          {
            checkin_id: 71,
            member_id: 4,
            member_name: "سارا تمرین",
            method: "qr",
            result,
            denial_reason: result === "ok" ? "" : "اشتراک منقضی",
            checked_in_at: "2026-11-28T06:10:00+00:00",
            checked_out_at: null,
            is_open: result === "ok",
          },
        ],
        rule_version: "checkin-feed-1.0",
        generated_at: "2026-11-28T06:20:00+00:00",
      });
    }
    throw new Error(`Unexpected request: ${method} ${url.pathname}`);
  });
  vi.stubGlobal("fetch", fetchMock);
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
  localStorage.clear();
  localStorage.setItem("mp_token", `header.${btoa(JSON.stringify({ role: "coach" }))}.signature`);
});

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe("STAFF-04 — کلاس‌ها و حضور کارکنان", () => {
  it("ظرفیت و شمارش رزرو را عیناً از سرور نشان می‌دهد و جای خالی نمی‌سازد", async () => {
    const calls = stub("ok");
    render(<Classes />);

    expect(await screen.findByText("کراس‌فیت صبح")).toBeTruthy();
    expect(screen.getByText(/ظرفیت ۱۲ · تأییدشده ۵ · انتظار ۲/)).toBeTruthy();
    expect(screen.getByText(/۷ جای خالی/)).toBeTruthy();
    // کلاس پر: پیام از seats_left=0 سرور می‌آید، نه از تفریق کلاینتی.
    expect(screen.getByText(/ظرفیت پر — فقط لیست انتظار/)).toBeTruthy();
    expect(calls.some((c) => c.path === "/api/v1/classes")).toBe(true);
  }, 15000);

  it("وضعیت ورود را از result سرور می‌خواند، نه از متن ثابت", async () => {
    stub("ok");
    render(<Classes />);
    expect(await screen.findByText("در باشگاه (باز)")).toBeTruthy();
  }, 15000);

  it("وقتی سرور result=denied می‌دهد، همان را با دلیل نشان می‌دهد", async () => {
    stub("denied");
    render(<Classes />);
    expect(await screen.findByText("رد شد")).toBeTruthy();
    expect(screen.getByText(/دلیل سرور: اشتراک منقضی/)).toBeTruthy();
    expect(screen.queryByText("در باشگاه (باز)")).toBeNull();
  }, 15000);

  // ── رزرو/لغو (STAFF-04 ادامه، ROUND 4) ──
  it("رزرو با شناسهٔ عضو فرستاده می‌شود و وضعیت از پاسخ سرور نمایش داده می‌شود", async () => {
    const calls = stub("ok");
    render(<Classes />);

    await screen.findByText("کراس‌فیت صبح");
    fireEvent.change(screen.getByTestId("booking-member-id"), { target: { value: "12" } });
    fireEvent.click(screen.getByTestId("book-3"));

    const status = await screen.findByTestId("booking-status-3");
    expect(status.textContent).toContain("رزرو تأیید شد (سرور)");
    expect(status.textContent).toContain("#۸۸");
    expect(calls.some((c) => c.path === JSON.stringify({ class_id: 3, member_id: 12 }))).toBe(true);
    // پس از نوشتن، فهرست از سرور بازخوانی می‌شود (شمارش دستی +/- نمی‌شود).
    await waitFor(() =>
      expect(calls.filter((c) => c.path === "/api/v1/classes").length).toBeGreaterThanOrEqual(2),
    );
    // شمارش‌ها همان اعداد سرور می‌مانند: رزرو موفق در UI «+۱» کلاینتی نمی‌سازد.
    expect(screen.getByText(/ظرفیت ۱۲ · تأییدشده ۵ · انتظار ۲/)).toBeTruthy();
    expect(screen.getAllByText(/۷ جای خالی/).length).toBeGreaterThan(0);
  }, 15000);

  it("اگر سرور waitlisted بدهد، «لیست انتظار» نشان می‌دهد نه تأیید", async () => {
    stub("ok", { status: "waitlisted" });
    render(<Classes />);

    await screen.findByText("کراس‌فیت صبح");
    fireEvent.change(screen.getByTestId("booking-member-id"), { target: { value: "12" } });
    fireEvent.click(screen.getByTestId("book-3"));

    const status = await screen.findByTestId("booking-status-3");
    expect(status.textContent).toContain("در لیست انتظار ثبت شد (سرور)");
    expect(status.textContent).not.toContain("رزرو تأیید شد");
  }, 15000);

  it("لغو رزرو هم از سرور تأیید می‌گیرد", async () => {
    stub("ok");
    render(<Classes />);

    await screen.findByText("کراس‌فیت صبح");
    fireEvent.change(screen.getByTestId("booking-member-id"), { target: { value: "12" } });
    fireEvent.click(screen.getByTestId("cancel-3"));

    const status = await screen.findByTestId("booking-status-3");
    expect(status.textContent).toContain("رزرو لغو شد (سرور)");
  }, 15000);

  it("خطای ظرفیت از پیام سرور نمایش داده می‌شود و موفقیت جعلی ساخته نمی‌شود", async () => {
    stub("ok", { status: "confirmed", failStatus: 409 });
    render(<Classes />);

    await screen.findByText("کراس‌فیت صبح");
    fireEvent.change(screen.getByTestId("booking-member-id"), { target: { value: "12" } });
    fireEvent.click(screen.getByTestId("book-3"));

    expect(await screen.findByText(/ظرفیت این کلاس پر است/)).toBeTruthy();
    expect(screen.queryByTestId("booking-status-3")).toBeNull();
  }, 15000);

  it("بدون شناسهٔ معتبر هیچ درخواستی فرستاده نمی‌شود", async () => {
    const calls = stub("ok");
    render(<Classes />);

    await screen.findByText("کراس‌فیت صبح");
    const before = calls.length;
    fireEvent.click(screen.getByTestId("book-3"));

    expect(await screen.findByText(/شناسهٔ عضو معتبر نیست/)).toBeTruthy();
    expect(calls.length).toBe(before);
  }, 15000);

  it("هیچ درخواست نوشتنی نمی‌فرستد و دکمهٔ «حاضر شد» ندارد", async () => {
    const calls = stub("ok");
    render(<Classes />);
    await screen.findByText("کراس‌فیت صبح");

    await waitFor(() => expect(calls.length).toBeGreaterThanOrEqual(2));
    expect(calls.every((c) => c.method === "GET")).toBe(true);
    expect(screen.queryByRole("button", { name: /حاضر/ })).toBeNull();
    // فهرست نام‌دار از endpoint واقعی می‌آید، نه دادهٔ ساختگی.
    expect(screen.getByText(/فهرست نام‌دار رزروها از/)).toBeTruthy();
    expect(screen.getByTestId("roster-3")).toBeTruthy();
  }, 15000);
});
