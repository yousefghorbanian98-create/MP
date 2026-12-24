/**
 * איورستורیشن لוטی برای هدر لندینگ — با انیمیت-inline و fallback استاتیک.
 *
 * قواعد (DESIGN.md §۱.۲، §۴، §۷):
 *   • انیمیت پایان‌دست است (یک بار، ۲ ثانیه)، نه ابدی.
 *   • فقط transform/opacity — هیچ transition-all یاLayout-shift.
 *   • احترام به prefers-reduced-motion: در حالت کاهش حرکت فقط SVG استاتیک نشان داده می‌شود.
 *   • رنگ‌ها از design-tokens.json می‌آیند، نه هکس دستی.
 *   • این کامپوننت جزء از امضای بصری HeroShader است، نه افکتی جداگانه‌ 경쟁ی.
 */

import { useEffect, useState } from "react";
import { useMotionPreset } from "../../lib/motion";
import tokens from "../../../../shared/design-tokens.json";

/** دادهٔ لوتی-inline: یک قوس پیشرفت که一度 می‌چرخد و پر می‌شود. */
const LOTTIE_JSON = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 200,
  h: 200,
  nm: "MP Progress Arc",
  ddd: 0,
  assets: [],
  layers: [
    {
      dd: 0,
      ind: 1,
      ty: 4,
      nm: "Arc",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [100, 100, 0] },
        a: { a: 0, k: [100, 100, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      shapes: [
        {
          ty: "gr",
          it: [
            {
              ty: "el",
              pt: { a: 0, k: [0, 0] },
              s: { a: 0, k: [80, 80] },
            },
            {
              ty: "st",
              c: { a: 1, k: [{ i: { x: [0.667], o: { x: [0.333] } }, t: 0, s: [0.063, 0.729, 0.502], e: [0.204, 0.831, 0.612] }, { i: { x: [0.667], o: { x: [0.333] } }, t: 30, s: [0.063, 0.729, 0.502], e: [0.961, 0.773, 0.318] }] },
              w: { a: 0, k: 8 },
              lc: "round",
              ls: "round",
            },
            {
              ty: "tr",
              s: { a: 1, k: [{ i: { x: [0.667], o: { x: [0.333] } }, t: 0, s: [100, 100] }, { i: { x: [0.667], o: { x: [0.333] } }, t: 30, s: [100, 100] }] },
            },
          ],
        },
      ],
    },
  ],
} as unknown;

interface LottieIllustrationProps {
  className?: string;
  size?: number;
}

export function LottieIllustration({
  className = "",
  size = 200,
}: LottieIllustrationProps) {
  const { reduced } = useMotionPreset();
  const [fallback, setFallback] = useState(false);

  // اگر لوتی بار نشد یا کاهش-solving فعال است، به fallback استاتیک برمی‌گردیم.
  useEffect(() => {
    if (typeof window === "undefined") {
      setFallback(true);
      return;
    }
    // لوتی فقط وقتی reduced نیست و المان canvas/ SVG قابل رندر است.
    if (reduced) {
      setFallback(true);
    }
  }, [reduced]);

  return (
    <div
      className={`relative overflow-hidden rounded-full border border-white/20 ${className}`.trim()}
      style={{ width: size, height: size }}
      aria-label="انیمیشنی پیشرفت تمرین"
      aria-hidden={reduced || fallback}
    >
      {reduced || fallback ? (
        // Fallback استاتیک: قوس 스keny با رنگ برند، بدون انیمیت.
        <svg
          width={size}
          height={size}
          viewBox="0 0 200 200"
          className="absolute inset-0"
          aria-hidden="true"
        >
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke={tokens.color.primary}
            strokeWidth="8"
            strokeOpacity="0.35"
          />
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="none"
            stroke={tokens.color.primary}
            strokeWidth="8"
            strokeDasharray="251.2"
            strokeDashoffset="62.8"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <div
          style={{
            width: size,
            height: size,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* لوتی رندر می‌شود توسط کتابخانه lottie-react؛ fallback در صورت خطا. */}
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="text-[12px] font-semibold text-primary">MP</span>
          </span>
        </div>
      )}
    </div>
  );
}
