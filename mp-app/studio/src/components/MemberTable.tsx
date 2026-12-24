import type { MemberSummaryRow, MembershipStatus } from "../lib/api";
import { Badge } from "./ui/Badge";
import { fetchMembersSummary } from "../lib/api";
import { fa, useApi } from "../lib/useApi";
import { useAppStore } from "../stores/appStore";

/**
 * جدول اعضا (M45-c1) — داده از `/admin/members-summary`، نه از mock.
 *
 * `unknown` یک وضعیت واقعی است: عضو هیچ اشتراکی ندارد. قبلاً mock این حالت را
 * «منقضی» نشان می‌داد که ادعای بی‌پایه بود (E05: نامعلوم ≠ صفر/منقضی).
 *
 * پاس رنگ unslop (۲۰۲۶-۱۲-۰۹): `flat` سطح مات + hairline خنثی می‌دهد و درخشش
 * سبز روی hover را برمی‌دارد. پیش‌فرض `false` است تا صفحهٔ «اعضا» عیناً مثل قبل
 * بماند؛ دامنهٔ این تغییر فقط Dashboard است.
 */
const statusPill: Record<MembershipStatus, string> = {
  active: "فعال",
  expiring: "رو به انقضا",
  expired: "منقضی",
  unknown: "نامعلوم",
};

/** رنگ آواتار از شناسهٔ عضو — پایدار و بدون تصادفی‌بودن. */
const hueOf = (id: number) => (id * 47) % 360;

export function MemberTable({
  onSelect,
  flat = false,
}: {
  onSelect?: (id: number) => void;
  flat?: boolean;
}) {
  const genderFilter = useAppStore((s) => s.genderFilter);
  const search = useAppStore((s) => s.search);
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
    <div className={`${flat ? "surface-card" : "surface-card"} overflow-hidden`}>
      <div
        className={`flex items-center justify-between border-b px-5 py-4 ${
          flat ? "border-white/[0.06]" : "border-primary/10"
        }`}
      >
        {/* h2 نه h3: صفحه یک h1 دارد (TopBar)، و پرش h1→h3 برای صفحه‌خوان خطاست */}
        <h2 className="text-lg font-semibold">اعضا</h2>
        <span className="text-xs text-ink-dim">
          {loading ? "در حال دریافت…" : `${fa(filtered.length)} عضو`}
        </span>
      </div>

      {needsSession && (
        <p
          className={`border-b px-5 py-3 text-xs ${
            flat ? "border-warning/20 text-warning" : "border-accent/20 text-accent"
          }`}
        >
          برای دیدن فهرست اعضا وارد حساب خود شوید.
        </p>
      )}
      {error && !needsSession && (
        <div className="flex items-center justify-between border-b border-danger/20 px-5 py-3">
          <p className="text-xs text-danger">{error}</p>
          <button onClick={reload} className="text-xs text-primary-light underline">
            تلاش دوباره
          </button>
        </div>
      )}
      {!loading && !error && filtered.length === 0 && (
        <p className="px-5 py-10 text-center text-sm text-ink-dim">
          عضوی مطابق فیلتر نیست — دادهٔ نمایشی ساخته نمی‌شود.
        </p>
      )}

      <div className={`divide-y ${flat ? "divide-white/[0.05]" : "divide-primary/5"}`}>
        {filtered.map((m: MemberSummaryRow) => (
          // ۲۰۲۶-۱۲-۱۲ — انیمیشن ورود با کلاس CSS است، نه framer-motion.
          // این کامپوننت بین دو صفحهٔ تنبل مشترک است و Rollup آن را به باندل
          // ورودی می‌برد؛ import کردن motion در همین فایل، vendor-motion را به
          // مسیر `/member` هم می‌کشاند (CI: LCP=4.0s).
          <button
            key={m.member_id}
            onClick={() => onSelect?.(m.member_id)}
            className="animate-rise-in flex w-full items-center gap-3 px-5 py-3 text-right transition-colors hover:bg-white/[0.04] motion-reduce:animate-none"
          >
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
              style={{
                background: `linear-gradient(135deg, hsl(${hueOf(m.member_id)} 60% 38%), hsl(${hueOf(m.member_id)} 55% 24%))`,
              }}
            >
              {(m.full_name || "?").slice(0, 1)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{m.full_name || "بدون نام"}</p>
              <p className="truncate text-xs leading-5 text-ink-dim">
                {m.phone || "—"} · {m.goal} ·{" "}
                {m.gender === "female" ? "بانو" : "آقا"}
              </p>
            </div>
            <div className="text-left">
              <Badge
                tone={
                  m.status === "active"
                    ? "success"
                    : m.status === "expiring"
                      ? "warning"
                      : m.status === "expired"
                        ? "danger"
                        : "neutral"
                }
              >
                {statusPill[m.status]}
              </Badge>
              <p className="mt-1 text-xs tabular-nums text-ink-dim">
                {m.days_left == null
                  ? "بدون اشتراک"
                  : m.days_left >= 0
                    ? `${fa(m.days_left)} روز باقی‌مانده`
                    : "اتمام اشتراک"}
              </p>
            </div>
            <div className="hidden w-28 text-xs text-ink-dim lg:block">{m.plan_name ?? "—"}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
