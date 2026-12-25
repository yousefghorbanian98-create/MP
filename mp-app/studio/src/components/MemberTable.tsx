import type { MemberSummaryRow, MembershipStatus } from "../lib/api";
import { Badge, type BadgeTone } from "./ui/Badge";
import { fetchMembersSummary } from "../lib/api";
import { fa, useApi } from "../lib/useApi";
import { useAppStore } from "../stores/appStore";

/**
 * جدول اعضا (M45-c1) — داده از `/admin/members-summary`، نه از mock.
 *
 * `unknown` یک وضعیت واقعی است: عضو هیچ اشتراکی ندارد. قبلاً mock این حالت را
 * «منقضی» نشان می‌داد که ادعای بی‌پایه بود (E05: نامعلوم ≠ صفر/منقضی).
 *
 * بازطراحی ۲۰۲۶-۱۲-۲۵ (الگوی مرجع «اعضا»): ردیف‌های جدولی با ستون‌های ثابت،
 * بدون کارت تودرتو، بدون رنگ تصادفی HSL. مونوگرام از توکن‌ها رنگ می‌گیرد و
 * ردیف انتخاب‌شده فقط با ته‌رنگ توکن علامت می‌خورد. `flat` برای داشبورد است
 * (بدون سایه، تا روی پنل داشبورد یک لایهٔ اضافه نسازد).
 */
const statusPill: Record<MembershipStatus, string> = {
  active: "فعال",
  expiring: "رو به انقضا",
  expired: "منقضی",
  unknown: "نامعلوم",
};

const statusTone: Record<MembershipStatus, BadgeTone> = {
  active: "success",
  expiring: "warning",
  expired: "danger",
  unknown: "neutral",
};

export function MemberTable({
  onSelect,
  flat = false,
}: {
  onSelect?: (id: number) => void;
  flat?: boolean;
}) {
  const genderFilter = useAppStore((s) => s.genderFilter);
  const search = useAppStore((s) => s.search);
  const selectedMemberId = useAppStore((s) => s.selectedMemberId);
  const q = search.trim();
  // جست‌وجوی نام/تلفن سمت سرور است؛ فقط تفکیک جنسیت روی ردیف‌های برگشته
  // اعمال می‌شود (فیلد `gender` بخشی از همان پاسخ است).
  const { data, loading, error, needsSession, reload } = useApi(
    (s) => fetchMembersSummary(undefined, s, q),
    [q],
  );

  const items = data?.items ?? [];
  const filtered = items.filter((m) => genderFilter === "all" || m.gender === genderFilter);

  return (
    <div
      className={`overflow-hidden rounded-lg border border-stroke-subtle bg-surface-raised ${
        flat ? "" : "shadow-raised"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-stroke-subtle px-5 py-3.5">
        {/* h2 نه h3: صفحه یک h1 دارد (TopBar)، و پرش h1→h3 برای صفحه‌خوان خطاست */}
        <div className="flex items-baseline gap-2.5">
          <h2 className="text-base font-semibold">اعضا</h2>
          <span className="text-xs tabular-nums text-ink-dim">
            {loading ? "در حال دریافت…" : `${fa(filtered.length)} عضو`}
          </span>
        </div>
      </div>

      {!loading && !error && filtered.length > 0 && (
        <div
          aria-hidden="true"
          className="hidden items-center gap-3 border-b border-stroke-subtle px-5 py-2 text-xs text-ink-dim md:flex"
        >
          <span className="min-w-0 flex-1">عضو</span>
          <span className="w-20 shrink-0">هدف</span>
          <span className="min-w-0 flex-1">پلن</span>
          <span className="w-36 shrink-0 text-left">اشتراک</span>
        </div>
      )}

      {needsSession && (
        <p className="border-b border-warning/20 px-5 py-3 text-xs text-warning">
          برای دیدن فهرست اعضا وارد حساب خود شوید.
        </p>
      )}
      {error && !needsSession && (
        <div className="flex items-center justify-between gap-3 border-b border-danger/20 px-5 py-3">
          <p className="text-xs text-danger">{error}</p>
          <button type="button" onClick={reload} className="focus-ring rounded-md text-xs text-primary-light underline">
            تلاش دوباره
          </button>
        </div>
      )}
      {!loading && !error && filtered.length === 0 && (
        <p className="px-5 py-10 text-center text-sm text-ink-dim">
          عضوی مطابق فیلتر نیست — دادهٔ نمایشی ساخته نمی‌شود.
        </p>
      )}

      <div className="divide-y divide-stroke-subtle">
        {filtered.map((m: MemberSummaryRow) => {
          const selected = selectedMemberId === m.member_id;
          return (
            // ۲۰۲۶-۱۲-۱۲ — انیمیشن ورود با کلاس CSS است، نه framer-motion.
            // این کامپوننت بین دو صفحهٔ تنبل مشترک است و Rollup آن را به باندل
            // ورودی می‌برد؛ import کردن motion در همین فایل، vendor-motion را به
            // مسیر `/member` هم می‌کشاند (CI: LCP=4.0s).
            <button
              key={m.member_id}
              type="button"
              onClick={() => onSelect?.(m.member_id)}
              aria-pressed={selected}
              className={`animate-rise-in flex w-full items-center gap-3 px-5 py-3 text-right transition-colors motion-reduce:animate-none ${
                selected ? "bg-primary/10" : "hover:bg-white/[0.04]"
              }`}
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border text-xs font-semibold ${
                    selected
                      ? "border-primary/40 bg-primary/10 text-primary-light"
                      : "border-white/[0.06] bg-surface text-ink-dim"
                  }`}
                >
                  {(m.full_name || "?").slice(0, 1)}
                </span>
                <span className="min-w-0">
                  <span
                    className={`block truncate text-sm font-semibold ${selected ? "text-primary-light" : "text-ink"}`}
                  >
                    {m.full_name || "بدون نام"}
                  </span>
                  <span className="block truncate text-xs leading-5 text-ink-dim">
                    <span className="tabular-nums">{m.phone || "—"}</span> ·{" "}
                    {m.gender === "female" ? "بانو" : "آقا"}
                    <span className="md:hidden"> · {m.goal}</span>
                  </span>
                </span>
              </div>

              <span className="hidden w-20 shrink-0 truncate text-xs text-ink-dim md:block">{m.goal}</span>
              <span className="hidden min-w-0 flex-1 truncate text-xs text-ink-dim md:block">
                {m.plan_name ?? "—"}
              </span>

              <span className="w-36 shrink-0 text-left">
                <Badge tone={statusTone[m.status]} dot>
                  {statusPill[m.status]}
                </Badge>
                <span className="mt-1 block text-xs tabular-nums text-ink-dim">
                  {m.days_left == null
                    ? "بدون اشتراک"
                    : m.days_left >= 0
                      ? `${fa(m.days_left)} روز باقی‌مانده`
                      : "اتمام اشتراک"}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
