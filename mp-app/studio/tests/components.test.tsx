import { afterEach, describe, expect, it, vi } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { KpiCard } from "../src/components/KpiCard";
import { Sidebar } from "../src/components/Sidebar";
import { Skeleton } from "../src/components/Feedback";

function stubMotion(reduced: boolean) {
  const queryList = {
    matches: reduced,
    media: "(prefers-reduced-motion: reduce)",
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  } as unknown as MediaQueryList;
  vi.stubGlobal("matchMedia", vi.fn(() => queryList));
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("UI components", () => {
  it("renders KpiCard with a real value", () => {
    render(<KpiCard label="درآمد" value={100} unit="ریال" hint="پرداخت‌های paid" index={0} />);
    expect(screen.getByText("درآمد")).toBeTruthy();
    expect(screen.getByText("پرداخت‌های paid")).toBeTruthy();
  });

  it("shows unknown instead of zero when value is null (E05)", () => {
    render(<KpiCard label="ضریب پرشدن" value={null} index={0} />);
    expect(screen.getByText("نامعلوم")).toBeTruthy();
  });

  it("never starts a count-up when value is null (T-31)", () => {
    stubMotion(false);
    const raf = vi.fn(() => 1);
    vi.stubGlobal("requestAnimationFrame", raf);
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    render(<KpiCard label="ضریب پرشدن" value={null} index={0} />);
    expect(screen.getByText("نامعلوم")).toBeTruthy();
    expect(raf).not.toHaveBeenCalled();
  });

  it("counts up to a real value when motion is allowed (T-31)", () => {
    stubMotion(false);
    let frame: FrameRequestCallback | null = null;
    vi.stubGlobal(
      "requestAnimationFrame",
      vi.fn((cb: FrameRequestCallback) => {
        frame = cb;
        return 1;
      }),
    );
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    render(<KpiCard label="اعضا" value={42} index={0} />);
    expect(screen.getByText("۴۲")).toBeTruthy();
    act(() => frame?.(performance.now() + 1000));
    expect(screen.getByText("۴۲")).toBeTruthy();
  });

  it("shows the final value at once under reduced motion (T-31)", () => {
    stubMotion(true);
    const raf = vi.fn(() => 1);
    vi.stubGlobal("requestAnimationFrame", raf);
    render(<KpiCard label="اعضا" value={42} index={0} />);
    expect(screen.getByText("۴۲")).toBeTruthy();
    expect(raf).not.toHaveBeenCalled();
  });

  it("does not render a fabricated delta when there is no history", () => {
    render(<KpiCard label="اعضا" value={5} index={0} />);
    expect(screen.queryByText(/نسبت به هفتهٔ قبل/)).toBeNull();
  });

  it("renders Sidebar with one brand mark and no unbacked status claim (T-28/T-29)", () => {
    // ۲۰۲۶-۱۲-۱۴: چراغ «همه‌چیز فعال است» حذف شد چون هیچ چیزی آن را نمی‌سنجید؛
    // جای آن، نشان برند باید از یک منبع بیاید.
    const { container } = render(<Sidebar />);
    expect(screen.getByText("داشبورد")).toBeTruthy();
    expect(screen.getByText("اعضا")).toBeTruthy();
    expect(screen.getByText("Muscle Paradise")).toBeTruthy();
    expect(container.querySelector(".mp-brand-mark")).toBeTruthy();
    expect(container.querySelector(".animate-pulse-soft")).toBeNull();
    expect(screen.queryByText("همه‌چیز فعال است")).toBeNull();
  });

  it("disables the skeleton pulse under prefers-reduced-motion", () => {
    const { container } = render(<Skeleton />);
    const skeleton = container.querySelector('[aria-busy="true"]');
    expect(skeleton?.className.split(/\s+/)).toContain("motion-reduce:animate-none");
  });
});
