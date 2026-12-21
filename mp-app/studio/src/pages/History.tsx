/**
 * تاریخچهٔ یکپارچه (WC-407 / G-04 / F4-31) — خط زمانی پرداخت و ورود.
 *
 * دامنه و محدودهٔ هر نقش در `docs/MuscleParadise/SPEC-HISTORY-WC-407-2026-12-21.md`.
 * قاعده: UI فقط گزینه‌های مجاز نقش را می‌سازد و بازهٔ ممنوع را نمی‌فرستد؛
 * سرور هم مستقلاً ۴۰۳ می‌دهد و پیامش عیناً نمایش داده می‌شود.
 */
import { useCallback, useEffect, useState } from "react";
import { StateView } from "../components/StateView";
import { JalaliDateField } from "../components/ui/JalaliDateField";
import { Input } from "../lib/antdShim";
import { fetchHistory, type HistoryEvent, type HistoryResponse } from "../lib/api";
import { shiftIsoDay, today } from "../lib/clock";
import { formatShopDate, formatShopDateTime } from "../lib/format";
import {
  CHECKIN_METHOD_LABELS,
  EVENT_LABELS,
  PAYMENT_METHOD_LABELS,
  defaultHistoryFilters,
  historyPolicyFor,
  methodOptionsFor,
  validateHistoryFilters,
  visiblePresets,
  type HistoryEventFilter,
  type HistoryFilters,
} from "../lib/historyPolicy";
import { canSeePage, parseRole } from "../lib/roleNav";
import { fa } from "../lib/useApi";

const PAYMENT_STATUS_LABELS: Record<string, string> = {
  pending: "در انتظار",
  in_review: "در بازبینی",
  paid: "پرداخت‌شده",
  failed: "ناموفق",
  refunded: "ابطال‌شده",
};

const methodLabel = (method: string): string =>
  PAYMENT_METHOD_LABELS[method] ?? CHECKIN_METHOD_LABELS[method] ?? method;

const rial = (amount: number | null): string =>
  amount === null ? "—" : `${fa(amount)} ریال`;

/** تاریخ سرور `YYYY-MM-DD` است؛ ظهر UTC تا مرز روز در منطقهٔ محلی جابه‌جا نشود. */
const persianDay = (isoDay: string): string =>
  formatShopDate(`${isoDay}T12:00:00Z`);

function HistoryRow({ event }: { event: HistoryEvent }) {
  const isPayment = event.event_type === "payment";
  const meta = [
    methodLabel(event.method),
    formatShopDateTime(event.occurred_at),
  ].join(" · ");
  return (
    <li className="glass-card space-y-1 p-4 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex flex-wrap items-center gap-2">
          <span className={`pill ${isPayment ? "pill-green" : "pill-muted"}`}>
            {isPayment ? EVENT_LABELS.payment : EVENT_LABELS.checkin}
          </span>
          <b>{event.member_name || `عضو #${fa(event.member_id)}`}</b>
          <span className="text-xs text-ink-dim">شناسهٔ عضو {fa(event.member_id)}</span>
        </span>
        <span className="text-xs text-ink-dim">{meta}</span>
      </div>
      {isPayment ? (
        <div className="flex flex-wrap items-center gap-3 text-xs text-ink-dim">
          <span className="font-bold text-primary-light">{rial(event.amount_rial)}</span>
          {event.status && <span>{PAYMENT_STATUS_LABELS[event.status] ?? event.status}</span>}
          {event.description && <span>{event.description}</span>}
          {event.reference_id && (
            <span dir="ltr" className="font-mono">
              {event.reference_id}
            </span>
          )}
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3 text-xs text-ink-dim">
          <span>{event.result === "ok" ? "ورود موفق" : "ورود ردشده"}</span>
          {event.denial_reason && <span>دلیل: {event.denial_reason}</span>}
          {event.checked_out_at && <span>خروج: {formatShopDateTime(event.checked_out_at)}</span>}
        </div>
      )}
    </li>
  );
}

export function History() {
  const role = parseRole();
  const policy = historyPolicyFor(role);
  const pageAllowed = role === null || canSeePage("history", role);

  const [filters, setFilters] = useState<HistoryFilters>(() => defaultHistoryFilters());
  const [data, setData] = useState<HistoryResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  const run = useCallback(
    async (next: HistoryFilters) => {
      const problem = validateHistoryFilters(next, policy, today());
      if (problem) {
        setLocalError(problem);
        return;
      }
      setLocalError(null);
      setLoading(true);
      setError(null);
      try {
        const res = await fetchHistory({
          from: next.from,
          to: next.to,
          eventType: next.eventType === "all" ? undefined : next.eventType,
          method: next.method || undefined,
          memberId: next.memberId.trim() || undefined,
        });
        setData(res);
      } catch (err) {
        setError(err instanceof Error ? err.message : "دریافت تاریخچه ناموفق بود");
      } finally {
        setLoading(false);
      }
    },
    [policy],
  );

  useEffect(() => {
    if (pageAllowed) void run(filters);
    // بارگذاری اولیه یک‌بار؛ درخواست‌های بعدی با دکمه/فیلتر انجام می‌شود.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!pageAllowed) {
    return (
      <div className="glass-card p-5 text-sm text-ink-dim" role="alert">
        تاریخچه برای نقش شما مجاز نیست.
      </div>
    );
  }

  const allowedEvents = policy.events;
  const eventButtons: { id: HistoryEventFilter; label: string }[] = [
    ...(allowedEvents.length > 1 ? [{ id: "all" as const, label: "همه رویدادها" }] : []),
    ...allowedEvents.map((kind) => ({ id: kind as HistoryEventFilter, label: EVENT_LABELS[kind] })),
  ];
  const selectEvent = (eventType: HistoryEventFilter) => {
    const allowedMethods = methodOptionsFor(policy, eventType);
    setFilters((prev) => ({
      ...prev,
      eventType,
      method: allowedMethods.includes(prev.method) ? prev.method : "",
    }));
  };
  const presets = visiblePresets(policy);
  const methodOptions = methodOptionsFor(policy, filters.eventType);

  const applyPreset = (days: number) => {
    const to = today();
    const from = shiftIsoDay(to, -(days - 1));
    setFilters((prev) => ({ ...prev, from, to }));
    void run({ ...filters, from, to });
  };

  return (
    <section className="space-y-4" aria-label="تاریخچهٔ یکپارچه">
      <div className="glass-card space-y-3 p-5">
        <div>
          <h2 className="text-sm font-bold">تاریخچهٔ پرداخت‌ها و ورودها</h2>
          <p className="mt-1 text-xs text-ink-dim">
            {policy.maxRangeDays === null
              ? "بازهٔ تاریخ برای نقش شما محدودیتی ندارد."
              : `بازهٔ تاریخ برای نقش شما حداکثر ${fa(policy.maxRangeDays)} روز است.`}
            {allowedEvents.length === 1 && " فقط رویدادهای ورود نمایش داده می‌شوند."}
          </p>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <JalaliDateField
            label="از تاریخ"
            value={filters.from}
            onChange={(from) => setFilters((prev) => ({ ...prev, from }))}
          />
          <JalaliDateField
            label="تا تاریخ"
            value={filters.to}
            onChange={(to) => setFilters((prev) => ({ ...prev, to }))}
          />
          <div className="flex flex-wrap gap-1" role="group" aria-label="بازه‌های آماده">
            {presets.map((preset) => (
              <button
                key={preset.days}
                type="button"
                onClick={() => applyPreset(preset.days)}
                className="focus-ring rounded-xl bg-surface/70 px-3 py-2 text-xs text-ink-dim transition-colors hover:text-ink"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <div className="flex flex-wrap gap-1" role="group" aria-label="نوع رویداد">
            {eventButtons.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={filters.eventType === item.id}
                onClick={() => selectEvent(item.id)}
                className={`focus-ring rounded-xl px-3 py-1.5 text-xs ${
                  filters.eventType === item.id
                    ? "bg-primary/20 text-ink ring-1 ring-primary/40"
                    : "bg-surface/70 text-ink-dim"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-1" role="group" aria-label="روش">
            <button
              type="button"
              aria-pressed={filters.method === ""}
              onClick={() => setFilters((prev) => ({ ...prev, method: "" }))}
              className={`focus-ring rounded-xl px-3 py-1.5 text-xs ${
                filters.method === ""
                  ? "bg-primary/20 text-ink ring-1 ring-primary/40"
                  : "bg-surface/70 text-ink-dim"
              }`}
            >
              همه روش‌ها
            </button>
            {methodOptions.map((method) => (
              <button
                key={method}
                type="button"
                aria-pressed={filters.method === method}
                onClick={() => setFilters((prev) => ({ ...prev, method }))}
                className={`focus-ring rounded-xl px-3 py-1.5 text-xs ${
                  filters.method === method
                    ? "bg-primary/20 text-ink ring-1 ring-primary/40"
                    : "bg-surface/70 text-ink-dim"
                }`}
              >
                {methodLabel(method)}
              </button>
            ))}
          </div>

          <label className="text-xs text-ink-dim">
            شناسهٔ عضو (اختیاری)
            <Input
              aria-label="شناسهٔ عضو"
              value={filters.memberId}
              onChange={(e) => setFilters((prev) => ({ ...prev, memberId: e.target.value }))}
              placeholder="مثلاً ۱۲"
              inputMode="numeric"
              className="focus-ring mt-1 block w-36 rounded-lg border border-primary/20 bg-surface/70 px-3 py-2 text-sm text-ink"
            />
          </label>

          <button
            type="button"
            onClick={() => void run(filters)}
            disabled={loading}
            className="focus-ring rounded-xl bg-primary px-4 py-2 text-sm font-medium text-bg disabled:opacity-50"
          >
            نمایش تاریخچه
          </button>
        </div>

        {localError && (
          <p role="alert" className="text-sm text-danger">
            {localError}
          </p>
        )}
      </div>

      <StateView
        loading={loading}
        error={error}
        empty={!loading && !error && data !== null && data.items.length === 0}
        emptyMessage="در این بازه رخدادی ثبت نشده است."
        onRetry={() => void run(filters)}
      >
        {data && data.items.length > 0 && (
          <div className="space-y-3">
            <p className="text-xs text-ink-dim">
              {fa(data.count)} رخداد · از {persianDay(data.from_date)} تا {persianDay(data.to_date)}
            </p>
            <ul className="space-y-2">
              {data.items.map((event) => (
                <HistoryRow key={`${event.event_type}-${event.id}`} event={event} />
              ))}
            </ul>
          </div>
        )}
      </StateView>
    </section>
  );
}
