/**
 * MEM-04 / PWA-33 — برنامهٔ تأییدشدهٔ عضو، فقط از دادهٔ واقعی backend.
 *
 * قواعدی که این کامپوننت عمداً رعایت می‌کند:
 * - فقط برنامهٔ `approved` نمایش داده می‌شود. `draft`/`rejected` برنامهٔ اجرایی نیستند؛
 *   تعدادشان فقط به‌عنوان وضعیت سرور گزارش می‌شود، نه به‌عنوان برنامه.
 * - هر عدد یک منبع مکتوب دارد: `GET /api/v1/programs/member/{member_id}` برای
 *   `engine_version`/`approved_at`/حرکت‌ها و `GET …/readiness` برای آمادگی با
 *   `rule_version` خودِ سرور. هیچ عددی در کلاینت محاسبه نمی‌شود (نه مجموع ست، نه
 *   کالری، نه ۱RM) تا «منبع» چیزی بیش از یک ادعا نباشد.
 * - «امروز» از روی روزهای برنامه حدس زده نمی‌شود، چون قرارداد تاریخ شروع ندارد؛
 *   همین محدودیت روی صفحه نوشته می‌شود.
 * - نبود برنامه/آمادگی یک حالت تهیِ صادقانه است، نه صفر و نه KPI ساختگی.
 * - MEM-06: وضعیت ایمنی پنهان یا یکسان‌سازی نمی‌شود. `blocked` / `needs_review` /
 *   `unknown` / `clear` چهار متن جدا دارند (ProgramSafetyPanel) و فقط `clear` با
 *   `safe_to_generate=true` برنامه را اجرایی می‌کند؛ در بقیهٔ وضعیت‌ها فهرست
 *   حرکات و فرم ثبت بازخورد رندر نمی‌شود و دلیلش متن دیده‌شدنی است.
 */
import { lazy, Suspense, useEffect, useState } from "react";
import { MotionProvider } from "./MotionProvider";
import { m as motion } from "framer-motion";
import type { MemberProgram, ReadinessReport } from "../lib/api";
import {
  ProgramSafetyPanel,
  executionBlockReason,
  isExecutable,
} from "./ProgramSafetyPanel";
import { parseSafety } from "./SafetyBadge";
// تنبل: `SetFeedbackForm` تنها مصرف antd در این صفحه است و فقط وقتی برنامه
// اجرایی باشد نمایش داده می‌شود؛ import ساده‌اش antd را به باندل ورودی
// `/member` برمی‌گرداند (۲۰۲۶-۱۲-۱۲).
const SetFeedbackForm = lazy(() =>
  import("./SetFeedbackForm").then((m) => ({ default: m.SetFeedbackForm })),
);
import { fetchMe, fetchMemberPrograms, fetchReadiness } from "../lib/api";
import { isOfflineCacheUnlocked } from "../lib/offlineCache";
import {
  loadActiveMemberProgram,
  loadMemberProgram,
  saveMemberProgram,
  type OfflineMemberProgram,
} from "../lib/offlinePrograms";
import { formatMemberDateTime } from "../lib/memberAccount";
import { fa, useApi } from "../lib/useApi";
import { useMotionPreset } from "../lib/motion";

const bandLabels: Record<string, string> = {
  ready: "آماده",
  monitor: "نیازمند پایش",
  fatigued: "خسته",
  insufficient: "داده کافی نیست",
};

const recommendationLabels: Record<string, string> = {
  increase: "افزایش تدریجی",
  keep: "حفظ وضعیت",
  deload: "کاهش حجم",
  insufficient: "بدون توصیه",
};

function Field({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="surface-inset px-4 py-3">
      <dt className="text-xs text-ink-dim">{label}</dt>
      <dd className="mt-1 text-sm font-semibold">{value}</dd>
    </div>
  );
}

function newestApproved(programs: MemberProgram[]): MemberProgram | null {
  const approved = programs.filter((program) => program.status === "approved");
  if (approved.length === 0) return null;
  return approved.reduce((best, current) =>
    current.id > best.id ? current : best,
  );
}

function ReadinessBlock({ report }: { report: ReadinessReport }) {
  const readiness = report.readiness;
  if (!readiness) {
    return (
      <div className="surface-inset px-4 py-3">
        <p className="text-sm font-semibold">آمادگی: سنجیده نشد</p>
        <p role="status" className="mt-1 text-sm text-ink-dim">
          {report.reason}
        </p>
      </div>
    );
  }

  return (
    <div className="surface-inset px-4 py-3">
      <p className="text-sm font-semibold">
        آمادگی:{" "}
        {readiness.score === null ? "امتیاز محاسبه نشد" : fa(readiness.score)}
        {" · "}
        {bandLabels[readiness.band] ?? readiness.band}
      </p>
      <p className="mt-1 text-sm text-ink-dim">
        توصیهٔ سرور:{" "}
        {recommendationLabels[readiness.recommendation] ??
          readiness.recommendation}
        {readiness.actionable ? " (کاهش حجم پیشنهاد شده)" : ""}
      </p>
      {readiness.missing_signals.length > 0 ? (
        <p className="mt-1 text-xs text-ink-dim">
          سیگنال‌های غایب: {readiness.missing_signals.join("، ")}
        </p>
      ) : null}
      {report.data_counts ? (
        <p className="mt-1 text-xs text-ink-dim">
          بازخوردهای ثبت‌شده در سرور: {fa(report.data_counts.feedback_rows)} (۷
          روز اخیر: {fa(report.data_counts.sets_last_7_days)})
        </p>
      ) : null}
      <p className="mt-1 text-xs text-ink-dim">
        نسخهٔ قاعده: {readiness.rule_version}
      </p>
    </div>
  );
}

function isNetworkFailure(error: string | null, needsSession: boolean): boolean {
  // `api.ts` خطای شبکه را ApiError با status=0 و همین آغاز رشته می‌سازد؛ ۴۰۳/۴۰۴
  // عمداً این‌جا نیستند تا خطای دسترسی هرگز با کش آفلاین دور زده نشود.
  return Boolean(error && !needsSession && error.startsWith("اتصال به سرور برقرار نشد"));
}

function MemberTodayProgramInner() {
  const m = useMotionPreset();
  const profile = useApi((signal) => fetchMe(undefined, signal), []);
  const memberId = profile.data?.id ?? null;
  const programs = useApi(
    (signal) =>
      memberId === null
        ? Promise.resolve([])
        : fetchMemberPrograms(memberId, undefined, signal),
    [memberId],
  );
  const readiness = useApi(
    (signal) =>
      memberId === null
        ? Promise.resolve(null)
        : fetchReadiness(memberId, undefined, signal),
    [memberId],
  );

  const [offline, setOffline] = useState<OfflineMemberProgram | null>(null);
  const [offlineNote, setOfflineNote] = useState<string | null>(null);

  // MEM-16: ذخیرهٔ رمزشده فقط وقتی کش باز است؛ هر عضو پارتیشن خودش را دارد.
  useEffect(() => {
    if (!profile.data || programs.loading || programs.error) return;
    if (!Array.isArray(programs.data)) return;
    if (!isOfflineCacheUnlocked()) return;
    const patch: OfflineMemberProgram = {
      profile: profile.data,
      programs: programs.data,
    };
    if (readiness.data) patch.readiness = readiness.data;
    void saveMemberProgram(profile.data.id, patch).catch(() => {});
  }, [profile.data, programs.data, programs.loading, programs.error, readiness.data]);

  const profileNetworkFailure = isNetworkFailure(profile.error, profile.needsSession);
  const programsNetworkFailure = isNetworkFailure(programs.error, programs.needsSession);

  // MEM-16: در قطع شبکه، فقط پارتیشن همین عضو (اگر پروفایل آمده) یا آخرین عضو فعال
  // همین دستگاه خوانده می‌شود؛ کش قفل ⇒ دادهٔ حدسی نشان نمی‌دهیم.
  useEffect(() => {
    if (!profileNetworkFailure && !programsNetworkFailure) {
      setOffline(null);
      setOfflineNote(null);
      return;
    }
    let alive = true;
    if (!isOfflineCacheUnlocked()) {
      setOffline(null);
      setOfflineNote(
        "اتصال به سرور برقرار نشد و کش آفلاین قفل است؛ رمز کش را در «تنظیمات» وارد کنید.",
      );
      return;
    }
    const load = memberId !== null ? loadMemberProgram(memberId) : loadActiveMemberProgram();
    void load
      .then((cached) => {
        if (!alive) return;
        if (cached) {
          setOffline(cached);
          setOfflineNote(
            "اتصال به سرور برقرار نشد؛ این برنامه از کش رمز آفلاین همین دستگاه خوانده شد.",
          );
        } else {
          setOffline(null);
          setOfflineNote("اتصال به سرور برقرار نشد و کش آفلاین برنامه‌ای برای این عضو ندارد.");
        }
      })
      .catch(() => {
        if (!alive) return;
        setOffline(null);
        setOfflineNote("اتصال به سرور برقرار نشد و خواندن کش آفلاین ناموفق بود.");
      });
    return () => {
      alive = false;
    };
  }, [profileNetworkFailure, programsNetworkFailure, memberId]);

  const offlineActive = offline !== null && (profileNetworkFailure || programsNetworkFailure);
  const shownPrograms = offlineActive ? (offline.programs ?? null) : programs.data;
  const shownReadiness = offlineActive ? (offline.readiness ?? null) : readiness.data;
  const offlineBanner = offlineNote ? (
    <p role="status" className="surface-card border border-accent/30 p-4 text-sm text-accent">
      {offlineNote}
    </p>
  ) : null;

  if (profile.loading && !offlineActive) {
    return (
      <p role="status" className="text-sm text-ink-dim">
        در حال دریافت برنامهٔ عضو از سرور…
      </p>
    );
  }

  if (profile.error && !offlineActive) {
    return (
      <>
        <p role="alert" className="text-sm text-danger">
          {profile.needsSession
            ? "نشست معتبر نیست؛ دوباره با کد یک‌بارمصرف وارد شوید."
            : "برنامهٔ عضو قابل دریافت نیست. اتصال را بررسی کنید و دوباره تلاش کنید."}
        </p>
        {offlineBanner}
      </>
    );
  }

  if (programs.loading && !offlineActive) {
    return (
      <p role="status" className="text-sm text-ink-dim">
        در حال دریافت برنامه‌های تأییدشده…
      </p>
    );
  }

  if (programs.error && !offlineActive) {
    return (
      <>
        <p role="alert" className="text-sm text-danger">
          {programs.needsSession
            ? "نشست معتبر نیست؛ دوباره با کد یک‌بارمصرف وارد شوید."
            : "فهرست برنامه‌ها از سرور دریافت نشد؛ هیچ برنامه‌ای نمایش داده نمی‌شود."}
        </p>
        {offlineBanner}
      </>
    );
  }

  if (!offlineActive && programs.data !== null && !Array.isArray(programs.data)) {
    // پاسخ سرور با قرارداد فهرست برنامه نمی‌خواند؛ نمایش «فهرست خالی» در این حالت
    // همان دروغِ «برنامه‌ای ندارید» است، پس fail-closed با پیام صریح.
    return (
      <p role="alert" className="text-sm text-danger">
        پاسخ سرور با قرارداد فهرست برنامه نمی‌خواند؛ هیچ برنامه‌ای نمایش داده
        نمی‌شود.
      </p>
    );
  }

  const all = Array.isArray(shownPrograms) ? shownPrograms : [];
  const program = newestApproved(all);
  const pendingCount = all.filter(
    (entry) => entry.status !== "approved",
  ).length;

  if (!program) {
    return (
      <motion.section
        initial={m.fade.initial}
        animate={m.fade.animate}
        transition={m.fade.transition}
        aria-labelledby="member-today-title"
        className="space-y-3"
      >
        <h3 id="member-today-title" className="text-base font-semibold">
          برنامهٔ تأییدشده
        </h3>
        {offlineBanner}
        <motion.p
          initial={m.fade.initial}
          animate={m.fade.animate}
          transition={m.fade.transition}
          className="text-sm leading-7 text-ink-dim"
          role="status"
        >
          هیچ برنامهٔ تأییدشده‌ای برای شما از سرور دریافت نشد. برنامهٔ تمرین،
          آمادگی، کالری یا عدد دیگری نمایش داده نمی‌شود تا مربی برنامه را تأیید
          کند.
        </motion.p>
        {pendingCount > 0 ? (
          <motion.div
            initial={m.slide.initial}
            animate={m.slide.animate}
            transition={m.tier("T2")}
            className="surface-inset px-4 py-3"
          >
            <p className="text-sm font-semibold">
              برنامه‌های در انتظار تأیید: {fa(pendingCount)}
            </p>
            <p className="mt-1 text-xs text-ink-dim">
              وضعیت‌های draft/rejected برنامهٔ اجرایی نیستند
            </p>
          </motion.div>
        ) : null}
      </motion.section>
    );
  }

  // MEM-06: تصمیم اجرا فقط از پرچم ایمنی سرور می‌آید، نه از وضعیت گردش‌کار برنامه.
  const safetyFlags = parseSafety(program.safety_flags);
  const executable = isExecutable(safetyFlags);

  return (
    <motion.section
      initial={m.rise.initial}
      animate={m.rise.animate}
      transition={m.rise.transition}
      aria-labelledby="member-today-title"
      className="space-y-3"
    >
      <div>
        <h3 id="member-today-title" className="text-base font-semibold">
          برنامهٔ تأییدشدهٔ شما
        </h3>
        <motion.p
          initial={m.fade.initial}
          animate={m.fade.animate}
          transition={m.fade.transition}
          className="mt-1 text-xs text-ink-dim"
        >
          تاریخ شروع برنامه در API ثبت نمی‌شود؛ پس «امروز» از روی شمارهٔ هفته/روز
          حدس زده نمی‌شود.
        </motion.p>
      </div>

      {offlineBanner}

      <motion.dl
        initial={m.fade.initial}
        animate={m.fade.animate}
        transition={m.fade.transition}
        className="grid gap-3 sm:grid-cols-2"
      >
        <Field
          label="نسخهٔ موتور برنامه"
          value={program.engine_version}
        />
        <Field
          label="تاریخ تأیید مربی"
          value={
            program.approved_at
              ? formatMemberDateTime(program.approved_at)
              : "تأیید نشده (تاریخ ثبت نشده)"
          }
        />
        <Field
          label="هدف برنامه"
          value={program.goal}
        />
        <Field
          label="وضعیت گردش‌کار"
          value={program.status}
        />
      </motion.dl>

      <ProgramSafetyPanel flags={safetyFlags} />

      {shownReadiness ? <ReadinessBlock report={shownReadiness} /> : null}

      {executable ? null : (
        <motion.div
          initial={m.fade.initial}
          animate={m.fade.animate}
          transition={m.fade.transition}
          className="rounded-xl border border-danger/30 bg-danger/5 px-4 py-3"
        >
          <motion.button
            type="button"
            disabled
            whileHover={m.hover.whileHover}
            aria-describedby="member-start-blocked-reason"
            className="rounded-xl bg-surface px-4 py-2 text-sm font-semibold text-ink-dim"
          >
            شروع تمرین
          </motion.button>
          <p
            id="member-start-blocked-reason"
            className="mt-2 text-xs leading-6 text-ink-dim"
          >
            دلیل غیرفعال بودن دکمه: {executionBlockReason(safetyFlags)}
          </p>
        </motion.div>
      )}

      {executable ? (
        <Suspense fallback={<p role="status" className="text-sm text-ink-dim">در حال آماده‌سازی فرم بازخورد…</p>}>
          <SetFeedbackForm
            memberId={memberId ?? program.member_id}
            program={program}
            onRecorded={() => readiness.reload()}
          />
        </Suspense>
      ) : null}
      {!offlineActive && readiness.error ? (
        <p role="alert" className="text-sm text-danger">
          آمادگی از سرور دریافت نشد؛ امتیازی نمایش داده نمی‌شود.
        </p>
      ) : null}

      {executable ? (
        <motion.div
          initial={m.fade.initial}
          animate={m.fade.animate}
          transition={m.fade.transition}
          className="space-y-3"
        >
          {program.weeks.length === 0 ? (
            <p role="status" className="text-sm text-ink-dim">
              سرور برای این برنامه هیچ هفته‌ای برنگرداند.
            </p>
          ) : (
            program.weeks.map((week, weekIndex) => (
              <motion.article
                key={week.id}
                initial={m.slide.initial}
                animate={m.slide.animate}
                transition={{ ...m.tier("T2"), delay: m.stagger(weekIndex) }}
                className="surface-inset px-4 py-3"
              >
                <h4 className="text-sm font-semibold">
                  هفتهٔ {fa(week.week_number)} — {week.focus}
                </h4>
                {week.exercises.length === 0 ? (
                  <p className="mt-1 text-xs text-ink-dim">
                    سرور برای این هفته حرکتی برنگرداند.
                  </p>
                ) : (
                  <ul className="mt-2 space-y-1 text-xs text-ink-dim">
                    {week.exercises.map((exercise) => (
                      <li key={exercise.id}>
                        روز {fa(exercise.day)} · حرکت #
                        {fa(exercise.exercise_id)} · {fa(exercise.sets)} ست ×{" "}
                        {exercise.reps} تکرار · {fa(exercise.load_pct)}٪ بار ·
                        استراحت {fa(exercise.rest_seconds)} ثانیه
                      </li>
                    ))}
                  </ul>
                )}
              </motion.article>
            ))
          )}
        </motion.div>
      ) : (
        <motion.p
          initial={m.fade.initial}
          animate={m.fade.animate}
          transition={m.fade.transition}
          className="text-xs leading-6 text-ink-dim"
        >
          فهرست حرکات این برنامه نمایش داده نمی‌شود، چون برنامه در وضعیت اجرایی
          نیست؛ دلیلش در کادر ایمنی بالا نوشته شده است. این پنهان‌سازی برای
          جلوگیری از اجرای برنامهٔ ناسازگار است، نه ثبت آن به‌عنوان «بررسی‌شده».
        </motion.p>
      )}
    </motion.section>
  );
}

/** MemberTodayProgram با LazyMotion(domAnimation) در همان چانکِ تنبل؛ کد layout/drag در باندل نمی‌آید. */
export function MemberTodayProgram() {
  return (
    <MotionProvider>
      <MemberTodayProgramInner />
    </MotionProvider>
  );
}
