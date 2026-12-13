import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ErrorBoundary } from "./components/ErrorBoundary";
import "./styles/index.css";
import "./styles/liquid-glass.css";

/**
 * ریشهٔ اپ.
 *
 * ۲۰۲۶-۱۲-۱۲ — پوستهٔ antd از این‌جا به `components/AntdSurface.tsx` و
 * `components/StaffShell.tsx` رفت. دلیل عددی: `ConfigProvider` و
 * `StyleProvider` در ریشه یعنی کل باندل antd (۳۰۴KB gzip) در هر مسیر، از جمله
 * `/member`، دانلود می‌شد؛ اندازه‌گیری CI: PER-04 fail با LCP=4.0s. صفحهٔ عضو
 * و صفحهٔ ورود antd لازم ندارند، پس این‌جا فقط React و اپ می‌ماند.
 *
 * تم مشترک (`mpTheme` از design-tokens) هم در همان پوستهٔ کارکنان ست می‌شود و
 * دیالوگ‌های antd صفحهٔ عضو، پوستهٔ روشن خودشان را داخل chunk تنبل دارند.
 */

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {/* مرز خطا بیرون از اپ است تا خطای رندر، صفحهٔ سفید ندهد. */}
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
);

// ثبت Service Worker — آپدیت تفاضلی بدون نصب مجدد (M20)
//
// D-024 (نسخهٔ وب/PWA): ثبت دیگر فقط در PROD نیست. اگر PWA فقط در build
// نهایی نصب‌پذیر باشد، تا لحظهٔ تحویل هرگز آزموده نمی‌شود. در dev هم
// ثبت می‌شود تا «نصب روی موبایل» واقعاً بررسی شده باشد.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => undefined);
  });
}
