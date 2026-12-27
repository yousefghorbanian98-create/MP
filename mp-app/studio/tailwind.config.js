/** @type {import('tailwindcss').Config} */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { cwd } from "node:process";
import { fileURLToPath } from "node:url";

// Tailwind normally evaluates this from a file URL; Vitest transforms it to an HTTP URL.
const configDirectory = import.meta.url.startsWith("file:")
  ? dirname(fileURLToPath(import.meta.url))
  : cwd();
const designTokens = JSON.parse(
  readFileSync(resolve(configDirectory, "../shared/design-tokens.json"), "utf-8"),
);
const { color, typography, radius, gradient, elevation } = designTokens;
const primaryRgb = [0, 2, 4]
  .map((index) => parseInt(color.primary.slice(index + 1, index + 3), 16))
  .join(", ");

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: color.background,
        // سه سطح معنایی (T-27): base = پس‌زمینهٔ صفحه، raised = کارت، overlay = مودال/شیت.
        surface: color.surface,
        "surface-base": color.surfaceBase,
        "surface-raised": color.surfaceRaised,
        "surface-overlay": color.surfaceOverlay,
        "brand-border": color.border,
        // خط معنایی؛ همان مقدار border/borderStrong، نام تازه برای مصرف تازه.
        "stroke-subtle": color.strokeSubtle,
        "stroke-strong": color.strokeStrong,
        // مرز کنترل‌های تعاملی: کنتراست ≥ 3:1 روی bg و surface (WCAG 1.4.11).
        "brand-border-strong": color.borderStrong,
        primary: {
          DEFAULT: color.primary,
          dark: color.primaryDark,
          light: color.primaryLight,
        },
        accent: {
          DEFAULT: color.accent,
          soft: color.accentSoft,
        },
        ink: {
          DEFAULT: color.textPrimary,
          dim: color.textSecondary,
        },
        // خانوادهٔ success جای کلاس‌های خام `emerald-*` (T-27/BM-02).
        success: {
          DEFAULT: color.success,
          soft: color.successSoft,
          deep: color.successDeep,
          pale: color.successPale,
        },
        danger: color.danger,
        warning: color.warning,
        info: color.info,
      },
      fontFamily: {
        vazir: typography.fontFamily.split(",").map((family) => family.trim()),
      },
      borderRadius: {
        card: `${radius.lg}px`,
      },
      boxShadow: {
        glow: `0 0 24px rgba(${primaryRgb}, 0.18)`,
        "glow-gold": "0 0 24px rgba(204, 252, 118, 0.16)",
        glass: elevation.raised,
        raised: elevation.raised,
        overlay: elevation.overlay,
      },
      backgroundImage: {
        // نام قبلی `emerald-radial` با پالت بنفش نمی‌خواند؛ مقدار همان است.
        "brand-radial":
          `radial-gradient(1200px 500px at 85% -10%, rgba(${primaryRgb}, 0.16), transparent 60%)`,
        "accent-radial":
          `radial-gradient(900px 420px at 10% 110%, ${gradient.accent.from}1a, transparent 55%)`,
        // اسکلت بارگذاری: رنگ shimmer از توکن primary، نه rgba دستی.
        shimmer: `linear-gradient(90deg, transparent, rgba(${primaryRgb}, 0.12), transparent)`,
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.55 },
        },
        "scan-line": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        // ورود toast — به‌جای framer-motion در Feedback.tsx (حذف از باندل ورودی).
        "toast-in": {
          "0%": { opacity: 0, transform: "translateY(8px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "rise-in": {
          "0%": { opacity: 0, transform: "translateY(6px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.6s linear infinite",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
        "scan-line": "scan-line 2.8s ease-in-out infinite",
        "toast-in": "toast-in 0.22s ease-out",
        "rise-in": "rise-in 0.28s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};
