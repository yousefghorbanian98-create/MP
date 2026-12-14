import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { KpiCard } from "../src/components/KpiCard";
import { Sidebar } from "../src/components/Sidebar";
import { Skeleton } from "../src/components/Feedback";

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
