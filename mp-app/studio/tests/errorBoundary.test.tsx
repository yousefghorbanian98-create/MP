import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ErrorBoundary } from "../src/components/ErrorBoundary";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * مرز خطا — تست منفی، نه تست ادعا.
 *
 * سه چیزی که باید ثابت شود:
 *   ۱. استثنای رندرِ فرزند، صفحه را سفید نمی‌کند (UI جایگزین دیده می‌شود).
 *   ۲. پیام فنی/stack به کاربر نشان داده نمی‌شود.
 *   ۳. «تلاش دوباره» واقعاً درخت را از نو می‌سازد (خطا پاک می‌شود).
 *
 * چرا مهم: بدون این مرز، یک `TypeError` در هر کامپوننت، کل SPA را unmount
 * می‌کند و کاربر فقط پس‌زمینهٔ خالی می‌بیند — همان کلاس باگی که در بستهٔ
 * handoff با نام CRASH-2 ثبت شده بود.
 */

function Bomb(): JSX.Element {
  throw new TypeError("انفجار عمدی در رندر");
}

describe("ErrorBoundary", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("خطای رندر فرزند را مهار می‌کند و UI جایگزین نشان می‌دهد", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    render(
      <ErrorBoundary>
        <Bomb />
      </ErrorBoundary>,
    );

    expect(screen.getByTestId("error-boundary")).toBeTruthy();
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("این بخش بارگذاری نشد")).toBeTruthy();
    // پیام فنی نباید به کاربر برسد
    expect(screen.queryByText(/انفجار عمدی/)).toBeNull();
  });

  it("بدون خطا، فرزند را دست‌نخورده رندر می‌کند", () => {
    render(
      <ErrorBoundary>
        <p>محتوای سالم</p>
      </ErrorBoundary>,
    );
    expect(screen.getByText("محتوای سالم")).toBeTruthy();
    expect(screen.queryByTestId("error-boundary")).toBeNull();
  });

  it("«تلاش دوباره» حالت خطا را پاک می‌کند", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    let shouldThrow = true;
    function MaybeBomb(): JSX.Element {
      if (shouldThrow) throw new Error("شکست اول");
      return <p>بازیابی شد</p>;
    }

    render(
      <ErrorBoundary>
        <MaybeBomb />
      </ErrorBoundary>,
    );
    expect(screen.getByTestId("error-boundary")).toBeTruthy();

    shouldThrow = false;
    await userEvent.click(screen.getByRole("button", { name: "تلاش دوباره" }));

    expect(screen.queryByTestId("error-boundary")).toBeNull();
    expect(screen.getByText("بازیابی شد")).toBeTruthy();
  });

  it("fallback سفارشی و onError را می‌پذیرد", () => {
    const onError = vi.fn();
    render(
      <ErrorBoundary
        onError={onError}
        fallback={(reset) => (
          <button type="button" onClick={reset}>
            بازگشت سفارشی
          </button>
        )}
      >
        <Bomb />
      </ErrorBoundary>,
    );

    expect(screen.getByRole("button", { name: "بازگشت سفارشی" })).toBeTruthy();
    expect(onError).toHaveBeenCalledTimes(1);
    const [error] = onError.mock.calls[0];
    expect(error).toBeInstanceOf(TypeError);
  });

  it("ریشهٔ اپ واقعاً داخل مرز خطا رندر می‌شود (اتصال، نه فقط تعریف)", () => {
    // بدون این تست، کامپوننت می‌تواند وجود داشته باشد و هیچ‌جا وصل نباشد.
    const main = readFileSync(resolve(__dirname, "../src/main.tsx"), "utf8");
    expect(main).toContain('import { ErrorBoundary } from "./components/ErrorBoundary"');
    expect(main).toMatch(/<ErrorBoundary>\s*<App \/>\s*<\/ErrorBoundary>/);
  });
});
