import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { glassDisplacementMap, glassRefractionSupported } from "../lib/liquidGlass";

/**
 * سطح «لیکوئید گلس» — پرتره‌ای از دو مرجع بیرونی در کد خودِ پروژه.
 *
 *   • rdev/liquid-glass-react (MIT): فیلتر SVG با نقشهٔ جابه‌جایی، و لایهٔ
 *     warp که هم‌زمان تار پشت و شکست لبه را می‌گیرد.
 *   • glincker/glinui (MIT): پلهٔ سطح‌ها (panel/tile/control/nav) و بازتابی
 *     که با اشاره‌گر حرکت می‌کند.
 *
 * بستهٔ npm اضافه نشده: هر دو به React 19 وابسته‌اند و پروژه React 18 دارد.
 * نقشهٔ جابه‌جایی هم PNG آماده نیست؛ در `lib/liquidGlass.ts` برای اندازهٔ
 * واقعی همان سطح ساخته می‌شود.
 *
 * قاعده‌ها:
 *   • هیچ `transition`/`animation` اینلاین در JSX نیست (گیت WEB-06).
 *   • لایهٔ warp همیشه هست؛ اگر مرورگر شکست را پشتیبانی نکند فقط تار می‌ماند
 *     (Firefox)، پس سطح هیچ‌وقت خالی یا بدون شیشه نمی‌شود.
 *   • محتوا همیشه بالای لایه‌های نور است تا متن تار نشود.
 */
export type LiquidGlassVariant = "panel" | "tile" | "control" | "nav";

export interface LiquidGlassProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
  /** پلهٔ سطح؛ شعاع و شدت شکست را عوض می‌کند. */
  variant?: LiquidGlassVariant;
  /** شدت شکست لبه (scale در feDisplacementMap). */
  displacement?: number;
  /** شعاع تارِ شیشه، پیکسل. */
  blur?: number;
  as?: "div" | "section" | "aside" | "header" | "span";
}

const VARIANT_TUNING: Record<LiquidGlassVariant, { displacement: number; blur: number }> = {
  panel: { displacement: 64, blur: 22 },
  tile: { displacement: 42, blur: 16 },
  control: { displacement: 28, blur: 12 },
  nav: { displacement: 36, blur: 18 },
};

export function LiquidGlass({
  children,
  variant = "panel",
  displacement,
  blur,
  as: Tag = "div",
  className = "",
  ...rest
}: LiquidGlassProps) {
  const hostRef = useRef<HTMLElement | null>(null);
  const reactId = useId();
  const filterId = useMemo(() => `lg${reactId.replace(/[^a-zA-Z0-9]/g, "")}`, [reactId]);
  const [mapUrl, setMapUrl] = useState("");
  // نقشهٔ شکست و SVG فقط پس از hover واقعی (اشاره‌گر ماوس) ساخته می‌شوند؛
  // ساخت همیشگی روی idle، سه canvas بزرگ و feImage را به بار اولیه اضافه می‌کرد
  // و TBT/چیدمان را روی موبایل بالا می‌برد.
  const [hovered, setHovered] = useState(false);
  const tuning = VARIANT_TUNING[variant];
  const scale = displacement ?? tuning.displacement;
  const blurPx = blur ?? tuning.blur;
  const refraction = useMemo(() => glassRefractionSupported(), []);

  // اندازه و شعاع واقعی سطح را می‌سنجد و نقشهٔ جابه‌جایی همان اندازه را می‌سازد.
  useEffect(() => {
    if (!hovered || !refraction) return;
    const host = hostRef.current;
    if (!host || typeof ResizeObserver === "undefined") return;
    const paint = () => {
      const rect = host.getBoundingClientRect();
      if (rect.width < 8 || rect.height < 8) return;
      const radius = parseFloat(getComputedStyle(host).borderTopLeftRadius) || 18;
      setMapUrl(glassDisplacementMap(rect.width, rect.height, radius));
    };
    // ۲۰۲۶-۱۲-۱۵ — نقشهٔ جابه‌جایی (canvas تا ۳۶۰k پیکسل) را از مسیر
    // بحرانیِ اولین رندر بیرون می‌بریم: روی idle اجرا می‌شود تا اولین paint و
    // interactivity بلاک نشود. ResizeObserver همچنان resize را می‌گیرد.
    let idleHandle: number | undefined;
    let timeoutHandle: ReturnType<typeof setTimeout> | undefined;
    const schedule = (cb: () => void) => {
      if (typeof window.requestIdleCallback === "function") {
        idleHandle = window.requestIdleCallback(cb, { timeout: 1500 });
      } else {
        timeoutHandle = setTimeout(cb, 0);
      }
    };
    schedule(paint);
    const observer = new ResizeObserver(() => schedule(paint));
    observer.observe(host);
    return () => {
      observer.disconnect();
      if (idleHandle !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== undefined) clearTimeout(timeoutHandle);
    };
  }, [hovered, refraction]);

  const showFilter = hovered && refraction && mapUrl !== "";

  return (
    <Tag
      {...rest}
      ref={hostRef as never}
      className={`lg-surface lg-surface--${variant} ${className}`.trim()}
      onPointerEnter={(event) => {
        rest.onPointerEnter?.(event);
        if (event.pointerType !== "touch") setHovered(true);
      }}
      onPointerLeave={(event) => {
        rest.onPointerLeave?.(event);
        setHovered(false);
      }}
    >
      {showFilter && (
        <svg className="lg-defs" aria-hidden="true" focusable="false" width="0" height="0">
          <defs>
            <filter id={filterId} x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
              <feImage
                href={mapUrl}
                x="0"
                y="0"
                width="100%"
                height="100%"
                preserveAspectRatio="none"
                result="DISPLACEMENT_MAP"
              />
              {/*
               * یک پاس جابه‌جایی، بدون جداکردن کانال‌ها.
               *
               * مرجع سه پاس می‌زند و کانال‌ها را با `feBlend mode="screen"`
               * جمع می‌کند. SVG روی رنگ‌های پیش‌ضرب‌شده ترکیب می‌کند؛ نتیجه در
               * مرورگر ما سطح را کدر و خاکستری کرد (تصویر آزمایشی ۲۰۲۶-۱۲-۰۹).
               * یک پاس رنگ پشت را دست‌نخورده می‌شکند.
               */}
              <feDisplacementMap
                in="SourceGraphic"
                in2="DISPLACEMENT_MAP"
                scale={scale}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      <span
        className="lg-warp"
        aria-hidden="true"
        style={
          {
            "--lg-blur": `${blurPx}px`,
            // فیلتر شکست فقط روی hover/لمس فعال می‌شود (CSS). اعمال همیشگی
            // feDisplacementMap روی سطح بزرگ، هزینهٔ style/layout اولیه را بالا می‌برد.
            "--lg-filter": showFilter ? `url(#${filterId})` : undefined,
          } as CSSProperties
        }
      />

      <span className="lg-gloss" aria-hidden="true" />
      <span className="lg-rim" aria-hidden="true" />
      <span className="lg-sheen" aria-hidden="true" />
      <div className="lg-content">{children}</div>
    </Tag>
  );
}
