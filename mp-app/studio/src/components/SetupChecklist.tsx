import { CheckCircleOutlined } from "./icons";
import { fetchSetupChecklist } from "../lib/api";
import { useApi } from "../lib/useApi";
import { navigateToPage } from "../lib/navigation";
import type { PageId } from "../stores/appStore";

/**
 * F10-10 — چک‌لیست راه‌اندازی اولیهٔ باشگاه: کلاس، عضو، تعرفه.
 *
 * داده از `GET /admin/setup-checklist` می‌آید؛ هر قدم فقط با رکورد واقعی DB
 * «انجام‌شده» می‌شود. وقتی هر سه انجام شد، کارت جمع می‌شود.
 */
export function SetupChecklist() {
  const { data, loading, error } = useApi((s) => fetchSetupChecklist(undefined, s), []);

  if (loading) {
    return (
      <div className="surface-card p-5 text-sm text-ink-dim">
        در حال بررسی راه‌اندازی باشگاه…
      </div>
    );
  }
  if (error || !data || !Array.isArray(data.steps)) {
    return (
      <div className="surface-card border-warning/30 p-5 text-sm text-warning">
        {error ?? "وضعیت راه‌اندازی دریافت نشد."}
      </div>
    );
  }
  if (data.completed) return null;

  return (
    <section className="surface-card border-accent/25 p-5" aria-labelledby="setup-checklist-title">
      <div className="mb-3 flex items-center justify-between">
        <h2 id="setup-checklist-title" className="text-base font-semibold">
          چک‌لیست راه‌اندازی باشگاه
        </h2>
        <span className="pill-muted">
          {data.done_count} از {data.total}
        </span>
      </div>
      <ul className="space-y-2">
        {data.steps.map((step) => (
          <li
            key={step.key}
            data-setup-step={step.key}
            data-done={step.done ? "yes" : "no"}
            className="flex items-center justify-between rounded-xl bg-surface/60 px-3 py-2.5 text-sm"
          >
            <span className="flex items-center gap-2">
              <CheckCircleOutlined
                aria-hidden
                className={step.done ? "text-primary" : "text-ink-dim opacity-40"}
              />
              <span className={step.done ? "text-ink-dim line-through" : ""}>{step.label}</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="text-xs text-ink-dim">
                {step.done ? `${step.count} ثبت‌شده` : "انجام‌نشده"}
              </span>
              {!step.done && (
                <button
                  type="button"
                  onClick={() => navigateToPage(step.page as PageId)}
                  className="focus-ring rounded-lg bg-primary/25 px-3 py-1 text-xs font-semibold"
                >
                  برو
                </button>
              )}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
