import { afterEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { StateView } from "../src/components/StateView";
import { ToggleSwitch } from "../src/components/ToggleSwitch";
import { SaveRow } from "../src/components/SaveRow";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("StateView", () => {
  it("shows skeleton when loading", () => {
    render(<StateView loading />);
    expect(document.querySelectorAll('[aria-busy="true"]').length).toBeGreaterThan(0);
  });

  it("shows empty message and action", () => {
    render(<StateView empty emptyMessage="خالی" emptyAction={<button>افزودن</button>} />);
    expect(screen.getByText("خالی")).toBeTruthy();
    expect(screen.getByRole("button", { name: "افزودن" })).toBeTruthy();
  });

  it("shows error and retries", () => {
    const onRetry = vi.fn();
    render(<StateView error="خطا" onRetry={onRetry} />);
    expect(screen.getByRole("alert")).toBeTruthy();
    expect(screen.getByText("خطا")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "تلاش مجدد" }));
    expect(onRetry).toHaveBeenCalled();
  });

  it("shows offline state", () => {
    render(<StateView offline onRetry={vi.fn()} />);
    expect(screen.getByText("اتصال به شبکه قطع است.")).toBeTruthy();
  });

  it("renders children when no state active", () => {
    render(<StateView><span>محتوا</span></StateView>);
    expect(screen.getByText("محتوا")).toBeTruthy();
  });
});

describe("ToggleSwitch", () => {
  it("does not change until promise resolves", async () => {
    let resolveFn: () => void = () => {};
    const onChange = vi.fn(() => new Promise<void>((r) => { resolveFn = r; }));
    const { rerender } = render(<ToggleSwitch checked={false} onChange={onChange} />);
    const btn = screen.getByRole("switch");
    expect(btn.getAttribute("aria-checked")).toBe("false");
    fireEvent.click(btn);
    // busy state
    expect(btn.hasAttribute("disabled")).toBe(true);
    // resolve
    resolveFn();
    await waitFor(() => expect(onChange).toHaveBeenCalledWith(true));
  });

  it("keeps previous state on failure", async () => {
    const onChange = vi.fn(() => Promise.reject(new Error("fail")));
    render(<ToggleSwitch checked={true} onChange={onChange} />);
    const btn = screen.getByRole("switch");
    fireEvent.click(btn);
    await waitFor(() => expect(onChange).toHaveBeenCalled());
    expect(btn.getAttribute("aria-checked")).toBe("true");
  });

  it("is disabled while busy", () => {
    const onChange = vi.fn(() => new Promise(() => {}));
    render(<ToggleSwitch checked={false} onChange={onChange} />);
    const btn = screen.getByRole("switch");
    fireEvent.click(btn);
    expect(btn.hasAttribute("disabled")).toBe(true);
  });
});

describe("SaveRow", () => {
  it("shows success message after save", async () => {
    const onSave = vi.fn(() => Promise.resolve());
    render(<SaveRow onSave={onSave} />);
    fireEvent.click(screen.getByRole("button", { name: "ذخیره" }));
    await waitFor(() => expect(screen.getByText("ذخیره شد.")).toBeTruthy());
    expect(onSave).toHaveBeenCalled();
  });

  it("shows error message on failure", async () => {
    const onSave = vi.fn(() => Promise.reject(new Error("خطا در ذخیره")));
    render(<SaveRow onSave={onSave} />);
    fireEvent.click(screen.getByRole("button", { name: "ذخیره" }));
    await waitFor(() => expect(screen.getByText("خطا در ذخیره")).toBeTruthy());
  });

  it("uses external result when provided", () => {
    const onSave = vi.fn();
    render(<SaveRow onSave={onSave} result={{ kind: "info", message: "خارجی" }} />);
    expect(screen.getByText("خارجی")).toBeTruthy();
  });

  it("disables button while saving", () => {
    render(<SaveRow onSave={() => new Promise(() => {})} saving={true} />);
    expect(screen.getByRole("button", { name: "در حال ذخیره…" }).hasAttribute("disabled")).toBe(true);
  });
});
