import { useState } from "react";
import { errorMessage } from "../lib/errors";

export type SaveResult = {
  kind: "success" | "error" | "info";
  message: string;
} | null;

export type SaveRowProps = {
  /** callback ذخیره — باید promise برگرداند. */
  onSave: () => Promise<void> | void;
  /** برچسب دکمهٔ ذخیره. */
  saveLabel?: string;
  /** پیام نتیجهٔ خارجی (اختیاری — اگر کنترل بیرونی لازم است). */
  result?: SaveResult;
  /** کنترل بیرونی وضعیت ذخیره (اختیاری). */
  saving?: boolean;
  /** محتوای اضافی (مثلاً دکمهٔ «لغو»). */
  children?: React.ReactNode;
  /** کلاس اضافی (اختیاری). */
  className?: string;
};

const RESULT_STYLE: Record<NonNullable<SaveResult>[ "kind"], string> = {
  success: "text-success",
  error: "text-danger",
  info: "text-info",
};

/**
 * SaveRow — برای فرم‌ها.
 *
 * اصل (WC-203): «ذخیره» همیشه فعال است (disabled نمی‌شود بجز حین ذخیره)؛
 * پیام نتیجه کنار دکمه نشان داده می‌شود.
 */
export function SaveRow({
  onSave,
  saveLabel = "ذخیره",
  result: externalResult,
  saving: externalSaving,
  children,
  className,
}: SaveRowProps) {
  const controlledSaving = externalSaving !== undefined;
  const controlledResult = externalResult !== undefined;

  const [internalSaving, setInternalSaving] = useState(false);
  const [internalResult, setInternalResult] = useState<SaveResult>(null);

  const saving = controlledSaving ? (externalSaving as boolean) : internalSaving;
  const result = controlledResult ? (externalResult as SaveResult) : internalResult;

  const handleSave = async () => {
    if (saving) return;
    if (!controlledSaving) setInternalSaving(true);
    if (!controlledResult) setInternalResult(null);
    try {
      await onSave();
      if (!controlledResult) setInternalResult({ kind: "success", message: "ذخیره شد." });
    } catch (e) {
      if (!controlledResult) {
        const msg = errorMessage(e, "ذخیره نشد.");
        setInternalResult({ kind: "error", message: msg });
      }
    } finally {
      if (!controlledSaving) setInternalSaving(false);
    }
  };

  return (
    <div className={`flex flex-wrap items-center gap-3${className ? ` ${className}` : ""}`}>
      <button
        type="button"
        onClick={handleSave}
        disabled={saving}
        aria-busy={saving}
        className="focus-ring rounded-lg bg-primary px-4 py-2 text-sm text-ink disabled:opacity-50"
      >
        {saving ? "در حال ذخیره…" : saveLabel}
      </button>
      {children}
      {result && (
        <span
          role={result.kind === "error" ? "alert" : "status"}
          aria-live={result.kind === "error" ? "assertive" : "polite"}
          className={`text-sm ${RESULT_STYLE[result.kind]}`}
        >
          {result.message}
        </span>
      )}
    </div>
  );
}
