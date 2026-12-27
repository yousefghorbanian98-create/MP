import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";

import { AttentionPanel } from "../src/components/AttentionPanel";
import { Jp7EntryPanel } from "../src/components/Jp7EntryPanel";
import { SegmentalPanel } from "../src/components/SegmentalPanel";
import { useAppStore } from "../src/stores/appStore";

/**
 * F10-12 — کارت‌های «نیازمند توجه» از دادهٔ واقعی API + فرم ثبت پیکرسنجی
 * فقط برای نقش‌های مجاز.
 */

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  localStorage.clear();
  useAppStore.setState({ page: "dashboard", selectedMemberId: null });
});

const report = {
  rule_version: "admin-attention-1.0",
  expiring_days: 7,
  total_items: 3,
  generated_at: "2026-12-27T10:00:00Z",
  cards: [
    {
      key: "expiring_memberships",
      title: "اشتراک‌های نزدیک انقضا",
      hint: "اشتراک فعالی که تا 7 روز آینده تمام می‌شود",
      severity: "warning",
      count: 2,
      page: "members",
      items: [
        { member_id: 1, title: "سارا محمدی", detail: "3 روز باقی‌مانده · ماهانه", days_left: 3 },
      ],
    },
    {
      key: "pending_receipts",
      title: "فیش‌های در انتظار بازبینی",
      hint: "فیش کارت‌به‌کارت که هنوز تأیید یا رد نشده است",
      severity: "warning",
      count: 1,
      page: "finance",
      items: [{ member_id: 2, title: "امیر کریمی", detail: "پرداخت #5 · 750,000 ریال" }],
    },
    {
      key: "members_without_membership",
      title: "اعضای بدون اشتراک",
      hint: "عضو ثبت‌شده که هیچ رکورد اشتراکی ندارد",
      severity: "info",
      count: 0,
      page: "members",
      items: [],
    },
  ],
};

describe("AttentionPanel (F10-12)", () => {
  it("shows only non-empty cards from the server and navigates on بررسی", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify(report), { status: 200 })),
    );

    render(<AttentionPanel />);

    await waitFor(() => expect(screen.getByText("اشتراک‌های نزدیک انقضا")).toBeTruthy());
    expect(screen.getByText("سارا محمدی")).toBeTruthy();
    expect(screen.getByText("فیش‌های در انتظار بازبینی")).toBeTruthy();
    expect(screen.queryByText("اعضای بدون اشتراک")).toBeNull();
    expect(screen.getByText(/۳ مورد باز/)).toBeTruthy();

    fireEvent.click(screen.getAllByRole("button", { name: "بررسی" })[0]);
    expect(useAppStore.getState().page).toBe("members");
  });

  it("says there is nothing to act on when every count is zero", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response(
            JSON.stringify({
              ...report,
              total_items: 0,
              cards: report.cards.map((c) => ({ ...c, count: 0, items: [] })),
            }),
            { status: 200 },
          ),
      ),
    );

    render(<AttentionPanel />);
    await waitFor(() => expect(screen.getByText(/مورد بازی برای اقدام وجود ندارد/)).toBeTruthy());
    expect(screen.queryAllByRole("button", { name: "بررسی" })).toHaveLength(0);
  });
});

describe("Jp7EntryPanel (F10-12)", () => {
  it("validates that all seven sites are entered before calling the server", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    render(<Jp7EntryPanel memberId={5} />);

    fireEvent.change(screen.getByLabelText("سن"), { target: { value: "30" } });
    fireEvent.click(screen.getByRole("button", { name: "ثبت اندازه‌گیری JP7" }));

    await waitFor(() => expect(screen.getByText(/هر هفت چین پوستی/)).toBeTruthy());
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("posts raw skinfolds and reports success", async () => {
    const calls: { url: string; body: unknown }[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        calls.push({ url: String(input), body: JSON.parse(String(init?.body ?? "{}")) });
        return new Response(
          JSON.stringify({ id: 1, member_id: 5, body_fat_pct: null }),
          { status: 200 },
        );
      }),
    );
    const onRecorded = vi.fn();
    render(<Jp7EntryPanel memberId={5} onRecorded={onRecorded} />);

    fireEvent.change(screen.getByLabelText("سن"), { target: { value: "30" } });
    const folds: Record<string, string> = {
      "سینه": "10",
      "پشت بازو": "8",
      "زیر کتف": "10",
      "بالای خاصره": "9",
      "شکم": "15",
      "ران": "12",
      "ساق": "7",
    };
    for (const [label, value] of Object.entries(folds)) {
      fireEvent.change(screen.getByLabelText(label), { target: { value } });
    }
    fireEvent.click(screen.getByRole("button", { name: "ثبت اندازه‌گیری JP7" }));

    await waitFor(() => expect(screen.getByText("اندازه‌گیری JP7 ثبت شد.")).toBeTruthy());
    expect(calls[0].url).toContain("/assessments/jp7");
    expect(calls[0].body).toEqual({
      member_id: 5,
      age: 30,
      gender: "male",
      skinfolds_mm: {
        chest: 10,
        triceps: 8,
        subscapular: 10,
        suprailiac: 9,
        abdomen: 15,
        thigh: 12,
        calf: 7,
      },
    });
    expect(onRecorded).toHaveBeenCalled();
  });
});

describe("SegmentalPanel entry gating (F10-12)", () => {
  it("hides the entry form for roles without permission to record", async () => {
    useAppStore.setState({ selectedMemberId: 1 });
    localStorage.setItem("mp_token", "t");
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response(
            JSON.stringify({
              member_id: 1,
              latest: null,
              analysis: null,
              trend: null,
              measurements_count: 0,
              reason: "هیچ اندازه‌گیری محیط اندامی برای این عضو ثبت نشده است",
              note: "",
              rule_version: "segmental-report-1.0",
            }),
            { status: 200 },
          ),
      ),
    );

    render(<SegmentalPanel canEntry={false} />);
    await waitFor(() => expect(screen.getByText(/فقط توسط مربی\/مدیر/)).toBeTruthy());
    expect(screen.queryByRole("button", { name: /ثبت اندازه/ })).toBeNull();
  });
});
