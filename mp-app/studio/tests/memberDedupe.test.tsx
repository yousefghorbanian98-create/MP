import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";

import { DuplicateMembersPanel } from "../src/components/DuplicateMembersPanel";

/**
 * F10-09 — تشخیص و ادغام عضو تکراری: دادهٔ واقعی API، ارسال دلیل، پیام لاگ ممیزی.
 */

const report = {
  rule_version: "member-dedupe-1.0",
  generated_at: "2026-12-27T10:00:00Z",
  scanned_members: 12,
  group_count: 1,
  groups: [
    {
      match_reason: "same_normalized_name_and_gender",
      normalized_name: "علی رضایی",
      gender: "male",
      suggested_primary_member_id: 10,
      members: [
        {
          member_id: 10,
          user_id: 20,
          full_name: "علی رضایی",
          phone: "09120001111",
          gender: "male",
          goal: "weight_loss",
          birth_date: null,
          created_at: "2026-12-01T10:00:00Z",
          is_active: true,
          memberships: 1,
          checkins: 4,
          payments: 2,
        },
        {
          member_id: 11,
          user_id: 21,
          full_name: "علي رضايي",
          phone: "09120002222",
          gender: "male",
          goal: "hypertrophy",
          birth_date: null,
          created_at: "2026-12-20T10:00:00Z",
          is_active: true,
          memberships: 0,
          checkins: 0,
          payments: 0,
        },
      ],
    },
  ],
};

const mergeResult = {
  rule_version: "member-dedupe-1.0",
  primary_member_id: 10,
  merged_member_id: 11,
  merged_user_id: 21,
  filled_fields: [],
  moved: { checkins: 0, payments: 0 },
  dropped: {},
  user_refs_moved: {},
  audit_log_id: 41,
  reason: "ثبت دوباره با شمارهٔ جدید",
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("F10-09 — اعضای تکراری", () => {
  it("lists duplicate groups and sends merge with reason, then shows audit log id", async () => {
    let merged = false;
    const calls: Array<{ url: string; method: string; body?: string }> = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = String(input);
        const method = (init?.method ?? "GET").toUpperCase();
        calls.push({
          url,
          method,
          body: typeof init?.body === "string" ? init.body : undefined,
        });
        const json = (data: unknown) =>
          new Response(JSON.stringify(data), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        if (url.includes("/members/merge") && method === "POST") {
          merged = true;
          return json(mergeResult);
        }
        if (url.includes("/members/duplicates")) {
          return json(merged ? { ...report, group_count: 0, groups: [] } : report);
        }
        return new Response("{}", { status: 404 });
      }),
    );

    render(<DuplicateMembersPanel canMerge />);

    expect(await screen.findByText("اعضای تکراری")).toBeTruthy();
    expect((await screen.findAllByText("علی رضایی")).length).toBeGreaterThan(0);
    expect(screen.getByText(/۲ پرداخت/)).toBeTruthy();
    expect(screen.getByText(/از ۱۲ عضو بررسی‌شده/)).toBeTruthy();

    // دکمه تا نوشتن دلیل غیرفعال است (دلیل اجباری برای لاگ ممیزی).
    const button = screen.getByRole("button", { name: "ادغام عضو تکراری" }) as HTMLButtonElement;
    expect(button.disabled).toBe(true);

    fireEvent.change(screen.getByLabelText("دلیل ادغام"), {
      target: { value: "  ثبت دوباره با شمارهٔ جدید  " },
    });
    await waitFor(() => expect(button.disabled).toBe(false));
    fireEvent.click(button);

    const status = await screen.findByTestId("merge-result");
    expect(status.textContent).toContain("عضو #11 در #10 ادغام شد");
    expect(status.textContent).toContain("لاگ ممیزی #41");
    expect(await screen.findByText("عضوی با نام نرمال‌شده و جنسیت یکسان پیدا نشد.")).toBeTruthy();

    const post = calls.find((c) => c.method === "POST" && c.url.includes("/members/merge"));
    expect(post).toBeTruthy();
    expect(JSON.parse(post?.body ?? "{}")).toEqual({
      primary_member_id: 10,
      duplicate_member_id: 11,
      reason: "ثبت دوباره با شمارهٔ جدید",
    });
  });

  it("hides the merge action when the role cannot merge", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(
        async () =>
          new Response(JSON.stringify(report), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          }),
      ),
    );

    render(<DuplicateMembersPanel canMerge={false} />);

    expect(await screen.findByText(/ادغام فقط با نقش سرپرست، مدیر یا مالک سیستم ممکن است/)).toBeTruthy();
    expect(screen.queryByRole("button", { name: "ادغام عضو تکراری" })).toBeNull();
  });
});
