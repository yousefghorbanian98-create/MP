import { m as motion } from "framer-motion";
import { useMotionPreset } from "../lib/motion";
import { AttendanceChart } from "../components/AttendanceChart";
import { KpiCard } from "../components/KpiCard";
import { MemberTable } from "../components/MemberTable";
import { ScheduleTimeline } from "../components/ScheduleTimeline";
import { fetchAttendance, fetchKpis } from "../lib/api";
import { fa, useApi } from "../lib/useApi";
import { useAppStore } from "../stores/appStore";
import { StateView } from "../components/StateView";
import { SetupChecklist } from "../components/SetupChecklist";
import { AttentionPanel } from "../components/AttentionPanel";
import { navigateToPage } from "../lib/navigation";
import { canSeePage, parseRole } from "../lib/roleNav";

/**
 * داشبورد (M45-c1) — KPI از `/admin/kpis`، حضور از `/admin/attendance`.
 *
 * قاعدهٔ بازنمایی صادقانه: هر عددی که منبع واقعی ندارد نمایش داده نمی‌شود.
 * `class_fill_rate` وقتی ظرفیتی ثبت نشده باشد null است → «نامعلوم»، نه صفر.
 */
export function Dashboard() {
  const motionPreset = useMotionPreset();
  const role = parseRole();
  const showSetup = role === null || canSeePage("members", role);
  const { selectMember } = useAppStore();
  const kpis = useApi((s) => fetchKpis(undefined, s), []);
  const attendance = useApi((s) => fetchAttendance(7, undefined, s), []);

  const k = kpis.data;
  const a = attendance.data;

  const cards = [
    {
      id: "revenue",
      label: "درآمد وصول‌شده (ریال)",
      value: k ? k.revenue_paid_rial : null,
      hint: "جمع پرداخت‌های تأییدشده",
    },
    {
      id: "members",
      label: "اعضای فعال",
      value: k ? k.active_members : null,
      hint: k ? `از ${fa(k.members_total)} عضو ثبت‌شده` : "—",
    },
    {
      id: "new",
      label: "اعضای جدید (۳۰ روز)",
      value: k ? k.new_members_30d : null,
      hint: "تاریخ عضویت در ۳۰ روز اخیر",
    },
    {
      id: "fill",
      label: "ضریب پرشدن کلاس‌ها",
      value: k?.class_fill_rate != null ? Math.round(k.class_fill_rate * 100) : null,
      hint:
        k?.class_fill_rate == null
          ? "ظرفیتی برای کلاس‌ها ثبت نشده است"
          : `${fa(k.classes)} کلاس تعریف‌شده`,
      unit: k?.class_fill_rate != null ? "٪" : "",
    },
  ];

  return (
    <motion.div
      {...motionPreset.rise}
      className="relative isolate space-y-8"
    >
      {/*
        پاس رنگ unslop: لکه‌های شعاعی بنفش/طلایی که روی `body` نشسته‌اند در این
        صفحه دیده نمی‌شوند. لایهٔ خنثی فقط داخل Dashboard است، پس بقیهٔ صفحه‌ها
        دست‌نخورده می‌مانند. `-inset-6` همان padding پوسته (۲۴px) را می‌پوشاند.
      */}
      <div aria-hidden className="pointer-events-none absolute -inset-6 -z-10 bg-bg" />
      {kpis.needsSession && (
        <div className="surface-card border-warning/30 p-4 text-sm text-warning">
          برای دیدن آمار باشگاه وارد حساب خود شوید.
        </div>
      )}
      {kpis.error && !kpis.needsSession && (
        <div className="surface-card border-danger/30 p-4 text-sm text-danger">
          {kpis.error}
        </div>
      )}

      {showSetup && <SetupChecklist />}
      {showSetup && <AttentionPanel />}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c, i) =>
          kpis.loading ? (
            <div key={c.id} className="mp-surface-raised p-5">
              <p className="text-sm text-ink-dim">{c.label}</p>
              <div className="mt-2 text-2xl font-semibold text-ink-dim">…</div>
            </div>
          ) : (
            <KpiCard
              key={c.id}
              label={c.label}
              value={c.value}
              unit={c.unit ?? ""}
              hint={c.hint}
              index={i}
            />
          ),
        )}
      </section>

      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <div className="surface-card p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">حضور ۷ روز اخیر</h2>
            </div>
            <StateView
              loading={attendance.loading}
              error={attendance.error && !attendance.needsSession ? attendance.error : null}
              empty={!!a && a.total_checkins === 0}
              emptyMessage="در ۷ روز اخیر هیچ ورودی به باشگاه ثبت نشده است."
            >
              {a && a.total_checkins > 0 && (
                <>
                  <div className="mb-4 grid grid-cols-2 gap-4 text-xs sm:grid-cols-4">
                    <Stat label="ورود به باشگاه" value={fa(a.total_checkins)} />
                    <Stat label="اعضای حاضر" value={fa(a.distinct_members)} />
                    <Stat label="جلسهٔ بسته" value={fa(a.closed_sessions)} />
                    <Stat label="جلسهٔ باز" value={fa(a.open_sessions)} />
                  </div>
                  <AttendanceChart series={a.series} />
                </>
              )}
            </StateView>
          </div>
        </div>
        <ScheduleTimeline />
      </section>

      <section>
        <MemberTable
          flat
          onSelect={(id) => {
            navigateToPage("members");
            selectMember(id);
          }}
        />
      </section>
    </motion.div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="surface-inset px-4 py-3">
      <p className="text-xs text-ink-dim">{label}</p>
      <p className="mt-1 text-lg font-bold tabular-nums">{value}</p>
    </div>
  );
}
