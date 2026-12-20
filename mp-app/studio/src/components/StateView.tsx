import { Skeleton } from "./Feedback";

export type StateViewProps = {
  /** حالت بارگذاری — اسکلت هم‌شکل نشان داده می‌شود. */
  loading?: boolean;
  /** حالت خالی — متن + اکشن اختیاری. */
  empty?: boolean;
  /** حالت خطا — پیام + تلاش مجدد اختیاری. */
  error?: string | null;
  /** حالت آفلاین. */
  offline?: boolean;
  /** پیام حالت خالی. */
  emptyMessage?: string;
  /** اکشن حالت خالی (مثلاً دکمهٔ «افزودن»). */
  emptyAction?: React.ReactNode;
  /** callback تلاش مجدد. */
  onRetry?: () => void;
  /** محتوای اصلی (فقط وقتی هیچ حالتی فعال نیست نشان داده می‌شود). */
  children?: React.ReactNode;
  /** تعداد اسکلتون در حالت loading. */
  skeletonCount?: number;
  /** پیام حالت آفلاین (اختیاری). */
  offlineMessage?: string;
  /** برچسب دکمهٔ تلاش مجدد (اختیاری). */
  retryLabel?: string;
  /** کلاس اضافی برای ظرف (اختیاری). */
  className?: string;
};

/**
 * StateView — یک نقطهٔ واحد برای حالت‌های loading/empty/error/offline.
 *
 * اصل: هیچ عملیاتی بی‌پاسخ نماند (M59). هر صفحه/لیست به‌جای
 * اسپینر وسط صفحهٔ خالی از این کامپوننت استفاده می‌کند.
 */
export function StateView({
  loading = false,
  empty = false,
  error = null,
  offline = false,
  emptyMessage = "چیزی یافت نشد.",
  emptyAction,
  onRetry,
  children,
  skeletonCount = 3,
  offlineMessage = "اتصال به شبکه قطع است.",
  retryLabel = "تلاش مجدد",
  className,
}: StateViewProps) {
  const wrap = (node: React.ReactNode) =>
    className ? <div className={className}>{node}</div> : <>{node}</>;

  if (offline) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`glass-card flex flex-col items-center gap-3 p-6 text-center${className ? ` ${className}` : ""}`}
      >
        <p className="text-sm text-ink-dim">{offlineMessage}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="focus-ring rounded-lg bg-primary px-4 py-2 text-sm text-ink"
          >
            {retryLabel}
          </button>
        )}
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className={`glass-card flex flex-col items-center gap-3 p-6 text-center${className ? ` ${className}` : ""}`}
      >
        <p className="text-sm text-danger">{error}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="focus-ring rounded-lg bg-primary px-4 py-2 text-sm text-ink"
          >
            {retryLabel}
          </button>
        )}
      </div>
    );
  }

  if (loading) {
    return (
      <div
        aria-busy="true"
        className={`space-y-3${className ? ` ${className}` : ""}`}
      >
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <div key={i} className="glass-card space-y-2 p-4">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (empty) {
    return (
      <div
        role="status"
        className={`glass-card flex flex-col items-center gap-3 p-6 text-center${className ? ` ${className}` : ""}`}
      >
        <p className="text-sm text-ink-dim">{emptyMessage}</p>
        {emptyAction}
      </div>
    );
  }

  if (className) {
    return <div className={className}>{children}</div>;
  }
  return <>{children}</>;
}
