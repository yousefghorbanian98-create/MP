import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ControlCenter } from "../src/pages/ControlCenter";

/**
 * F10-08 / F5 — مرکز کنترل واقعی، نه stub.
 *
 * تست‌ها مسیر/متد/بدنهٔ درخواست‌ها را می‌بینند تا ادعای «سرور منبع حقیقت است»
 * قابل بازرسی باشد: هر عدد از پاسخ سرور می‌آید، هر نوشتن بازخوانی دارد، و برای
 * نقش غیرمالک هیچ درخواستی فرستاده نمی‌شود.
 */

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

interface Call {
  method: string;
  path: string;
  body: string | null;
}

const PROFILE = {
  profile: "small",
  chain_mode: false,
  chain_activated_when: "branch_count > 1 or users > 500",
  allowed_branch_ids: [1],
  all_branches_allowed: false,
  required: [],
  missing: [],
  ready: true,
  deferred: ["offsite_backup"],
};

function stubApi(state: { flags: { id: number; key: string; enabled: boolean; description: string }[] }) {
  const calls: Call[] = [];
  const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const raw = input instanceof Request ? input.url : String(input);
    const url = new URL(raw, window.location.href);
    const method = (init?.method ?? "GET").toUpperCase();
    calls.push({
      method,
      path: `${url.pathname}${url.search}`,
      body: typeof init?.body === "string" ? init.body : null,
    });

    if (url.pathname === "/health") return reply(200, { status: "ok", service: "api", version: "9.9.9" });
    if (url.pathname === "/api/v1/admin/profile") return reply(200, PROFILE);
    if (url.pathname === "/api/v1/admin/flags" && method === "GET") return reply(200, state.flags);
    if (url.pathname === "/api/v1/admin/flags" && method === "PUT") {
      const body = JSON.parse(String(init?.body ?? "{}")) as { key: string; enabled: boolean; description: string };
      state.flags = state.flags.map((flag) =>
        flag.key === body.key ? { ...flag, enabled: body.enabled, description: body.description } : flag,
      );
      return reply(200, state.flags.find((flag) => flag.key === body.key));
    }
    if (url.pathname === "/api/v1/admin/audit") {
      const action = url.searchParams.get("action");
      const rows = [
        {
          id: 31,
          actor_user_id: 1,
          action: "role_grant",
          entity_type: "user",
          entity_id: 5,
          detail: "coach",
          created_at: "2026-12-22T08:15:00+00:00",
        },
        {
          id: 32,
          actor_user_id: null,
          action: "retention_run",
          entity_type: "retention",
          entity_id: null,
          detail: "system",
          created_at: "2026-12-22T08:20:00+00:00",
        },
      ];
      return reply(200, action ? rows.filter((row) => row.action === action) : rows);
    }
    if (url.pathname === "/api/v1/admin/retention" && method === "GET") {
      return reply(200, {
        generated_at: "2026-12-22T08:00:00+00:00",
        policies: {
          audit_logs: { days: 365, why: "نگهداری ممیزی", expired: 4 },
          phone_change_challenges: { days: 30, why: "ADR-008", expired: 2, mode: "redact" },
        },
        immutable: ["audit_logs"],
      });
    }
    if (url.pathname === "/api/v1/admin/retention/run" && method === "POST") {
      return reply(200, {
        ran_at: "2026-12-22T08:30:00+00:00",
        deleted: { audit_logs: 4 },
        redacted: { phone_change_challenges: 2 },
        policies: {},
        immutable: ["audit_logs"],
      });
    }
    if (url.pathname === "/api/v1/admin/users") return reply(200, []);
    if (url.pathname === "/api/v1/admin/permissions/known") return reply(200, []);
    throw new Error(`Unexpected request: ${method} ${url.pathname}`);
  });
  vi.stubGlobal("fetch", fetchMock);
  return calls;
}

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

function openTab(label: string) {
  fireEvent.click(screen.getByRole("button", { name: label }));
}

describe("ControlCenter (F10-08 / F5)", () => {
  it("shows health and deployment profile read from the server for super_admin", async () => {
    localStorage.setItem("mp_token", tokenFor("super_admin"));
    stubApi({ flags: [] });

    render(<ControlCenter />);

    expect(screen.getByText("مرکز کنترل")).toBeTruthy();
    await waitFor(() => expect(screen.getByTestId("cc-health-status").textContent).toBe("ok"));
    expect(screen.getByTestId("cc-profile").textContent).toBe("small");
    expect(screen.getByText("آماده")).toBeTruthy();
    expect(screen.getByText(/offsite_backup/)).toBeTruthy();
  });

  it("sends no admin request for a non-owner role", () => {
    localStorage.setItem("mp_token", tokenFor("admin"));
    const calls = stubApi({ flags: [] });

    render(<ControlCenter />);

    expect(screen.getByRole("alert").textContent).toContain("سوپر ادمین");
    expect(calls).toEqual([]);
  });

  it("toggles a flag through PUT and reloads server truth instead of optimistic state", async () => {
    localStorage.setItem("mp_token", tokenFor("super_admin"));
    const calls = stubApi({
      flags: [{ id: 1, key: "face_gate", enabled: false, description: "گیت چهره" }],
    });

    render(<ControlCenter />);
    openTab("پرچم‌های قابلیت");

    const toggle = await screen.findByRole("button", { name: /گیت تشخیص چهره: خاموش/ });
    fireEvent.click(toggle);

    await waitFor(() =>
      expect(screen.getByRole("button", { name: /گیت تشخیص چهره: روشن/ })).toBeTruthy(),
    );
    const put = calls.find((call) => call.method === "PUT" && call.path === "/api/v1/admin/flags");
    expect(put).toBeTruthy();
    expect(JSON.parse(put?.body ?? "{}")).toEqual({ key: "face_gate", enabled: true, description: "گیت چهره" });
    // دو GET: بارگذاری اولیه + بازخوانی بعد از نوشتن.
    const gets = calls.filter((call) => call.method === "GET" && call.path === "/api/v1/admin/flags");
    expect(gets.length).toBeGreaterThanOrEqual(2);
  });

  it("filters the audit log through the server action query", async () => {
    localStorage.setItem("mp_token", tokenFor("super_admin"));
    const calls = stubApi({ flags: [] });

    render(<ControlCenter />);
    openTab("لاگ ممیزی");

    expect(await screen.findByText("retention_run")).toBeTruthy();

    fireEvent.change(screen.getByTestId("cc-audit-action"), { target: { value: "role_grant" } });

    await waitFor(() =>
      expect(calls.some((call) => call.path === "/api/v1/admin/audit?action=role_grant")).toBe(true),
    );
    await waitFor(() => expect(screen.queryByText("retention_run")).toBeNull());
    expect(screen.getByText("role_grant")).toBeTruthy();
  });

  it("shows the retention preview and runs it only after confirmation", async () => {
    localStorage.setItem("mp_token", tokenFor("super_admin"));
    const calls = stubApi({ flags: [] });

    render(<ControlCenter />);
    openTab("نگهداری داده");

    expect((await screen.findByTestId("cc-expired-audit_logs")).textContent).toBe("4");
    expect(calls.some((call) => call.path === "/api/v1/admin/retention/run")).toBe(false);

    fireEvent.click(screen.getByRole("button", { name: "اجرای نگهداری داده" }));
    expect(screen.getByText("داده‌های منقضی طبق سیاست حذف/پاک‌سازی شوند؟")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "اجرا کن" }));

    await waitFor(() =>
      expect(calls.some((call) => call.method === "POST" && call.path === "/api/v1/admin/retention/run")).toBe(true),
    );
    expect(await screen.findByText(/حذف‌شده: 4 · پاک‌سازی‌شده: 2/)).toBeTruthy();
  });
});
