/**
 * PROGRAM_REVIEW_SERVER_TRUTH — G10 (دور ۶/۹، STAFF-03 / PWA-42).
 *
 * کلاس خطا: تأیید/رد برنامه با دیالوگ مرورگریِ غیرقابل‌آزمون و پیام موفقیتِ
 * ساختگی از سوی کلاینت. سرور `status`/`approved_by`/`reject_reason` را برمی‌گرداند؛
 * UI باید همان را بگوید و اگر وضعیت مورد انتظار نبود، ادعای موفقیت نکند.
 *
 * قفل‌ها:
 *   ۱. هیچ‌جای `src/` از `window.prompt|confirm|alert` استفاده نمی‌شود (Q11).
 *   ۲. تأیید: POST سپس بازخوانی (`onSettled`) و متن از `status` سرور.
 *   ۳. تأییدِ ناموفق از دید سرور (`draft`) ⇒ «تأیید ثبت نشد»، نه موفقیت.
 *   ۴. رد: بدنهٔ `{reason}` ≥۳؛ دلیل کوتاه هیچ درخواستی نمی‌فرستد.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ProgramReviewActions } from "../src/components/ProgramReviewActions";

function walk(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, acc);
    else if (/\.(ts|tsx)$/.test(entry)) acc.push(full);
  }
  return acc;
}

function stripComments(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/[^\n]*/g, "$1");
}

function reply(status: number, body: unknown): Response {
  return { ok: status >= 200 && status < 300, status, json: async () => body } as Response;
}

interface Call {
  method: string;
  path: string;
  body: string | null;
}

function stubApi(payload: unknown) {
  const calls: Call[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const raw = input instanceof Request ? input.url : String(input);
      const url = new URL(raw, window.location.href);
      calls.push({
        method: (init?.method ?? "GET").toUpperCase(),
        path: url.pathname,
        body: typeof init?.body === "string" ? init.body : null,
      });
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

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("PROGRAM_REVIEW_SERVER_TRUTH", () => {
  it("منبع UI هیچ دیالوگ مرورگری (prompt/confirm/alert) ندارد", () => {
    const offenders = walk(join(process.cwd(), "src"))
      .filter((file) => /window\.(prompt|confirm|alert)\s*\(/.test(stripComments(readFileSync(file, "utf8"))));
    expect(offenders.map((f) => f.replace(process.cwd(), ""))).toEqual([]);
  });

  it("تأیید: POST سپس بازخوانی و متن از status سرور", async () => {
    const calls = stubApi({ id: 9, status: "approved", approved_by: 5, reject_reason: "" });
    const onSettled = vi.fn();
    render(<ProgramReviewActions programId={9} onSettled={onSettled} />);

    fireEvent.click(screen.getByRole("button", { name: "تأیید" }));

    const result = await screen.findByTestId("program-action-result");
    expect(result.textContent).toContain("تأیید ثبت شد");
    expect(result.textContent).toContain("approved");
    expect(result.textContent).toContain("#5");
    expect(calls[0]).toMatchObject({ method: "POST", path: "/api/v1/programs/9/approve" });
    expect(onSettled).toHaveBeenCalledTimes(1);
  }, 15000);

  it("اگر سرور وضعیت approved ندهد، ادعای موفقیت ساخته نمی‌شود", async () => {
    stubApi({ id: 9, status: "draft", approved_by: null, reject_reason: "" });
    render(<ProgramReviewActions programId={9} onSettled={() => {}} />);

    fireEvent.click(screen.getByRole("button", { name: "تأیید" }));

    const result = await screen.findByTestId("program-action-result");
    expect(result.textContent).toContain("تأیید ثبت نشد");
    expect(result.textContent).toContain("draft");
    expect(result.textContent).not.toContain("تأیید ثبت شد");
  }, 15000);

  it("رد: دلیل ≥۳ در بدنه، بازخوانی بعد از نوشتن، و دلیل کوتاه هیچ درخواستی نمی‌فرستد", async () => {
    const calls = stubApi({ id: 9, status: "rejected", reject_reason: "حجم هفتهٔ سوم زیاد است" });
    const onSettled = vi.fn();
    render(<ProgramReviewActions programId={9} onSettled={onSettled} />);

    fireEvent.click(screen.getByRole("button", { name: "رد" }));
    const field = await screen.findByLabelText("دلیل رد برنامه");

    fireEvent.change(field, { target: { value: "بد" } });
    fireEvent.click(screen.getByRole("button", { name: "ثبت رد" }));
    expect(calls.some((c) => c.method === "POST")).toBe(false);

    fireEvent.change(field, { target: { value: "حجم هفتهٔ سوم زیاد است" } });
    fireEvent.click(screen.getByRole("button", { name: "ثبت رد" }));

    const result = await screen.findByTestId("program-action-result");
    expect(result.textContent).toContain("رد ثبت شد");
    expect(result.textContent).toContain("rejected");

    const post = calls.find((c) => c.method === "POST");
    expect(post?.path).toBe("/api/v1/programs/9/reject");
    const body = JSON.parse(post!.body ?? "{}") as { reason?: string };
    expect((body.reason ?? "").length).toBeGreaterThanOrEqual(3);
    expect(onSettled).toHaveBeenCalledTimes(1);
  }, 15000);
});
