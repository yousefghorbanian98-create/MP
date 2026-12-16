/**
 * نشان برند — منبع یگانهٔ علامت (T-28).
 *
 * چرا این فایل (۲۰۲۶-۱۲-۱۴): پیش از این هر سطح علامت خودش را می‌ساخت —
 * نوار کناری حرف «MP» روی کاشی بنفش، هدر عضو SVG صاعقه با گرادیان درون‌خطی،
 * و صفحهٔ ورود آیکون antd با همان گرادیان تکرارشده در سه فایل. سه نسخه یعنی
 * سه جا برای واگرایی. اکنون شکل (صاعقه)، گرادیان و اندازه در یک فایل‌اند و
 * گرادیان/درخشش در `.mp-brand-mark` (`src/styles/liquid-glass.css`) است.
 *
 * قواعد (DESIGN.md §۱٫۲ و §۷ و §۸):
 *   - علامت تزئینی است؛ `aria-hidden` دارد و نام صفحه از تیتر می‌آید.
 *   - اندازه‌ها از پلهٔ موجود‌اند (`h-9` هدر، `h-10` سایدبار، `h-14` ورود)؛
 *     عدد تازه‌ای ساخته نشد.
 *   - حرکت درخشش با `prefers-reduced-motion` در CSS خاموش می‌شود؛ این‌جا
 *     transition/animation اینلاین نیست (گیت WEB-06).
 */

export type BrandMarkSize = "sm" | "md" | "lg";

const SIZE: Record<BrandMarkSize, string> = {
  sm: "h-9 w-9 text-[17px]",
  md: "h-10 w-10 text-lg",
  lg: "h-14 w-14 text-2xl",
};

/** صاعقه، نه کاراکتر: شکلش با فونت دستگاه عوض نمی‌شود و در RTL نمی‌چرخد. */
function BoltGlyph() {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M13 2 4.5 13.2c-.4.5 0 1.3.7 1.3H11l-1 7.5 8.5-11.2c.4-.5 0-1.3-.7-1.3H12l1-7.5Z" />
    </svg>
  );
}

/** علامت تنها — صفحهٔ ورود. `glow={false}` درخشش را خاموش می‌کند (یک امضای صفحه، T-30). */
export function BrandMark({
  size = "md",
  glow = true,
  className = "",
}: {
  size?: BrandMarkSize;
  glow?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`mp-brand-mark${glow ? "" : " mp-brand-mark--still"} grid shrink-0 place-items-center rounded-full ${SIZE[size]} ${className}`.trim()}
    >
      <BoltGlyph />
    </span>
  );
}

/** علامت + نام — سایدبار و پانوشت. نام، متن واقعی است، نه تصویر. */
export function BrandLockup({
  size = "md",
  glow = true,
  title = "Muscle Paradise",
  subtitle,
  className = "",
}: {
  size?: BrandMarkSize;
  glow?: boolean;
  title?: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <span className={`flex items-center gap-3 ${className}`.trim()}>
      <BrandMark size={size} glow={glow} />
      <span className="leading-tight">
        <span className="block text-sm font-bold">{title}</span>
        {subtitle ? <span className="mt-0.5 block text-xs text-ink-dim">{subtitle}</span> : null}
      </span>
    </span>
  );
}
