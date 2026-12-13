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
  const tuning = VARIANT_TUNING[variant];
  const scale = displacement ?? tuning.displacement;
  const blurPx = blur ?? tuning.blur;
  const refraction = useMemo(() => glassRefractionSupported(), []);

  // اندازه و شعاع واقعی سطح را می‌سنجد و نقشهٔ جابه‌جایی همان اندازه را می‌سازد.
  //
  // ۲۰۲۶-۱۲-۱۲ — ساخت نقشه (تا ۳۶۰٬۰۰۰ پیکسل در هر سطح) حالا در زمان بیکاری
  // مرورگر انجام می‌شود، نه در اولین فریم. اندازه‌گیری CI روی `/member`: TBT از
  // ۴۱۰ms باید پایین بیاید؛ این حلقهٔ پیکسلی بزرگ‌ترین کار مسدودکنندهٔ نخ اصلی
  // بود و هیچ‌کدام از چهار سطح شیشه‌ای صفحه به آن نیاز فوری ندارند.
  useEffect(() => {
    const host = hostRef.current;
    if (!refraction || !host || typeof ResizeObserver === "undefined") return;
    const paint = () => {
      const rect = host.getBoundingClientRect();
      if (rect.width < 8 || rect.height < 8) return;
      const radius = parseFloat(getComputedStyle(host).borderTopLeftRadius) || 18;
      setMapUrl(glassDisplacementMap(rect.width, rect.height, radius));
    };
    const idle = typeof window.requestIdleCallback === "function";
    let handle: number | null = null;
    const cancel = () => {
      if (handle === null) return;
      if (idle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
      handle = null;
    };
    const schedule = () => {
      cancel();
      handle = idle
        ? window.requestIdleCallback(() => {
            handle = null;
            paint();
          }, { timeout: 1200 })
        : window.setTimeout(() => {
            handle = null;
            paint();
          }, 200);
    };
    schedule();
    const observer = new ResizeObserver(schedule);
    observer.observe(host);
    return () => {
      cancel();
      observer.disconnect();
    };
  }, [refraction]);

  const showFilter = refraction && mapUrl !== "";

  return (
    <Tag
      {...rest}
      ref={hostRef as never}
      className={`lg-surface lg-surface--${variant} ${className}`.trim()}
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
            filter: showFilter ? `url(#${filterId})` : undefined,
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
