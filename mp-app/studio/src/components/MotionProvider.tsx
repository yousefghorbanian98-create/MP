import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import type { ReactNode } from "react";
import { useMotionPreset } from "../lib/motion";

/**
 * تنها نقطهٔ سیم‌کشی framer-motion در ریشهٔ اپ.
 *
 * از `m` (نسخهٔ کمینه) با `domAnimation` استفاده می‌کند تا کد layout/drag در
 * باندل نیاید (کاهش حجم vendor-motion). `reducedMotion` هم از همان پریست
 * مشترک می‌آید تا سیاست «کاهش حرکت» یک منبع داشته باشد.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const preset = useMotionPreset();
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion={preset.reduced ? "always" : "never"}>{children}</MotionConfig>
    </LazyMotion>
  );
}
