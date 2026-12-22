import { useState } from "react";

export type ToggleSwitchProps = {
  /** وضعیت فعلی (از سرور). */
  checked: boolean;
  /** callback تغییر — باید promise برگرداند؛ تا resolve شدن وضعیت عوض نمی‌شود. */
  onChange: (next: boolean) => Promise<void> | void;
  /** غیرفعال. */
  disabled?: boolean;
  /** برچسب دیدنی (اختیاری). */
  label?: string;
  /** aria-label وقتی label نیست. */
  ariaLabel?: string;
  /** اندازه. */
  size?: "sm" | "md";
  /** کلاس اضافی (اختیاری). */
  className?: string;
};

/**
 * ToggleSwitch — سرورمحور.
 *
 * اصل (WC-202): بدون خوش‌بینی نمایشی. تا پاسخ سرور نیاید وضعیت عوض نمی‌شود.
 * اگر onChange شکست خورد، وضعیت قبلی می‌ماند.
 */
export function ToggleSwitch({
  checked,
  onChange,
  disabled = false,
  label,
  ariaLabel,
  size = "md",
  className,
}: ToggleSwitchProps) {
  const [busy, setBusy] = useState(false);

  const toggle = async () => {
    if (disabled || busy) return;
    setBusy(true);
    try {
      await onChange(!checked);
    } catch {
      // وضعیت قبلی می‌ماند (سرورمحور)؛ خطا توسط والد مدیریت می‌شود.
    } finally {
      setBusy(false);
    }
  };

  const trackSize = size === "sm" ? "h-5 w-9" : "h-6 w-11";
  const thumbSize = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  // RTL-aware: در RTL وضعیت «روشن» شستی را به چپ می‌برد.
  const thumbTranslate = size === "sm"
    ? (checked ? "rtl:-translate-x-4 ltr:translate-x-4" : "rtl:-translate-x-0.5 ltr:translate-x-0.5")
    : (checked ? "rtl:-translate-x-5 ltr:translate-x-5" : "rtl:-translate-x-0.5 ltr:translate-x-0.5");

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel ?? label}
      aria-busy={busy}
      disabled={disabled || busy}
      onClick={toggle}
      className={`relative inline-flex shrink-0 items-center rounded-full transition-colors focus-ring motion-reduce:transition-none ${trackSize} ${checked ? "bg-success" : "bg-surface"} ${disabled || busy ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}${className ? ` ${className}` : ""}`}
    >
      <span
        className={`inline-block rounded-full bg-white shadow-sm transition-transform motion-reduce:transition-none ${thumbSize} ${thumbTranslate}`}
      />
      {label && <span className="ms-2 text-sm text-ink">{label}</span>}
    </button>
  );
}
