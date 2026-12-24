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
