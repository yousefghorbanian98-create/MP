/**
 * مرکز کنترل سوپر ادمین — F10-08 / F5.
 *
 * پیش از این این صفحه فقط یک stub «به‌زودی» بود. هر بخش از داده‌ای که نشان
 * می‌دهد از سرور می‌آید و پس از هر نوشتن دوباره از سرور خوانده می‌شود:
 *   • نمای کلی: `GET /health` + `GET /admin/profile` (پروفایل استقرار).
 *   • پرچم‌ها: `GET/PUT /admin/flags` — بدون خوش‌بینی محلی.
 *   • نقش‌ها و مجوزها: همان `RoleManager` و `AdminPermissions` (فقط مالک).
 *   • لاگ ممیزی: `GET /admin/audit?action=` با فیلتر اقدام.
 *   • نگهداری داده: `GET /admin/retention` پیش‌نمایش + `POST /admin/retention/run`
 *     فقط پس از تأیید دومرحله‌ای.
 *
 * برای نقش غیرمالک هیچ درخواستی فرستاده نمی‌شود (گیت `control` فقط super_admin)؛
 * مرز نهایی همچنان RBAC سرور است.
 */
import { useCallback, useEffect, useState } from "react";
import { m as motion } from "framer-motion";
import { Alert, Button, Empty, Popconfirm, Segmented, Select, Spin, Table } from "../lib/antdShim";
import { Badge } from "../components/ui/Badge";
import { useMotionPreset } from "../lib/motion";
import { StateView } from "../components/StateView";
import { AdminPermissions } from "../components/AdminPermissions";
import { RoleManager } from "../components/RoleManager";
import { AuthError, fetchFlags, fetchHealth, putFlag, type FeatureFlagRow } from "../lib/api";
import {
  fetchAdminProfile,
  fetchAudit,
  fetchRetentionPreview,
  runRetention,
  type AdminProfile,
  type AuditRow,
  type RetentionPreview,
  type RetentionRunResult,
} from "../lib/adminApi";
import { parseRole } from "../lib/roleNav";
import { errorMessage } from "../lib/errors";

type Tab = "overview" | "flags" | "roles" | "audit" | "retention";

const TABS: { value: Tab; label: string }[] = [
  { value: "overview", label: "نمای کلی" },
  { value: "flags", label: "پرچم‌های قابلیت" },
  { value: "roles", label: "نقش‌ها و مجوزها" },
  { value: "audit", label: "لاگ ممیزی" },
  { value: "retention", label: "نگهداری داده" },
];

const AUDIT_ACTIONS = [
  { value: "", label: "همهٔ اقدام‌ها" },
  { value: "role_grant", label: "تغییر نقش" },
  { value: "feature_flag_updated", label: "تغییر پرچم" },
  { value: "permission_grant", label: "اعطای مجوز" },
  { value: "permission_revoke", label: "سلب مجوز" },
  { value: "retention_run", label: "اجرای نگهداری داده" },
];

const FLAG_LABELS: Record<string, { label: string; desc: string }> = {
  face_gate: { label: "گیت تشخیص چهره", desc: "ورود با چهره در کیوسک" },
  llm_explanations: { label: "توضیحات هوش مصنوعی", desc: "متن توضیحی (فقط متن — قانون G8)" },
  new_dashboard: { label: "داشبورد جدید", desc: "تجربهٔ آزمایشی داشبورد KPI" },
  sms_provider: { label: "ارسال پیامک", desc: "provider پیامک (OTP و یادآوری)" },
};

function shortTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  return iso.slice(0, 16).replace("T", " ");
}

function sumValues(record: Record<string, number> | undefined): number {
  return Object.values(record ?? {}).reduce((sum, value) => sum + value, 0);
}

export function ControlCenter() {
  const motionPreset = useMotionPreset();
  const role = parseRole();
  const isOwner = role === "super_admin";
  const [tab, setTab] = useState<Tab>("overview");

  // نمای کلی
  const [health, setHealth] = useState<{ status: string; service: string; version: string } | null>(null);
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [overviewLoading, setOverviewLoading] = useState(false);
  const [overviewError, setOverviewError] = useState<string | null>(null);

  // پرچم‌ها
  const [flags, setFlags] = useState<FeatureFlagRow[]>([]);
  const [flagsLoading, setFlagsLoading] = useState(false);
  const [flagsError, setFlagsError] = useState<string | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);

  // لاگ ممیزی
  const [auditAction, setAuditAction] = useState("");
  const [audit, setAudit] = useState<AuditRow[]>([]);
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditError, setAuditError] = useState<string | null>(null);

  // نگهداری داده
  const [preview, setPreview] = useState<RetentionPreview | null>(null);
  const [retentionLoading, setRetentionLoading] = useState(false);
  const [retentionError, setRetentionError] = useState<string | null>(null);
  const [retentionBusy, setRetentionBusy] = useState(false);
  const [runResult, setRunResult] = useState<RetentionRunResult | null>(null);

  const loadOverview = useCallback(() => {
    setOverviewLoading(true);
    setOverviewError(null);
    return Promise.allSettled([fetchHealth(), fetchAdminProfile()]).then(([h, p]) => {
      if (h.status === "fulfilled") setHealth(h.value);
      if (p.status === "fulfilled") setProfile(p.value);
      const problems = [h, p]
        .filter((result): result is PromiseRejectedResult => result.status === "rejected")
        .map((result) => errorMessage(result.reason, "خطا در خواندن از سرور"));
      setOverviewError(problems.length ? problems.join(" · ") : null);
      setOverviewLoading(false);
    });
  }, []);

  const loadFlags = useCallback(() => {
    setFlagsLoading(true);
    setFlagsError(null);
    return fetchFlags()
      .then(setFlags)
      .catch((err: unknown) => {
        if (err instanceof AuthError) setFlagsError(err.message);
        else setFlagsError(errorMessage(err, "خطا در خواندن پرچم‌ها"));
      })
      .finally(() => setFlagsLoading(false));
  }, []);

  const loadAudit = useCallback((action: string) => {
    setAuditLoading(true);
    setAuditError(null);
    return fetchAudit(action || null)
      .then(setAudit)
      .catch((err: unknown) => setAuditError(errorMessage(err, "خطا در خواندن لاگ ممیزی")))
      .finally(() => setAuditLoading(false));
  }, []);

  const loadRetention = useCallback(() => {
    setRetentionLoading(true);
    setRetentionError(null);
    return fetchRetentionPreview()
      .then(setPreview)
      .catch((err: unknown) => setRetentionError(errorMessage(err, "خطا در خواندن پیش‌نمایش نگهداری")))
      .finally(() => setRetentionLoading(false));
  }, []);

  useEffect(() => {
    if (!isOwner) return;
    if (tab === "overview") void loadOverview();
    else if (tab === "flags") void loadFlags();
    else if (tab === "audit") void loadAudit(auditAction);
    else if (tab === "retention") void loadRetention();
  }, [isOwner, tab, auditAction, loadOverview, loadFlags, loadAudit, loadRetention]);

  async function toggleFlag(row: FeatureFlagRow) {
    setBusyKey(row.key);
    setFlagsError(null);
    // خوش‌بینی نمایشی ممنوع: وضعیت تا پاسخ سرور تغییر نمی‌کند.
    try {
      await putFlag(row.key, !row.enabled, row.description);
      await loadFlags();
    } catch (err) {
      setFlagsError(errorMessage(err, "ثبت پرچم ناموفق بود"));
    } finally {
      setBusyKey(null);
    }
  }

  async function executeRetention() {
    setRetentionBusy(true);
    setRetentionError(null);
    try {
      const result = await runRetention();
      setRunResult(result);
      await loadRetention();
    } catch (err) {
      setRetentionError(errorMessage(err, "اجرای نگهداری داده ناموفق بود"));
    } finally {
      setRetentionBusy(false);
    }
  }

  if (!isOwner) {
    return (
      <main dir="rtl" className="p-5">
        <p className="surface-card max-w-lg p-5 text-sm text-ink-dim" role="alert">
          مرکز کنترل فقط برای سوپر ادمین (مالک سیستم) باز است.
        </p>
      </main>
    );
  }

  const policyRows = Object.entries(preview?.policies ?? {}).map(([key, row]) => ({ key, ...row }));

  return (
    <motion.div {...motionPreset.rise} className="space-y-4">
      <div className="surface-card p-5">
        <h2 className="text-lg font-bold">مرکز کنترل</h2>
        <p className="mt-1 text-sm text-ink-dim">
          فقط برای سوپر ادمین — هر عدد و وضعیت از سرور خوانده می‌شود و پس از هر تغییر دوباره بازخوانی می‌شود.
        </p>
        <Segmented
          className="mt-4"
          ariaLabel="بخش‌های مرکز کنترل"
          value={tab}
          onChange={(value) => setTab(value as Tab)}
          options={TABS.map((item) => ({ value: item.value, label: item.label }))}
        />
      </div>

      {tab === "overview" && (
        <section className="surface-card p-5" aria-label="نمای کلی">
          <h3 className="text-sm font-semibold">وضعیت سرویس و پروفایل استقرار</h3>
          <StateView
            loading={overviewLoading}
            error={overviewError}
            onRetry={() => void loadOverview()}
            className="mt-3"
          >
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl bg-surface/60 p-3 text-xs">
                <p className="text-ink-dim">وضعیت سلامت</p>
                <p className="mt-1 font-mono" data-testid="cc-health-status">
                  {health?.status ?? "—"}
                </p>
              </div>
              <div className="rounded-xl bg-surface/60 p-3 text-xs">
                <p className="text-ink-dim">نسخهٔ سرویس</p>
                <p className="mt-1 font-mono">{health?.version ?? "—"}</p>
              </div>
              <div className="rounded-xl bg-surface/60 p-3 text-xs">
                <p className="text-ink-dim">پروفایل استقرار</p>
                <p className="mt-1 font-mono" data-testid="cc-profile">
                  {profile ? profile.profile : "—"}
                </p>
              </div>
              <div className="rounded-xl bg-surface/60 p-3 text-xs">
                <p className="text-ink-dim">آمادگی پروفایل</p>
                <p className="mt-1">
                  {profile ? (
                    <Badge tone={profile.ready ? "success" : "warning"}>{profile.ready ? "آماده" : "ناقص"}</Badge>
                  ) : (
                    "—"
                  )}
                </p>
              </div>
            </div>
            {profile && (
              <div className="mt-4 space-y-2 text-xs text-ink-dim">
                <p>
                  حالت زنجیره‌ای: {profile.chain_mode ? "فعال" : "خاموش"} · شرط فعال‌شدن:{" "}
                  <span className="font-mono">{profile.chain_activated_when}</span>
                </p>
                {profile.missing.length > 0 && (
                  <p role="alert" className="text-accent">
                    الزام‌های کامل‌نشده: <span className="font-mono">{profile.missing.join(", ")}</span>
                  </p>
                )}
                {profile.missing.length === 0 && profile.deferred.length > 0 && (
                  <p>
                    معوق تا رشد باشگاه: <span className="font-mono">{profile.deferred.join(", ")}</span>
                  </p>
                )}
              </div>
            )}
          </StateView>
        </section>
      )}

      {tab === "flags" && (
        <section className="surface-card divide-y divide-primary/10" aria-label="پرچم‌های قابلیت">
          <header className="flex items-center justify-between p-5">
            <div>
              <h3 className="text-sm font-semibold">پرچم‌های قابلیت</h3>
              <p className="mt-0.5 text-xs text-ink-dim">خواندن از سرور؛ هر تغییر پس از ثبت بازخوانی می‌شود.</p>
            </div>
            <Button size="small" onClick={() => void loadFlags()} disabled={flagsLoading}>
              بازخوانی
            </Button>
          </header>
          {flagsError && (
            <div className="p-5">
              <Alert type="error" showIcon message={flagsError} role="alert" />
            </div>
          )}
          <div className="p-5">
            <StateView
              loading={flagsLoading}
              empty={!flagsLoading && !flagsError && flags.length === 0}
              emptyMessage="هنوز هیچ پرچمی روی سرور تعریف نشده — دادهٔ نمایشی ساخته نمی‌شود."
            >
              {flags.map((flag) => {
                const meta = FLAG_LABELS[flag.key] ?? { label: flag.key, desc: flag.description };
                const busy = busyKey === flag.key;
                return (
                  <div key={flag.key} className="flex items-center justify-between gap-3 border-b border-primary/10 py-3 last:border-b-0">
                    <div>
                      <p className="text-sm font-semibold">
                        {meta.label}
                        <span className="mr-2 font-mono text-xs text-ink-dim">{flag.key}</span>
                      </p>
                      <p className="text-xs text-ink-dim">{flag.description || meta.desc || "بدون توضیح"}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void toggleFlag(flag)}
                      disabled={busy}
                      aria-pressed={flag.enabled}
                      aria-label={`${meta.label}: ${flag.enabled ? "روشن" : "خاموش"}`}
                      className={`focus-ring relative h-7 w-14 shrink-0 rounded-full transition-colors disabled:opacity-50 ${
                        flag.enabled ? "bg-primary/80" : "bg-surface"
                      }`}
                    >
                      <motion.span
                        layout={!motionPreset.reduced}
                        transition={motionPreset.reduced ? { duration: 0 } : motionPreset.tier("T1")}
                        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow ${
                          flag.enabled ? "right-1" : "right-[34px]"
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </StateView>
          </div>
        </section>
      )}

      {tab === "roles" && (
        <div className="space-y-4">
          <RoleManager />
          <AdminPermissions />
        </div>
      )}

      {tab === "audit" && (
        <section className="surface-card p-5" aria-label="لاگ ممیزی">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold">لاگ ممیزی</h3>
              <p className="mt-0.5 text-xs text-ink-dim">فقط خواندن؛ فیلتر اقدام سمت سرور اعمال می‌شود.</p>
            </div>
            <label className="text-xs text-ink-dim">
              اقدام
              <Select
                className="mt-1 w-56"
                value={auditAction}
                onChange={(value) => setAuditAction(String(value))}
                options={AUDIT_ACTIONS}
                data-testid="cc-audit-action"
              />
            </label>
          </div>
          {auditError && (
            <Alert className="mt-3" type="error" showIcon message={auditError} role="alert" />
          )}
          <div className="mt-4">
            {auditLoading ? (
              <div className="flex justify-center py-6">
                <Spin size="small" />
              </div>
            ) : audit.length === 0 ? (
              <Empty description={auditError ? "لاگ ممیزی خوانده نشد" : "رویدادی برای این فیلتر ثبت نشده"} />
            ) : (
              <Table
                size="small"
                rowKey="id"
                pagination={false}
                dataSource={audit}
                columns={[
                  { title: "#", dataIndex: "id", key: "id" },
                  {
                    title: "زمان",
                    key: "created_at",
                    render: (_, row) => shortTime(row.created_at),
                  },
                  { title: "اقدام", dataIndex: "action", key: "action" },
                  {
                    title: "کاربر",
                    key: "actor",
                    render: (_, row) => (row.actor_user_id == null ? "سیستم" : `#${row.actor_user_id}`),
                  },
                  {
                    title: "موجودیت",
                    key: "entity",
                    render: (_, row) => `${row.entity_type}${row.entity_id == null ? "" : ` #${row.entity_id}`}`,
                  },
                  { title: "جزئیات", dataIndex: "detail", key: "detail" },
                ]}
              />
            )}
          </div>
        </section>
      )}

      {tab === "retention" && (
        <section className="surface-card p-5" aria-label="نگهداری داده">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold">نگهداری داده و پاک‌سازی منقضی‌ها</h3>
              <p className="mt-0.5 text-xs text-ink-dim">
                پیش‌نمایش فقط شمارش می‌کند؛ اجرا پس از تأیید انجام و در لاگ ممیزی ثبت می‌شود.
              </p>
            </div>
            <div className="flex gap-2">
              <Button size="small" onClick={() => void loadRetention()} disabled={retentionLoading}>
                بازخوانی پیش‌نمایش
              </Button>
              <Popconfirm
                title="داده‌های منقضی طبق سیاست حذف/پاک‌سازی شوند؟"
                okText="اجرا کن"
                cancelText="انصراف"
                onConfirm={() => void executeRetention()}
              >
                <Button danger size="small" loading={retentionBusy} disabled={retentionLoading || !preview}>
                  اجرای نگهداری داده
                </Button>
              </Popconfirm>
            </div>
          </div>
          <div className="mt-4">
            <StateView
              loading={retentionLoading}
              error={!retentionLoading ? retentionError : null}
              empty={!retentionLoading && !retentionError && policyRows.length === 0}
              emptyMessage="سیاست نگهداری‌ای از سرور خوانده نشد."
              onRetry={() => void loadRetention()}
            >
              <Table
                size="small"
                rowKey="key"
                pagination={false}
                dataSource={policyRows}
                columns={[
                  { title: "سیاست", dataIndex: "key", key: "key" },
                  {
                    title: "پنجره (روز)",
                    key: "days",
                    render: (_, row) => (row.days === 0 ? "نامحدود" : row.days),
                  },
                  {
                    title: "منقضی",
                    key: "expired",
                    render: (_, row) => <span data-testid={`cc-expired-${row.key}`}>{row.expired}</span>,
                  },
                  { title: "دلیل", dataIndex: "why", key: "why" },
                ]}
              />
            </StateView>
          </div>
          {runResult && (
            <Alert
              className="mt-4"
              type="success"
              showIcon
              role="status"
              message={`اجرا شد — حذف‌شده: ${sumValues(runResult.deleted)} · پاک‌سازی‌شده: ${sumValues(runResult.redacted)}`}
              description={`زمان اجرا: ${shortTime(runResult.ran_at)} — جدول‌های تغییرناپذیر: ${runResult.immutable.length}`}
            />
          )}
        </section>
      )}
    </motion.div>
  );
}
