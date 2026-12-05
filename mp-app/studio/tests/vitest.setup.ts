import { webcrypto } from "node:crypto";

import { configure } from "@testing-library/react";

/**
 * بستر jsdom برای همهٔ تست‌ها.
 *
 * jsdom کلاس `ResizeObserver` ندارد. کتابخانهٔ نمودار (recharts) برای
 * `ResponsiveContainer` به آن نیاز دارد؛ بدون این پلی‌فیل، هر صفحه‌ای که نمودار
 * را رندر کند در CI (با `CI=true`) خطای خارج‌ازتست می‌دهد. این فقط محیط تست است
 * و هیچ گیتی را شُل نمی‌کند.
 */
/**
 * MEM-16 / G43 (دور ۲۵): jsdom شیء `crypto` را با `getRandomValues` می‌دهد ولی
 * `crypto.subtle` را نه. کش آفلاین رمزشده بدون Web Crypto نباید «بی‌صدا سبز»
 * شود، پس در محیط تست نسخهٔ Node را می‌گذاریم — همان الگوریتمی که مرورگر اجرا
 * می‌کند (PBKDF2 + AES-GCM)، نه یک stub. این فقط پل محیط تست است.
 */
if (!globalThis.crypto?.subtle) {
  Object.defineProperty(globalThis, "crypto", {
    value: webcrypto,
    writable: true,
    configurable: true,
  });
}

if (typeof globalThis.ResizeObserver === "undefined") {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  Object.defineProperty(globalThis, "ResizeObserver", {
    value: ResizeObserverStub,
    writable: true,
    configurable: true,
  });
}

/**
 * MEM-16 / G42 (دور ۲۴): نشست در `sessionStorage` است، ولی `sessionStorage` هم
 * مثل `localStorage` بین تست‌های یک فایل باقی می‌ماند. پیش از این هر فایل فقط
 * `localStorage` را پاک می‌کرد؛ با انتقال نشست، توکن یک تست به تست بعد نشت می‌کرد
 * و چهار فایل قرمز شدند (نقش «reception» از تست قبلی می‌آمد).
 *
 * پاک‌سازی هر دو storage پیش از هر تست، در یک جا — نه ۳۰ فایل جدا.
 */
beforeEach(() => {
  try {
    localStorage.clear();
    sessionStorage.clear();
  } catch {
    // محیطی که storage ندارد (تست‌های غیر-jsdom) — چیزی برای پاک‌کردن نیست.
  }
});

/**
 * صبرِ `waitFor` — ریشهٔ همان لرزشی که یک بار کل suite را قرمز کرد (دور ۲۶).
 *
 * پیش‌فرض `@testing-library` یک ثانیه است. روی همین ماشین اندازه گرفتیم: p95
 * تست‌ها ۱٫۹ ثانیه و سنگین‌ترین ۵٫۷ ثانیه. یعنی وقتی dev server و Chromium هم
 * روشن‌اند، یک `waitFor` ساده می‌تواند به‌خاطر CPU از یک ثانیه بگذرد و تستِ
 * **درست** قرمز شود. سه ثانیه همان شرط را بیشتر صبر می‌کند؛ هیچ assertی شُل
 * نمی‌شود و شرطی هم که هرگز برقرار نمی‌شود، همچنان قرمز می‌شود — فقط دیرتر.
 */
configure({ asyncUtilTimeout: 3000 });
