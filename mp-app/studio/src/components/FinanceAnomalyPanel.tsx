import { useEffect, useState } from "react";
import { fetchFinanceAnomalies, type FinanceAnomalies } from "../lib/api";
import { fa } from "../lib/useApi";
import { errorMessage } from "../lib/errors";

/**
 * F10-07 — گزارش ناهنجاری مالی از دادهٔ واقعی:
 * تخفیف‌ها، تغییر قیمت‌ها، برگشت وجه، و اصلاح‌های مشکوک (معکوس‌سازی دفتر
 * و پرداخت‌هایی که سازنده خودش تأیید کرده). هیچ موردی ساخته نمی‌شود.
 */
export function FinanceAnomalyPanel() {
  const [data, setData] = useState<FinanceAnomalies | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    fetchFinanceAnomalies()
      .then((result) => {
        if (!alive) return;
        setData(result);
        setError("");
      })
      .catch((err: unknown) => {
        if (!alive) return;
        setError(errorMessage(err, "گزارش ناهنجاری دریافت نشد"));
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section className="surface-card space-y-3 p-5" aria-labelledby="finance-anomaly-title">
      <div>
        <h2 id="finance-anomaly-title" className="text-sm font-bold">
          گزارش ناهنجاری مالی
        </h2>
        <p className="mt-1 text-xs text-ink-dim">
          چهار دسته از دادهٔ واقعی: تخفیف اعمال‌شده، تغییر قیمت، برگشت وجه، و اصلاح‌های مشکوک
          (معکوس‌سازی دفتر و تأیید خودیِ پرداخت).
        </p>
      </div>

      {loading ? (
        <p className="text-sm text-ink-dim">در حال دریافت گزارش…</p>
      ) : error ? (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      ) : data ? (
        <div className="space-y-3 text-sm">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="surface-inset px-3 py-2">
              <p className="text-xs text-ink-dim">تخفیف</p>
              <p className="text-lg font-bold">{fa(data.counts.discounts)}</p>
            </div>
            <div className="surface-inset px-3 py-2">
              <p className="text-xs text-ink-dim">تغییر قیمت</p>
              <p className="text-lg font-bold">{fa(data.counts.price_changes)}</p>
            </div>
            <div className="surface-inset px-3 py-2">
              <p className="text-xs text-ink-dim">برگشت وجه</p>
              <p className="text-lg font-bold">{fa(data.counts.refunds)}</p>
            </div>
            <div className="surface-inset px-3 py-2">
              <p className="text-xs text-ink-dim">اصلاح مشکوک</p>
              <p className="text-lg font-bold">{fa(data.counts.suspicious_corrections)}</p>
            </div>
          </div>

          {data.discounts.length > 0 && (
            <div data-anomaly-group="discounts">
              <h3 className="mb-1 text-xs font-semibold text-ink-dim">تخفیف‌ها</h3>
              <ul className="space-y-1 text-xs">
                {data.discounts.map((row) => (
                  <li key={row.payment_id}>
                    پرداخت #{row.payment_id} · عضو #{row.member_id} · تخفیف {fa(row.discount_rial)} ریال
                    {row.coupon_code ? ` · کد ${row.coupon_code}` : ""}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {data.price_changes.length > 0 && (
            <div data-anomaly-group="price_changes">
              <h3 className="mb-1 text-xs font-semibold text-ink-dim">تغییر قیمت‌ها</h3>
              <ul className="space-y-1 text-xs">
                {data.price_changes.map((row) => (
                  <li key={`${row.action}-${row.audit_id}`}>
                    {row.action === "price_upsert" ? "قیمت خدمات" : "قیمت محصول"} · شناسه #
                    {row.entity_id ?? "—"} · کاربر #{row.actor_user_id ?? "—"}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {data.refunds.length > 0 && (
            <div data-anomaly-group="refunds">
              <h3 className="mb-1 text-xs font-semibold text-ink-dim">برگشت وجه</h3>
              <ul className="space-y-1 text-xs">
                {data.refunds.map((row) => (
                  <li key={row.payment_id}>
                    پرداخت #{row.payment_id} · عضو #{row.member_id} · {fa(row.amount_rial)} ریال
                    {row.refund_reference ? ` · مرجع ${row.refund_reference}` : ""}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {data.suspicious_corrections.length > 0 && (
            <div data-anomaly-group="suspicious_corrections">
              <h3 className="mb-1 text-xs font-semibold text-ink-dim">اصلاح‌های مشکوک</h3>
              <ul className="space-y-1 text-xs">
                {data.suspicious_corrections.map((row) => (
                  <li key={`${row.kind}-${row.audit_id}`}>
                    {row.kind === "ledger_reversal"
                      ? `معکوس‌سازی دفتر #${row.entity_id ?? "—"}`
                      : `تأیید خودی پرداخت #${row.entity_id ?? "—"}`}{" "}
                    · کاربر #{row.actor_user_id ?? "—"}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {data.counts.discounts +
            data.counts.price_changes +
            data.counts.refunds +
            data.counts.suspicious_corrections ===
            0 && (
            <p className="text-xs text-ink-dim">
              هیچ موردی در این دسته‌ها ثبت نشده است.
            </p>
          )}
        </div>
      ) : null}
    </section>
  );
}
