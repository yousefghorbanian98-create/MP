import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * CSP — یک رشته، دو سطح (وب + دسکتاپ).
 *
 * این تست سه چیز را قفل می‌کند:
 *   ۱. هدر nginx **دقیقاً** برابر رشتهٔ `electron/csp.cjs` است؛ اگر کسی یکی را
 *      عوض کند و دیگری را نه، تست قرمز می‌شود.
 *   ۲. Electron واقعاً CSP را روی نشست اعمال می‌کند (نه فقط import می‌کند).
 *   ۳. سیاست، قواعد حداقلی امنیتی را دارد و هیچ «چالهٔ» شناخته‌شده‌ای ندارد:
 *      بدون `script-src 'unsafe-inline'`، بدون `'unsafe-eval'`، بدون `*`.
 *
 * چرا `style-src 'unsafe-inline'` مجاز است: antd با cssinjs در زمان اجرا
 * `<style>` تزریق می‌کند؛ حذفش کل تم را می‌شکند. برای اسکریپت چنین توجیهی
 * وجود ندارد و تست جلوی آن را می‌گیرد.
 */

const ROOT = resolve(__dirname, "..");
const requireCjs = createRequire(import.meta.url);
const csp = requireCjs("../electron/csp.cjs") as {
  WEB_CSP: string;
  CSP_HEADER: string;
  electronCsp: (options?: { devUrl?: string }) => string;
  applyCsp: (session: unknown, options?: { devUrl?: string }) => string;
};

const nginx = readFileSync(join(ROOT, "nginx.conf"), "utf8");
const electronMain = readFileSync(join(ROOT, "electron", "main.cjs"), "utf8");

describe("CSP — امنیت محتوا", () => {
  it("nginx و Electron از یک رشته استفاده می‌کنند", () => {
    const match = nginx.match(/add_header Content-Security-Policy "([^"]+)" always;/);
    expect(match, "هدر CSP در nginx.conf نیست").toBeTruthy();
    expect(match![1]).toBe(csp.WEB_CSP);
  });

  it("هر جای nginx که CSP می‌دهد، همان رشته است (تکرار با تست قفل می‌شود)", () => {
    // `add_header` در nginx ارثی نیست: بلوک `/sw.js` مجبور است CSP را تکرار کند.
    // تکرار بدون تست = drift؛ پس **همهٔ** وقوع‌ها با یک رشته مقایسه می‌شوند.
    const all = [...nginx.matchAll(/add_header Content-Security-Policy "([^"]+)" always;/g)];
    expect(all.length).toBeGreaterThanOrEqual(2);
    for (const occurrence of all) expect(occurrence[1]).toBe(csp.WEB_CSP);
  });

  it("سرویس‌ورکر از کش HTTP نمی‌آید و به‌کار رفته است", () => {
    const block = nginx.match(/location = \/sw\.js \{([\s\S]*?)\n {4}\}/);
    expect(block, "بلوک `location = /sw.js` در nginx.conf نیست").toBeTruthy();
    expect(block![1]).toMatch(/add_header Cache-Control "[^"]*no-store[^"]*" always;/);
    expect(block![1]).toContain("try_files $uri =404;");
    // اگر sw.js سرو نشود، این بلوک کانفیگ مرده است (R-8: ساخته‌شده ولی
    // وصل‌نشده = ناموجود). پس ثبت واقعی worker هم سنجیده می‌شود.
    const main = readFileSync(join(ROOT, "src", "main.tsx"), "utf8");
    expect(main).toContain('navigator.serviceWorker.register("/sw.js")');
    const sw = readFileSync(join(ROOT, "public", "sw.js"), "utf8");
    expect(sw).toContain('self.addEventListener("fetch"');
  });

  it("Electron هدر را روی نشست اعمال می‌کند، نه فقط import", () => {
    expect(electronMain).toContain('require("./csp.cjs")');
    expect(electronMain).toMatch(/applyCsp\(session\.defaultSession/);
    expect(csp.CSP_HEADER).toBe("Content-Security-Policy");
  });

  it("سیاست، حداقل‌های امنیتی را دارد و چالهٔ شناخته‌شده ندارد", () => {
    const policy = csp.WEB_CSP;
    expect(policy).toContain("default-src 'self'");
    expect(policy).toContain("object-src 'none'");
    expect(policy).toContain("frame-ancestors 'none'");
    expect(policy).toContain("base-uri 'self'");
    expect(policy).toContain("script-src 'self'");
    expect(policy).not.toContain("unsafe-eval");
    expect(policy).not.toMatch(/script-src[^;]*unsafe-inline/);
    expect(policy).not.toMatch(/\*\s*(;|$)/);
    expect(policy).not.toContain("http://");
    expect(policy).not.toContain("https://");
  });

  it("در حالت dev فقط مبدأ dev server باز می‌شود و production دست‌نخورده می‌ماند", () => {
    expect(csp.electronCsp({})).toBe(csp.WEB_CSP);
    const dev = csp.electronCsp({ devUrl: "http://localhost:5173" });
    expect(dev).toContain("http://localhost:5173");
    expect(dev).toContain("ws://localhost:*");
    // استثنای dev نباید به production نشت کند
    expect(csp.WEB_CSP).not.toContain("localhost");
  });

  it("applyCsp هدر را روی callback نشست می‌گذارد (بدون electron واقعی)", () => {
    let handler: ((details: unknown, callback: (r: unknown) => void) => void) | null = null;
    const fakeSession = {
      webRequest: {
        onHeadersReceived: (fn: typeof handler) => {
          handler = fn;
        },
      },
    };
    const policy = csp.applyCsp(fakeSession as unknown, {});
    expect(policy).toBe(csp.WEB_CSP);
    expect(handler).toBeTypeOf("function");

    let captured: { responseHeaders?: Record<string, string[]> } = {};
    handler!({ responseHeaders: { "X-Test": ["1"] } }, (response: unknown) => {
      captured = response as { responseHeaders?: Record<string, string[]> };
    });
    expect(captured.responseHeaders?.["Content-Security-Policy"]).toEqual([csp.WEB_CSP]);
    // هدرهای قبلی حفظ می‌شوند
    expect(captured.responseHeaders?.["X-Test"]).toEqual(["1"]);
  });
});
