/**
 * بستر jsdom برای همهٔ تست‌ها.
 *
 * jsdom کلاس `ResizeObserver` ندارد. کتابخانهٔ نمودار (recharts) برای
 * `ResponsiveContainer` به آن نیاز دارد؛ بدون این پلی‌فیل، هر صفحه‌ای که نمودار
 * را رندر کند در CI (با `CI=true`) خطای خارج‌ازتست می‌دهد. این فقط محیط تست است
 * و هیچ گیتی را شُل نمی‌کند.
 */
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
