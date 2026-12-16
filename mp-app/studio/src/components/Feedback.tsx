/**
 * لایهٔ بازخورد UI — «هیچ عملیاتی نباید بی‌پاسخ بماند» (M59).
 *
 * چرا این فایل وجود دارد: بازبینی ۲۰۲۶-۱۱-۱۵ نشان داد در کل `src/`
 * هیچ toast/skeleton/modal نبود؛ یعنی دکمه‌ای که کار می‌کرد و دکمه‌ای که
 * شکست می‌خورد **یک‌شکل** دیده می‌شدند.
 *
 * ۲۰۲۶-۱۲-۱۲ — این فایل دیگر `antd`، `@ant-design/icons` و `framer-motion`
 * را import نمی‌کند. `ToastViewport` در هر صفحه (از جمله `/member`) سوار است و
 * همین سه وابستگی کل باندل antd را به مسیر عضو می‌کشیدند؛ اندازه‌گیری CI روی
 * `/member`: LCP=4.0s. حالا:
 *   • آیکن‌ها SVG درون‌خطی‌اند (همان شکل و رنگ، بدون بستهٔ آیکن).
 *   • ورود toast با کلاس CSS (`animate-toast-in`) است، نه `motion`؛ حالت
 *     `prefers-reduced-motion` با `motion-reduce:animate-none` رعایت می‌شود.
 *   • `ConfirmDialog` (که واقعاً `Modal` antd است) به `ConfirmDialog.tsx` رفت
 *     و فقط صفحه‌ای که تأیید می‌خواهد آن را بار می‌کند.
 *
 * قواعد دسترس‌پذیری باقی‌مانده:
 * - toast در `role="status"` + `aria-live="polite"` (خطا: assertive)
 * - skeleton با `aria-busy` و احترام به `prefers-reduced-motion`
 */
import { create } from "zustand";

export type ToastKind = "success" | "error" | "info";

export interface Toast {
  id: number;
  kind: ToastKind;
  message: string;
}

interface ToastState {
  toasts: Toast[];
  push: (kind: ToastKind, message: string) => void;
  dismiss: (id: number) => void;
}

let toastSeq = 0;

export const useToastStore = create<ToastState>((set, get) => ({
  toasts: [],
  push: (kind, message) => {
    const id = ++toastSeq;
    set({ toasts: [...get().toasts, { id, kind, message }] });
    // خطا بیشتر می‌ماند: کاربر باید فرصت خواندن داشته باشد.
    const ttl = kind === "error" ? 6500 : 3800;
    if (typeof setTimeout === "function") setTimeout(() => get().dismiss(id), ttl);
  },
  dismiss: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
}));

/** فراخوانی از هر جای کد (حتی بیرون از کامپوننت). */
export const toast = {
  success: (m: string) => useToastStore.getState().push("success", m),
  error: (m: string) => useToastStore.getState().push("error", m),
  info: (m: string) => useToastStore.getState().push("info", m),
};

const KIND_STYLE: Record<ToastKind, string> = {
  success: "border-success/40 bg-success/15 text-ink",
  error: "border-danger/50 bg-danger/15 text-ink",
  info: "border-primary/40 bg-primary/15 text-ink",
};

function ToastIcon({ kind }: { kind: ToastKind }) {
  const common = { width: 16, height: 16, viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": true } as const;
  if (kind === "success") {
    return (
      <svg {...common}>
        <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0Zm3.7 6.3a1 1 0 0 1 0 1.4l-3.6 3.6a1 1 0 0 1-1.4 0L4.3 8.9a1 1 0 1 1 1.4-1.4l1.7 1.7 2.9-2.9a1 1 0 0 1 1.4 0Z" />
      </svg>
    );
  }
  if (kind === "error") {
    return (
      <svg {...common}>
        <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0Zm1 11.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm-.2-6.7-.3 4a.5.5 0 0 1-1 0l-.3-4a.8.8 0 0 1 .8-.9.8.8 0 0 1 .8.9Z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0ZM7 7a1 1 0 1 1 2 0v4a1 1 0 1 1-2 0V7Zm1-2.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2Z" />
    </svg>
  );
}

export function ToastViewport() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[70] flex w-[min(92vw,26rem)] -translate-x-1/2 flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          role={t.kind === "error" ? "alert" : "status"}
          aria-live={t.kind === "error" ? "assertive" : "polite"}
          className={`animate-toast-in pointer-events-auto flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm shadow-glow backdrop-blur motion-reduce:animate-none ${KIND_STYLE[t.kind]}`}
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs">
            <ToastIcon kind={t.kind} />
          </span>
          <span className="flex-1 leading-6">{t.message}</span>
          <button
            type="button"
            onClick={() => dismiss(t.id)}
            aria-label="بستن پیام"
            className="focus-ring rounded-lg px-2 text-ink-dim transition-colors hover:text-ink"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

/** اسکلتون بارگذاری — جای محتوا، نه اسپینر وسط صفحهٔ خالی. */
export function Skeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-busy="true"
      aria-hidden="true"
      className={`animate-pulse motion-reduce:animate-none rounded-lg bg-white/10 ${className}`}
    />
  );
}

export function SkeletonCards({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="glass-card space-y-3 p-4" aria-busy="true">
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      ))}
    </div>
  );
}
