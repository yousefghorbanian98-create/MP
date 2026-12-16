import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import axe from "axe-core";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import App from "../src/App";
import { useAppStore } from "../src/stores/appStore";

/**
 * AXE — سنجش دسترسی‌پذیری با ابزار استاندارد، نه با چک‌لیست دست‌ساز.
 *
 * چرا این تست اضافه شد: `tests/a11y.test.tsx` چهار چیز را دستی می‌سنجد
 * (alt، نام دکمه، برچسب ورودی، پرش عنوان). آن چهار چیز، همهٔ WCAG نیست.
 * بستهٔ handoff نشان داد همان‌جا که تست دست‌ساز «سبز» بود، axe-core سی‌ویک
 * فایل با h3 بدون h2 پیدا کرد. پس ابزار استاندارد اضافه شد.
 *
 * قاعدهٔ این تست (ratchet، مثل `uiControlBudget.json`):
 *   • هر نقض تازه (rule تازه یا عدد بیشتر) → قرمز
 *   • ردیفِ کهنه در baseline (نقض رفع شده) → قرمز، تا baseline باد نکند
 *
 * `color-contrast` عمداً خاموش است: jsdom رنگ محاسبه‌شده ندارد و آن قاعده
 * همیشه «incomplete» برمی‌گرداند. کنتراست جای دیگری سنجیده می‌شود:
 * `scripts/quality/contrast_audit.py` روی توکن‌های واقعی.
 *
 * به‌روزرسانی baseline فقط دستی و آگاهانه:
 *   UPDATE_A11Y_BASELINE=1 npx vitest run tests/a11yAxe.inventory.test.tsx
 */

const BASELINE = resolve(__dirname, "a11yAxeBaseline.json");

interface AxeBaseline {
  note?: string;
  total: number;
  rules: Record<string, number>;
}

function response(body: unknown): Response {
  return new Response(JSON.stringify(body), { status: 200 });
}

function staffToken(): string {
  return `header.${btoa(JSON.stringify({ role: "super_admin" }))}.signature`;
}

function stubApi() {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL) => {
      const raw = input instanceof Request ? input.url : String(input);
      const path = new URL(raw, window.location.href).pathname;
      if (path === "/api/v1/members/me") {
        return response({
          id: 1,
          user_id: 1,
          full_name: "کاربر آزمون",
          phone: "09121234567",
          role: "super_admin",
          goal: "",
          gender: "male",
          height_cm: null,
        });
      }
      if (path === "/api/v1/updates/manifest") {
        return response({
          update_available: false,
          latest: "0.1.0",
          current: "0.1.0",
          min_supported: "0.1.0",
          notes: "",
        });
      }
      if (path === "/api/v1/admin/kpis") {
        return response({
          members_total: 0,
          active_members: 0,
          new_members_30d: 0,
          revenue_paid_rial: 0,
          active_memberships: 0,
          classes: 0,
          class_fill_rate: null,
          generated_at: "2026-11-16T00:00:00Z",
        });
      }
      if (path === "/api/v1/classes") return response([]);
      if (path === "/health") return response({ status: "ok", service: "test", version: "0.1.0" });
      return response({ items: [], data: [], risk_rows: [], series: [] });
    }),
  );
}

async function runAxe(): Promise<Record<string, number>> {
  const results = await axe.run(document.body, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] },
    rules: { "color-contrast": { enabled: false } },
    resultTypes: ["violations"],
  });
  const counts: Record<string, number> = {};
  for (const violation of results.violations) {
    counts[violation.id] = (counts[violation.id] ?? 0) + violation.nodes.length;
  }
  return counts;
}

beforeEach(() => {
  window.history.replaceState({}, "", "/staff/dashboard");
  localStorage.setItem("mp_token", staffToken());
  localStorage.setItem("mp_refresh", "test-refresh");
  useAppStore.setState({ selectedMemberId: 1 });
  stubApi();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("AXE — دسترسی‌پذیری اندازه‌گیری‌شده", () => {
  it("خودِ سنجه کار می‌کند: یک DOM عمداً خراب باید نقض پیدا کند", async () => {
    // «تستِ تست»: اگر این تست سبز نشود، baseline صفرِ بالا بی‌معناست و
    // سنجه در محیط بی‌اثر شده است (همان درسی که بستهٔ handoff در AX-1 ثبت کرد).
    document.body.innerHTML = `<div><img src="x.png"><button></button><a href="#"></a></div>`;
    const results = await axe.run(document.body, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] },
    });
    const ids = results.violations.map((v) => v.id).sort();
    expect(ids).toContain("image-alt");
    expect(ids).toContain("button-name");
    document.body.innerHTML = "";
  });

  it("نقض تازه‌ای نسبت به baseline ندارد و baseline ردیف مرده ندارد", async () => {
    render(<App />);
    // همان انتظاری که a11y.test.tsx برای «اپ بارگذاری شد» دارد.
    await screen.findByRole("button", { name: "خروج از حساب" }, { timeout: 20000 });

    const actual = await runAxe();
    const total = Object.values(actual).reduce((sum, n) => sum + n, 0);

    if (process.env.UPDATE_A11Y_BASELINE === "1") {
      const payload: AxeBaseline = {
        note: "baseline دسترسی‌پذیری axe — فقط کاهش مجاز است (۲۰۲۶-۱۱-۲۷)",
        total,
        rules: Object.fromEntries(Object.entries(actual).sort(([a], [b]) => a.localeCompare(b))),
      };
      writeFileSync(BASELINE, `${JSON.stringify(payload, null, 2)}\n`, "utf-8");
      console.warn(`baseline نوشته شد: total=${total} rules=${Object.keys(actual).length}`);
    }

    const baseline = JSON.parse(readFileSync(BASELINE, "utf-8")) as AxeBaseline;

    const grown = Object.entries(actual)
      .filter(([rule, count]) => count > (baseline.rules[rule] ?? 0))
      .map(([rule, count]) => `${rule}: ${count} > ${baseline.rules[rule] ?? 0}`);
    const stale = Object.entries(baseline.rules)
      .filter(([rule, count]) => (actual[rule] ?? 0) < count)
      .map(([rule, count]) => `${rule}: baseline ${count} ولی واقعی ${actual[rule] ?? 0}`);

    expect({ grown, stale, total, baselineTotal: baseline.total }).toEqual({
      grown: [],
      stale: [],
      total,
      baselineTotal: baseline.total,
    });
  }, 60_000);
});
