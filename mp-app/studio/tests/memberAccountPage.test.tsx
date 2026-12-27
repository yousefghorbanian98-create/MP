import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../src/App";
import { MemberAccount } from "../src/pages/MemberAccount";
import { setClock } from "../src/lib/clock";

function reply(status: number, body: unknown): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as Response;
}

function tokenFor(role: string): string {
  return `header.${btoa(JSON.stringify({ role }))}.signature`;
}

const memberProfile = {
  id: 17,
  user_id: 41,
  full_name: "مریم عضو واقعی",
  phone: "09121234567",
  role: "member",
  goal: "hypertrophy",
  gender: "female",
  height_cm: 165,
  constraints: '["knee_injury","future_constraint"]',
};

const memberships = [
  {
    id: 81,
    member_id: 17,
    plan_name: "پلن ماهانهٔ واقعی",
    started_at: "2026-11-01T08:00:00",
    expires_at: "2026-11-30T11:59:00",
    status: "active",
    price_rial: 2_500_000,
  },
];

interface FetchCall {
  path: string;
  authorization: string | null;
}

function installApi(handler: (path: string) => Response | Promise<Response>) {
  const calls: FetchCall[] = [];
  const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const raw = input instanceof Request ? input.url : String(input);
    const url = new URL(raw, window.location.href);
    calls.push({
      path: `${url.pathname}${url.search}`,
      authorization: new Headers(init?.headers).get("Authorization"),
    });
    return handler(`${url.pathname}${url.search}`);
  });
  vi.stubGlobal("fetch", fetchMock);
  return { calls, fetchMock };
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("mp_token", "member-access-token");
  window.history.replaceState({}, "", "/");
  setClock("2026-11-23T12:00:00Z");
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  localStorage.clear();
  window.history.replaceState({}, "", "/");
  setClock(null);
});

describe("member account API vertical slice (MEM-01)", () => {
  it("loads the authenticated profile, then requests only its server-owned member ID", async () => {
    const { calls } = installApi((path) => {
      if (path === "/api/v1/members/me") return reply(200, memberProfile);
      if (path === "/api/v1/members/17/memberships") return reply(200, memberships);
      throw new Error(`unexpected API path: ${path}`);
    });

    render(<MemberAccount />);

    expect(await screen.findByText("مریم عضو واقعی")).toBeTruthy();
    expect(await screen.findByText("پلن ماهانهٔ واقعی")).toBeTruthy();
    expect(screen.getByText("آسیب زانو")).toBeTruthy();
    expect(screen.getByText("future_constraint")).toBeTruthy();
    expect(screen.getByText("رو به پایان")).toBeTruthy();
    expect(screen.getByText("۷ روز تا پایان اعتبار")).toBeTruthy();
    expect(screen.getByText(/۹ آذر ۱۴۰۵/)).toBeTruthy();

    await waitFor(() => expect(calls.map((call) => call.path)).toEqual([
      "/api/v1/members/me",
      "/api/v1/members/17/memberships",
    ]));
    expect(calls.every((call) => call.authorization === "Bearer member-access-token")).toBe(true);
    // The endpoint ID is the server's Member.id (17), not User.id (41), and never a client-selected ID.
    expect(calls.some((call) => call.path === "/api/v1/members/41/memberships")).toBe(false);
  });

  it("fails closed on a role mismatch and never requests a member history", async () => {
    const { calls } = installApi((path) => {
      if (path === "/api/v1/members/me") return reply(200, { ...memberProfile, role: "coach" });
      throw new Error(`unexpected API path: ${path}`);
    });

    render(<MemberAccount />);

    expect((await screen.findByRole("alert")).textContent).toContain("هویت حساب عضو از پاسخ سرور تأیید نشد");
    expect(screen.queryByText("مریم عضو واقعی")).toBeNull();
    expect(calls.map((call) => call.path)).toEqual(["/api/v1/members/me"]);
  });

  it("shows profile loading and retryable history errors, not an empty or expired state", async () => {
    let releaseProfile!: (response: Response) => void;
    let historyAttempts = 0;
    const deferredProfile = new Promise<Response>((resolve) => { releaseProfile = resolve; });
    const { calls } = installApi((path) => {
      if (path === "/api/v1/members/me") return deferredProfile;
      if (path === "/api/v1/members/17/memberships") {
        historyAttempts += 1;
        return historyAttempts === 1
          ? reply(503, { error: { message: "سرویس سابقه موقتاً در دسترس نیست" } })
          : reply(200, []);
      }
      throw new Error(`unexpected API path: ${path}`);
    });

    render(<MemberAccount />);
    const status = screen.getByRole("status");
    expect(status.textContent).toContain("در حال دریافت حساب عضو");
    expect(status.parentElement?.classList.contains("min-h-[174px]")).toBe(true);
    expect(screen.getByRole("heading", { name: "پروفایل من" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "وضعیت و تاریخچهٔ عضویت" })).toBeTruthy();
    expect(screen.getAllByRole("term").map((term) => term.textContent)).toEqual([
      "نام", "شمارهٔ همراه", "هدف ثبت‌شده", "جنسیت ثبت‌شده", "قد ثبت‌شده", "محدودیت‌ها و آسیب‌های ثبت‌شده",
    ]);
    releaseProfile(reply(200, memberProfile));

    expect(await screen.findByText("مریم عضو واقعی")).toBeTruthy();
    expect((await screen.findByRole("alert")).textContent).toContain("سرویس سابقه موقتاً در دسترس نیست");
    expect(screen.queryByText(/سابقهٔ اشتراکی در حساب شما ثبت نشده/)).toBeNull();
    expect(screen.queryByText("منقضی")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "تلاش دوباره" }));
    expect(await screen.findByText(/سابقهٔ اشتراکی در حساب شما ثبت نشده است/)).toBeTruthy();
    expect(historyAttempts).toBe(2);
    expect(calls.map((call) => call.path)).toEqual([
      "/api/v1/members/me",
      "/api/v1/members/17/memberships",
      "/api/v1/members/17/memberships",
    ]);
  });

  it("does not request history when the server profile ID is invalid", async () => {
    const { calls } = installApi((path) => {
      if (path === "/api/v1/members/me") return reply(200, { ...memberProfile, id: 0 });
      throw new Error(`unexpected API path: ${path}`);
    });

    render(<MemberAccount />);

    expect((await screen.findByRole("alert")).textContent).toContain("شناسهٔ پروفایل عضو از سرور معتبر نیست");
    expect(calls.map((call) => call.path)).toEqual(["/api/v1/members/me"]);
  });
});

describe("member home security surface (MEM-03 / PWA-32)", () => {
  it("offers phone change and every-device sign-out on the member home, not only in the staff shell", async () => {
    localStorage.setItem("mp_token", tokenFor("member"));
    window.history.replaceState({}, "", "/member");
    const { calls } = installApi((path) => {
      if (path === "/api/v1/members/me") return reply(200, memberProfile);
      if (path === "/api/v1/members/17/memberships") return reply(200, memberships);
      if (path === "/api/v1/auth/sessions") return reply(200, []);
      throw new Error(`unexpected API path: ${path}`);
    });

    render(<App />);

    expect(await screen.findByText("مریم عضو واقعی")).toBeTruthy();
    // The phone-change entry sits next to the server-provided number.
    expect(screen.getByRole("button", { name: "تغییر شماره" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "امنیت و دستگاه‌ها" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "خروج از همهٔ دستگاه‌ها" })).toBeTruthy();
    await waitFor(() => expect(calls.map((call) => call.path)).toContain("/api/v1/auth/sessions"));
  });

  it("keeps the member today page free of session/security calls", async () => {
    localStorage.setItem("mp_token", tokenFor("member"));
    window.history.replaceState({}, "", "/member/today");
    const { calls } = installApi((path) => {
      if (path === "/api/v1/members/me") return reply(200, memberProfile);
      // MEM-04: today now reads the real program contract — but still no security surface.
      if (path === "/api/v1/programs/member/17") return reply(200, []);
      if (path === "/api/v1/programs/member/17/readiness") {
        return reply(200, { member_id: 17, program_id: null, readiness: null, reason: "بدون برنامه", rule_version: "r1" });
      }
      throw new Error(`today must not request account security: ${path}`);
    });

    render(<App />);

    expect(await screen.findByRole("heading", { name: "امروز" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "خروج از همهٔ دستگاه‌ها" })).toBeNull();
    await waitFor(() => expect(calls.map((call) => call.path)).toContain("/api/v1/programs/member/17"));
    expect(calls.some((call) => call.path === "/api/v1/auth/sessions")).toBe(false);
    expect(calls.some((call) => call.path === "/api/v1/auth/logout-all")).toBe(false);
  });
});

describe("member today honest empty state (MEM-01 follow-up)", () => {
  it("today shows an honest empty state, never mock data", async () => {
    localStorage.setItem("mp_token", tokenFor("member"));
    window.history.replaceState({}, "", "/member/today");
    const { calls } = installApi((path) => {
      if (path === "/api/v1/members/me") return reply(200, memberProfile);
      // Server says: no program at all → the page must not invent one.
      if (path === "/api/v1/programs/member/17") return reply(200, []);
      if (path === "/api/v1/programs/member/17/readiness") {
        return reply(200, { member_id: 17, program_id: null, readiness: null, reason: "بدون برنامه", rule_version: "r1" });
      }
      throw new Error(`unexpected API path: ${path}`);
    });

    render(<App />);

    expect(await screen.findByRole("heading", { name: "امروز" })).toBeTruthy();
    expect(
      await screen.findByText(/هیچ برنامهٔ تأییدشده‌ای برای شما از سرور دریافت نشد/),
    ).toBeTruthy();
    expect(screen.queryByText(/برنامهٔ نمونه|جلسهٔ قدرت A|تمرینِ نمونه|۴۵′/)).toBeNull();
    // No number is rendered without a server value behind it.
    expect(screen.queryByText(/ست ×/)).toBeNull();
    expect(screen.queryByText(/آمادگی: [\d۰-۹]/)).toBeNull();
    expect(screen.queryByText(/نسخهٔ موتور برنامه/)).toBeNull();
    // Two reads of /members/me: one is the app's session restore (role vs token),
    // the other is this page reading its server-owned Member.id. Both are the same
    // authenticated identity; no client-selected member ID is ever used.
    expect(calls.map((call) => call.path)).toEqual([
      "/api/v1/members/me",
      "/api/v1/members/me",
      "/api/v1/programs/member/17",
      "/api/v1/programs/member/17/readiness",
    ]);
    expect(calls.some((call) => call.path.includes("/programs/member/41"))).toBe(false);
  });

  it("denies /member/today to a non-member role", async () => {
    localStorage.setItem("mp_token", tokenFor("manager"));
    window.history.replaceState({}, "", "/member/today");
    const { calls } = installApi((path) => {
      if (path === "/api/v1/members/me") return reply(200, { ...memberProfile, role: "manager" });
      throw new Error(`unexpected API path: ${path}`);
    });

    render(<App />);

    expect((await screen.findByRole("alert")).textContent).toContain(
      "دسترسی به این مسیر برای نقش جاری مجاز نیست",
    );
    expect(screen.queryByRole("heading", { name: "امروز" })).toBeNull();
    expect(calls.map((call) => call.path)).toEqual(["/api/v1/members/me"]);
  });
});
