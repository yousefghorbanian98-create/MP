import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";

import { CheckIn } from "../src/pages/CheckIn";
import {
  enqueueOfflineCheckin,
  loadOfflineCheckinQueue,
  removeOfflineCheckin,
  saveMyCheckins,
} from "../src/lib/offlineAttendance";
import { lockOfflineCache, unlockOfflineCache } from "../src/lib/offlineCache";
import { useAppStore } from "../src/stores/appStore";

/**
 * F10-04 — صف چک‌این آفلاین پذیرش.
 *
 * ۱) صف در همان پاکت رمز‌شدهٔ `attendance` می‌ماند و تکراری نمی‌پذیرد.
 * ۲) قطعی شبکه ورود را محلی نگه می‌دارد و «در انتظار همگام‌سازی» نشان می‌دهد.
 * ۳) همگام‌سازی همان `client_request_id` را دوباره می‌فرستد (جلوگیری از تکرار سمت سرور).
 */

const PASS = "رمز-خوب-کاربر-۹۲";

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  lockOfflineCache();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  lockOfflineCache();
  act(() => useAppStore.setState({ selectedMemberId: null, page: "dashboard" }));
});

describe("F10-04 — صف چک‌این آفلاین", () => {
  it("stores the queue encrypted, rejects duplicates and removes synced items", async () => {
    await unlockOfflineCache(PASS);
    localStorage.setItem("mp_token", "staff-token");

    const item = {
      client_request_id: "ci-queue-0001",
      member_id: 7,
      queued_at: "2026-12-26T10:00:00Z",
    };
    await enqueueOfflineCheckin(item);
    await enqueueOfflineCheckin(item);

    const queue = await loadOfflineCheckinQueue();
    expect(queue).toHaveLength(1);
    expect(queue[0].member_id).toBe(7);
    const stored = localStorage.getItem("mp-offline-attendance");
    expect(stored).toBeTruthy();
    expect(stored).not.toContain("ci-queue-0001");
    expect(stored).not.toContain('"member_id"');

    // ذخیرهٔ تاریخچه صف را پاک نمی‌کند.
    await saveMyCheckins({
      items: [],
      limit: 10,
      offset: 0,
      has_more: false,
      rule_version: "v",
      generated_at: "2026-12-26T10:00:00Z",
    });
    expect(await loadOfflineCheckinQueue()).toHaveLength(1);

    await removeOfflineCheckin("ci-queue-0001");
    expect(await loadOfflineCheckinQueue()).toHaveLength(0);
  });

  it("queues a failed manual check-in and resends it with the same client_request_id", async () => {
    await unlockOfflineCache(PASS);
    localStorage.setItem("mp_token", "staff-token");

    const feed = { items: [], rule_version: "checkin-feed-1.0", generated_at: "2026-12-26T10:00:00Z" };
    const calledUrls: string[] = [];
    let online = false;
    let postedBody: Record<string, unknown> | null = null;
    const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
      calledUrls.push(url);
      const method = init?.method ?? (input instanceof Request ? input.method : "GET");
      if (url.includes("/admin/checkins") && method === "GET") {
        return new Response(JSON.stringify(feed), { status: 200 });
      }
      if (url.includes("/face/checkin") && method === "POST") {
        if (!online) throw new TypeError("Failed to fetch");
        postedBody = JSON.parse(String(init?.body ?? "{}")) as Record<string, unknown>;
        return new Response(
          JSON.stringify({
            id: 55,
            member_id: 7,
            method: "manual",
            result: "ok",
            denial_reason: "",
            created_at: "2026-12-26T10:01:00Z",
            client_request_id: postedBody.client_request_id,
          }),
          { status: 200 },
        );
      }
      return new Response("{}", { status: 200 });
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<CheckIn />);
    await screen.findByText("ورودهای اخیر");

    fireEvent.change(screen.getByLabelText("شناسهٔ عضو برای ورود دستی"), {
      target: { value: "7" },
    });
    fireEvent.click(screen.getByRole("button", { name: "ثبت ورود" }));

    expect(await screen.findByText(/ورود محلی ثبت شد/)).toBeTruthy();
    expect(screen.getByText(/1 مورد در انتظار همگام‌سازی/)).toBeTruthy();
    const queue = await loadOfflineCheckinQueue();
    expect(queue).toHaveLength(1);
    expect(queue[0].member_id).toBe(7);
    expect(queue[0].client_request_id.length).toBeGreaterThanOrEqual(8);
    expect(localStorage.getItem("mp-offline-attendance")).toBeTruthy();
    expect(localStorage.getItem("mp-offline-attendance")).not.toContain(queue[0].client_request_id);

    // برگشت شبکه: همان کلید دوباره فرستاده می‌شود.
    online = true;
    fireEvent.click(screen.getByRole("button", { name: "همگام‌سازی الان" }));

    expect(await screen.findByText(/صف همگام‌سازی خالی شد/)).toBeTruthy();
    expect(postedBody).not.toBeNull();
    expect(postedBody?.client_request_id).toBe(queue[0].client_request_id);
    expect(postedBody?.member_id).toBe(7);
    expect(postedBody?.method).toBe("manual");
    expect(await loadOfflineCheckinQueue()).toHaveLength(0);

    // دو تلاش POST: یکی ناموفق هنگام قطعی، یکی همگام‌سازی موفق؛ نه بیشتر.
    const postCount = fetchMock.mock.calls.filter(([, init]) => init?.method === "POST").length;
    expect(postCount).toBe(2);
    expect(calledUrls.some((url) => url.includes("/admin/checkins"))).toBe(true);
  });

  it("refuses to queue when the offline cache is locked", async () => {
    localStorage.setItem("mp_token", "staff-token");
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
        if (url.includes("/face/checkin") && init?.method === "POST") {
          throw new TypeError("Failed to fetch");
        }
        return new Response(
          JSON.stringify({ items: [], rule_version: "v", generated_at: "2026-12-26T10:00:00Z" }),
          { status: 200 },
        );
      }),
    );

    render(<CheckIn />);
    await screen.findByText("ورودهای اخیر");
    fireEvent.change(screen.getByLabelText("شناسهٔ عضو برای ورود دستی"), {
      target: { value: "7" },
    });
    fireEvent.click(screen.getByRole("button", { name: "ثبت ورود" }));

    expect(await screen.findByText(/کش آفلاین قفل است؛ رمز کش را در «تنظیمات» وارد کنید/)).toBeTruthy();
    expect(localStorage.getItem("mp-offline-attendance")).toBeNull();
  });

  it.each([500, 429, 401, 403])(
    "keeps the queued item when the server answers %i (transient/unknown error)",
    async (status) => {
      await unlockOfflineCache(PASS);
      localStorage.setItem("mp_token", "staff-token");
      const item = {
        client_request_id: `ci-keep-${status}-0001`,
        member_id: 7,
        queued_at: "2026-12-26T10:00:00Z",
      };
      await enqueueOfflineCheckin(item);

      vi.stubGlobal(
        "fetch",
        vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
          const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
          if (url.includes("/face/checkin") && init?.method === "POST") {
            return new Response(
              JSON.stringify({ error: { code: "server_error", message: "خطای موقت" } }),
              { status, headers: { "Content-Type": "application/json" } },
            );
          }
          return new Response(
            JSON.stringify({ items: [], rule_version: "v", generated_at: "2026-12-26T10:00:00Z" }),
            { status: 200 },
          );
        }),
      );

      render(<CheckIn />);
      await screen.findByText("ورودهای اخیر");
      expect(await screen.findByText(/موردها در صف ماندند/)).toBeTruthy();
      if (status === 401) {
        // ۴۰۱ نشست را منقضی می‌کند؛ پاکت رمزشده روی دستگاه می‌ماند و syncQueue آن را حذف نکرده است.
        expect(localStorage.getItem("mp-offline-attendance")).toBeTruthy();
        localStorage.setItem("mp_token", "staff-token");
      }
      const queue = await loadOfflineCheckinQueue();
      expect(queue.map((row) => row.client_request_id)).toEqual([item.client_request_id]);
    },
  );

  it("drops the queued item only on a confirmed duplicate (409 duplicate_checkin)", async () => {
    await unlockOfflineCache(PASS);
    localStorage.setItem("mp_token", "staff-token");
    const item = {
      client_request_id: "ci-duplicate-0001",
      member_id: 7,
      queued_at: "2026-12-26T10:00:00Z",
    };
    await enqueueOfflineCheckin(item);

    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
        if (url.includes("/face/checkin") && init?.method === "POST") {
          return new Response(
            JSON.stringify({
              error: { code: "duplicate_checkin", message: "این کلید درخواست قبلاً ثبت شده است" },
            }),
            { status: 409, headers: { "Content-Type": "application/json" } },
          );
        }
        return new Response(
          JSON.stringify({ items: [], rule_version: "v", generated_at: "2026-12-26T10:00:00Z" }),
          { status: 200 },
        );
      }),
    );

    render(<CheckIn />);
    await screen.findByText("ورودهای اخیر");
    await screen.findByText(/صف همگام‌سازی خالی شد/);
    expect(await loadOfflineCheckinQueue()).toHaveLength(0);
  });
});
