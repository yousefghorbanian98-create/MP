import { createRequire } from "node:module";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// خواندن نسخه با require — import JSON در بعضی محیط‌های CI با
// resolveJsonModule کار نمی‌کند و build/test را می‌شکند.
const pkg = createRequire(import.meta.url)("./package.json") as { version: string };

export default defineConfig({
  plugins: [react()],
  // همان defineی که vite.config.ts تزریق می‌کند — وگرنه تست‌ها
  // به ReferenceError می‌خورند (یک بار همین شد).
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  test: {
    environment: "jsdom",
    globals: true,
    include: ["tests/**/*.test.{ts,tsx}"],
    css: false,
    setupFiles: ["tests/vitest.setup.ts"],
    // سقف زمانِ تست: پیش‌فرض ۵ ثانیه بود و اندازه‌گیری نشان داد چهار تستِ
    // `expensesPage` به‌طور عادی ۵٫۴–۵٫۷ ثانیه طول می‌کشند؛ یعنی روی یک ماشینِ
    // شلوغ، «درست اما کند» قرمز می‌شد (همان یک شکستِ بی‌نام در دور قبل).
    // این عدد ادعای درستی را شُل نمی‌کند — فقط صبر می‌کند.
    testTimeout: 20000,
    hookTimeout: 20000,
  },
});
