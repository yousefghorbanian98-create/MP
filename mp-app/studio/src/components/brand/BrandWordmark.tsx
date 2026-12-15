/**
 * وردمارک برند — امضای بصری صفحهٔ ورود (T-30/T-34).
 *
 * چرا کد داخلی و نه vendor (۲۰۲۶-۱۲-۱۵): آیتم T-30 در طرح اولیه، `TechText` از
 * `DavidHDev/react-bits` را با فرض مجوز MIT نام می‌برد. بررسی upstream نشان داد
 * مجوز واقعی «MIT + Commons Clause License Condition v1.0» است؛ Commons Clause
 * مجوز OSI نیست و سیاست این مخزن (`NOTICE-THIRD-PARTY.md`) فقط مجوز OSI را
 * می‌پذیرد. پس همان رفتار با کد خودمان ساخته شد: وردمارک یک‌بار با ورود کوتاه
 * ظاهر می‌شود، روی hover خط‌چینِ outline روشن می‌شود، و در
 * `prefers-reduced-motion` متن ساکن و بدون انیمیشن است.
 *
 * قواعد (DESIGN.md §۱٫۲، §۵، §۸):
 *   - نام دسترس‌پذیر دارد (`role="img"` + `aria-label="Muscle Paradise"`) و
 *     tab stop اضافه نمی‌سازد؛ وردمارک کنترل تعاملی نیست.
 *   - رنگ از `--m-ink` پوستهٔ روشن است؛ کنتراست روی `--m-bg` ۱۵٫۸:۱ است.
 *   - حرکت فقط opacity/transform است و همهٔ زمان‌ها در CSS است (گیت WEB-06).
 *   - یک امضای در صفحه: در Login درخشش نشان خاموش می‌شود
 *     (`BrandMark glow={false}`).
 */
import { useMotionPreset } from "../../lib/motion";

const WORDMARK = "MUSCLE PARADISE";
const ACCESSIBLE_NAME = "Muscle Paradise";

export function BrandWordmark({ className = "" }: { className?: string }) {
  const { reduced } = useMotionPreset();

  if (reduced) {
    return (
      <span
        role="img"
        aria-label={ACCESSIBLE_NAME}
        data-motion="static"
        className={`mp-wordmark mp-wordmark--static ${className}`.trim()}
      >
        {WORDMARK}
      </span>
    );
  }

  return (
    <span
      role="img"
      aria-label={ACCESSIBLE_NAME}
      data-motion="animated"
      className={`mp-wordmark ${className}`.trim()}
    >
      <svg viewBox="0 0 252 30" aria-hidden="true" focusable="false">
        <text
          className="mp-wordmark-fill"
          x="126"
          y="22"
          textAnchor="middle"
          textLength="248"
          lengthAdjust="spacing"
        >
          {WORDMARK}
        </text>
        <text
          className="mp-wordmark-outline"
          x="126"
          y="22"
          textAnchor="middle"
          textLength="248"
          lengthAdjust="spacing"
        >
          {WORDMARK}
        </text>
      </svg>
    </span>
  );
}
