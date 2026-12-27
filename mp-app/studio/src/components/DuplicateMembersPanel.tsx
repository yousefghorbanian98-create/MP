import { useState } from "react";

import {
  fetchDuplicateMembers,
  mergeMembers,
  type DuplicateMemberGroup,
  type DuplicateMemberRow,
  type MemberMergeResult,
} from "../lib/api";
import { Input, Select } from "../lib/antdShim";
import { errorMessage } from "../lib/errors";
import { fa, useApi } from "../lib/useApi";

/**
 * F10-09 — تشخیص و ادغام عضو تکراری.
 *
 * داده از `GET /members/duplicates` می‌آید (نام نرمال‌شده + جنسیت یکسان).
 * ادغام فقط با `POST /members/merge` انجام می‌شود و سرور همهٔ رکوردها را
 * منتقل و یک ردیف AuditLog می‌نویسد؛ UI فقط بعد از پاسخ سرور پیام می‌سازد.
 * `canMerge` فقط نمایش است — گیت واقعی نقش در سرور است.
 */

function memberLabel(m: DuplicateMemberRow): string {
  return `${m.full_name || "بدون نام"} — ${m.phone || "—"} (#${m.member_id})`;
}

function DuplicateGroupCard({
  group,
  canMerge,
  onMerged,
}: {
  group: DuplicateMemberGroup;
  canMerge: boolean;
  onMerged: (result: MemberMergeResult) => void;
}) {
  const suggested = group.suggested_primary_member_id;
  const firstOther = group.members.find((m) => m.member_id !== suggested)?.member_id ?? null;
  const [primaryId, setPrimaryId] = useState<number>(suggested);
  const [duplicateId, setDuplicateId] = useState<number | null>(firstOther);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const duplicateOptions = group.members.filter((m) => m.member_id !== primaryId);

  function changePrimary(value: number) {
    setPrimaryId(Number(value));
    if (duplicateId === Number(value)) {
      setDuplicateId(group.members.find((m) => m.member_id !== Number(value))?.member_id ?? null);
    }
  }

  async function submit() {
    if (duplicateId == null || busy) return;
    setBusy(true);
    setError(null);
    try {
      const result = await mergeMembers({
        primary_member_id: primaryId,
        duplicate_member_id: duplicateId,
        reason: reason.trim(),
      });
      setReason("");
      onMerged(result);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <article
      aria-label={`گروه تکراری ${group.normalized_name}`}
      className="px-5 py-4"
      data-testid={`duplicate-group-${group.members.map((m) => m.member_id).join("-")}`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-sm font-semibold">{group.normalized_name || "بدون نام"}</h3>
        <span className="text-xs text-ink-dim">
          {group.gender === "female" ? "بانو" : group.gender === "male" ? "آقا" : "جنسیت نامعلوم"} ·{" "}
          {fa(group.members.length)} عضو
        </span>
      </div>

      <ul className="mt-3 divide-y divide-stroke-subtle rounded-md border border-stroke-subtle">
        {group.members.map((m) => (
          <li key={m.member_id} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 py-2">
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold">{m.full_name || "بدون نام"}</span>
              <span className="block truncate text-xs text-ink-dim">
                <span className="tabular-nums">{m.phone || "—"}</span> · شناسهٔ {fa(m.member_id)}
                {m.is_active ? "" : " · غیرفعال"}
              </span>
            </span>
            <span className="text-xs tabular-nums text-ink-dim">
              {fa(m.payments)} پرداخت · {fa(m.checkins)} حضور · {fa(m.memberships)} اشتراک
            </span>
          </li>
        ))}
      </ul>

      {canMerge ? (
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className="text-xs text-ink-dim">
            عضو اصلی (می‌ماند)
            <Select
              className="mt-1"
              value={primaryId}
              onChange={(value: number) => changePrimary(value)}
              options={group.members.map((m) => ({ value: m.member_id, label: memberLabel(m) }))}
              data-testid={`merge-primary-${group.members.map((m) => m.member_id).join("-")}`}
            />
          </label>
          <label className="text-xs text-ink-dim">
            عضو تکراری (ادغام می‌شود)
            <Select
              className="mt-1"
              value={duplicateId}
              onChange={(value: number) => setDuplicateId(Number(value))}
              options={duplicateOptions.map((m) => ({ value: m.member_id, label: memberLabel(m) }))}
              data-testid={`merge-duplicate-${group.members.map((m) => m.member_id).join("-")}`}
            />
          </label>
          <label className="text-xs text-ink-dim">
            دلیل ادغام
            <Input
              className="mt-1"
              value={reason}
              maxLength={300}
              placeholder="مثلاً: ثبت دوباره با شمارهٔ جدید"
              onChange={(e) => setReason(e.target.value)}
              data-testid={`merge-reason-${group.members.map((m) => m.member_id).join("-")}`}
            />
          </label>
          <div className="flex flex-wrap items-center gap-3 sm:col-span-3">
            <button
              type="button"
              onClick={() => void submit()}
              disabled={busy || duplicateId == null || reason.trim().length < 3}
              className="btn-primary rounded-lg px-3 py-1.5 text-xs disabled:opacity-50"
            >
              {busy ? "در حال ادغام…" : "ادغام عضو تکراری"}
            </button>
            <span className="text-xs text-ink-dim">
              انتقال رکوردها، حذف عضو تکراری و ثبت در لاگ ممیزی سمت سرور انجام می‌شود.
            </span>
          </div>
        </div>
      ) : (
        <p className="mt-3 text-xs text-ink-dim">
          ادغام فقط با نقش سرپرست، مدیر یا مالک سیستم ممکن است.
        </p>
      )}

      {error && (
        <p role="alert" className="mt-2 rounded-md bg-danger/10 px-3 py-2 text-xs text-danger">
          {error}
        </p>
      )}
    </article>
  );
}

export function DuplicateMembersPanel({ canMerge = false }: { canMerge?: boolean }) {
  const { data, loading, error, needsSession, reload } = useApi(
    (s) => fetchDuplicateMembers(undefined, s),
    [],
  );
  const [lastResult, setLastResult] = useState<MemberMergeResult | null>(null);
  const groups = data?.groups ?? [];

  function handleMerged(result: MemberMergeResult) {
    setLastResult(result);
    reload();
  }

  return (
    <section
      aria-label="اعضای تکراری"
      className="overflow-hidden rounded-lg border border-stroke-subtle bg-surface-raised shadow-raised"
    >
      <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-stroke-subtle px-5 py-3.5">
        <div className="flex items-baseline gap-2.5">
          <h2 className="text-base font-semibold">اعضای تکراری</h2>
          <span className="text-xs tabular-nums text-ink-dim">
            {loading ? "در حال بررسی…" : `${fa(groups.length)} گروه`}
          </span>
        </div>
        <span className="text-xs text-ink-dim">
          {data ? `از ${fa(data.scanned_members)} عضو بررسی‌شده` : "نام نرمال‌شده و جنسیت یکسان"}
        </span>
      </header>

      {needsSession && (
        <p className="border-b border-warning/20 px-5 py-3 text-xs text-warning">
          برای دیدن اعضای تکراری وارد حساب خود شوید.
        </p>
      )}
      {error && !needsSession && (
        <div className="flex items-center justify-between gap-3 border-b border-danger/20 px-5 py-3">
          <p className="text-xs text-danger">{error}</p>
          <button
            type="button"
            onClick={reload}
            className="focus-ring rounded-md text-xs text-primary-light underline"
          >
            تلاش دوباره
          </button>
        </div>
      )}
      {!loading && !error && groups.length === 0 && (
        <p className="px-5 py-8 text-center text-sm text-ink-dim">
          عضوی با نام نرمال‌شده و جنسیت یکسان پیدا نشد.
        </p>
      )}

      {lastResult && (
        <p
          role="status"
          data-testid="merge-result"
          className="border-b border-success-deep/20 bg-success-deep/10 px-5 py-3 text-xs text-success-soft"
        >
          عضو #{lastResult.merged_member_id} در #{lastResult.primary_member_id} ادغام شد — لاگ ممیزی #{lastResult.audit_log_id}
        </p>
      )}

      {groups.length > 0 && (
        <div className="divide-y divide-stroke-subtle">
          {groups.map((group) => (
            <DuplicateGroupCard
              key={`${group.normalized_name}:${group.members.map((m) => m.member_id).join("-")}`}
              group={group}
              canMerge={canMerge}
              onMerged={handleMerged}
            />
          ))}
        </div>
      )}
    </section>
  );
}
