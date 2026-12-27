import { UserOutlined } from "../components/icons";
import { useEffect, useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { useMotionPreset } from "../lib/motion";
import { MemberTable } from "../components/MemberTable";
import { DuplicateMembersPanel } from "../components/DuplicateMembersPanel";
import { Input, InputNumber, Select } from "../lib/antdShim";
import {
  fetchAssessmentHistory,
  fetchAssessmentMatrix,
  fetchMemberDetail,
  fetchMembersSummary,
  generateProgram,
  updateMember,
} from "../lib/api";
import { now, toDate } from "../lib/clock";
import { fa, useApi } from "../lib/useApi";
import { useAppStore } from "../stores/appStore";
import { StateView } from "../components/StateView";
import { parseRole } from "../lib/roleNav";
import { navigateToPage } from "../lib/navigation";
import { errorMessage } from "../lib/errors";

/**
 * اعضا + پنل پرونده (الگوی مرجع بازطراحی ۲۰۲۶-۱۲-۲۵).
 *
 * ساختار: یک فهرست جدولی (MemberTable) و یک پروندهٔ چسبان کنار آن. بخش‌های
 * پرونده با خط جدا می‌شوند، نه با کارت تودرتو. شعاع‌ها از توکن ۱٫۳٫۰
 * (۴/۶/۸) می‌آیند و تنها امضای بصری صفحه عدد درشت «روز باقی‌مانده» در
 * سربرگ پرونده است.
 */
const genderTabs = [
  { key: "all" as const, label: "همه" },
  { key: "male" as const, label: "آقایان" },
  { key: "female" as const, label: "بانوان" },
];

export function Members() {
  const motionPreset = useMotionPreset();
  const role = parseRole();
  const canEditMember = role === null || role !== "reception";
  const { selectedMemberId, selectMember, genderFilter, setGenderFilter } = useAppStore();
  const [busy, setBusy] = useState(false);
  const [genMsg, setGenMsg] = useState<string | null>(null);
  const [genError, setGenError] = useState<string | null>(null);

  async function buildProgram() {
    if (!member) return;
    setBusy(true);
    setGenError(null);
    setGenMsg(null);
    try {
      const p = await generateProgram(member.member_id, { goal: "hypertrophy" });
      setGenMsg(
        `برنامهٔ #${p.id} به‌صورت draft ساخته شد (موتور ${p.engine_version}) — برای تأیید به صفحهٔ برنامه‌ها بروید.`,
      );
    } catch (e) {
      setGenError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  // صفحه‌بندیِ واقعی نیاز به `offset` دارد و `members-summary` آن را ندارد
  // (GAP: STAFF-02) — پس فقط سقف صفحه از سرور انتخاب می‌شود، نه شمارهٔ صفحه.
  const [limit, setLimit] = useState<number>(200);
  // داده از API می‌آید (MemberTable خودش می‌خواند)؛ اینجا فقط برای پنل جزئیات
  const { data, reload: reloadSummary } = useApi(
    (s) => fetchMembersSummary(undefined, s, undefined, limit),
    [limit],
  );
  const member = data?.items.find((m) => m.member_id === selectedMemberId) ?? null;

  // پروندهٔ عضو از سرور (`GET /members/{id}`) — منبع فرم ویرایش، نه ردیف فهرست.
  const detail = useApi(
    (s) => (member ? fetchMemberDetail(member.member_id, undefined, s) : Promise.resolve(null)),
    [member?.member_id],
  );
  const [draft, setDraft] = useState<{ goal: string; height: string; constraints: string }>({
    goal: "",
    height: "",
    constraints: "",
  });
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  // اگر کاربر وسط تایپ است، رسیدن پاسخ detail نباید ویرایشش را پاک کند.
  const [dirty, setDirty] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [readbackNote, setReadbackNote] = useState<string | null>(null);

  // فرم با دادهٔ سرور پر می‌شود (هر بار که پرونده تازه برسد).
  const detailStamp = detail.data ? `${detail.data.id}:${detail.data.goal}:${detail.data.height_cm}:${detail.data.constraints}` : "";
  useEffect(() => {
    if (!detail.data || dirty) return;
    setDraft({
      goal: detail.data.goal ?? "",
      height: detail.data.height_cm == null ? "" : String(detail.data.height_cm),
      constraints: detail.data.constraints ?? "",
    });
    // پیام «ذخیره شد» پاک نمی‌شود: آن پیام شاهدِ بازخوانی از سرور است و فقط
    // با ویرایش بعدی کاربر (onChange) کنار می‌رود.
    setSaveState((prev) => (prev === "saved" ? prev : "idle"));
    // عمدی: فقط وقتی *محتوای* پرونده عوض شود فرم بازنویسی می‌شود، نه با هر
    // تغییر هویت شیء — وگرنه تایپ کاربر وسط ویرایش پاک می‌شد.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [detailStamp]);

  async function saveProfile() {
    if (!member) return;
    setSaveState("saving");
    setSaveError(null);
    setReadbackNote(null);
    const patch: { goal?: string; height_cm?: number; constraints?: string } = { goal: draft.goal.trim() };
    if (draft.height.trim()) patch.height_cm = Number(draft.height.trim());
    patch.constraints = draft.constraints;
    try {
      await updateMember(member.member_id, patch);
      // ادعای ذخیره پیش از بازخوانی ساخته نمی‌شود؛ مقدار نمایش‌داده‌شده از سرور است.
      const fresh = await fetchMemberDetail(member.member_id);
      const matches = fresh.goal === (patch.goal ?? "") && (patch.height_cm === undefined || fresh.height_cm === patch.height_cm);
      setReadbackNote(matches ? "از سرور بازخوانی شد" : "سرور مقدار دیگری برگرداند");
      setSaveState(matches ? "saved" : "error");
      setDirty(false);
      if (!matches) setSaveError("پاسخ سرور با مقدار ارسالی نمی‌خواند");
      detail.reload();
      reloadSummary();
    } catch (e) {
      setSaveState("error");
      setSaveError(errorMessage(e));
    }
  }

  const history = useApi(
    (s) => (member ? fetchAssessmentHistory(member.member_id, undefined, s) : Promise.resolve([])),
    [member?.member_id],
  );
  const latestAssessment = history.data?.[0] ?? null;
  const matrixState = useApi(
    (s) =>
      latestAssessment
        ? fetchAssessmentMatrix(latestAssessment.assessment_id, undefined, s)
        : Promise.resolve(null),
    [latestAssessment?.assessment_id],
  );
  const matrix = matrixState.data;
  // کهنگیِ دادهٔ فهرست: `generated_at` از سرور می‌آید؛ بیش از ۵ دقیقه ⇒ stale.
  const summaryAgeMinutes = data ? (now().getTime() - toDate(data.generated_at).getTime()) / 60_000 : 0;
  const summaryStale = Boolean(data) && summaryAgeMinutes > 5;
  const historyLoading = history.loading || matrixState.loading;
  const matrixError = matrixState.error ?? "ماتریس ارزیابی دریافت نشد";

  return (
    <div className="space-y-6">
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-3 xl:items-start">
      <div className="min-w-0 xl:col-span-2">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="تفکیک جنسیت"
            className="inline-flex items-center gap-0.5 rounded-lg border border-stroke-subtle bg-surface-raised p-0.5"
          >
            {genderTabs.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setGenderFilter(t.key)}
                aria-pressed={genderFilter === t.key}
                className={`focus-ring rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  genderFilter === t.key
                    ? "bg-primary text-bg"
                    : "text-ink-dim hover:bg-ink/[0.04] hover:text-ink"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-xs text-ink-dim">
            نمایش
            <Select
              size="small"
              value={limit}
              onChange={(value: number) => setLimit(value)}
              options={[
                { value: 50, label: "۵۰" },
                { value: 100, label: "۱۰۰" },
                { value: 200, label: "۲۰۰" },
              ]}
              data-testid="members-limit"
            />
          </label>
        </div>
        {summaryStale && (
          <p
            role="status"
            data-testid="members-stale"
            className="mb-3 rounded-md border border-accent/30 bg-accent/10 px-3 py-2 text-xs text-accent"
          >
            این فهرست تازه نیست — {fa(Math.floor(summaryAgeMinutes))} دقیقه پیش از سرور.
          </p>
        )}
                <MemberTable onSelect={(id) => selectMember(id)} />
      </div>

      <AnimatePresence mode="wait">
        {member ? (
          <motion.aside
            key={member.member_id}
            aria-label="پروندهٔ عضو"
            {...motionPreset.slide}
            exit={
              motionPreset.reduced
                ? { opacity: 0, transition: motionPreset.fade.transition }
                : { opacity: 0, x: -20 }
            }
            transition={
              motionPreset.reduced
                ? motionPreset.fade.transition
                : { type: "spring", stiffness: 260, damping: 24 }
            }
            className="overflow-hidden rounded-lg border border-stroke-subtle bg-surface-raised shadow-raised xl:sticky xl:top-4"
          >
            <header className="flex items-start gap-3 px-5 pb-4 pt-5">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-base font-bold text-primary-light"
              >
                {(member.full_name || "?").slice(0, 1)}
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-lg font-bold leading-tight">
                  {member.full_name || "بدون نام"}
                </h2>
                <p className="mt-1 truncate text-xs text-ink-dim">
                  <span className="tabular-nums">{member.phone || "—"}</span> ·{" "}
                  {member.gender === "female" ? "بانو" : "آقا"}
                </p>
              </div>
            </header>

            <dl className="grid grid-cols-2 gap-4 border-t border-stroke-subtle px-5 py-4">
              <div>
                <dt className="text-xs text-ink-dim">روز باقی‌مانده</dt>
                <dd className="mt-1 text-2xl font-bold leading-none tabular-nums text-primary-light">
                  {member.days_left == null ? "—" : fa(member.days_left)}
                </dd>
              </div>
              <div className="min-w-0">
                <dt className="text-xs text-ink-dim">هدف و پلن</dt>
                <dd className="mt-1.5 truncate text-sm font-semibold">{member.goal}</dd>
                <dd className="truncate text-xs text-ink-dim">{member.plan_name ?? "—"}</dd>
              </div>
            </dl>

            <section aria-label="ارزیابی ۱۴ محور" className="border-t border-stroke-subtle px-5 py-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold">ارزیابی ۱۴ محور</h3>
                {matrix && (
                  <span className="text-xs text-ink-dim">
                    {matrix.status} · {matrix.rule_versions?.score}
                  </span>
                )}
              </div>
              <StateView
                loading={historyLoading}
                empty={!historyLoading && !latestAssessment}
                emptyMessage="این عضو هیچ ارزیابی ثبت‌شده‌ای ندارد — نمره‌ای نمایش داده نمی‌شود."
                error={!historyLoading && !!latestAssessment && !matrix ? matrixError : null}
                className="mt-3"
              >
                {matrix && (
                  <div className="space-y-2">
                    {matrix.axes.map((axis) => (
                      <div key={axis.axis} className="flex items-center gap-2.5">
                        <span className="w-24 shrink-0 truncate text-xs text-ink-dim">{axis.name_fa}</span>
                        <div className="h-1 flex-1 overflow-hidden rounded-full bg-surface-overlay">
                          {axis.score == null ? (
                            <div className="h-full w-full bg-[repeating-linear-gradient(45deg,rgba(137,148,154,0.25)_0_4px,transparent_4px_8px)]" />
                          ) : (
                            <div
                              className="h-full rounded-full bg-primary"
                              style={{ width: `${axis.score}%` }}
                            />
                          )}
                        </div>
                        <span className="w-10 text-left text-xs tabular-nums text-ink-dim">
                          {axis.score == null ? "نامعلوم" : fa(axis.score)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </StateView>
            </section>

            <section aria-label="ویرایش پروفایل" className="border-t border-stroke-subtle px-5 py-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold">ویرایش پروفایل</h3>
                <span className="text-xs text-ink-dim">
                  {detail.loading ? "در حال خواندن از سرور…" : detail.error ? `خطا: ${detail.error}` : "مقادیر از سرور"}
                </span>
              </div>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <label className="text-xs text-ink-dim">
                  هدف
                  <Input
                    data-testid="member-goal"
                    className="mt-1"
                    value={draft.goal}
                    onChange={(e) => {
                      setDirty(true);
                      setReadbackNote(null);
                      setSaveError(null);
                      setDraft({ ...draft, goal: e.target.value });
                    }}
                  />
                </label>
                <label className="text-xs text-ink-dim">
                  قد (سانتی‌متر)
                  <InputNumber
                    data-testid="member-height"
                    className="mt-1 w-full"
                    min={100}
                    max={250}
                    value={draft.height === "" ? null : Number(draft.height)}
                    onChange={(value) => {
                      setDirty(true);
                      setReadbackNote(null);
                      setSaveError(null);
                      setDraft({ ...draft, height: value == null ? "" : String(value) });
                    }}
                  />
                </label>
                <label className="text-xs text-ink-dim">
                  محدودیت‌ها (JSON سرور)
                  <Input
                    data-testid="member-constraints"
                    className="mt-1"
                    value={draft.constraints}
                    onChange={(e) => {
                      setDirty(true);
                      setReadbackNote(null);
                      setSaveError(null);
                      setDraft({ ...draft, constraints: e.target.value });
                    }}
                  />
                </label>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                {canEditMember && (
                  <button
                    type="button"
                    onClick={() => void saveProfile()}
                    disabled={saveState === "saving" || !detail.data}
                    className="btn-ghost rounded-lg px-3 py-1.5 text-xs disabled:opacity-50"
                  >
                    {saveState === "saving" ? "در حال ذخیره…" : "ذخیره و بازخوانی از سرور"}
                  </button>
                )}
                {readbackNote && (
                  <span
                    data-testid="member-save-note"
                    className={`text-xs ${saveState === "saved" ? "text-success-soft" : "text-accent"}`}
                  >
                    {readbackNote}
                  </span>
                )}
                {saveError && (
                  <span role="alert" className="text-xs text-danger">
                    {saveError}
                  </span>
                )}
              </div>
            </section>

            <footer className="space-y-2 border-t border-stroke-subtle px-5 py-4">
              <div className="flex flex-wrap gap-2">
                {canEditMember && (
                  <button
                    type="button"
                    onClick={() => void buildProgram()}
                    disabled={busy || !member}
                    className="btn-primary flex-1 rounded-lg disabled:opacity-50"
                  >
                    {busy ? "در حال ساخت…" : "ساخت برنامه از موتور قواعد"}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => navigateToPage("programs")}
                  className="btn-ghost flex-1 rounded-lg"
                >
                  دیدن برنامه‌ها
                </button>
              </div>
              {genMsg && (
                <p className="rounded-md bg-success-deep/10 px-3 py-2 text-xs text-success-soft">
                  {genMsg}
                </p>
              )}
              {genError && (
                <p className="rounded-md bg-danger/10 px-3 py-2 text-xs text-danger" role="alert">
                  {genError}
                </p>
              )}
            </footer>
          </motion.aside>
        ) : (
          <motion.aside
            key="empty"
            {...motionPreset.fade}
            exit={{ opacity: 0, transition: motionPreset.fade.transition }}
            aria-label="پروندهٔ عضو"
            className="flex items-start gap-3 rounded-lg border border-dashed border-stroke-subtle bg-surface-raised px-5 py-6"
          >
            <UserOutlined aria-hidden className="mt-0.5 text-lg text-ink-dim" />
            <div>
              <p className="text-sm font-semibold">پرونده‌ای باز نیست</p>
              <p className="mt-1 text-xs text-ink-dim">یک عضو را از فهرست انتخاب کنید.</p>
            </div>
          </motion.aside>
        )}
        </AnimatePresence>
      </div>
      {/* F10-09 — تشخیص و ادغام عضو تکراری؛ ادغام سمت سرور نقش‌محور است. */}
      <DuplicateMembersPanel
        canMerge={role === null || role === "manager" || role === "admin" || role === "super_admin"}
      />
    </div>
  );
}
