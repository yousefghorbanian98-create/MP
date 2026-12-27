import { fetchAttention } from "../lib/api";
import { fa, useApi } from "../lib/useApi";
import { navigateToPage } from "../lib/navigation";
import type { PageId } from "../stores/appStore";

/**
 * F10-12 — کارت‌های «نیازمند توجه» داشبورد کارکنان.
 *
 * داده از `GET /admin/attention` می‌آید و فقط از رکوردهای واقعی DB ساخته
 * می‌شود. کارت با شمارش صفر نمایش داده نمی‌شود؛ اگر همه صفر باشند یک پیام
 * «مورد باز نیست» می‌آید، نه عدد ساختگی.
 */
export function AttentionPanel() {
  const { data, loading, error } = useApi((s) => fetchAttention(undefined, s), []);

  if (loading) {
    return (
      <div className="surface-card p-5 text-sm text-ink-dim">
        در حال بررسی موارد نیازمند توجه…
      </div>
    );
  }
  if (error || !data) {
    return (
      <div className="surface-card border-warning/30 p-5 text-sm text-warning">
        {error ?? "موارد نیازمند توجه دریافت نشد."}
      </div>
    );
  }

  const cards = Array.isArray(data.cards) ? data.cards.filter((c) => c.count > 0) : [];

  return (
    <section className="space-y-3" data-testid="attention-panel" aria-labelledby="attention-title">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="attention-title" className="text-base font-semibold">
          نیازمند توجه
        </h2>
        <span className="text-xs text-ink-dim">
          {cards.length === 0
            ? "مورد باز نیست"
            : `${fa(data.total_items)} مورد باز از دادهٔ واقعی باشگاه`}
        </span>
      </div>

      {cards.length === 0 ? (
        <p className="surface-card p-4 text-sm text-ink-dim">
          مورد بازی برای اقدام وجود ندارد — اشتراک نزدیک انقضا، فیش در انتظار بازبینی،
          پرداخت در انتظار یا عضو بدون اشتراک ثبت نشده است.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <article
              key={card.key}
              data-attention-card={card.key}
              className="surface-card flex flex-col gap-2 p-4"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold">{card.title}</h3>
                <span
                  className={`text-lg font-bold tabular-nums ${
                    card.severity === "warning" ? "text-warning" : "text-ink"
                  }`}
                >
                  {fa(card.count)}
                </span>
              </div>
              <p className="text-xs text-ink-dim">{card.hint}</p>

              {card.items.length > 0 && (
                <ul className="space-y-1.5 border-t border-stroke-subtle pt-2">
                  {card.items.map((item, index) => (
                    <li key={`${card.key}-${item.member_id ?? index}`} className="text-xs">
                      <span className="block truncate font-medium">{item.title}</span>
                      <span className="block truncate text-ink-dim">{item.detail}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-auto pt-1">
                <button
                  type="button"
                  onClick={() => navigateToPage(card.page as PageId)}
                  className="focus-ring rounded-lg bg-primary/25 px-3 py-1 text-xs font-semibold"
                >
                  بررسی
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
