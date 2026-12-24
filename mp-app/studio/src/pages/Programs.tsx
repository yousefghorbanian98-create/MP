import { SwapOutlined } from "../components/icons";
import { motion } from "framer-motion";
import { useMotionPreset } from "../lib/motion";
import { formatShopDate } from "../lib/format";
import { useEffect, useState } from "react";
import { fetchProgramsSummary, type ProgramsSummary } from "../lib/api";
import { isOfflineCacheUnlocked } from "../lib/offlineCache";
import { loadStaffPrograms, saveStaffPrograms } from "../lib/offlinePrograms";
import { ProgramReviewActions } from "../components/ProgramReviewActions";
import { SafetyBadge, parseSafety } from "../components/SafetyBadge";
import { ReadinessPanel } from "../components/ReadinessPanel";
import { VolumePanel } from "../components/VolumePanel";
import { ExerciseLibrary } from "../components/ExerciseLibrary";
import { AutoregPanel } from "../components/AutoregPanel";
import { fa, useApi } from "../lib/useApi";
import { useAppStore } from "../stores/appStore";
import { StateView } from "../components/StateView";
import { canSeePage, parseRole } from "../lib/roleNav";

/**
 * برنامه‌ها (M45-c2) — از `GET /programs` واقعی، نه mock.
 *
 * فقط برنامه‌های ثبت‌شده در DB نمایش داده می‌شوند. برچسب‌های عضلانی قبلی
 * («سینه/پا/پشت/بازو») ساختگی بودند چون داده‌شان در پاسخ نبود و حذف شدند.
 */
const statusMap: Record<string, { label: string; cls: string }> = {
  draft: { label: "در انتظار تأیید مربی", cls: "pill-gold" },
  approved: { label: "تأییدشده", cls: "pill-green" },
  rejected: { label: "ردشده", cls: "pill-red" },
};

const filters = [
  { key: null as string | null, label: "همه" },
  { key: "draft", label: "در انتظار" },
  { key: "approved", label: "تأییدشده" },
  { key: "rejected", label: "ردشده" },
];

function isProgramsSummary(value: unknown): value is ProgramsSummary {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<ProgramsSummary>;
  return (
    Array.isArray(candidate.items) &&
    typeof candidate.rule_version === "string" &&
    typeof candidate.counts_by_status === "object" &&
    candidate.counts_by_status !== null
  );
}

export function Programs() {
  const motionPreset = useMotionPreset();
  const role = parseRole();
  // STAFF-03: تأیید/رد در کامپوننت اختصاصی است (دلیل با antd Modal، نتیجه از سرور).
  const [status, setStatus] = useState<string | null>(null);
  // M61/D7 — عضو انتخاب‌شده در صفحهٔ «اعضا» منبع حقیقت پنل‌های پایین صفحه است.
  // قبلاً پنل حجم با `items[0].member_id` سوار می‌شد: مربی عضو B را انتخاب
  // می‌کرد و گزارش حجم عضو A را می‌دید، در حالی که ReadinessPanel کنارش
  // درست از B می‌خواند. دو پنل هم‌سایه با دو عضو = دادهٔ آموزشی غلط.
  const selectedMemberId = useAppStore((s) => s.selectedMemberId);
  const [offlineData, setOfflineData] = useState<ProgramsSummary | null>(null);
  const [offlineNote, setOfflineNote] = useState<string | null>(null);
  const { data: liveData, loading, error, needsSession, reload } = useApi(
    async (s) => {
      const fresh = await fetchProgramsSummary(status, undefined, s);
      // MEM-16: فقط فهرست کامل و رمز‌شده ذخیره می‌شود؛ قفل‌بودن کش مانع نمایش
      // دادهٔ تازهٔ سرور نیست.
      // MEM-16: هر فیلتر وضعیت پارتیشن خودش را دارد تا پاسخ یک فیلتر دادهٔ
      // فیلتر دیگر را بازنویسی نکند؛ قفل‌بودن کش مانع نمایش دادهٔ تازهٔ سرور نیست.
      if (isOfflineCacheUnlocked()) {
        try {
          await saveStaffPrograms(status, fresh);
        } catch {
          // ذخیرهٔ کش بهترین‌تلاش است؛ خطای آن نباید دادهٔ سرور را پنهان کند.
        }
      }
      return fresh;
    },
    [status],
  );

  useEffect(() => {
    if (liveData) {
      setOfflineData(null);
      setOfflineNote(null);
      return;
    }
    if (!error || needsSession) {
      if (!liveData) {
        setOfflineData(null);
        setOfflineNote(null);
      }
      return;
    }
    let alive = true;
    if (!isOfflineCacheUnlocked()) {
      setOfflineData(null);
      setOfflineNote(
        "اتصال به سرور برقرار نشد و کش آفلاین قفل است؛ رمز کش را در «تنظیمات» وارد کنید.",
      );
      return;
    }
    void loadStaffPrograms(status)
      .then((value) => {
        if (!alive) return;
        if (isProgramsSummary(value)) {
          setOfflineData(value);
          setOfflineNote(
            "اتصال به سرور برقرار نشد؛ این فهرست از کش رمز آفلاین همین دستگاه خوانده شد.",
          );
        } else {
          setOfflineData(null);
          setOfflineNote(
            "اتصال به سرور برقرار نشد و کش آفلاین داده‌ای برای این فیلتر ندارد.",
          );
        }
      })
      .catch(() => {
        if (!alive) return;
        setOfflineData(null);
        setOfflineNote("اتصال به سرور برقرار نشد و خواندن کش آفلاین ناموفق بود.");
      });
    return () => {
      alive = false;
    };
  }, [liveData, error, needsSession, status]);

  const data = liveData ?? offlineData;
  // پارتیشن هر فیلتر جداست؛ فقط رکورد قدیمیِ فیلتر «همه» ممکن است فهرست کامل
  // باشد، پس فیلتر محلی فقط روی همان رکورد قدیمی لازم است.
  const items = liveData
    ? data?.items ?? []
    : status
      ? (data?.items ?? []).filter((p) => p.status === status)
      : data?.items ?? [];

  if (role && !canSeePage("programs", role)) {
    return (
      <div className="surface-card p-5 text-sm text-ink-dim" role="alert">
        برنامه‌ها برای نقش شما مجاز نیست. سرور هم این را رد می‌کند (۴۰۳) — این پیام فقط
        توضیح می‌دهد چرا صفحه خالی است.
      </div>
    );
  }

  return (
    <>
      <motion.div
        {...motionPreset.rise}
        className="space-y-4"
      >
      <div className="surface-card flex items-center gap-3 border-accent/25 p-4">
        <span className="text-xl text-primary"><SwapOutlined aria-hidden /></span>
        <p className="text-sm text-ink-dim">
          اعداد بار/ست/تکرار فقط از <b className="text-accent-soft">موتور قواعد قطعی</b> تولید
          می‌شوند (قانون G8)؛ مربی پیش از نمایش به عضو، برنامه را تأیید می‌کند.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {filters.map((f) => (
          <button
            key={f.label}
            onClick={() => setStatus(f.key)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              status === f.key
                ? "bg-primary text-bg"
                : "bg-surface/70 text-ink-dim hover:text-ink"
            }`}
          >
            {f.label}
            {f.key && data?.counts_by_status?.[f.key] != null
              ? ` (${fa(data.counts_by_status[f.key])})`
              : ""}
          </button>
        ))}
        {data && (
          <span className="mr-auto text-[11px] text-ink-dim">قاعده: {data.rule_version}</span>
        )}
      </div>

      {needsSession && (
        <div className="surface-card border border-accent/30 p-4 text-sm text-accent">
          نشست معتبر نیست — برای ادامه با کد یک‌بارمصرف وارد شوید.
        </div>
      )}
      {offlineNote && (
        <div role="status" className="surface-card border border-accent/30 p-4 text-sm text-accent">
          {offlineNote}
        </div>
      )}
      <StateView
        loading={loading && !offlineData}
        error={error && !needsSession && !offlineData ? error : null}
        empty={!loading && !error && items.length === 0 && !offlineData}
        emptyMessage="هیچ برنامه‌ای با این فیلتر ثبت نشده — دادهٔ نمایشی ساخته نمی‌شود."
        onRetry={reload}
        className="grid grid-cols-1 gap-4 lg:grid-cols-2"
      >

        {items.map((p, i) => (
          <motion.div
            key={p.id}
            {...motionPreset.rise}
            transition={{ ...motionPreset.rise.transition, delay: motionPreset.stagger(i) }}
            {...motionPreset.hover}
            className="surface-card p-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{p.member_name || "بدون نام"}</h3>
                <p className="text-xs text-ink-dim">
                  هدف: {p.goal || "—"} · {fa(p.weeks_count)} هفته · نسخهٔ موتور{" "}
                  {p.engine_version || "—"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <SafetyBadge flags={parseSafety(p.safety_flags)} />
                <span className={(statusMap[p.status] ?? statusMap.draft).cls}>
                  {(statusMap[p.status] ?? { label: p.status }).label}
                </span>
              </div>
            </div>
            {(() => {
              const safety = parseSafety(p.safety_flags);
              if (!safety?.blocked?.length) return null;
              return (
                <div className="mt-3 space-y-1 rounded-lg bg-danger/10 p-3 text-[11px] text-danger">
                  {safety.blocked.map((b) => (
                    <p key={b.constraint}>
                      {b.label_fa}: {b.blocked_exercises.join("، ")} ممنوع — جایگزین:{" "}
                      {b.alternatives.join("، ")}
                    </p>
                  ))}
                </div>
              );
            })()}

            {p.llm_explanation && (
              <p className="mt-3 rounded-lg bg-surface/60 p-3 text-xs text-ink-dim">
                {p.llm_explanation}
              </p>
            )}
            {p.reject_reason && (
              <p className="mt-3 rounded-lg bg-danger/10 p-3 text-xs text-danger">
                دلیل رد: {p.reject_reason}
              </p>
            )}

            <div className="mt-4 flex items-center justify-between text-[11px] text-ink-dim">
              <span>
                {p.approved_at
                  ? `تأیید: ${formatShopDate(p.approved_at)}`
                  : "تأیید نشده"}
              </span>
              {p.status === "draft" && (
                <ProgramReviewActions programId={p.id} onSettled={reload} />
              )}
            </div>
          </motion.div>
        ))}
      </StateView>
    </motion.div>

    <div className="mt-4 space-y-4">
      {selectedMemberId === null ? (
        // یک پیام، نه دو تا: ReadinessPanel هم حالت خالی خودش را دارد و
        // اگر هر دو رندر شوند، کاربر دو کارت هم‌متن می‌بیند.
        <section className="surface-card p-6 text-center text-sm text-ink-dim">
          برای دیدن آمادگی و حجم تمرین، یک عضو را از صفحهٔ «اعضا» انتخاب کنید.
        </section>
      ) : (
        <>
          <VolumePanel memberId={selectedMemberId} />
          <ReadinessPanel />
        </>
      )}
    </div>
    <div className="mt-4 space-y-4">
      <AutoregPanel />
      <ExerciseLibrary />
    </div>
    </>
  );
}
