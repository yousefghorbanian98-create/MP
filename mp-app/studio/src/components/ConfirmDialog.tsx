/**
 * دیالوگ تأیید برای عملیات برگشت‌ناپذیر (حذف، تأیید قیمت، تسویه).
 *
 * Q11 — کنترل تعاملی از کتابخانهٔ native (HTML dialog) می‌آید.
 */
export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel = "تأیید",
  danger = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  body?: string;
  confirmLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="mp-surface-raised w-full max-w-md rounded-2xl p-5 shadow-lg">
        <h2 className="text-lg font-bold">{title}</h2>
        {body && <p className="mt-2 text-sm leading-6 text-ink-dim">{body}</p>}
        <div className="mt-4 flex justify-end gap-2">
          <button type="button" className="focus-ring rounded-xl px-3 py-2 text-sm text-ink-dim hover:bg-surface" onClick={onCancel}>
            انصراف
          </button>
          <button
            type="button"
            className={`focus-ring rounded-xl px-4 py-2 text-sm font-semibold text-bg disabled:opacity-50 ${danger ? "bg-danger" : "bg-primary"}`}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}