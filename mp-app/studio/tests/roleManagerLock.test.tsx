import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

import { RoleManager } from "../src/components/RoleManager";

/**
 * F10-14 / WC-805 — قفل و بازکردن حساب کارکنان از RoleManager.
 * مسیر سرور POST /admin/users/:id/lock|unlock؛ وضعیت بعد از پاسخ از سرور
 * بازخوانی می‌شود و هیچ تغییر محلی حدس زده نمی‌شود.
 */

function reply(body: unknown): Response {
  return { ok: true, status: 200, json: async () => body } as Response;
}

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(
    "mp_token",
    `header.${btoa(JSON.stringify({ role: "super_admin" }))}.signature`,
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  localStorage.clear();
});

describe("RoleManager staff lock (F10-14)", () => {
  it("locks a staff account through the server endpoint and reloads users", async () => {
    let coachActive = true;
    const calls: { method: string; path: string }[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = new URL(input instanceof Request ? input.url : String(input), window.location.href);
        const method = (init?.method ?? "GET").toUpperCase();
        calls.push({ method, path: url.pathname });
        if (url.pathname === "/api/v1/admin/users") {
          return reply([
            {
              id: 5,
              phone: "09120000005",
              full_name: "مربی تست",
              role: "coach",
              is_active: coachActive,
              created_at: null,
            },
            {
              id: 6,
              phone: "09120000006",
              full_name: "پذیرش تست",
              role: "reception",
              is_active: true,
              created_at: null,
            },
          ]);
        }
        if (url.pathname === "/api/v1/admin/audit") return reply([]);
        if (url.pathname === "/api/v1/admin/users/5/lock" && method === "POST") {
          coachActive = false;
          return reply({ id: 5, is_active: false, changed: true, reason: "حساب قفل شد" });
        }
        if (url.pathname === "/api/v1/admin/users/5/unlock" && method === "POST") {
          coachActive = true;
          return reply({ id: 5, is_active: true, changed: true, reason: "حساب باز شد" });
        }
        throw new Error(`Unexpected request: ${method} ${url.pathname}`);
      }),
    );

    render(<RoleManager />);

    const lockButton = await screen.findByTestId("toggle-lock-5");
    expect(lockButton.textContent).toBe("قفل حساب");
    // کاربر مالک (super_admin) یا member در این لیست نیستند.
    expect(screen.queryByTestId("toggle-lock-6")).toBeTruthy();

    fireEvent.click(lockButton);

    await waitFor(() =>
      expect(calls.some((c) => c.method === "POST" && c.path === "/api/v1/admin/users/5/lock")).toBe(
        true,
      ),
    );
    await waitFor(() => expect(screen.getByText("قفل‌شده")).toBeTruthy());
    expect(screen.getByTestId("toggle-lock-5").textContent).toBe("بازکردن حساب");
  });
});
