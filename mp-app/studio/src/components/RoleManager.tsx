import { useEffect, useState } from "react";
import { roleFromToken } from "../lib/roleNav";
import { Select } from "../lib/antdShim";
import {
  AuthError,
  fetchAudit,
  fetchUsers,
  lockUser,
  revokeUserRole,
  setUserRole,
  unlockUser,
  type AuditRow,
  type UserRow,
} from "../lib/adminApi";
import { errorMessage } from "../lib/errors";

const roleLabels: Record<string, string> = {
  member: "عضو",
  reception: "پذیرش",
  coach: "مربی",
  manager: "مدیر",
  admin: "ادمین",
  super_admin: "مالک",
};

/** مدیریت نقش‌ها = «admin pass» (M43-c2) — فقط مالک سیستم؛ هر تغییر در لاگ ممیزی. */
export function RoleManager() {
  const isOwner = roleFromToken() === "super_admin";
  const [users, setUsers] = useState<UserRow[]>([]);
  const [audit, setAudit] = useState<AuditRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = () => {
    setError(null);
    Promise.all([fetchUsers(), fetchAudit("role_grant")])
      .then(([u, a]) => {
        setUsers(u);
        setAudit(a);
      })
      .catch((e) => setError(errorMessage(e, "خطا")));
  };

  useEffect(() => {
    if (isOwner) load();
  }, [isOwner]);

  const change = async (id: number, role: string) => {
    setBusy(true);
    setError(null);
    try {
      await setUserRole(id, role);
      load();
    } catch (e) {
      setError(e instanceof AuthError ? e.message : errorMessage(e, "خطا"));
    } finally {
      setBusy(false);
    }
  };

  const toggleLock = async (u: UserRow) => {
    setBusy(true);
    setError(null);
    try {
      if (u.is_active) await lockUser(u.id);
      else await unlockUser(u.id);
      load();
    } catch (e) {
      setError(e instanceof AuthError ? e.message : errorMessage(e, "خطا"));
    } finally {
      setBusy(false);
    }
  };

  if (!isOwner) return null;

  return (
    <div className="surface-card p-5">
      <h2 className="text-sm font-bold">admin pass — نقش‌های کاربران</h2>
      <p className="mt-0.5 text-xs text-ink-dim">
        فقط مالک سیستم (super_admin) می‌تواند نقش بدهد؛ تغییر نقش خودتان ممنوع است؛ هر تغییر در لاگ ممیزی ثبت می‌شود
      </p>
      {error && (
        <p className="mt-2 rounded-lg bg-danger/10 px-3 py-2 text-xs text-danger" role="alert">
          {error}
          <span className="mt-1 block text-xs text-ink-dim">
            این بخش فقط برای مالک سیستم (super_admin) باز است؛ مدیر معمولی ۴۰۳ می‌گیرد و
            لیست خالی نشان داده نمی‌شود.
          </span>
        </p>
      )}
      <div className="mt-3 space-y-2">
        {users.map((u) => (
          <div key={u.id} className="flex items-center gap-3 rounded-xl bg-surface/60 px-3 py-2">
            <span className="flex-1 truncate text-sm">
              {u.full_name} · {u.phone}
              {!u.is_active && <span className="mx-1 text-xs text-danger">قفل‌شده</span>}
            </span>
            <Select
              aria-label={`نقش ${u.full_name}`}
              className="w-36"
              disabled={busy}
              options={Object.entries(roleLabels).map(([key, label]) => ({ key, value: key, label }))}
              size="small"
              value={u.role}
              onChange={(value) => change(u.id, value)}
            />
            {u.role !== "member" && (
              <button
                className="rounded-lg bg-danger/10 px-2 py-1 text-xs text-danger disabled:opacity-50"
                disabled={busy}
                onClick={() => revokeUserRole(u.id).then(load).catch((e) => setError(e.message))}
              >
                ابطال
              </button>
            )}
            {u.role !== "member" && u.role !== "super_admin" && (
              <button
                className="rounded-lg bg-warning/15 px-2 py-1 text-xs text-warning disabled:opacity-50"
                disabled={busy}
                data-testid={`toggle-lock-${u.id}`}
                onClick={() => void toggleLock(u)}
              >
                {u.is_active ? "قفل حساب" : "بازکردن حساب"}
              </button>
            )}
          </div>
        ))}
        {users.length === 0 && !error && <p className="text-xs text-ink-dim">کاربری نمایش داده نمی‌شود</p>}
      </div>
      <h4 className="mt-5 text-xs font-semibold">آخرین تغییرات نقش (لاگ ممیزی)</h4>
      <div className="mt-2 space-y-1">
        {audit.slice(0, 6).map((row) => (
          <p key={row.id} className="text-xs text-ink-dim">
            #{row.id} · کاربر {row.entity_id} · {row.detail} · {row.created_at?.slice(0, 16).replace("T", " ")}
          </p>
        ))}
        {audit.length === 0 && <p className="text-xs text-ink-dim">تغییری ثبت نشده</p>}
      </div>
    </div>
  );
}
