import { createRequire } from "node:module";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// خواندن نسخه با require — import JSON در بعضی محیط‌های CI با
// resolveJsonModule کار نمی‌کند و build/test را می‌شکند.
const pkg = createRequire(import.meta.url)("./package.json") as { version: string };

export default defineConfig({
  plugins: [react()],
  // نسخهٔ اپ در باندل — بنر به‌روزرسانی PWA (M20) بدون آن نمی‌توانست
  // نسخهٔ نصب‌شده را با manifest سرور مقایسه کند.
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: false,
    allowedHosts: true,
    // M46-c5 — در dev هیچ پراکسی‌ای نبود، پس کلاینت به `/api/v1/...` می‌زد و
    // Vite همان مسیر را به index.html برمی‌گرداند؛ یعنی استودیو در dev هرگز
    // به بک‌اند نمی‌رسید. در production همین کار را nginx.conf می‌کند.
    proxy: {
      "/api": {
        target: process.env.MP_API_TARGET ?? "http://127.0.0.1:8000",
        changeOrigin: true,
      },
      "/health": {
        target: process.env.MP_API_TARGET ?? "http://127.0.0.1:8000",
        changeOrigin: true,
      },
    },
  },
  preview: {
    host: "0.0.0.0",
    port: 5173,
    allowedHosts: true,
  },
  build: {
    outDir: "dist",
    chunkSizeWarningLimit: 1200,
    // Q11 — بعد از افزودن antd باندل تک‌تکه به ~1.26MB رسید و هشدار Vite
    // رد شد. جدا کردن vendorها دو فایده دارد: مرورگر/PWA فقط چیزی را
    // دوباره می‌گیرد که تغییر کرده، و باندل کتابخانهٔ UI از کد صفحه‌ها
    // جدا می‌شود تا اندازه‌اش قابل سنجش بماند.
    rollupOptions: {
      output: {
        // ۲۰۲۶-۱۲-۱۲ — چرا false: پیش‌فرض Rollup وابستگی‌های چانک‌های تنبل را
        // به باندل ورودی "hoist" می‌کرد؛ نتیجه این بود که index.html مسیر
        // `/member` هم vendor-antd (۳۰۴KB gzip) و vendor-motion را preload
        // می‌کرد، هرچند صفحهٔ عضو به هیچ‌کدام نیاز ندارد (CI: LCP=4.0s).
        hoistTransitiveImports: false,
        // فرم تابعی (نه شیء). در فرم شیء، همهٔ وابستگی‌های `antd` — از جمله
        // `react` — داخل `vendor-antd` می‌افتادند؛entry برای گرفتن `react` کل آن
        // چانک ۳۰۴KB را import می‌کرد و صفحهٔ عضو هم آن را دانلود می‌کرد.
        manualChunks(id: string) {
          if (!id.includes("node_modules/")) return undefined;
          const pkg = id.slice(id.lastIndexOf("node_modules/") + "node_modules/".length);
          if (/^(react|react-dom|scheduler)\//.test(pkg)) return "vendor-react";
          if (/^(antd|@ant-design|@rc-component|rc-)/.test(pkg)) return "vendor-antd";
          if (/^(react-multi-date-picker|react-date-object)\//.test(pkg)) return "vendor-dates";
          if (/^recharts\//.test(pkg)) return "vendor-charts";
          if (/^framer-motion\//.test(pkg)) return "vendor-motion";
          return undefined;
        },
      },
    },
  },
});
