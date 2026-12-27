import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { NumberTicker } from "../src/components/ui/NumberTicker";

function motionPreference(reduced: boolean) {
  const query = {
    matches: reduced,
    media: "(prefers-reduced-motion: reduce)",
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  } as unknown as MediaQueryList;
  vi.stubGlobal("matchMedia", vi.fn(() => query));
  vi.stubGlobal("IntersectionObserver", undefined);
}

afterEach(() => vi.unstubAllGlobals());

describe("NumberTicker localized values", () => {
  it("keeps Persian digits in both the accessible value and visual columns", () => {
    motionPreference(true);
    const raf = vi.fn(() => 1);
    vi.stubGlobal("requestAnimationFrame", raf);
    const { container } = render(<NumberTicker value={1234} locale="fa-IR" />);

    const value = new Intl.NumberFormat("fa-IR").format(1234);
    expect(screen.getByText(value)).toBeTruthy();
    const root = container.querySelector(".ui-nt");
    expect(root?.getAttribute("aria-live")).toBe("polite");
    expect(root?.getAttribute("aria-atomic")).toBe("true");
    const columns = container.querySelectorAll(".ui-nt__col");
    expect(columns).toHaveLength(4);
    expect(columns[0].querySelectorAll(".ui-nt__cell")[1].textContent).toBe("۱");
    expect(columns[1].querySelectorAll(".ui-nt__cell")[2].textContent).toBe("۲");
    expect(columns[2].querySelectorAll(".ui-nt__cell")[3].textContent).toBe("۳");
    expect(columns[3].querySelectorAll(".ui-nt__cell")[4].textContent).toBe("۴");
    expect(container.querySelector(".ui-nt__static")?.textContent).toBe("٬");
    expect(container.querySelector("style")?.textContent).toMatch(/\.ui-nt__track\s*\{[^}]*direction:\s*ltr/);
    expect(raf).not.toHaveBeenCalled();
  });

  it("sets the final visual digit without requesting a frame when motion is reduced", () => {
    motionPreference(true);
    const raf = vi.fn(() => 1);
    vi.stubGlobal("requestAnimationFrame", raf);
    const { container } = render(<NumberTicker value={42} locale="fa-IR" />);

    const stacks = container.querySelectorAll<HTMLElement>(".ui-nt__stack");
    expect(stacks).toHaveLength(2);
    expect(parseFloat(stacks[0].style.transform.slice("translateY(".length))).toBeCloseTo(-400 / 11, 3);
    expect(parseFloat(stacks[1].style.transform.slice("translateY(".length))).toBeCloseTo(-200 / 11, 3);
    expect(raf).not.toHaveBeenCalled();
  });

  it("rolls the localized columns when motion is allowed", () => {
    motionPreference(false);
    let frame: FrameRequestCallback | undefined;
    vi.stubGlobal("requestAnimationFrame", vi.fn((cb: FrameRequestCallback) => { frame = cb; return 1; }));
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    const { container } = render(<NumberTicker value={12} locale="ar-EG" />);

    expect(screen.getByText(new Intl.NumberFormat("ar-EG").format(12))).toBeTruthy();
    expect(frame).toBeTypeOf("function");
    act(() => frame?.(performance.now() + 1000));
    const stacks = container.querySelectorAll<HTMLElement>(".ui-nt__stack");
    expect(parseFloat(stacks[0].style.transform.slice("translateY(".length))).toBeCloseTo(-100 / 11, 3);
    expect(parseFloat(stacks[1].style.transform.slice("translateY(".length))).toBeCloseTo(-200 / 11, 3);
    expect(stacks[0].querySelectorAll(".ui-nt__cell")[1].textContent).toBe("١");
  });
});
