import { useEffect, useRef, useState } from "react";
import tokens from "../../../../shared/design-tokens.json";
import { useMotionPreset } from "../../lib/motion";

/**
 * امضای بصری لندینگ (T-37/T-38) — یک ثابت توکن‌دار + اختیار WebGPU.
 *
 * قاعده‌ها:
 *   • fallback ایستا همیشه در DOM است (گرادیان از توکن‌های برند)؛ بدون WebGPU
 *     یا در reduced-motion همان دیده می‌شود.
 *   • WebGPU فقط یک **فریم ثابت** می‌کشد: بدون حلقه، بدون requestAnimationFrame.
 *     حرکت دائمی در DESIGN.md §۱.۳ ممنوع است.
 *   • بودجه در `HERO_GPU_BUDGET`: بوم 640×360، یک draw call، شیدر ≤ 2048 کاراکتر.
 *   • اگر adapter/device/context نباشد یا خطا بدهد، بوم پنهان می‌ماند و fallback
 *     ایستا می‌ماند؛ هیچ خطای کنسولی یا حلقهٔ تلاش دوباره‌ای نیست.
 *   • بستهٔ تازه‌ای اضافه نشد (vgpu/vendor نه)؛ API خود مرورگر است.
 */

export const HERO_GPU_BUDGET = {
  width: 640,
  height: 360,
  frames: 1,
  drawCalls: 1,
  maxShaderChars: 2048,
} as const;

function hexChannel(hex: string, offset: number): string {
  return (parseInt(hex.slice(offset, offset + 2), 16) / 255).toFixed(3);
}

function hexToVec3(hex: string): string {
  return `vec3f(${hexChannel(hex, 1)}, ${hexChannel(hex, 3)}, ${hexChannel(hex, 5)})`;
}

/** شیدر WGSL — رنگ‌ها از گرادیان برند در توکن مشترک می‌آیند، نه هگز دستی. */
export const HERO_SHADER = `
struct VSOut { @builtin(position) pos: vec4f, @location(0) uv: vec2f };
@vertex fn vs(@builtin(vertex_index) i: u32) -> VSOut {
  var p = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  var o: VSOut;
  o.pos = vec4f(p[i], 0.0, 1.0);
  o.uv = p[i] * 0.5 + 0.5;
  return o;
}
@fragment fn fs(in: VSOut) -> @location(0) vec4f {
  let a = ${hexToVec3(tokens.gradient.brand.from)};
  let b = ${hexToVec3(tokens.gradient.brand.to)};
  let band = smoothstep(0.15, 0.9, in.uv.x + sin(in.uv.y * 3.2) * 0.12);
  let glow = exp(-distance(in.uv, vec2f(0.72, 0.28)) * 3.4);
  let col = mix(a, b, vec3f(band)) * (0.55 + 0.45 * glow);
  return vec4f(col, 1.0);
}
`;

/** تصمیم خالص: WebGPU فقط وقتی حرکت مجاز است و مرورگر GPU دارد. */
export function canUseHeroWebGpu(input: { reduced: boolean; gpu: unknown }): boolean {
  return !input.reduced && input.gpu !== undefined && input.gpu !== null;
}

interface HeroGpuDevice {
  createShaderModule(desc: { code: string }): unknown;
  createRenderPipeline(desc: Record<string, unknown>): unknown;
  createCommandEncoder(): {
    beginRenderPass(desc: Record<string, unknown>): {
      setPipeline(pipeline: unknown): void;
      draw(vertexCount: number): void;
      end(): void;
    };
    finish(): unknown;
  };
  queue: { submit(buffers: unknown[]): void };
  destroy?: () => void;
}

interface HeroGpuAdapter {
  requestDevice(): Promise<HeroGpuDevice>;
}

interface HeroGpu {
  requestAdapter(): Promise<HeroGpuAdapter | null>;
  getPreferredCanvasFormat(): string;
}

interface HeroCanvasContext {
  configure(config: { device: HeroGpuDevice; format: string; alphaMode: "opaque" }): void;
  getCurrentTexture(): { createView(): unknown };
}

export function HeroShader({ className = "" }: { className?: string }) {
  const { reduced } = useMotionPreset();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [state, setState] = useState<"static" | "ready">("static");

  useEffect(() => {
    setState("static");
    const canvas = canvasRef.current;
    const gpu =
      typeof navigator === "undefined"
        ? undefined
        : (navigator as Navigator & { gpu?: HeroGpu }).gpu;
    if (!canvas || !gpu || !canUseHeroWebGpu({ reduced, gpu })) return;

    let cancelled = false;
    let device: HeroGpuDevice | null = null;

    void (async () => {
      try {
        const adapter = await gpu.requestAdapter();
        if (!adapter) return;
        device = await adapter.requestDevice();
        if (cancelled) {
          device.destroy?.();
          return;
        }
        const context = canvas.getContext("webgpu") as unknown as HeroCanvasContext | null;
        if (!context) return;

        const format = gpu.getPreferredCanvasFormat();
        context.configure({ device, format, alphaMode: "opaque" });
        const module = device.createShaderModule({ code: HERO_SHADER });
        const pipeline = device.createRenderPipeline({
          layout: "auto",
          vertex: { module, entryPoint: "vs" },
          fragment: { module, entryPoint: "fs", targets: [{ format }] },
        });
        const encoder = device.createCommandEncoder();
        const pass = encoder.beginRenderPass({
          colorAttachments: [
            {
              view: context.getCurrentTexture().createView(),
              clearValue: { r: 0, g: 0, b: 0, a: 1 },
              loadOp: "clear",
              storeOp: "store",
            },
          ],
        });
        pass.setPipeline(pipeline);
        pass.draw(3);
        pass.end();
        device.queue.submit([encoder.finish()]);
        if (!cancelled) setState("ready");
      } catch {
        if (device) device.destroy?.();
      }
    })();

    return () => {
      cancelled = true;
      device?.destroy?.();
    };
  }, [reduced]);

  const ready = state === "ready" && !reduced;

  return (
    <div
      aria-hidden="true"
      data-hero-shader={reduced ? "static" : state}
      className={`relative overflow-hidden rounded-[26px] border border-white/20 bg-gradient-to-bl from-primary via-primary-dark to-info shadow-raised ${className}`.trim()}
    >
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.5),transparent_58%)]" />
      <span className="absolute inset-0 bg-[radial-gradient(circle_at_78%_72%,rgba(8,6,13,0.45),transparent_62%)]" />
      <canvas
        ref={canvasRef}
        width={HERO_GPU_BUDGET.width}
        height={HERO_GPU_BUDGET.height}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full ${ready ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
