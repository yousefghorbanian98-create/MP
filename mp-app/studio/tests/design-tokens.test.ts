import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import tailwindConfig from "../tailwind.config.js";
import { designTokens as runtimeTokens, mpTheme } from "../src/lib/designTokens";
import { MOTION_TIERS } from "../src/lib/motion";

/** Shared design tokens must reach the real Tailwind and Ant Design runtime themes. */
describe("design tokens sync", () => {
  const tokens = JSON.parse(
    readFileSync(resolve(__dirname, "../../shared/design-tokens.json"), "utf-8"),
  );
  const tailwind = tailwindConfig as unknown as {
    theme: {
      extend: {
        colors: Record<string, string | Record<string, string>>;
        fontFamily: Record<string, string[]>;
        borderRadius: Record<string, string>;
      };
    };
  };
  const palette = tailwind.theme.extend.colors;
  const primary = palette.primary as Record<string, string>;
  const accent = palette.accent as Record<string, string>;
  const ink = palette.ink as Record<string, string>;

  it("drives the runtime palettes from the shared file", () => {
    expect(runtimeTokens.color).toEqual(tokens.color);
    expect(palette.bg).toBe(tokens.color.background);
    expect(palette.surface).toBe(tokens.color.surface);
    expect(palette["brand-border"]).toBe(tokens.color.border);
    expect(primary.DEFAULT).toBe(tokens.color.primary);
    expect(primary.dark).toBe(tokens.color.primaryDark);
    expect(primary.light).toBe(tokens.color.primaryLight);
    expect(accent.DEFAULT).toBe(tokens.color.accent);
    expect(accent.soft).toBe(tokens.color.accentSoft);
    expect(ink.DEFAULT).toBe(tokens.color.textPrimary);
    expect(ink.dim).toBe(tokens.color.textSecondary);
    expect(palette.danger).toBe(tokens.color.danger);
    expect(palette.warning).toBe(tokens.color.warning);
    expect(palette.info).toBe(tokens.color.info);
  });

  it("keeps Ant Design surfaces, typography, and action colors aligned", () => {
    const antd = mpTheme.token;
    expect(antd?.colorPrimary).toBe(tokens.color.primary);
    expect(antd?.colorBgBase).toBe(tokens.color.background);
    expect(antd?.colorBgContainer).toBe(tokens.color.surface);
    expect(antd?.colorBgElevated).toBe(tokens.color.surface);
    // مرز کنترل عمداً از توکن پرقدرت می‌آید تا WCAG 1.4.11 (۳:۱) رعایت شود؛
    // مرز تزئینیِ کارت همچنان `brand-border` با α=0.18 است.
    expect(antd?.colorBorder).toBe(tokens.color.borderStrong);
    expect(palette["brand-border"]).toBe(tokens.color.border);
    expect(palette["brand-border-strong"]).toBe(tokens.color.borderStrong);
    expect(antd?.colorTextBase).toBe(tokens.color.textPrimary);
    expect(antd?.colorTextSecondary).toBe(tokens.color.textSecondary);
    expect(antd?.colorTextLightSolid).toBe(tokens.color.background);
    expect(antd?.fontFamily).toBe(tokens.typography.fontFamily);
    expect(antd?.borderRadius).toBe(tokens.radius.md);
  });

  it("keeps Tailwind font and card radius aligned", () => {
    expect(tokens.typography.fontFamily).toContain("Vazirmatn");
    expect(tailwind.theme.extend.fontFamily.vazir).toEqual(
      tokens.typography.fontFamily.split(",").map((family) => family.trim()),
    );
    expect(tailwind.theme.extend.borderRadius.card).toBe(`${tokens.radius.lg}px`);
  });
});

/** WCAG contrast — brand colors on base surfaces and text on filled actions. */
function luminance(hex: string): number {
  const n = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255);
  const f = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function contrast(h1: string, h2: string): number {
  const [l1, l2] = [luminance(h1), luminance(h2)].sort((a, b) => b - a);
  return (l1 + 0.05) / (l2 + 0.05);
}

const tokens = JSON.parse(
  readFileSync(resolve(__dirname, "../../shared/design-tokens.json"), "utf-8"),
);

describe("WCAG contrast gates", () => {
  it("text on background passes AA (4.5)", () => {
    expect(contrast(tokens.color.textPrimary, tokens.color.background)).toBeGreaterThanOrEqual(4.5);
  });
  it("primary on background passes AA large (3.0)", () => {
    expect(contrast(tokens.color.primary, tokens.color.background)).toBeGreaterThanOrEqual(3.0);
  });
  it("accent on background passes AA large (3.0)", () => {
    expect(contrast(tokens.color.accent, tokens.color.background)).toBeGreaterThanOrEqual(3.0);
  });
  it("dim text on background passes AA (4.5)", () => {
    expect(contrast(tokens.color.textSecondary, tokens.color.background)).toBeGreaterThanOrEqual(4.5);
  });
  it("dark foreground on filled brand controls passes AA (4.5)", () => {
    expect(contrast(tokens.color.background, tokens.color.primary)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(tokens.color.background, tokens.color.accent)).toBeGreaterThanOrEqual(4.5);
  });
});
/**
 * پالت یک منبع دارد — و همین تست جلوی کپی‌های دستی را می‌گیرد.
 *
 * چرا (دور ۲۶، تصمیم D-6): وقتی پالت عوض شد، `#0B0F14` در **پنج** جای دیگر
 * زنده بود — `index.html`، `manifest.webmanifest`، `electron/main.cjs`،
 * `colors.xml` اندروید و `adaptive_icon_background` در pubspec. هیچ‌کدام خطا
 * نمی‌دادند؛ فقط پوستهٔ نصب‌شده رنگ قدیمی داشت. این تست همان کلاس خطا را می‌بندد:
 * هر جا رنگ پس‌زمینه تکرار شده، باید با توکن یکی باشد.
 */
describe("elevation levels (T-32)", () => {
  const css = readFileSync(resolve(__dirname, "../src/styles/index.css"), "utf-8");
  const block = (name: string) =>
    new RegExp(`\\.${name}\\s*\\{([^}]*)\\}`).exec(css)?.[1] ?? "";

  it("سه کلاس سطح در index.css هست و هر کدام یک پروفایل سایه دارد", () => {
    expect(block("mp-surface")).toContain("bg-surface-base");
    expect(block("mp-surface")).not.toContain("shadow-");
    expect(block("mp-surface-raised")).toContain("bg-surface-raised");
    expect(block("mp-surface-overlay")).toContain("bg-surface-overlay");
    expect(block("mp-surface-raised").match(/shadow-/g) ?? []).toHaveLength(1);
    expect(block("mp-surface-raised")).toContain("shadow-raised");
    expect(block("mp-surface-overlay").match(/shadow-/g) ?? []).toHaveLength(1);
    expect(block("mp-surface-overlay")).toContain("shadow-overlay");
  });

  it("کارت KPI و جایگزین بارگذاری آن از سطح raised می‌خوانند", () => {
    const card = readFileSync(resolve(__dirname, "../src/components/KpiCard.tsx"), "utf-8");
    const dashboard = readFileSync(resolve(__dirname, "../src/pages/Dashboard.tsx"), "utf-8");
    expect(card).toContain("mp-surface-raised");
    expect(dashboard).toContain("mp-surface-raised");
  });
});

describe("motion tiers parity (T-36)", () => {
  const motionTiers = (tokens.motion as { tiers: Record<string, number> }).tiers;
  const flutterRoot = resolve(__dirname, "../../client/lib");

  it("shared motion.tiers matches web MOTION_TIERS and generated Flutter constants", () => {
    expect(motionTiers.T1).toBe(Math.round(MOTION_TIERS.T1.duration * 1000));
    expect(motionTiers.T2).toBe(Math.round(MOTION_TIERS.T2.duration * 1000));
    expect(motionTiers.T3).toBe(Math.round(MOTION_TIERS.T3.duration * 1000));
    expect(motionTiers.T1).toBeLessThan(motionTiers.T2);
    expect(motionTiers.T2).toBeLessThan(motionTiers.T3);

    const dart = readFileSync(join(flutterRoot, "core", "design_tokens.g.dart"), "utf-8");
    expect(dart).toContain("abstract final class MpMotionTiers {");
    for (const key of ["T1", "T2", "T3"] as const) {
      expect(dart).toContain(
        `static const ${key.toLowerCase()} = Duration(milliseconds: ${motionTiers[key]});`,
      );
    }
  });

  it("Flutter motion.dart reads shared tiers and AppShell uses tiers instead of manual milliseconds", () => {
    const motion = readFileSync(join(flutterRoot, "core", "motion.dart"), "utf-8");
    expect(motion).toContain("enum MpMotionTier");
    expect(motion).toContain("static Duration tier(");
    expect(motion).toContain("MpMotionTiers.t1");
    expect(motion).toContain("MpMotionTiers.t3");

    const shell = readFileSync(
      join(flutterRoot, "features", "shell", "app_shell.dart"),
      "utf-8",
    );
    expect(shell).toContain("MpMotion.tier(context, MpMotionTier.t2)");
    expect(shell).toContain("MpMotion.tier(context, MpMotionTier.t1)");
    expect(shell).not.toContain("Duration(milliseconds: 250)");
    expect(shell).not.toContain("Duration(milliseconds: 200)");
  });
});

describe("palette drift — کپی‌های دستی رنگ", () => {
  const studio = resolve(__dirname, "..");
  const client = resolve(studio, "..", "client");

  const copies: [string, string][] = [
    ["theme-color (index.html)", join(studio, "index.html")],
    ["manifest.webmanifest", join(studio, "public", "manifest.webmanifest")],
    ["electron/main.cjs", join(studio, "electron", "main.cjs")],
    ["android colors.xml", join(client, "android", "app", "src", "main", "res", "values", "colors.xml")],
    ["pubspec adaptive_icon_background", join(client, "pubspec.yaml")],
  ];

  for (const [label, path] of copies) {
    it(`${label} با توکن پس‌زمینه یکی است`, () => {
      const text = readFileSync(path, "utf-8");
      expect(text.toLowerCase(), `${label} رنگ پس‌زمینهٔ توکن را ندارد`).toContain(
        tokens.color.background.toLowerCase(),
      );
    });
  }
});
