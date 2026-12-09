/**
 * موتور «لیکوئید گلس» — نقشهٔ جابه‌جایی لبه + ردیابی اشاره‌گر.
 *
 * # چرا این فایل
 *
 * دو مرجع بیرونی (rdev/liquid-glass-react و glincker/glinui، هر دو MIT) همان
 * تکنیک را با SVG می‌سازند: یک نقشهٔ جابه‌جایی، `feDisplacementMap`، و یک
 * backdrop-filter زیرش. آن دو بسته به React 19 و یک PNG آماده وابسته‌اند؛ پروژهٔ
 * ما React 18 دارد و بستهٔ تازه نمی‌پذیرد. پس خودِ تکنیک بازنویسی شده و نقشه
 * در زمان اجرا و برای اندازهٔ واقعی همان سطح ساخته می‌شود.
 *
 * # نقشه چطور ساخته می‌شود
 *
 * هر پیکسل: فاصلهٔ علامت‌دار تا لبهٔ مستطیل‌گوشه‌گرد، سپس برای پیکسل‌های نزدیک
 * لبه بردار یکهٔ عمود بر لبه در کانال R (محور X) و G (محور Y) نوشته می‌شود،
 * حول ۱۲۸ که در `feDisplacementMap` یعنی «جابه‌جایی صفر». مرکز نقشه خنثی است،
 * پس فقط لبه می‌شکند؛ همان چیزی که شیشهٔ مایع اپل را از blur ساده جدا می‌کند.
 *
 * # چه چیزی را تضمین نمی‌کند
 *
 * Firefox پشت‌سرهم‌سازی `backdrop-filter` با `filter` را پشتیبانی نمی‌کند؛
 * آن‌جا فقط blur/saturate می‌ماند (همان محدودیت مرجع). این تابع خودش آن را
 * تشخیص می‌دهد.
 */

import { useEffect, useRef } from "react";

export type GlassSize = { width: number; height: number };

/** سقف پیکسل نقشه — بالاتر از این، به‌جای کندی، کیفیت کم می‌شود. */
const MAX_PIXELS = 360_000;

/** سقف کش نقشه؛ در تغییر اندازه، قدیمی‌ترها بیرون می‌روند. */
const MAX_CACHED_MAPS = 24;

const mapCache = new Map<string, string>();

/** فاصلهٔ علامت‌دار نقطه تا مستطیل‌گوشه‌گرد و بردار عمود بر لبه (برای شکست). */
function edgeOffset(px: number, py: number, hw: number, hh: number, radius: number) {
  const qx = Math.abs(px) - (hw - radius);
  const qy = Math.abs(py) - (hh - radius);
  const ox = Math.max(qx, 0);
  const oy = Math.max(qy, 0);
  const cornerDistance = Math.hypot(ox, oy);
  return {
    ox,
    oy,
    cornerDistance,
    insideDistance: -(cornerDistance + Math.min(Math.max(qx, qy), 0) - radius),
  };
}

/**
 * نقشهٔ جابه‌جایی برای یک سطح مستطیل‌گوشه‌گرد.
 * خروجی یک data URL است؛ برای `feImage` آماده است.
 */
export function glassDisplacementMap(
  width: number,
  height: number,
  radius = 24,
  depth = 26,
): string {
  if (typeof document === "undefined" || width < 8 || height < 8) return "";

  const key = `${Math.round(width)}x${Math.round(height)}:${Math.round(radius)}:${depth}`;
  const cached = mapCache.get(key);
  if (cached !== undefined) return cached;

  const scale = Math.min(1, Math.sqrt(MAX_PIXELS / (width * height)));
  const mapWidth = Math.max(8, Math.round(width * scale));
  const mapHeight = Math.max(8, Math.round(height * scale));
  const mapRadius = Math.max(0, Math.min(Math.min(mapWidth, mapHeight) / 2, radius * scale));

  let canvas: HTMLCanvasElement;
  try {
    canvas = document.createElement("canvas");
  } catch {
    return "";
  }
  canvas.width = mapWidth;
  canvas.height = mapHeight;

  const context = canvas.getContext("2d");
  if (!context) {
    // jsdom بوم ندارد؛ تست‌ها باید بدون نقشه هم رندر شوند.
    mapCache.set(key, "");
    return "";
  }

  const image = context.createImageData(mapWidth, mapHeight);
  const data = image.data;
  const hw = mapWidth / 2;
  const hh = mapHeight / 2;

  for (let y = 0; y < mapHeight; y += 1) {
    for (let x = 0; x < mapWidth; x += 1) {
      const px = x + 0.5 - hw;
      const py = y + 0.5 - hh;
      const { ox, oy, cornerDistance, insideDistance } = edgeOffset(px, py, hw, hh, mapRadius);

      // ۱ در لبه، ۰ در عمق شیشه — با منحنی نرم تا لبه «پله» نشود.
      const linear = Math.min(1, Math.max(0, 1 - insideDistance / depth));
      const falloff = linear * linear * (3 - 2 * linear);

      let nx = 0;
      let ny = 0;
      if (cornerDistance > 0.0001) {
        nx = ((px < 0 ? -1 : 1) * ox) / cornerDistance;
        ny = ((py < 0 ? -1 : 1) * oy) / cornerDistance;
      } else if (Math.abs(px) < 0.0001 || hw - Math.abs(px) < hh - Math.abs(py)) {
        nx = px < 0 ? -1 : 1;
      } else {
        ny = py < 0 ? -1 : 1;
      }

      // علامت منفی: لبهٔ شیشه محتوای پشت را به بیرون می‌کشد (برآمدگی عدسی).
      const index = (y * mapWidth + x) * 4;
      data[index] = Math.round(128 - nx * falloff * 127);
      data[index + 1] = Math.round(128 - ny * falloff * 127);
      data[index + 2] = 128;
      data[index + 3] = 255;
    }
  }

  context.putImageData(image, 0, 0);
  const url = canvas.toDataURL("image/png");
  if (mapCache.size >= MAX_CACHED_MAPS) {
    const oldest = mapCache.keys().next().value;
    if (oldest !== undefined) mapCache.delete(oldest);
  }
  mapCache.set(key, url);
  return url;
}

/** آیا مرورگر می‌تواند backdrop-filter را با filter ترکیب کند؟ */
export function glassRefractionSupported(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") return false;
  if (typeof CSS === "undefined" || typeof CSS.supports !== "function") return false;
  if (navigator.userAgent.toLowerCase().includes("firefox")) return false;
  return (
    CSS.supports("backdrop-filter", "blur(4px)") ||
    CSS.supports("-webkit-backdrop-filter", "blur(4px)")
  );
}

/** عنصرهایی که اشاره‌گر رویشان اثر نور و تیلت می‌گذارد. */
const POINTER_SELECTOR = ":is(.lg-surface, .mp-glass, .btn-primary, .btn-ghost)";

type Host = HTMLElement;

/**
 * ردیابی اشاره‌گر برای همهٔ سطح‌های شیشه‌ای زیر یک ریشه.
 *
 * چرا واگذارشده (delegated) و نه یک listener برای هر کارت: صفحهٔ عضو تا ۲۰
 * سطح دارد و هر کدام یک شنوندهٔ جدا، ۲۰ محاسبهٔ چیدمان در هر حرکت است.
 * این‌جا یک شنونده روی ریشه، یک `requestAnimationFrame` و فقط نوشتن متغیر CSS
 * روی همان سطحِ زیر اشاره‌گر.
 *
 * ورودی می‌گیرد، تابع پاک‌سازی برمی‌گرداند.
 */
export function bindGlassPointer(root: HTMLElement): () => void {
  let host: Host | null = null;
  let frame = 0;
  let clientX = 0;
  let clientY = 0;

  const paint = () => {
    frame = 0;
    if (!host || !host.isConnected) return;
    const rect = host.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    const x = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
    host.style.setProperty("--lg-mx", `${x.toFixed(2)}%`);
    host.style.setProperty("--lg-my", `${y.toFixed(2)}%`);
    host.style.setProperty("--lg-angle", `${(135 + (x - 50) * 1.2).toFixed(1)}deg`);
    // تیلت حداکثر ۱٫۶ درجه — بیشتر از این، متن را تار و «اسباب‌بازی» می‌کند.
    host.style.setProperty("--lg-tilt-x", `${(((y / 100) - 0.5) * -3.2).toFixed(2)}deg`);
    host.style.setProperty("--lg-tilt-y", `${(((x / 100) - 0.5) * 3.2).toFixed(2)}deg`);
  };

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const target = event.target instanceof Element ? event.target.closest(POINTER_SELECTOR) : null;
    const next = target instanceof HTMLElement ? target : null;
    if (next !== host) {
      host?.removeAttribute("data-lg-hot");
      host = next;
      host?.setAttribute("data-lg-hot", "");
    }
    if (!host) return;
    clientX = event.clientX;
    clientY = event.clientY;
    if (!frame) frame = window.requestAnimationFrame(paint);
  };

  const onPointerLeave = () => {
    host?.removeAttribute("data-lg-hot");
    host = null;
  };

  const onPointerDown = (event: PointerEvent) => {
    const target = event.target instanceof Element ? event.target.closest(POINTER_SELECTOR) : null;
    if (target instanceof HTMLElement) target.setAttribute("data-lg-press", "");
  };

  const onPointerUp = () => {
    root.querySelectorAll("[data-lg-press]").forEach((element) => {
      element.removeAttribute("data-lg-press");
    });
  };

  root.addEventListener("pointermove", onPointerMove, { passive: true });
  root.addEventListener("pointerleave", onPointerLeave, { passive: true });
  root.addEventListener("pointerdown", onPointerDown, { passive: true });
  window.addEventListener("pointerup", onPointerUp, { passive: true });
  window.addEventListener("pointercancel", onPointerUp, { passive: true });

  return () => {
    if (frame) window.cancelAnimationFrame(frame);
    root.removeEventListener("pointermove", onPointerMove);
    root.removeEventListener("pointerleave", onPointerLeave);
    root.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("pointercancel", onPointerUp);
    host?.removeAttribute("data-lg-hot");
  };
}

/**
 * وصل‌کردن ردیابی اشاره‌گر به یک ریشه و برگرداندن ref آمادهٔ گذاشتن روی آن.
 * در محیط بدون اشاره‌گر (jsdom) بی‌اثر است و خطا نمی‌دهد.
 */
export function useGlassPointer<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    return bindGlassPointer(node);
  }, []);
  return ref;
}
