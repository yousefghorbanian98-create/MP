import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { Programs } from "../src/pages/Programs";
import { Settings } from "../src/pages/Settings";
import { OfflineCachePanel } from "../src/components/OfflineCachePanel";
import { MemberTodayProgram } from "../src/components/MemberTodayProgram";
import { MemberCheckin } from "../src/components/MemberCheckin";
import {
  loadMemberProgram,
  loadStaffPrograms,
  saveMemberProgram,
} from "../src/lib/offlinePrograms";
import { loadMyCheckins } from "../src/lib/offlineAttendance";
import { useAppStore } from "../src/stores/appStore";
import {
  isOfflineCacheUnlocked,
  lockOfflineCache,
  unlockOfflineCache,
} from "../src/lib/offlineCache";

/**
 * MEM-16 — سیم‌کشی کش آفلاین به صفحهٔ برنامه و تنظیمات.
 *
 * آنچه می‌سنجد (اجرای واقعی، نه خواندن کامنت):
 * 1. پس از fetch موفق برنامه، رکورد رمز‌شده در `mp-offline-program` نوشته می‌شود و
 *    متن فارسی برنامه داخل رکورد نیست.
 * 2. با قطع شبکه، همان فهرست از کش خوانده و با برچسب صریح «کش آفلاین» نمایش داده می‌شود.
 * 3. کش قفل ⇒ دادهٔ حدسی نمایش داده نمی‌شود؛ راهنما به «تنظیمات» اشاره می‌کند.
 * 4. ورودی رمز در تنظیمات کش را باز/قفل می‌کند و رمز در هیچ storage نمی‌ماند.
 */

const summary = {
  items: [
    {
      id: 11,
      member_id: 7,
      member_name: "عضو اول",
      status: "approved",
      safety_flags: "{}",
      weeks_count: 8,
      goal: "hypertrophy",
      engine_version: "workout-1.0",
      approved_at: "2026-12-01T10:00:00Z",
    },
    {
      id: 12,
      member_id: 9,
      member_name: "عضو دوم",
      status: "draft",
      safety_flags: "{}",
      weeks_count: 8,
      goal: "strength",
      engine_version: "workout-1.0",
      approved_at: null,
    },
  ],
  rule_version: "programs-1.0",
  counts_by_status: { approved: 1, draft: 1 },
};

function mockLiveApi() {
  const fn = vi.fn((url: string) => {
    if (url.includes("/programs/member/") && url.includes("/volume")) {
      return new Response(
        JSON.stringify({ member_id: 7, program_id: null, week_number: 1, level: "intermediate", reason: "", rule_version: "v", muscles: [] }),
        { status: 200 },
      );
    }
    if (url.includes("/programs") && !url.includes("volume")) {
      return new Response(JSON.stringify(summary), { status: 200 });
    }
    return new Response(JSON.stringify({ status: "ok", service: "api", version: "t" }), { status: 200 });
  });
  vi.stubGlobal("fetch", fn);
  return fn;
}

beforeEach(() => {
  lockOfflineCache();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  lockOfflineCache();
  act(() => useAppStore.setState({ selectedMemberId: null, page: "dashboard" }));
});

describe("MEM-16 — کش آفلاین برنامه", () => {
  it("saves the fetched program encrypted and shows it when the network fails", async () => {
    await unlockOfflineCache("رمز-خوب-کاربر-۹۲");
    localStorage.setItem("mp_token", "t");
    mockLiveApi();

    const first = render(<Programs />);
    expect(await screen.findByText("عضو اول")).toBeTruthy();

    const stored = localStorage.getItem("mp-offline-program");
    expect(stored).toBeTruthy();
    expect(stored).not.toContain("عضو اول");
    expect(stored).not.toContain("hypertrophy");
    first.unmount();

    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new TypeError("Failed to fetch"))));
    render(<Programs />);

    expect(await screen.findByText("عضو اول")).toBeTruthy();
    expect(screen.getByText(/از کش رمز آفلاین همین دستگاه/)).toBeTruthy();
    expect(screen.getByText("عضو دوم")).toBeTruthy();
  });

  it("shows no cached program when the cache is locked and points to Settings", async () => {
    localStorage.setItem("mp_token", "t");
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new TypeError("Failed to fetch"))));

    render(<Programs />);

    expect(await screen.findByText(/کش آفلاین قفل است؛ رمز کش را در «تنظیمات» وارد کنید/)).toBeTruthy();
    expect(screen.queryByText("عضو اول")).toBeNull();
  });
});

describe("MEM-16 — ورودی رمز در تنظیمات", () => {
  it("unlocks and locks the cache without storing the passphrase", async () => {
    const passphrase = "رمز-خوب-کاربر-۹۲";
    render(<OfflineCachePanel />);

    const input = screen.getByLabelText("رمز عبور کش آفلاین");
    fireEvent.change(input, { target: { value: passphrase } });
    fireEvent.click(screen.getByRole("button", { name: "باز کردن کش آفلاین" }));

    expect(await screen.findByText("کش آفلاین در این تب باز است.")).toBeTruthy();
    expect(isOfflineCacheUnlocked()).toBe(true);
    expect(localStorage.length + sessionStorage.length).toBe(0);

    fireEvent.click(screen.getByRole("button", { name: "قفل کردن کش آفلاین" }));
    expect(isOfflineCacheUnlocked()).toBe(false);
    expect(screen.getByLabelText("رمز عبور کش آفلاین")).toBeTruthy();
  });

  it("keeps member program cache in the member's own partition and reads it offline", async () => {
    localStorage.clear();
    sessionStorage.clear();
    await unlockOfflineCache("رمز-خوب-کاربر-۹۲");
    localStorage.setItem("mp_token", "member-token");
    const memberProfile = {
      id: 17,
      user_id: 41,
      full_name: "عضو هفده",
      phone: "09121234567",
      role: "member",
      goal: "hypertrophy",
      gender: "female",
      height_cm: 165,
      constraints: "[]",
    };
    const memberProgram = {
      id: 512,
      member_id: 17,
      coach_id: 9,
      status: "approved",
      goal: "hypertrophy",
      engine_version: "member-offline-2.3.0",
      llm_explanation: "",
      reject_reason: "",
      approved_at: "2026-11-20T09:30:00",
      approved_by: 9,
      safety_flags: "{\"status\":\"clear\",\"safe_to_generate\":true}",
      weeks: [],
    };
    const readiness = {
      member_id: 17,
      program_id: 512,
      readiness: null,
      reason: "بدون داده",
      rule_version: "readiness-1.4.0",
    };
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const raw = input instanceof Request ? input.url : String(input);
        const path = new URL(raw, window.location.href).pathname;
        if (path === "/api/v1/members/me") return new Response(JSON.stringify(memberProfile), { status: 200 });
        if (path === "/api/v1/programs/member/17") return new Response(JSON.stringify([memberProgram]), { status: 200 });
        if (path === "/api/v1/programs/member/17/readiness") return new Response(JSON.stringify(readiness), { status: 200 });
        return new Response("[]", { status: 200 });
      }),
    );

    const first = render(<MemberTodayProgram />);
    expect(await screen.findByText("member-offline-2.3.0")).toBeTruthy();
    await vi.waitFor(async () => {
      expect((await loadMemberProgram(17))?.programs?.length).toBe(1);
    });
    expect(localStorage.getItem("mp-offline-program")).toBeTruthy();
    expect(localStorage.getItem("mp-offline-program")).not.toContain("member-offline-2.3.0");
    expect(localStorage.getItem("mp-offline-program")).not.toContain("عضو هفده");
    first.unmount();

    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new TypeError("Failed to fetch"))));
    render(<MemberTodayProgram />);

    expect(await screen.findByText("member-offline-2.3.0")).toBeTruthy();
    expect(screen.getByText(/از کش رمز آفلاین همین دستگاه/)).toBeTruthy();
  });

  it("does not show one member's cached program to another member", async () => {
    localStorage.clear();
    sessionStorage.clear();
    await unlockOfflineCache("رمز-خوب-کاربر-۹۲");
    localStorage.setItem("mp_token", "other-member-token");
    await saveMemberProgram(17, {
      profile: {
        id: 17,
        user_id: 41,
        full_name: "عضو هفده",
        phone: "09121234567",
        role: "member",
        goal: "hypertrophy",
        gender: "female",
        height_cm: 165,
        constraints: "[]",
      },
      programs: [
        {
          id: 512,
          member_id: 17,
          coach_id: 9,
          status: "approved",
          goal: "hypertrophy",
          engine_version: "secret-member17-9.9.9",
          llm_explanation: "",
          reject_reason: "",
          approved_at: null,
          approved_by: null,
          safety_flags: "{}",
          weeks: [],
        },
      ],
    });

    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const raw = input instanceof Request ? input.url : String(input);
        const path = new URL(raw, window.location.href).pathname;
        if (path === "/api/v1/members/me") {
          return new Response(
            JSON.stringify({
              id: 18,
              user_id: 42,
              full_name: "عضو هجده",
              phone: "09120000000",
              role: "member",
              goal: "strength",
              gender: "male",
              height_cm: 180,
              constraints: "[]",
            }),
            { status: 200 },
          );
        }
        throw new TypeError("Failed to fetch");
      }),
    );

    render(<MemberTodayProgram />);

    expect(
      await screen.findByText(/کش آفلاین برنامه‌ای برای این عضو ندارد/),
    ).toBeTruthy();
    expect(screen.queryByText("secret-member17-9.9.9")).toBeNull();
  });

  it("keeps staff program cache separated by status filter", async () => {
    localStorage.clear();
    sessionStorage.clear();
    await unlockOfflineCache("رمز-خوب-کاربر-۹۲");
    localStorage.setItem("mp_token", "t");
    const full = {
      items: [
        { ...summary.items[0] },
        { ...summary.items[1] },
      ],
      rule_version: "programs-1.0",
      counts_by_status: { approved: 1, draft: 1 },
    };
    const approvedOnly = {
      items: [{ ...summary.items[0] }],
      rule_version: "programs-1.0",
      counts_by_status: { approved: 1, draft: 1 },
    };
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const raw = input instanceof Request ? input.url : String(input);
        const url = new URL(raw, window.location.href);
        if (url.pathname === "/api/v1/programs") {
          const status = url.searchParams.get("status");
          return new Response(JSON.stringify(status === "approved" ? approvedOnly : full), {
            status: 200,
          });
        }
        return new Response("[]", { status: 200 });
      }),
    );

    const first = render(<Programs />);
    expect(await screen.findByText("عضو اول")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /تأییدشده/ }));
    expect(await screen.findByRole("button", { name: /تأییدشده/ })).toBeTruthy();
    // پوشش loading «عضو دوم» را زودتر پنهان می‌کند؛ تا ذخیرهٔ واقعی کش صبر کن.
    await vi.waitFor(async () => {
      expect(await loadStaffPrograms("approved")).not.toBeNull();
    });
    await vi.waitFor(() => {
      expect(screen.queryByText("عضو دوم")).toBeNull();
    });
    first.unmount();

    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new TypeError("Failed to fetch"))));
    render(<Programs />);

    // فیلتر «در انتظار» هرگز آنلاین دیده نشد؛ کش باید جدا بماند و داده‌ای نشان ندهد.
    fireEvent.click(screen.getByRole("button", { name: /در انتظار/ }));
    expect(
      await screen.findByText(/کش آفلاین داده‌ای برای این فیلتر ندارد/),
    ).toBeTruthy();
    expect(screen.queryByText("عضو دوم")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /تأییدشده/ }));
    expect(await screen.findByText("عضو اول")).toBeTruthy();
    expect(screen.getByText(/از کش رمز آفلاین همین دستگاه/)).toBeTruthy();
    expect(screen.queryByText("عضو دوم")).toBeNull();
  });

  it("saves the member check-in history encrypted and shows it on network failure", async () => {
    localStorage.clear();
    sessionStorage.clear();
    await unlockOfflineCache("رمز-خوب-کاربر-۹۲");
    sessionStorage.setItem("mp_token", "member-attendance-token");
    const history = {
      items: [
        {
          checkin_id: 5,
          method: "qr",
          result: "ok",
          denial_reason: "",
          checked_in_at: "2026-12-20T08:15:00Z",
          checked_out_at: null,
          is_open: true,
        },
      ],
      limit: 10,
      offset: 0,
      has_more: false,
      rule_version: "member-checkin-history-1.0",
      generated_at: "2026-12-21T10:00:00Z",
    };
    const liveFetch = vi.fn(async (input: RequestInfo | URL) => {
      const raw = input instanceof Request ? input.url : String(input);
      const path = new URL(raw, window.location.href).pathname;
      if (path === "/api/v1/membership/me/checkins") {
        return new Response(JSON.stringify(history), { status: 200 });
      }
      return new Response("[]", { status: 200 });
    });
    vi.stubGlobal("fetch", liveFetch);

    const first = render(<MemberCheckin />);
    expect(await screen.findByText(/روش: qr · نتیجه: ok/)).toBeTruthy();
    await vi.waitFor(async () => {
      expect((await loadMyCheckins())?.items.length).toBe(1);
    });
    const stored = localStorage.getItem("mp-offline-attendance");
    expect(stored).toBeTruthy();
    // پوشش باید JSON رمزشده باشد؛ زیررشتهٔ دوحرفی «qr» در base64 تصادفی رخ می‌دهد
    // (تست ناپایدار)، پس نبودِ ساختار و مقدارهای متن روشن را می‌سنجیم.
    const envelope = JSON.parse(stored ?? "{}") as { v?: number; ct?: string };
    expect(envelope.v).toBe(1);
    expect(envelope.ct && envelope.ct.length > 0).toBe(true);
    expect(stored).not.toContain('"method"');
    expect(stored).not.toContain('"checkin_id"');
    expect(stored).not.toContain("2026-12-20T08:15:00Z");
    first.unmount();

    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new TypeError("Failed to fetch"))));
    render(<MemberCheckin />);

    expect(await screen.findByText(/روش: qr · نتیجه: ok/)).toBeTruthy();
    expect(screen.getByText(/از کش رمز آفلاین همین دستگاه/)).toBeTruthy();
  });

  it("does not show the attendance cache of another account or when locked", async () => {
    localStorage.clear();
    sessionStorage.clear();
    await unlockOfflineCache("رمز-خوب-کاربر-۹۲");
    sessionStorage.setItem("mp_token", "member-attendance-token");
    const history = {
      items: [
        {
          checkin_id: 5,
          method: "qr",
          result: "ok",
          denial_reason: "",
          checked_in_at: "2026-12-20T08:15:00Z",
          checked_out_at: null,
          is_open: true,
        },
      ],
      limit: 10,
      offset: 0,
      has_more: false,
      rule_version: "member-checkin-history-1.0",
      generated_at: "2026-12-21T10:00:00Z",
    };
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const raw = input instanceof Request ? input.url : String(input);
        const path = new URL(raw, window.location.href).pathname;
        if (path === "/api/v1/membership/me/checkins") {
          return new Response(JSON.stringify(history), { status: 200 });
        }
        return new Response("[]", { status: 200 });
      }),
    );
    const first = render(<MemberCheckin />);
    expect(await screen.findByText(/روش: qr · نتیجه: ok/)).toBeTruthy();
    await vi.waitFor(async () => {
      expect((await loadMyCheckins())?.items.length).toBe(1);
    });
    first.unmount();

    // حساب دیگر روی همان دستگاه: نه دادهٔ عضو قبلی، نه خطای بی‌ربط.
    sessionStorage.setItem("mp_token", "other-account-token");
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new TypeError("Failed to fetch"))));
    const second = render(<MemberCheckin />);
    expect(
      await screen.findByText(/کش آفلاین تاریخچهٔ حضوری ندارد/),
    ).toBeTruthy();
    expect(screen.queryByText(/روش: qr/)).toBeNull();
    second.unmount();

    // کش قفل: راهنما به تنظیمات، بدون دادهٔ حدسی.
    lockOfflineCache();
    sessionStorage.setItem("mp_token", "member-attendance-token");
    render(<MemberCheckin />);
    expect(
      await screen.findByText(/کش آفلاین قفل است؛ رمز کش را در «تنظیمات» وارد کنید/),
    ).toBeTruthy();
    expect(screen.queryByText(/روش: qr/)).toBeNull();
  });

  it("renders the passphrase form inside the Settings page", async () => {
    localStorage.setItem(
      "mp_token",
      `header.${btoa(JSON.stringify({ role: "admin" }))}.signature`,
    );
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const raw = input instanceof Request ? input.url : String(input);
        const url = new URL(raw, window.location.href);
        if (url.pathname === "/health") {
          return { ok: true, status: 200, json: async () => ({ status: "ok", service: "api", version: "test" }) } as Response;
        }
        if (url.pathname === "/api/v1/admin/flags") {
          return { ok: true, status: 200, json: async () => [] } as Response;
        }
        return { ok: true, status: 200, json: async () => [] } as Response;
      }),
    );

    render(<Settings />);

    expect(await screen.findByText("کش آفلاین برنامهٔ تمرین")).toBeTruthy();
    expect(screen.getByLabelText("رمز عبور کش آفلاین")).toBeTruthy();
  });
});
