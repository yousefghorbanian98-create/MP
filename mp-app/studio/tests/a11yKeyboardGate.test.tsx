/**
 * A11Y_KEYBOARD_AND_RTL — G12 (دور ۸/۹، STAFF-08 / PWA-47).
 *
 * کلاس خطا: تعامل فقط با ماوس ممکن باشد (دیالوگ با Esc بسته نشود)، سند RTL/فارسی
 * نباشد، یا کنترل بی‌نامِ صفحه‌خوان‌ناپذیر اضافه شود.
 *
 * قفل‌ها:
 *   ۱. سند `lang="fa" dir="rtl"` و پوستهٔ اصلی `dir="rtl"` دارد.
 *   ۲. دیالوگ «رد برنامه» با Esc بسته می‌شود و فوکوس را از دست نمی‌دهد.
 *   ۳. دیالوگ «رد فیش» هم با Esc بسته می‌شود.
 *   ۴. دکمه‌های نوار بازبینی نام دسترس‌پذیر دارند (نه آیکنِ بی‌نام).
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ProgramReviewActions } from "../src/components/ProgramReviewActions";
import { ReceiptQueue } from "../src/components/ReceiptQueue";

function reply(status: number, body: unknown): Response {
  return { ok: status >= 200 && status < 300, status, json: async () => body } as Response;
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
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL) => {
      const url = new URL(input instanceof Request ? input.url : String(input), window.location.href);
      if (url.pathname === "/api/v1/payments") return reply(200, [ROW]);
      return reply(200, {});
    }),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe("A11Y_KEYBOARD_AND_RTL", () => {
  it("سند فارسی و RTL است و پوسته هم dir=rtl دارد", () => {
    const html = readFileSync(join(process.cwd(), "index.html"), "utf8");
    expect(html).toMatch(/<html[^>]*lang="fa"/);
    expect(html).toMatch(/<html[^>]*dir="rtl"/);
    const app = readFileSync(join(process.cwd(), "src", "App.tsx"), "utf8");
    expect(app).toContain('dir="rtl"');
  });

  it("دیالوگ رد برنامه با Esc بسته می‌شود", async () => {
    render(<ProgramReviewActions programId={9} onSettled={() => {}} />);

    fireEvent.click(screen.getByRole("button", { name: "رد" }));
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeTruthy();

    fireEvent.keyDown(dialog, { key: "Escape", code: "Escape", keyCode: 27, which: 27 });
    await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  }, 15000);

  it("دیالوگ رد فیش با Esc بسته می‌شود", async () => {
    render(<ReceiptQueue />);

    await screen.findByText("۲٬۵۰۰٬۰۰۰ ریال");
    fireEvent.click(screen.getByRole("button", { name: "رد" }));
    const dialog = await screen.findByRole("dialog");
    fireEvent.keyDown(dialog, { key: "Escape", code: "Escape", keyCode: 27, which: 27 });
    await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  }, 15000);

  it("دکمه‌های بازبینی نام دسترس‌پذیر دارند", async () => {
    render(<ReceiptQueue />);

    await screen.findByText("۲٬۵۰۰٬۰۰۰ ریال");
    for (const name of ["تأیید", "رد", "بازخوانی"]) {
      expect(screen.getByRole("button", { name })).toBeTruthy();
    }
  }, 15000);
});
