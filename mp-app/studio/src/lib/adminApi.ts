/**
 * کلاینت API مدیریتی — درخواست‌های محافظت‌شده از sessionFetch می‌گذرند تا 401
 * فقط یک‌بار refresh/retry شود و 403 به‌عنوان خطای مجوز باقی بماند.
 */

import { getAccessToken, sessionFetch } from "./session";

export class AuthError extends Error {}
export class ForbiddenError extends Error {}

async function throwAuthOrForbidden(response: Response): Promise<never> {
  if (response.status === 401) {
    throw new AuthError("نشست معتبر نیست — با کد یک‌بارمصرف دوباره وارد شوید");
  }
  let message = "نقش شما اجازهٔ این کار را ندارد";
  try {
    const body = (await response.json()) as { error?: { message?: string } };
    message = body.error?.message ?? message;
  } catch {
    // Keep the role-specific fallback when the response is not JSON.
  }
  throw new ForbiddenError(message);
}

export interface LeaderboardEntry {
  member_id: number;
  full_name: string;
  [key: string]: unknown;
}

export interface Leaderboards {
  top_athletes: LeaderboardEntry[];
  top_spenders: LeaderboardEntry[];
  most_visits: LeaderboardEntry[];
  most_time: LeaderboardEntry[];
  window_days: number;
  rule_version: string;
  generated_at: string;
}

export async function fetchLeaderboards(
  base = "/api/v1",
  token: string | null = getAccessToken(),
  windowDays = 30,
): Promise<Leaderboards> {
  const resp = await sessionFetch(`${base}/admin/analytics/leaderboards?window_days=${windowDays}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) {
    throw new Error(`خطای ${resp.status} در دریافت تحلیل‌ها`);
  }
  return (await resp.json()) as Leaderboards;
}

// ── M43: admin pass — مدیریت نقش‌ها [finn] ──

export interface UserRow {
  id: number;
  phone: string;
  full_name: string;
  role: string;
  is_active: boolean;
  created_at: string | null;
}

export interface AuditRow {
  id: number;
  actor_user_id: number | null;
  action: string;
  entity_type: string;
  entity_id: number | null;
  detail: string;
  created_at: string;
}

function authHeaders(token: string | null): Record<string, string> {
  return token ? { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } : { "Content-Type": "application/json" };
}

export async function fetchUsers(base = "/api/v1", token: string | null = getAccessToken()): Promise<UserRow[]> {
  const resp = await sessionFetch(`${base}/admin/users`, { headers: authHeaders(token) });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) throw new Error(`خطای ${resp.status}`);
  return (await resp.json()) as UserRow[];
}

export async function setUserRole(userId: number, role: string, base = "/api/v1", token: string | null = getAccessToken()): Promise<void> {
  const resp = await sessionFetch(`${base}/admin/users/${userId}/role`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ role }),
  });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) throw new Error(`خطای ${resp.status}`);
}

export async function revokeUserRole(userId: number, base = "/api/v1", token: string | null = getAccessToken()): Promise<void> {
  const resp = await sessionFetch(`${base}/admin/users/${userId}/role`, {
    method: "DELETE",
    headers: authHeaders(token),
  });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) throw new Error(`خطای ${resp.status}`);
}

// ── F10-14 / WC-805: قفل/بازکردن حساب کارکنان (فقط super_admin) ──

export interface StaffLockResult {
  id: number;
  is_active: boolean;
  changed: boolean;
  reason: string;
}

async function staffLockResponse(resp: Response): Promise<StaffLockResult> {
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) {
    let message = `خطای ${resp.status}`;
    try {
      const body = (await resp.json()) as { error?: { message?: string } };
      message = body.error?.message ?? message;
    } catch {
      // پیام پیش‌فرض می‌ماند.
    }
    throw new Error(message);
  }
  return (await resp.json()) as StaffLockResult;
}

export async function lockUser(userId: number, base = "/api/v1", token: string | null = getAccessToken()) {
  const resp = await sessionFetch(`${base}/admin/users/${userId}/lock`, {
    method: "POST",
    headers: authHeaders(token),
  });
  return staffLockResponse(resp);
}

export async function unlockUser(userId: number, base = "/api/v1", token: string | null = getAccessToken()) {
  const resp = await sessionFetch(`${base}/admin/users/${userId}/unlock`, {
    method: "POST",
    headers: authHeaders(token),
  });
  return staffLockResponse(resp);
}

export async function fetchAudit(action: string | null = null, base = "/api/v1", token: string | null = getAccessToken()): Promise<AuditRow[]> {
  const q = action ? `?action=${encodeURIComponent(action)}` : "";
  const resp = await sessionFetch(`${base}/admin/audit${q}`, { headers: authHeaders(token) });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) throw new Error(`خطای ${resp.status}`);
  return (await resp.json()) as AuditRow[];
}


// ── M44: ریسک ریزش [finn] ──

export interface ChurnRow {
  member_id: number;
  full_name: string;
  risk_score: number | null;
  band: "high" | "medium" | "low" | "unknown";
  signals: { weight: number; reason: string }[];
  reason: string;
  rule_version: string;
}

export async function fetchChurnRisk(base = "/api/v1", token: string | null = getAccessToken()): Promise<ChurnRow[]> {
  const resp = await sessionFetch(`${base}/admin/analytics/churn-risk`, { headers: authHeaders(token) });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) throw new Error(`خطای ${resp.status}`);
  const body = (await resp.json()) as { risk_rows: ChurnRow[] };
  return body.risk_rows;
}

// ── فاز ۵ (QF-03/QF-04) — مجوز شخصی ادمین: کلید، مدت، وضعیت مؤثر ──

export interface PermissionKey {
  key: string;
  description: string;
}

export interface PermissionGrant {
  id: number;
  user_id: number;
  permission: string;
  note: string;
  granted_by: number | null;
  granted_at: string | null;
  expires_at: string | null;
  revoked_at: string | null;
  revoked_by: number | null;
  active: boolean;
  status: "active" | "expired" | "revoked";
}

export async function fetchPermissionKeys(
  base = "/api/v1",
  token: string | null = getAccessToken(),
): Promise<PermissionKey[]> {
  const resp = await sessionFetch(`${base}/admin/permissions/known`, {
    headers: authHeaders(token),
  });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) throw new Error(`خطای ${resp.status}`);
  return (await resp.json()) as PermissionKey[];
}

export async function fetchPermissionGrants(
  userId: number,
  base = "/api/v1",
  token: string | null = getAccessToken(),
): Promise<PermissionGrant[]> {
  const resp = await sessionFetch(`${base}/admin/permissions?user_id=${userId}`, {
    headers: authHeaders(token),
  });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) throw new Error(`خطای ${resp.status}`);
  const body = (await resp.json()) as PermissionGrant[] | { items?: PermissionGrant[] };
  // قرارداد سرور آرایه است؛ بدنهٔ دیگر ردیف جعلی نمی‌سازد.
  return Array.isArray(body) ? body : [];
}

export async function grantPermission(
  userId: number,
  permission: string,
  expiresInHours: number | null,
  note = "",
  base = "/api/v1",
  token: string | null = getAccessToken(),
): Promise<PermissionGrant> {
  const resp = await sessionFetch(`${base}/admin/permissions`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({
      user_id: userId,
      permission,
      expires_in_hours: expiresInHours,
      note,
    }),
  });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) {
    const detail = (await resp.json().catch(() => null)) as { error?: { message?: string } } | null;
    throw new Error(detail?.error?.message ?? `خطای ${resp.status}`);
  }
  return (await resp.json()) as PermissionGrant;
}

export async function revokePermission(
  grantId: number,
  base = "/api/v1",
  token: string | null = getAccessToken(),
): Promise<void> {
  const resp = await sessionFetch(`${base}/admin/permissions/${grantId}`, {
    method: "DELETE",
    headers: authHeaders(token),
  });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) throw new Error(`خطای ${resp.status}`);
}

// ── F10-08 / F5 — مرکز کنترل: پروفایل استقرار و نگهداری داده (super_admin) ──

export interface AdminProfile {
  profile: string;
  chain_mode: boolean;
  chain_activated_when: string;
  allowed_branch_ids: number[];
  all_branches_allowed: boolean;
  required: string[];
  missing: string[];
  ready: boolean;
  deferred: string[];
}

export async function fetchAdminProfile(
  base = "/api/v1",
  token: string | null = getAccessToken(),
): Promise<AdminProfile> {
  const resp = await sessionFetch(`${base}/admin/profile`, { headers: authHeaders(token) });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) throw new Error(`خطای ${resp.status} در خواندن پروفایل استقرار`);
  return (await resp.json()) as AdminProfile;
}

export interface RetentionPolicyRow {
  days: number;
  why: string;
  expired: number;
  mode?: string;
}

export interface RetentionPreview {
  generated_at: string;
  policies: Record<string, RetentionPolicyRow>;
  immutable: string[];
}

export interface RetentionRunResult {
  ran_at: string;
  deleted: Record<string, number>;
  redacted: Record<string, number>;
  policies: Record<string, RetentionPolicyRow>;
  immutable: string[];
}

export async function fetchRetentionPreview(
  base = "/api/v1",
  token: string | null = getAccessToken(),
): Promise<RetentionPreview> {
  const resp = await sessionFetch(`${base}/admin/retention`, { headers: authHeaders(token) });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) throw new Error(`خطای ${resp.status} در پیش‌نمایش نگهداری داده`);
  return (await resp.json()) as RetentionPreview;
}

export async function runRetention(
  base = "/api/v1",
  token: string | null = getAccessToken(),
): Promise<RetentionRunResult> {
  const resp = await sessionFetch(`${base}/admin/retention/run`, {
    method: "POST",
    headers: authHeaders(token),
  });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) throw new Error(`خطای ${resp.status} در اجرای نگهداری داده`);
  return (await resp.json()) as RetentionRunResult;
}
