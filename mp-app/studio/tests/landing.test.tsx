import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import axe from "axe-core";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Landing } from "../src/pages/Landing";
import {
  HERO_GPU_BUDGET,
  HERO_SHADER,
  canUseHeroWebGpu,
} from "../src/components/landing/HeroShader";
import { parseStudioRoute } from "../src/lib/navigation";
import { stripComments } from "./helpers/scanText";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("landing hero (T-37)", () => {
  it("has one h1, one primary CTA to /login, and a proof row", () => {
    render(<Landing />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("link", { name: "ورود به حساب" }).getAttribute("href")).toBe("/login");
    expect(screen.getByRole("heading", { level: 2, name: "آنچه در محصول هست" })).toBeTruthy();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.getByRole("main").getAttribute("dir")).toBe("rtl");
  });

  it("maps /welcome to the public landing route without changing /", () => {
    expect(parseStudioRoute("/welcome")).toEqual({ type: "landing", path: "/welcome" });
    expect(parseStudioRoute("/").type).toBe("home");
  });

  it("has no axe violations (color-contrast is checked separately)", async () => {
    const { container } = render(<Landing />);
    const results = await axe.run(container, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa"] },
      rules: { "color-contrast": { enabled: false } },
      resultTypes: ["violations"],
    });
    expect(results.violations.map((violation) => violation.id)).toEqual([]);
  });
});

describe("WebGPU fallback and budget (T-38)", () => {
  it("uses WebGPU only when allowed and stays on static fallback otherwise", () => {
    expect(canUseHeroWebGpu({ reduced: false, gpu: {} })).toBe(true);
    expect(canUseHeroWebGpu({ reduced: true, gpu: {} })).toBe(false);
    expect(canUseHeroWebGpu({ reduced: false, gpu: undefined })).toBe(false);

    const { container } = render(<Landing />);
    expect(container.querySelector("[data-hero-shader]")?.getAttribute("data-hero-shader")).toBe(
      "static",
    );
    const canvas = container.querySelector("canvas");
    expect(canvas?.getAttribute("width")).toBe(String(HERO_GPU_BUDGET.width));
    expect(canvas?.getAttribute("height")).toBe(String(HERO_GPU_BUDGET.height));
    expect(canvas?.getAttribute("class")).toContain("opacity-0");
  });

  it("keeps the GPU budget fixed: one frame, one draw call, small shader, no loop", () => {
    expect(HERO_GPU_BUDGET.frames).toBe(1);
    expect(HERO_GPU_BUDGET.drawCalls).toBe(1);
    expect(HERO_GPU_BUDGET.width * HERO_GPU_BUDGET.height).toBeLessThanOrEqual(300_000);
    expect(HERO_SHADER.length).toBeLessThanOrEqual(HERO_GPU_BUDGET.maxShaderChars);

    const source = stripComments(
      readFileSync(resolve(__dirname, "../src/components/landing/HeroShader.tsx"), "utf-8"),
    );
    expect(source).not.toContain("requestAnimationFrame");
    expect(source).not.toContain("setInterval");
    expect(source.match(/\.draw\(/g) ?? []).toHaveLength(1);
  });
});
