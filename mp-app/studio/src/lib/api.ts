/**
 * کلاینت API استودیو (M45-c1) — همهٔ صفحه‌ها از اینجا داده می‌گیرند، نه از mock.
 *
 * قواعد:
 * - هیچ عددی ساختگی نیست: هر فیلد یا از API می‌آید یا صریحاً null/نامعلوم است.
 * - خطای ۴۰۱/۴۰۳ → AuthError/ForbiddenError؛ خطای شبکه → ApiError.
 * - همهٔ درخواست‌های محافظت‌شده از sessionFetch می‌گذرند: یک refresh و یک retry برای ۴۰۱.
 */

import { getAccessToken, sessionFetch } from "./session";
import { expectArray } from "./shape";

export const API_BASE = "/api/v1";

/**
 * ۴۰۱ = «نشست معتبر نیست» (باید دوباره وارد شویم).
 *
 * جدا از ForbiddenError نگه داشته می‌شود چون رفتار کاربر متفاوت است:
 * برای ۴۰۱ باید توکن تازه بدهیم، برای ۴۰۳ توکن سالم است و فقط نقش اجازه
 * ندارد. نسخهٔ اول هر دو را AuthError می‌کرد و به مدیری که دسترسی نداشت
 * می‌گفت «توکن وارد کن» — یعنی کاربر را به اقدام اشتباه می‌فرستاد.
 */
export class AuthError extends Error {}

/** ۴۰۳ = توکن معتبر است، نقش اجازه ندارد. تلاش دوباره بی‌فایده است. */
export class ForbiddenError extends Error {}

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
  ) {
    super(message);
  }
}

/**
 * ۴۰۱ و ۴۰۳ را از هم جدا می‌کند.
 *
 * چرا تابع مشترک: این شرط در چهار نقطه تکرار شده بود و هر چهار جا یک پیام
 * اشتباه می‌دادند. یک نقطهٔ تصمیم، یک جای باگ.
 */
async function throwAuthOrForbidden(resp: Response): Promise<never> {
  if (resp.status === 401) {
    throw new AuthError("نشست معتبر نیست — با کد یک‌بارمصرف دوباره وارد شوید");
  }
  // ۴۰۳: پیام فارسیِ خودِ سرور گویاتر است («ساخت محصول فقط با تأیید مالک…»)
  let detail = "";
  try {
    const body = (await resp.json()) as { error?: { message?: string } };
    detail = body.error?.message ?? "";
  } catch {
    /* بدنه JSON نبود */
  }
  throw new ForbiddenError(detail || "نقش شما اجازهٔ این کار را ندارد");
}

function authHeaders(token: string | null): HeadersInit {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function getToken(): string | null {
  return getAccessToken();
}

async function getJson<T>(
  path: string,
  token: string | null,
  signal?: AbortSignal,
  parse?: (value: unknown, where: string) => T,
): Promise<T> {
  let resp: Response;
  try {
    resp = await sessionFetch(`${API_BASE}${path}`, { headers: authHeaders(token), signal });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
    throw new ApiError("اتصال به سرور برقرار نشد — آیا بک‌اند روی ۸۷۵۱ اجراست؟", 0);
  }
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) {
    // پیام فارسیِ سرور را نگه می‌داریم: «عضو یافت نشد» به کاربر کمک می‌کند،
    // «خطای ۴۰۴ در /notifications/reminders/…» نه. اگر بدنه JSON نبود،
    // به پیام عمومی برمی‌گردیم.
    let detail = "";
    try {
      const body = (await resp.json()) as { error?: { message?: string } };
      detail = body.error?.message ?? "";
    } catch {
      /* بدنه JSON نیست */
    }
    throw new ApiError(detail || `خطای ${resp.status} در ${path}`, resp.status);
  }
  const body: unknown = await resp.json();
  // بدون `parse` همان رفتار قبلی است (`as T`) — بدهیِ سنجیده‌شده، نه فراموش‌شده.
  return parse ? parse(body, path) : (body as T);
}

/**
 * همان `getJson`، ولی پاسخ **باید** آرایه باشد.
 *
 * ۲۲ endpoint فهرست‌دار از این استفاده می‌کنند (قراردادشان آرایه است). اگر سرور
 * شیء بدهد، خطا با نام مسیر بالا می‌آید و صفحه پیام فارسی نشان می‌دهد، نه
 * `undefined.toLocaleString`.
 */
function getJsonArray<T>(path: string, token: string | null, signal?: AbortSignal): Promise<T[]> {
  return getJson<T[]>(path, token, signal, (body, where) => expectArray(body, where) as T[]);
}

/** دانلود فایل با هدر توکن — `fetch` خام توکن ندارد و ۴۰۱ می‌گیرد. */
async function getBlob(path: string, token: string | null): Promise<Blob> {
  let resp: Response;
  try {
    resp = await sessionFetch(`${API_BASE}${path}`, { headers: authHeaders(token) });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
    throw new ApiError("اتصال به سرور برقرار نشد — آیا بک‌اند روی ۸۷۵۱ اجراست؟", 0);
  }
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) throw new ApiError(`دریافت فایل ناموفق (HTTP ${resp.status})`, resp.status);
  return resp.blob();
}

// ── KPI داشبورد (GET /admin/kpis — M29) ──

export interface BackendKpis {
  members_total: number;
  active_members: number;
  new_members_30d: number;
  revenue_paid_rial: number;
  active_memberships: number;
  classes: number;
  class_fill_rate: number | null;
  generated_at: string;
}

export function fetchKpis(token = getToken(), signal?: AbortSignal) {
  return getJson<BackendKpis>("/admin/kpis", token, signal);
}

// ── خلاصهٔ اعضا (GET /admin/members-summary — M45-c1) ──

export type MembershipStatus = "active" | "expiring" | "expired" | "unknown";

export interface MemberSummaryRow {
  member_id: number;
  user_id: number;
  full_name: string;
  phone: string;
  goal: string;
  gender: string;
  membership_id: number | null;
  plan_name: string | null;
  status: MembershipStatus;
  days_left: number | null;
  expires_at: string | null;
  is_active: boolean;
}

export interface MembersSummary {
  items: MemberSummaryRow[];
  rule_version: string;
  expiring_days: number;
  unknown_status_meaning: string;
  generated_at: string;
}

/**
 * `q` جست‌وجوی نام/تلفن را **سمت سرور** اعمال می‌کند (STAFF-02 / PWA-41).
 *
 * پیش‌تر فیلتر روی همان ردیف‌های برگشته در مرورگر انجام می‌شد؛ با بیشتر از
 * `limit` عضو، عضوی که در صفحهٔ اول نبود پیدا نمی‌شد. حالا مقدار خالی یعنی
 * «بدون فیلتر» و سرور منبع نتیجه است.
 */
export function fetchMembersSummary(
  token = getToken(),
  signal?: AbortSignal,
  q?: string,
  limit?: number,
) {
  const needle = (q ?? "").trim();
  // دو فراخوانیِ جدا، نه یک مسیرِ ساخته‌شده در متغیر: گیت‌های `apiCoverage` و
  // `interaction_map` هر دو مسیرها را از literalهای داخل همان call می‌خوانند؛
  // با متغیر میانی، مسیر «مصرف‌نشده» دیده می‌شد و هر دو گیت قرمز می‌کردند.
  // `limit` سقفِ صفحه است (STAFF-02): سرور فقط limit دارد و offset ندارد —
  // GAP ثبت شده؛ صفحه‌بندی واقعی بدون offset ادعا نمی‌شود.
  if (needle) {
    const suffix = limit ? `&limit=${limit}` : "";
    return getJson<MembersSummary>(`/admin/members-summary?q=${encodeURIComponent(needle)}${suffix}`, token, signal);
  }
  if (limit) return getJson<MembersSummary>(`/admin/members-summary?limit=${limit}`, token, signal);
  return getJson<MembersSummary>("/admin/members-summary", token, signal);
}

// ── حضور (GET /admin/attendance — M45-c2) ──

export interface AttendancePoint {
  date: string;
  count: number;
}

export interface AttendanceSummary {
  window_days: number;
  total_checkins: number;
  distinct_members: number;
  closed_sessions: number;
  open_sessions: number;
  total_minutes: number;
  series: AttendancePoint[];
  rule_version: string;
  generated_at: string;
}

export function fetchAttendance(days = 30, token = getToken(), signal?: AbortSignal) {
  return getJson<AttendanceSummary>(`/admin/attendance?days=${days}`, token, signal);
}

// ── مالی (GET /payments/finance/summary — M27) ──

export interface FinanceSummary {
  total_paid_rial: number;
  total_pending_rial: number;
  paid_count: number;
  generated_at: string;
}

export function fetchFinanceSummary(token = getToken(), signal?: AbortSignal) {
  return getJson<FinanceSummary>("/payments/finance/summary", token, signal);
}

/** گزارش سود/زیان دوره‌ای (QF-10) — بازگشت‌ها در سبد روزِ خودشان. */
export interface PeriodReport {
  kind: "week" | "month" | "year";
  label: string;
  timezone: string;
  start: string;
  end_exclusive: string;
  start_jalali: string;
  received_rial: number;
  received_count: number;
  refunds_rial: number;
  refunds_count: number;
  net_income_rial: number;
  expenses_rial: number;
  expenses_count: number;
  profit_rial: number;
  undated_refunds_count: number;
  complete: boolean;
}

export function fetchPeriodReport(
  kind: PeriodReport["kind"],
  anchor: string,
  token = getToken(),
  signal?: AbortSignal,
) {
  return getJson<PeriodReport>(
    `/finance/reports/period?kind=${kind}&anchor=${encodeURIComponent(anchor)}`,
    token,
    signal,
  );
}

// ── دفتر پول عضو (QF-05) ──
// دفتر رویداد فقط-افزودنی است؛ اصلاح فقط با «ردیف جبرانی» و دلیل. سرور مجوز
// `finance.write` را الزام می‌کند، پس UI هیچ ردیفی را خوش‌بینانه تغییر نمی‌دهد.

export interface LedgerRow {
  id: number;
  member_id: number;
  amount_rial: number;
  kind: "charge" | "pay" | "refund" | "reversal";
  source_type: string;
  source_id: number | null;
  reverses_entry_id: number | null;
  reversed_by_entry_id: number | null;
  note: string;
  created_at: string | null;
}

export interface LedgerReconcile {
  wallet_balance_rial: number;
  ledger_balance_rial: number;
  matches: boolean;
  difference_rial: number;
}

export interface MemberLedger {
  member_id: number;
  balance_rial: number;
  reconcile: LedgerReconcile;
  entries: LedgerRow[];
}

export function fetchMemberLedger(memberId: number, token = getToken(), signal?: AbortSignal) {
  return getJson<MemberLedger>(`/payments/ledger/${memberId}`, token, signal);
}

export function reverseLedgerEntry(entryId: number, reason: string, token = getToken()) {
  return sendJson<{ original_entry_id: number; reversal_entry: LedgerRow }>(
    "POST",
    `/payments/ledger/${entryId}/reverse`,
    { reason },
    token,
  );
}

// ── هزینهٔ باشگاه (QF-06) ──
// مبلغ ریال صحیح، دستهٔ محدود و تاریخ هزینه؛ هر اصلاح در سرور دلیل اجباری دارد.
// این توابع فقط پوستهٔ API‌اند: تصمیم دسترسی (finance.read/finance.write) در سرور است.

export const EXPENSE_CATEGORIES = [
  { key: "rent", label: "اجاره" },
  { key: "salary", label: "حقوق" },
  { key: "equipment", label: "تجهیزات" },
  { key: "utilities", label: "آب/برق/گاز" },
  { key: "maintenance", label: "تعمیر و نگهداری" },
  { key: "marketing", label: "تبلیغات" },
  { key: "tax", label: "مالیات و عوارض" },
  { key: "other", label: "سایر" },
] as const;

export type ExpenseCategory = (typeof EXPENSE_CATEGORIES)[number]["key"];

export interface ExpenseRow {
  id: number;
  amount_rial: number;
  category: string;
  spent_on: string;
  payee: string;
  note: string;
  created_at: string | null;
  deleted_at: string | null;
}

export interface ExpenseCategoryTotal {
  category: string;
  label: string;
  total_rial: number;
  count: number;
}

export interface ExpensePeriod {
  from_date: string;
  to_date: string;
  count: number;
  total_rial: number;
  by_category: ExpenseCategoryTotal[];
  items: ExpenseRow[];
}

export interface ExpenseInput {
  amount_rial: number;
  category: ExpenseCategory;
  spent_on: string;
  payee?: string;
  note?: string;
}

export function fetchExpenses(
  from: string,
  to: string,
  token = getToken(),
  signal?: AbortSignal,
) {
  return getJson<ExpensePeriod>(`/expenses?from=${from}&to=${to}`, token, signal);
}

export function createExpense(input: ExpenseInput, token = getToken()) {
  return postJson<ExpenseRow>("/expenses", input, token);
}

export function updateExpense(
  id: number,
  input: { amount_rial?: number; note?: string; reason: string },
  token = getToken(),
) {
  return sendJson<ExpenseRow>("PATCH", `/expenses/${id}`, input, token);
}

export function deleteExpense(id: number, reason: string, token = getToken()) {
  return sendJson<ExpenseRow>("DELETE", `/expenses/${id}`, { reason }, token);
}

/** آپلود فیش خصوصی هزینه (QF-06) — نیاز به `finance.write`؛ یک فایل برای هر هزینه. */
export async function uploadExpenseReceipt(
  expenseId: number,
  file: File,
  token = getToken(),
): Promise<{ expense_id: number; mime: string; size_bytes: number }> {
  const form = new FormData();
  form.append("file", file);
  const resp = await sessionFetch(`${API_BASE}/expenses/${expenseId}/receipt`, {
    method: "POST",
    headers: authHeaders(token),
    body: form,
  });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) throw new ApiError("آپلود فیش انجام نشد — نوع یا حجم فایل را بررسی کنید", resp.status);
  return (await resp.json()) as { expense_id: number; mime: string; size_bytes: number };
}

/** خواندن فیش خصوصی هزینه (QF-06) — نیاز به `finance.read`؛ پاسخ فایل خام است. */
export async function fetchExpenseReceiptBlob(expenseId: number, token = getToken()): Promise<Blob> {
  const resp = await sessionFetch(`${API_BASE}/expenses/${expenseId}/receipt`, {
    headers: authHeaders(token),
  });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) throw new ApiError("این هزینه فیش ندارد یا فایل در دسترس نیست", resp.status);
  return resp.blob();
}

export interface CommissionResult {
  coach_id: number;
  coach_name: string;
  rate: number;
  attributed_payments_rial: number;
  commission_rial: number;
}

export function fetchCommission(
  coachId: number,
  rate: number,
  token = getToken(),
): Promise<CommissionResult> {
  return postJson<CommissionResult>(
    "/payments/finance/commission",
    { coach_id: coachId, rate },
    token,
  );
}

export function fetchPaymentsCsv(token = getToken()): Promise<Blob> {
  return getBlob("/payments/finance/export.csv", token);
}

// ── تاریخچهٔ یکپارچهٔ پرداخت و حضور (WC-407 / G-04) ──
// محدودیت بازه/رویداد/روش بر پایهٔ نقش در سرور اعمال می‌شود (۴۰۳) و UI همان
// گزینه‌های ممنوع را نمی‌سازد (lib/historyPolicy).

export interface HistoryEvent {
  event_type: "payment" | "checkin";
  id: number;
  member_id: number;
  member_name: string;
  occurred_at: string;
  method: string;
  amount_rial: number | null;
  status: string | null;
  reference_id: string;
  description: string;
  result: string | null;
  denial_reason: string;
  checked_out_at: string | null;
}

export interface HistoryLimits {
  max_range_days: number | null;
  events: string[];
  methods: string[];
}

export interface HistoryResponse {
  items: HistoryEvent[];
  count: number;
  from_date: string;
  to_date: string;
  event_type: string;
  method: string | null;
  member_id: number | null;
  limits: HistoryLimits;
  rule_version: string;
  generated_at: string;
}

export interface HistoryQuery {
  from: string;
  to: string;
  eventType?: "payment" | "checkin";
  method?: string;
  memberId?: string;
  limit?: number;
}

export function fetchHistory(
  query: HistoryQuery,
  token = getToken(),
  signal?: AbortSignal,
): Promise<HistoryResponse> {
  const params = new URLSearchParams();
  params.set("from", query.from);
  params.set("to", query.to);
  if (query.eventType) params.set("event_type", query.eventType);
  if (query.method) params.set("method", query.method);
  if (query.memberId) params.set("member_id", query.memberId);
  if (query.limit) params.set("limit", String(query.limit));
  return getJson<HistoryResponse>(`/history?${params.toString()}`, token, signal);
}

export interface ProgramSummaryRow {
  id: number;
  member_id: number;
  member_name: string;
  status: "draft" | "approved" | "rejected" | string;
  goal: string;
  engine_version: string;
  weeks_count: number;
  llm_explanation: string;
  reject_reason: string;
  approved_at: string | null;
  created_at: string | null;
  /** M46-c4 — تأییدکننده از سرور (`ProgramOut.approved_by`)؛ null یعنی سرور نداده است. */
  approved_by?: number | null;
  /** Q7 — JSON غربالگری ایمنی؛ «{}» یعنی غربالگری نشده، نه بی‌خطر. */
  safety_flags?: string;
}

export interface ProgramsSummary {
  items: ProgramSummaryRow[];
  rule_version: string;
  counts_by_status: Record<string, number>;
}

export function fetchProgramsSummary(
  status: string | null = null,
  token = getToken(),
  signal?: AbortSignal,
) {
  const q = status ? `?status=${status}` : "";
  return getJson<ProgramsSummary>(`/programs${q}`, token, signal);
}

// ── ارزیابی ۱۴ محوری (GET /axis-assessments/...) ──

export interface AxisScoreRow {
  axis: number;
  name_fa: string;
  score: number | null;
  quality: string;
  decision_state: "direct" | "maintain" | "covered" | "refer" | "unknown" | string;
  decision_reason: string;
}

export interface AssessmentMatrix {
  assessment_id: number;
  member_id: number;
  status: string;
  axes: AxisScoreRow[];
  summary: Record<string, number>;
  rule_versions: Record<string, string>;
}

export interface AssessmentHistoryRow {
  assessment_id: number;
  member_id: number;
  status: string;
  created_at: string | null;
}

export function fetchAssessmentHistory(memberId: number, token = getToken(), signal?: AbortSignal) {
  return getJsonArray<AssessmentHistoryRow>(`/axis-assessments/member/${memberId}`, token, signal);
}

export function fetchAssessmentMatrix(
  assessmentId: number,
  token = getToken(),
  signal?: AbortSignal,
) {
  return getJson<AssessmentMatrix>(`/axis-assessments/${assessmentId}/matrix`, token, signal);
}

// ── جریان ورودهای اخیر (GET /admin/checkins — M45-c2) ──

export interface CheckinFeedRow {
  checkin_id: number;
  member_id: number;
  member_name: string;
  method: string;
  result: string;
  denial_reason: string;
  checked_in_at: string | null;
  checked_out_at: string | null;
  is_open: boolean;
}

export interface CheckinFeed {
  items: CheckinFeedRow[];
  rule_version: string;
  generated_at: string;
}

export function fetchCheckinFeed(limit = 50, token = getToken(), signal?: AbortSignal) {
  return getJson<CheckinFeed>(`/admin/checkins?limit=${limit}`, token, signal);
}

// ── Feature flags (GET/PUT /admin/flags — M46-c1) ──

export interface FeatureFlagRow {
  id: number;
  key: string;
  enabled: boolean;
  description: string;
}

export function fetchFlags(token = getToken(), signal?: AbortSignal) {
  return getJsonArray<FeatureFlagRow>("/admin/flags", token, signal);
}

/** ویرایش پرچم — تنها عملیات نوشتنِ استودیو تا امروز. */
export async function putFlag(
  key: string,
  enabled: boolean,
  description = "",
  token = getToken(),
): Promise<FeatureFlagRow> {
  let resp: Response;
  try {
    resp = await sessionFetch(`${API_BASE}/admin/flags`, {
      method: "PUT",
      headers: { ...authHeaders(token), "Content-Type": "application/json" },
      body: JSON.stringify({ key, enabled, description }),
    });
  } catch {
    throw new ApiError("اتصال به سرور برقرار نشد", 0);
  }
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) throw new ApiError(`خطای ${resp.status} در ثبت پرچم`, resp.status);
  return (await resp.json()) as FeatureFlagRow;
}

// ── سلامت سیستم (GET /health + /api/v1/health/ready) ──

export interface HealthInfo {
  status: string;
  service: string;
  version: string;
}

export async function fetchHealth(signal?: AbortSignal): Promise<HealthInfo> {
  const resp = await fetch("/health", { signal });
  if (!resp.ok) throw new ApiError(`خطای ${resp.status} در /health`, resp.status);
  return (await resp.json()) as HealthInfo;
}

// ── من (GET /members/me) — M46-c2 ──

export interface FinancePermissions {
  read: boolean;
  write: boolean;
}

export interface Me {
  id: number;
  user_id: number;
  full_name: string;
  phone: string;
  role: string;
  goal: string;
  gender: string;
  height_cm: number | null;
  /** فقط برای admin/manager/مالک؛ نبود فیلد = دسترسی مالی تأییدنشده. */
  finance_permissions?: FinancePermissions;
  /** JSON-encoded list of member constraints returned by `/members/me`. */
  constraints: string;
}

export function fetchMe(token = getToken(), signal?: AbortSignal) {
  return getJson<Me>("/members/me", token, signal);
}

// ── پروندهٔ عضو برای کارکنان (GET/PATCH /members/{id}) — STAFF-02 ──

/** پاسخ `GET /members/{member_id}` — منبع همهٔ فیلدهای فرم ویرایش. */
export interface MemberRecord {
  id: number;
  user_id: number;
  branch_id: number;
  goal: string;
  gender: string;
  height_cm: number | null;
  constraints: string;
}

/** پروفایل عضو را از سرور می‌خواند (staff) — منبع حقیقت، نه state محلی. */
export function fetchMemberDetail(memberId: number, token = getToken(), signal?: AbortSignal) {
  if (!Number.isSafeInteger(memberId) || memberId <= 0) {
    throw new ApiError("شناسهٔ عضو از سرور معتبر نیست", 400);
  }
  return getJson<MemberRecord>(`/members/${memberId}`, token, signal);
}

export interface MemberPatch {
  goal?: string;
  height_cm?: number;
  constraints?: string;
}

/**
 * ویرایش پروفایل توسط کارکنان (`PATCH /members/{member_id}`).
 *
 * پاسخ سرور برگردانده می‌شود و UI **بعد از** آن دوباره می‌خواند؛ متن موفقیت
 * پیش از پاسخ سرور ساخته نمی‌شود (همان قاعدهٔ MEM-12: دکمه ادعا نیست).
 */
export function updateMember(memberId: number, patch: MemberPatch, token = getToken()) {
  if (!Number.isSafeInteger(memberId) || memberId <= 0) {
    throw new ApiError("شناسهٔ عضو از سرور معتبر نیست", 400);
  }
  return sendJson<MemberRecord>("PATCH", `/members/${memberId}`, patch, token);
}

// ── F10-09: تشخیص و ادغام عضو تکراری ──

export interface DuplicateMemberRow {
  member_id: number;
  user_id: number;
  full_name: string;
  phone: string;
  gender: string;
  goal: string;
  birth_date: string | null;
  created_at: string | null;
  is_active: boolean;
  memberships: number;
  checkins: number;
  payments: number;
}

export interface DuplicateMemberGroup {
  match_reason: string;
  normalized_name: string;
  gender: string;
  suggested_primary_member_id: number;
  members: DuplicateMemberRow[];
}

export interface DuplicateMembersReport {
  rule_version: string;
  generated_at: string;
  scanned_members: number;
  group_count: number;
  groups: DuplicateMemberGroup[];
}

/** گروه‌های عضو با نام نرمال‌شده و جنسیت یکسان — فقط خواندن (F10-09). */
export function fetchDuplicateMembers(token = getToken(), signal?: AbortSignal) {
  return getJson<DuplicateMembersReport>("/members/duplicates", token, signal);
}

export interface MemberMergeResult {
  rule_version: string;
  primary_member_id: number;
  merged_member_id: number;
  merged_user_id: number;
  filled_fields: string[];
  moved: Record<string, number>;
  dropped: Record<string, number>;
  user_refs_moved: Record<string, number>;
  audit_log_id: number;
  reason: string;
}

/** ادغام عضو تکراری در عضو اصلی + لاگ ممیزی سمت سرور (F10-09). */
export function mergeMembers(
  payload: { primary_member_id: number; duplicate_member_id: number; reason: string },
  token = getToken(),
) {
  return sendJson<MemberMergeResult>("POST", "/members/merge", payload, token);
}

export interface MemberMembership {
  id: number;
  member_id: number;
  plan_name: string;
  started_at: string;
  expires_at: string;
  status: string;
  price_rial: number;
}

/** Read membership history only after `/members/me` returns the signed-in member ID. */
export async function fetchMemberMemberships(memberId: number, token = getToken(), signal?: AbortSignal) {
  if (!Number.isSafeInteger(memberId) || memberId <= 0) {
    throw new ApiError("شناسهٔ عضو از سرور معتبر نیست", 400);
  }
  return getJsonArray<MemberMembership>(`/members/${memberId}/memberships`, token, signal);
}

// ── تولید برنامه از موتور قواعد (POST /ai/program/generate — G8) ──

export interface GeneratedProgram {
  id: number;
  member_id: number;
  goal: string;
  engine_version: string;
  status: string;
  llm_explanation: string;
  weeks_count?: number;
}

export async function generateProgram(
  memberId: number,
  opts: { goal?: string; level?: string; days_per_week?: number; weeks_count?: number } = {},
  token = getToken(),
): Promise<GeneratedProgram> {
  let resp: Response;
  try {
    resp = await sessionFetch(`${API_BASE}/ai/program/generate`, {
      method: "POST",
      headers: { ...authHeaders(token), "Content-Type": "application/json" },
      body: JSON.stringify({
        member_id: memberId,
        goal: opts.goal ?? "hypertrophy",
        level: opts.level ?? "beginner",
        days_per_week: opts.days_per_week ?? 3,
        weeks_count: opts.weeks_count ?? 4,
        constraints: [],
      }),
    });
  } catch {
    throw new ApiError("اتصال به سرور برقرار نشد", 0);
  }
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) {
    const detail = await resp.json().catch(() => null);
    throw new ApiError(detail?.error?.message ?? `خطای ${resp.status} در تولید برنامه`, resp.status);
  }
  return (await resp.json()) as GeneratedProgram;
}

// ── گردش تأیید برنامه (US-203) ──

async function postJson<T>(
  path: string,
  body: unknown,
  token: string | null,
  signal?: AbortSignal,
): Promise<T> {
  let resp: Response;
  try {
    resp = await sessionFetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: { ...authHeaders(token), "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal,
    });
  } catch (err) {
    // MEM-05: «پاسخ نداد» با «اتصال برقرار نشد» یکی نیست. Abort یعنی مهلت
    // تمام شد و نتیجه نامعلوم است؛ UI باید آن را شکست صریح بداند، نه موفقیت.
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new ApiError("زمان پاسخ سرور گذشت — ثبت نشد", 0);
    }
    throw new ApiError("اتصال به سرور برقرار نشد", 0);
  }
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) {
    const detail = await resp.json().catch(() => null);
    throw new ApiError(detail?.error?.message ?? `خطای ${resp.status}`, resp.status, detail?.error?.code);
  }
  return (await resp.json()) as T;
}

export function approveProgram(programId: number, token = getToken()) {
  return postJson<ProgramSummaryRow>(`/programs/${programId}/approve`, {}, token);
}

export function rejectProgram(programId: number, reason: string, token = getToken()) {
  return postJson<ProgramSummaryRow>(`/programs/${programId}/reject`, { reason }, token);
}

// ── G2 — گزارش حجم هفتگی (volume-landmarks-1.0) ──

export interface VolumeLandmarks {
  muscle: string;
  level: string;
  mv: number;
  mev: number;
  mav_min: number;
  mav_max: number;
  mrv: number;
  hard_set_max_rir: number;
  source: string;
  rule_version: string;
}

export interface VolumeMuscleRow {
  muscle: string;
  level: string;
  planned_sets: number;
  effective_sets: number;
  source_of_number: "planned" | "reported_hard_sets" | string;
  data_state: "no_feedback" | "reported" | string;
  hard_sets: number;
  soft_sets: number;
  unknown_rir_sets: number;
  landmarks: VolumeLandmarks;
  status: string;
  suggestion: { delta_sets: number; reason: string; rule_version: string };
  rule_version: string;
}

export interface VolumeReport {
  member_id: number;
  program_id: number | null;
  week_number?: number;
  level: string;
  muscles: VolumeMuscleRow[];
  reason: string;
  rule_version: string;
}

export function fetchMemberVolume(
  memberId: number,
  level: VolumeLevel = "intermediate",
  token = getToken(),
  signal?: AbortSignal,
) {
  return getJson<VolumeReport>(
    `/programs/member/${memberId}/volume?level=${level}`,
    token,
    signal,
  );
}

// ── Q6 — پرداخت حضوری (فاز ۳: درگاه اینترنتی حذف شد) ──

export interface PaymentRow {
  id: number;
  member_id: number;
  amount_rial: number;
  method: string;
  status: string;
  reference_id: string;
  refund_reference?: string | null;
  gateway_authority?: string;
  description: string;
  paid_at: string | null;
}

export function createPayment(
  body: {
    member_id: number;
    amount_rial: number;
    method: string;
    description?: string;
    coupon_code?: string;
  },
  token = getToken(),
) {
  return postJson<PaymentRow>("/payments", body, token);
}

/** G2 — کد تخفیف: درصدی یا مبلغ ثابت، با انقضا و سقف استفاده. */
export interface CouponRow {
  id: number;
  code: string;
  kind: "percent" | "fixed";
  value: number;
  expires_at: string | null;
  max_uses: number | null;
  used_count: number;
  is_active: boolean;
}

export interface CouponInput {
  code: string;
  kind: "percent" | "fixed";
  value: number;
  expires_at?: string | null;
  max_uses?: number | null;
}

export function listCoupons(token = getToken()) {
  return getJsonArray<CouponRow>("/payments/coupons", token);
}

export function createCoupon(input: CouponInput, token = getToken()) {
  return postJson<CouponRow>("/payments/coupons", input, token);
}

export interface Receipt {
  payment_id: number;
  member_id: number;
  amount_rial: number;
  paid_at: string | null;
  reference_id: string;
  refund_reference?: string | null;
  status?: string;
  [k: string]: unknown;
}

export function fetchReceipt(paymentId: number, token = getToken(), signal?: AbortSignal) {
  return getJson<Receipt>(`/payments/${paymentId}/receipt`, token, signal);
}

export function listPayments(token = getToken()) {
  return getJsonArray<PaymentRow>("/payments", token);
}

/** MEM-15 — اعلان درون‌برنامه‌ای عضو (`modules/notification/schemas.py:21-31`). */
export interface MemberNotification {
  id: number;
  member_id: number;
  /** `db/models/notification.py:22` — پیش‌فرض `inapp`؛ کانال تحویل واقعی نیست. */
  channel: string;
  title: string;
  body: string;
  kind: string;
  read_at: string | null;
  created_at: string;
}

export function fetchMyNotifications(
  memberId: number,
  unreadOnly = false,
  token = getToken(),
  signal?: AbortSignal,
) {
  const query = unreadOnly ? "?unread_only=true" : "";
  return getJsonArray<MemberNotification>(
    `/notifications/member/${memberId}${query}`,
    token,
    signal,
  );
}

export function markNotificationRead(
  notificationId: number,
  token = getToken(),
  signal?: AbortSignal,
) {
  return postJson<MemberNotification>(
    `/notifications/${notificationId}/read`,
    {},
    token,
    signal,
  );
}

/** MEM-12 — پرداخت‌های خود عضو (سرور با نقش `member` فقط ردیف‌های خودش را می‌دهد). */
export function fetchMyPayments(token = getToken(), signal?: AbortSignal) {
  return getJsonArray<PaymentRow>("/payments", token, signal);
}

export interface ReceiptUploadResult {
  receipt_id: number;
  review_id: string;
  payment_id: number;
  status: string;
  expires_at: string;
  size_bytes: number;
  mime: string;
}

/**
 * خطای آپلود فیش با `code` سرور — تا UI بتواند دلیل دقیق (نوع/حجم/تکرار) را بگوید.
 *
 * چرا کلاس جدا: `ApiError` فقط پیام و status دارد و تغییر امضای آن روی همهٔ
 * فراخوانی‌های موجود اثر می‌گذاشت.
 */
export class ReceiptUploadError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: string,
  ) {
    super(message);
  }
}

/**
 * MEM-12 — آپلود فیش کارت‌به‌کارت (`POST /payments/{id}/receipt`).
 *
 * قرارداد سرور (`modules/payments/router.py:118-141`): پاسخ **202** و
 * `status="in_review"`؛ یعنی فیش در صف بازبینی است، نه تأیید واریز.
 * نوع/حجم و محتوای فایل در سرور سنجیده می‌شود (`receipts.py:49-82`).
 */
export async function uploadPaymentReceipt(
  paymentId: number,
  file: File,
  token = getToken(),
): Promise<ReceiptUploadResult> {
  const form = new FormData();
  form.append("file", file);
  const resp = await sessionFetch(`${API_BASE}/payments/${paymentId}/receipt`, {
    method: "POST",
    headers: authHeaders(token),
    body: form,
  });
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) {
    let code = "";
    let message = "";
    try {
      const body = (await resp.json()) as { error?: { code?: string; message?: string } };
      code = body.error?.code ?? "";
      message = body.error?.message ?? "";
    } catch {
      /* بدنه JSON نبود */
    }
    throw new ReceiptUploadError(
      message || "آپلود فیش انجام نشد؛ نوع یا حجم فایل را بررسی کنید",
      resp.status,
      code,
    );
  }
  return (await resp.json()) as ReceiptUploadResult;
}

export function refundPayment(paymentId: number, token = getToken()) {
  return postJson<PaymentRow>(`/payments/${paymentId}/refund`, {}, token);
}

export function failPayment(paymentId: number, token = getToken()) {
  return postJson<PaymentRow>(`/payments/${paymentId}/fail`, {}, token);
}

export function verifyPayment(paymentId: number, referenceId: string, token = getToken()) {
  return postJson<PaymentRow>(`/payments/${paymentId}/verify`, { reference_id: referenceId }, token);
}

// ── autoreg-1.0 — وزنهٔ پیشنهادی ست بعدی (POST /ai/suggest-weight) ──

export interface WeightSuggestion {
  next_weight: number;
  action: "increase" | "decrease" | "hold";
  reason: string;
  rule_version: string;
}

export function suggestNextWeight(
  payload: { last_weight: number; reps_done: number; target_reps: number; rpe?: number | null },
  token = getToken(),
) {
  return postJson<WeightSuggestion>("/ai/suggest-weight", payload, token);
}

// ── G9 — کتابخانهٔ حرکات با تصویر (free-exercise-db، Unlicense) ──

export interface ExerciseRow {
  exercise_id: number;
  name_fa: string;
  name_en: string;
  muscle_group: string;
  equipment: string;
  difficulty: string;
  instructions_fa: string;
  image_url: string;
  image_url_alt: string;
  /** M60/R6 — انیمیشن اجرا؛ خالی یعنی ساخته نشده (به image_url برگرد). */
  gif_url: string;
}

export function browseExercises(
  muscleGroup: string | null = null,
  query = "",
  token = getToken(),
  signal?: AbortSignal,
  offset = 0,
) {
  const params = new URLSearchParams();
  if (muscleGroup) params.set("muscle_group", muscleGroup);
  if (query) params.set("q", query);
  if (offset > 0) params.set("offset", String(offset));
  const qs = params.toString();
  return getJsonArray<ExerciseRow>(`/library/exercises${qs ? `?${qs}` : ""}`, token, signal);
}

export type VolumeLevel = "beginner" | "intermediate" | "advanced";

// ── G5 — ثبت غذای روزانه ──

export interface FoodRow {
  id: number;
  name_fa: string;
  category: string;
  kcal_per_100g: number;
  protein_g_per_100g: number;
  carbs_g_per_100g: number;
  fat_g_per_100g: number;
  dry_or_raw: boolean;
}

export interface FoodLogItem {
  id: number;
  food_id: number;
  name_fa: string;
  grams: number;
  meal_slot: string;
  kcal: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  warning: string;
}

export interface DailyNutrition {
  member_id: number;
  date: string;
  items: FoodLogItem[];
  totals: { kcal: number; protein_g: number; carbs_g: number; fat_g: number };
  by_slot: Record<string, { kcal: number; protein_g: number; count: number }>;
  target: { kcal: number; protein_g: number; carbs_g: number; fat_g: number };
  target_source: "approved_plan" | "none" | string;
  plan_id: number | null;
  data_state: "logged" | "nothing_logged" | string;
  reason: string;
  rule_version: string;
}

export interface FoodLogResult {
  logged: number;
  rejected: { index: number; reason: string }[];
  reason: string;
  rule_version: string;
}

export function searchFoods(query: string, token = getToken(), signal?: AbortSignal) {
  return getJsonArray<FoodRow>(
    `/nutrition/foods?q=${encodeURIComponent(query)}&limit=25`,
    token,
    signal,
  );
}

export function logFood(
  memberId: number,
  entries: { food_id: number; grams: number; meal_slot: string; logged_for_date: string }[],
  token = getToken(),
) {
  return postJson<FoodLogResult>("/nutrition/food-logs", { member_id: memberId, entries }, token);
}

export function fetchDailyNutrition(
  memberId: number,
  date: string,
  token = getToken(),
  signal?: AbortSignal,
) {
  return getJson<DailyNutrition>(
    `/nutrition/food-logs/member/${memberId}/daily?date=${date}`,
    token,
    signal,
  );
}

// ── G3 — تغذیهٔ سازگار ──

export interface AdaptiveReport {
  member_id: number;
  goal: string;
  current_target_kcal: number | null;
  plan_id: number | null;
  estimate: {
    tdee_kcal: number | null;
    confidence: "high" | "medium" | "low" | "insufficient" | string;
    data_state: string;
    mean_intake_kcal: number | null;
    weight_change_kcal_per_day?: number;
    reason: string;
    trend: {
      slope_kg_per_week: number | null;
      smoothed_start_kg: number | null;
      smoothed_end_kg: number | null;
      days_used: number;
      span_days: number;
      confidence: string;
      reason: string;
      notes: string[];
    };
    assumptions?: string[];
    rule_version: string;
  };
  suggestion: {
    suggested_target_kcal: number | null;
    delta_kcal: number;
    action: "increase" | "decrease" | "keep" | "none" | string;
    capped?: boolean;
    reason: string;
    rule_version: string;
  };
  data_counts: { weight_entries: number; intake_days: number };
  latest_weight_kg: number | null;
  rule_version: string;
}

export interface WeightLogResult {
  logged: number;
  updated: number;
  rejected: { index: number; reason: string }[];
  reason: string;
  rule_version: string;
}

export function fetchAdaptiveReport(memberId: number, token = getToken(), signal?: AbortSignal) {
  return getJson<AdaptiveReport>(
    `/nutrition/member/${memberId}/adaptive`,
    token,
    signal,
  );
}

export function logWeight(
  memberId: number,
  entries: { weight_kg: number; logged_for_date: string }[],
  token = getToken(),
) {
  return postJson<WeightLogResult>("/nutrition/weight-logs", { member_id: memberId, entries }, token);
}

// ── G6 — روند JP7 ──

export interface Jp7Point {
  id: number;
  measured_at: string | null;
  sum_mm: number;
  sites: Record<string, number>;
  body_fat_pct: number | null;
}

export interface Jp7Trend {
  member_id: number;
  measurements: Jp7Point[];
  trend: {
    first_at: string | null;
    last_at: string | null;
    span_days: number;
    first_sum_mm: number;
    last_sum_mm: number;
    delta_mm: number;
    delta_mm_per_week: number | null;
    biggest_change_site: string;
    biggest_change_mm: number;
  } | null;
  site_deltas?: Record<string, { first_mm: number; last_mm: number; delta_mm: number }>;
  interpretation: {
    status: "stable" | "decreasing" | "increasing" | "insufficient" | string;
    headline: string;
    detail: string;
    confidence: string;
    threshold_mm?: number;
    suggestion?: string;
  };
  data_state: string;
  body_fat_note: string;
  rule_version: string;
}

export function fetchJp7Trend(memberId: number, token = getToken(), signal?: AbortSignal) {
  return getJson<Jp7Trend>(`/assessments/jp7/member/${memberId}/trend`, token, signal);
}

// ── MEM-08 / PWA-37 — تغذیهٔ عضو: برنامه، وعده و ثبت روزانه از سه قرارداد جدا ──
//
// قرارداد (با grep -n): `modules/nutrition/schemas.py:38-51` (`PlanOut` با
// `daily_kcal`/`protein_g`/`carbs_g`/`fat_g`/`meals[]`) و
// `modules/nutrition/service.py:169-284` (`daily_summary` با `data_state`,
// `target_source`, `totals`, `target`, `rule_version`). واحد کلید جدا نیست؛ در نام فیلد است.

export interface NutritionPlanMeal {
  id: number;
  meal_slot: string;
  name_fa: string;
  kcal: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
}

export interface NutritionPlan {
  id: number;
  member_id: number;
  coach_id: number | null;
  status: string;
  daily_kcal: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  engine_version: string;
  llm_explanation: string;
  meals: NutritionPlanMeal[];
}

export interface FoodLogItem {
  id: number;
  food_id: number;
  name_fa: string;
  grams: number;
  meal_slot: string;
  kcal: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  warning: string;
}

export interface DailyFoodLog {
  member_id: number;
  date: string;
  items: FoodLogItem[];
  totals: { kcal: number; protein_g: number; carbs_g: number; fat_g: number };
  by_slot: Record<string, { kcal: number; protein_g: number; count: number }>;
  target: { kcal: number; protein_g: number; carbs_g: number; fat_g: number };
  target_source: "approved_plan" | "none" | string;
  plan_id: number | null;
  data_state: "logged" | "nothing_logged" | string;
  reason: string;
  rule_version: string;
}

export function fetchMemberNutritionPlans(memberId: number, token = getToken(), signal?: AbortSignal) {
  return getJsonArray<NutritionPlan>(`/nutrition/plans/member/${memberId}`, token, signal);
}

export function fetchDailyFoodLog(memberId: number, day?: string, token = getToken(), signal?: AbortSignal) {
  const suffix = day ? `?date=${encodeURIComponent(day)}` : "";
  return getJson<DailyFoodLog>(`/nutrition/food-logs/member/${memberId}/daily${suffix}`, token, signal);
}

// ── MEM-09 / PWA-38 — کلاس و رزرو: ظرفیت از سرور، نه از دکمهٔ disabled ──
//
// قرارداد (با grep -n): `modules/classes/service.py:198-211` هر کلاس را با
// `capacity`/`confirmed`/`waitlisted`/`seats_left`، و برای عضو با
// `member_booking_status` برمی‌گرداند؛ رزرو/لغو در `service.py:66-120` با قفل
// و خطای صریح `already_booked`.

export interface GymClassRow {
  id: number;
  name: string;
  capacity: number;
  schedule_text: string;
  coach_id: number | null;
  confirmed: number;
  waitlisted: number;
  seats_left: number;
  member_booking_status?: "confirmed" | "waitlisted" | null;
  member_booking_name?: string | null;
}

export interface ClassBookingResult {
  id: number;
  status: string;
  member_name?: string;
}

export function fetchClasses(token = getToken(), signal?: AbortSignal) {
  return getJsonArray<GymClassRow>("/classes", token, signal);
}

export function bookClass(classId: number, memberId: number, token = getToken()) {
  return postJson<ClassBookingResult>("/classes/book", { class_id: classId, member_id: memberId }, token);
}

export function cancelClassBooking(classId: number, memberId: number, token = getToken()) {
  return postJson<ClassBookingResult>("/classes/cancel", { class_id: classId, member_id: memberId }, token);
}

// ── F10-13: فهرست نام‌دار رزروها و لیست انتظار یک کلاس ──

export interface ClassRosterRow {
  booking_id: number;
  member_id: number;
  full_name: string;
  status: string;
  booked_at: string | null;
}

export interface ClassRoster {
  class_id: number;
  name: string;
  capacity: number;
  confirmed_count: number;
  waitlisted_count: number;
  seats_left: number;
  confirmed: ClassRosterRow[];
  waitlisted: ClassRosterRow[];
  rule_version: string;
}

export function fetchClassRoster(
  classId: number,
  token = getToken(),
  signal?: AbortSignal,
) {
  return getJson<ClassRoster>(`/classes/${classId}/roster`, token, signal);
}

// ── MEM-10 / PWA-39 — QR حضور: توکن کوتاه‌عمر + تاریخچهٔ چک‌این خود عضو ──
//
// قرارداد (با grep -n): `modules/face_id/router.py:70-80` توکن امضاشده می‌دهد
// (`app/security/jwt.py:40-56`: `type="checkin_qr"`, `jti`, `exp=+2min`) و
// `router.py:83-126` ریدیم را با `ensure_member_scope` و گارد replay انجام می‌دهد
// (کد `qr_replayed`، ۴۰۹؛ ایندکس یکتا `uq_checkins_qr_jti_hash` در
// `db/models/face_id.py:52`). تاریخچه: `GET /membership/me/checkins`
// (`modules/membership/service.py:97-141`) با `has_more` و صفحه‌بندی offset.

export interface CheckinQrToken {
  payload: string;
  member_id: number;
}

export interface MyCheckinRow {
  checkin_id: number;
  method: string;
  result: string;
  denial_reason: string;
  checked_in_at: string | null;
  checked_out_at: string | null;
  is_open: boolean;
}

export interface MyCheckinHistory {
  items: MyCheckinRow[];
  limit: number;
  offset: number;
  has_more: boolean;
  rule_version: string;
  generated_at: string;
}

export function fetchCheckinQrToken(token = getToken(), signal?: AbortSignal) {
  return getJson<CheckinQrToken>("/face/qr-token", token, signal);
}

export function fetchMyCheckins(limit = 10, offset = 0, token = getToken(), signal?: AbortSignal) {
  return getJson<MyCheckinHistory>(`/membership/me/checkins?limit=${limit}&offset=${offset}`, token, signal);
}

// ── F10-04: چک‌این دستی پذیرش با کلید idempotency صف آفلاین ──

export interface ManualCheckinResult {
  id: number;
  member_id: number;
  method: string;
  result: string;
  denial_reason: string;
  created_at: string;
  client_request_id?: string | null;
}

export function createManualCheckin(
  memberId: number,
  clientRequestId: string,
  token = getToken(),
) {
  return postJson<ManualCheckinResult>(
    "/face/checkin",
    { member_id: memberId, method: "manual", client_request_id: clientRequestId },
    token,
  );
}

// ── F10-10: چک‌لیست راه‌اندازی اولیهٔ باشگاه ──

export interface SetupStep {
  key: string;
  label: string;
  done: boolean;
  count: number;
  page: string;
}

export interface SetupChecklist {
  rule_version: string;
  steps: SetupStep[];
  done_count: number;
  total: number;
  completed: boolean;
  next_step: string | null;
  generated_at: string;
}

export function fetchSetupChecklist(token = getToken(), signal?: AbortSignal) {
  return getJson<SetupChecklist>("/admin/setup-checklist", token, signal);
}

// ── F10-12: کارت‌های «نیازمند توجه» + ثبت JP7 ──

export interface AttentionItem {
  member_id?: number;
  title: string;
  detail: string;
  days_left?: number;
}

export interface AttentionCard {
  key: string;
  title: string;
  hint: string;
  severity: string;
  count: number;
  page: string;
  items: AttentionItem[];
}

export interface AttentionReport {
  rule_version: string;
  expiring_days: number;
  cards: AttentionCard[];
  total_items: number;
  generated_at: string;
}

export function fetchAttention(token = getToken(), signal?: AbortSignal) {
  return getJson<AttentionReport>("/admin/attention", token, signal);
}

export const JP7_SITES = [
  "chest",
  "triceps",
  "subscapular",
  "suprailiac",
  "abdomen",
  "thigh",
  "calf",
] as const;

export interface Jp7MeasurementInput {
  member_id: number;
  age: number;
  gender: "male" | "female";
  skinfolds_mm: Record<string, number>;
}

export interface Jp7Measurement {
  id: number;
  member_id: number;
  age: number;
  gender: string;
  skinfolds_mm: string;
  body_fat_pct: number | null;
  equation_version: string;
  quality: string | null;
  method: string | null;
  measured_at: string;
}

export function recordJp7(input: Jp7MeasurementInput, token = getToken()) {
  return postJson<Jp7Measurement>("/assessments/jp7", input, token);
}

// ── F10-07: گزارش ناهنجاری مالی ──

export interface FinanceAnomalyAuditRow {
  audit_id: number;
  action?: string;
  entity_type?: string;
  entity_id: number | null;
  actor_user_id: number | null;
  detail: Record<string, unknown>;
  created_at: string | null;
  kind?: string;
}

export interface FinanceAnomalyDiscount {
  payment_id: number;
  member_id: number;
  amount_rial: number;
  discount_rial: number;
  coupon_code: string;
  status: string;
  created_at: string | null;
}

export interface FinanceAnomalyRefund {
  payment_id: number;
  member_id: number;
  amount_rial: number;
  refund_reference: string;
  refunded_at: string | null;
  method: string;
}

export interface FinanceAnomalies {
  rule_version: string;
  generated_at: string;
  counts: {
    discounts: number;
    price_changes: number;
    refunds: number;
    suspicious_corrections: number;
  };
  discounts: FinanceAnomalyDiscount[];
  price_changes: FinanceAnomalyAuditRow[];
  refunds: FinanceAnomalyRefund[];
  suspicious_corrections: FinanceAnomalyAuditRow[];
}

export function fetchFinanceAnomalies(token = getToken(), signal?: AbortSignal) {
  return getJson<FinanceAnomalies>("/payments/finance/anomalies", token, signal);
}

/** G12 — مرور جدول غذایی با فیلتر دسته (بدون جستجو = همهٔ غذاها). */
export function browseFoods(
  query: string,
  limit = 100,
  token = getToken(),
  signal?: AbortSignal,
) {
  return getJsonArray<FoodRow>(
    `/nutrition/foods?q=${encodeURIComponent(query)}&limit=${limit}`,
    token,
    signal,
  );
}

// ── G13 — آمادگی/خستگی ──

export interface ReadinessSignal {
  name: string;
  value: number | null;
  score: number | null;
  reason: string;
}

export interface ReadinessReport {
  member_id: number;
  program_id: number | null;
  readiness: {
    score: number | null;
    band: "ready" | "monitor" | "fatigued" | "insufficient" | string;
    recommendation: "increase" | "keep" | "deload" | "insufficient" | string;
    volume_delta_sets: number;
    signals: ReadinessSignal[];
    missing_signals: string[];
    reason: string;
    weights: Record<string, number>;
    thresholds: {
      deload_below: number;
      recovery_below: number;
      rir_tolerance: number;
      volume_spike_ratio: number;
    };
    actionable?: boolean;
    rule_version: string;
  } | null;
  data_counts?: { feedback_rows: number; sets_last_7_days: number; sets_prior_7_days: number };
  reason: string;
  note?: string;
  rule_version: string;
}

export function fetchReadiness(memberId: number, token = getToken(), signal?: AbortSignal) {
  return getJson<ReadinessReport>(`/programs/member/${memberId}/readiness`, token, signal);
}

// ── MEM-04 / PWA-33 — برنامهٔ عضو از قرارداد واقعی (GET /programs/member/{member_id}) ──
//
// شکل پاسخ همان `ProgramOut` بک‌اند است. نکتهٔ صادقانه: این قرارداد «شمارهٔ نسخهٔ
// عددی» و «تاریخ شروع/پایان برنامه» ندارد؛ تنها نسخهٔ موجود `engine_version` است
// و تنها تاریخ، `approved_at`. پس UI هم چیزی از خودش نمی‌سازد.

export interface MemberProgramExercise {
  id: number;
  exercise_id: number;
  day: number;
  order: number;
  sets: number;
  reps: string;
  load_pct: number;
  rest_seconds: number;
  notes: string;
}

export interface MemberProgramWeek {
  id: number;
  week_number: number;
  focus: string;
  exercises: MemberProgramExercise[];
}

export interface MemberProgram {
  id: number;
  member_id: number;
  coach_id: number | null;
  status: "draft" | "approved" | "rejected" | string;
  goal: string;
  engine_version: string;
  llm_explanation: string;
  reject_reason: string;
  approved_at: string | null;
  approved_by: number | null;
  /** Q7 — JSON غربالگری ایمنی؛ «{}» یعنی غربالگری نشده، نه بی‌خطر. */
  safety_flags?: string;
  weeks: MemberProgramWeek[];
}

export function fetchMemberPrograms(memberId: number, token = getToken(), signal?: AbortSignal) {
  return getJsonArray<MemberProgram>(`/programs/member/${memberId}`, token, signal);
}

// ── MEM-05 / PWA-34 — ثبت بازخورد ست با کلید idempotent موجود ──
//
// دو قرارداد در backend هست و تفاوتشان مهم است:
//   • `POST /programs/set-feedback` هیچ کلید idempotency/شمارهٔ نسخه ندارد و هر
//     ردیف را append می‌کند ⇒ ارسال دوباره = رکورد تکراری. برای نوشتن استفاده نمی‌شود.
//   • `POST /programs/sync/set-feedback` کلید `device_id:client_id` + `updated_at`
//     دارد و LWW اعمال می‌کند ⇒ همان نوشتهٔ دوباره «unchanged» می‌شود، نه رکورد تازه.
// این helper فقط دومی را صدا می‌زند.

export interface SetFeedbackSyncItem {
  client_id: string;
  device_id: string;
  updated_at: string;
  program_id: number | null;
  movement_id: string;
  weight: number;
  target_reps: number;
  reps_done: number;
  rir?: number | null;
  soreness?: number | null;
  notes?: string;
}

export interface SetFeedbackSyncResult {
  member_id: number;
  counts: Record<string, number>;
  results: Array<{ entity_key: string; action: string; winner: string }>;
  applied_keys: string[];
  unchanged_keys: string[];
  note?: string;
  rule_version: string;
}

export function syncSetFeedback(
  memberId: number,
  items: SetFeedbackSyncItem[],
  token = getToken(),
  signal?: AbortSignal,
) {
  return postJson<SetFeedbackSyncResult>(
    "/programs/sync/set-feedback",
    { member_id: memberId, items },
    token,
    signal,
  );
}

// ── G8 — چت مربی–شاگرد ──

export interface ChatConversation {
  id: number;
  member_id: number;
  coach_id: number;
  subject: string;
  status: "open" | "closed" | string;
  last_message_at: string | null;
  created_at: string | null;
}

export interface ChatMessage {
  id: number;
  conversation_id: number;
  sender_id: number;
  sender_role: "member" | "coach" | string;
  body: string;
  is_system: boolean;
  read_at: string | null;
  created_at: string | null;
}

export interface ChatMessages {
  conversation_id: number;
  messages: ChatMessage[];
  unread_count: number;
  rule_version: string;
}

export function fetchConversations(memberId?: number, token = getToken(), signal?: AbortSignal) {
  const q = memberId !== undefined ? `?member_id=${memberId}` : "";
  return getJsonArray<ChatConversation>(`/chat/conversations${q}`, token, signal);
}

export function openConversation(
  memberId: number,
  subject: string,
  token = getToken(),
) {
  return postJson<ChatConversation>(
    "/chat/conversations",
    { member_id: memberId, subject },
    token,
  );
}

export function fetchMessages(
  conversationId: number,
  token = getToken(),
  signal?: AbortSignal,
) {
  return getJson<ChatMessages>(
    `/chat/conversations/${conversationId}/messages`,
    token,
    signal,
  );
}

export function sendMessage(
  conversationId: number,
  body: string,
  token = getToken(),
) {
  return postJson<ChatMessage>(
    `/chat/conversations/${conversationId}/messages`,
    { body },
    token,
  );
}

export function markConversationRead(conversationId: number, token = getToken()) {
  return postJson<{ marked_read: number; rule_version: string }>(
    `/chat/conversations/${conversationId}/read`,
    {},
    token,
  );
}

// ── M54-c1 — آنالیز سگمنتال آنتروپومتریک (D-024) ──

export interface LimbMeasurement {
  id: number;
  member_id: number;
  measured_at: string | null;
  neck_cm: number | null;
  chest_cm: number | null;
  waist_cm: number | null;
  hip_cm: number | null;
  upper_arm_right_cm: number | null;
  upper_arm_left_cm: number | null;
  thigh_right_cm: number | null;
  thigh_left_cm: number | null;
  calf_right_cm: number | null;
  calf_left_cm: number | null;
  quality: string | null;
  notes: string;
}

export interface SegmentalRatio {
  value: number | null;
  band: string;
  reason: string;
  threshold: number;
}

export interface SegmentalAsymmetry {
  right_cm: number;
  left_cm: number;
  delta_cm: number;
  dominant_side: "right" | "left" | "equal";
  band: "normal" | "mild" | "notable";
  reason: string;
  threshold_cm: number;
}

export interface SegmentalReport {
  member_id: number;
  latest: LimbMeasurement | null;
  analysis: {
    ratios: {
      waist_to_height: SegmentalRatio;
      waist_to_hip: SegmentalRatio;
      arm_to_waist: SegmentalRatio;
    };
    asymmetry: {
      upper_arm: SegmentalAsymmetry | null;
      thigh: SegmentalAsymmetry | null;
      calf: SegmentalAsymmetry | null;
    };
    headline: string;
    missing: string[];
    note: string;
    rule_version: string;
  } | null;
  trend: {
    span_days: number;
    changes_cm: Record<string, number | null>;
    biggest_change: string | null;
    headline: string;
    rule_version: string;
  } | null;
  measurements_count: number;
  reason: string;
  note: string;
  rule_version: string;
}

export function fetchSegmentalReport(
  memberId: number,
  token = getToken(),
  signal?: AbortSignal,
) {
  return getJson<SegmentalReport>(
    `/assessments/limb/member/${memberId}/report`,
    token,
    signal,
  );
}

export function recordLimbMeasurement(
  memberId: number,
  values: Record<string, number | null>,
  token = getToken(),
) {
  const body: Record<string, unknown> = { member_id: memberId };
  for (const [k, v] of Object.entries(values)) {
    if (v !== null && v !== undefined && !Number.isNaN(v)) body[k] = v;
  }
  return postJson<LimbMeasurement>("/assessments/limb", body, token);
}

// ── G11 — یادآوری‌های پویا ──

export interface Reminder {
  key: string;
  priority: "high" | "normal";
  title: string;
  body: string;
  due_in_days: number;
  rule: string;
}

export interface ReminderSkipped {
  key: string;
  reason: string;
}

export interface RemindersReport {
  member_id: number;
  generated_at: string;
  reminders: Reminder[];
  skipped: ReminderSkipped[];
  counts: { due: number; skipped: number };
  thresholds: {
    renewal_lead_days: number;
    inactivity_days: number;
    reassess_days: number;
  };
  rule_version: string;
  created_notifications: number;
  data_sources: Record<string, boolean>;
}

export function fetchReminders(
  memberId: number,
  token = getToken(),
  signal?: AbortSignal,
) {
  return getJson<RemindersReport>(
    `/notifications/reminders/member/${memberId}`,
    token,
    signal,
  );
}

// ── M59 — فروشگاه، کیف‌پول، درگاه، دفتر قیمت، درخواست تأیید ──

async function sendJson<T>(
  method: "POST" | "PATCH" | "PUT" | "DELETE",
  path: string,
  body: unknown,
  token: string | null,
): Promise<T> {
  let resp: Response;
  try {
    resp = await sessionFetch(`${API_BASE}${path}`, {
      method,
      headers: { ...authHeaders(token), "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("اتصال به سرور برقرار نشد", 0);
  }
  if (resp.status === 401 || resp.status === 403) await throwAuthOrForbidden(resp);
  if (!resp.ok) {
    const detail = (await resp.json().catch(() => null)) as {
      error?: { message?: string };
    } | null;
    throw new ApiError(detail?.error?.message ?? `خطای ${resp.status}`, resp.status);
  }
  if (resp.status === 204) return undefined as T;
  return (await resp.json()) as T;
}

export interface ShopVariant {
  id: number;
  label: string;
  price_rial: number;
  stock_qty: number;
  is_active: boolean;
}

export interface ShopProduct {
  id: number;
  sku: string;
  title: string;
  subtitle: string;
  description: string;
  price_rial: number;
  compare_at_rial: number | null;
  image_url: string;
  gallery: string[];
  category_id: number;
  stock_qty: number;
  is_active: boolean;
  variants: ShopVariant[];
}

export interface ShopCategory {
  id: number;
  slug: string;
  title: string;
  kind: "equipment" | "supplement" | "apparel" | "service";
  sort_order: number;
  is_active: boolean;
}

export interface CartLine {
  id: number;
  product_id: number;
  variant_id: number | null;
  title: string;
  variant_label: string;
  image_url: string;
  unit_price_rial: number;
  qty: number;
  line_total_rial: number;
}

export interface ShopCart {
  member_id: number;
  items: CartLine[];
  total_rial: number;
  count: number;
}

export interface ShopOrder {
  id: number;
  member_id: number;
  status: "pending" | "paid" | "failed" | "cancelled" | "delivered";
  total_rial: number;
  payment_id: number | null;
  note: string;
  created_at: string;
  items: {
    product_id: number;
    title: string;
    unit_price_rial: number;
    qty: number;
  }[];
}

export interface ShopGateway {
  id: number;
  // OPS-05: درگاه اینترنتی از محصول حذف شده (G37)؛ فقط کارت‌به‌کارت و نقدی.
  kind: "card_to_card" | "cash";
  title: string;
  is_enabled: boolean;
  card_number_masked: string;
  card_holder: string;
  bank_name: string;
  public_key: string;
  instructions: string;
  secret_configured: boolean;
}

export interface PriceRow {
  id: number;
  category: "membership" | "coach_fee" | "program_fee";
  code: string;
  title: string;
  price_rial: number;
  duration_days: number | null;
  gender: string;
  effective_from?: string;
}

export interface ChangeRequest {
  id: number;
  kind: string;
  kind_label: string;
  payload: Record<string, unknown>;
  requested_by: number;
  status: "pending" | "approved" | "rejected";
  reviewed_by: number | null;
  reviewed_at: string | null;
  review_note: string;
  result: Record<string, unknown>;
  created_at: string;
}

/** وضعیت فروشگاه از دید سرور (فاز ۲) — منبع حقیقت باز/بسته بودن. */
export interface ShopStatus {
  mode: "in_person";
  is_open: boolean;
  reason: "open" | "outside_hours" | "weekly_holiday";
  opens_at: string;
  closes_at: string;
  timezone: string;
  closed_weekdays: number[];
  online_purchase: boolean;
  checked_at: string;
}

export const fetchShopStatus = (token = getToken(), signal?: AbortSignal) =>
  getJson<ShopStatus>("/shop/status", token, signal);

export const fetchShopProducts = (
  params: { category?: string; kind?: string; search?: string } = {},
  token = getToken(),
  signal?: AbortSignal,
) => {
  const qs = new URLSearchParams();
  if (params.category) qs.set("category", params.category);
  if (params.kind) qs.set("kind", params.kind);
  if (params.search) qs.set("search", params.search);
  const suffix = qs.toString() ? `?${qs}` : "";
  return getJsonArray<ShopProduct>(`/shop/products${suffix}`, token, signal);
};

export const fetchShopCategories = (token = getToken(), signal?: AbortSignal) =>
  getJsonArray<ShopCategory>("/shop/categories", token, signal);

export const fetchCart = (token = getToken(), signal?: AbortSignal) =>
  getJson<ShopCart>("/shop/cart", token, signal);

export const addCartItem = (
  productId: number,
  qty = 1,
  variantId: number | null = null,
  token = getToken(),
) => sendJson<ShopCart>("POST", "/shop/cart", { product_id: productId, qty, variant_id: variantId }, token);

export const updateCartItem = (itemId: number, qty: number, token = getToken()) =>
  sendJson<ShopCart>("PATCH", `/shop/cart/${itemId}`, { qty }, token);

export const removeCartItem = (itemId: number, token = getToken()) =>
  sendJson<ShopCart>("DELETE", `/shop/cart/${itemId}`, undefined, token);

export const checkoutCart = (method: "wallet" | "card" | "cash" = "wallet", token = getToken()) =>
  sendJson<{ order_id: number; status: string; total_rial: number; payment_id: number | null }>(
    "POST",
    "/shop/checkout",
    { method },
    token,
  );

export const fetchShopOrders = (token = getToken(), signal?: AbortSignal) =>
  getJsonArray<ShopOrder>("/shop/orders", token, signal);

export interface OrderReceipt {
  receipt_no: string;
  order_id: number;
  member_id: number;
  member_name: string | null;
  status: ShopOrder["status"];
  note: string;
  created_at: string | null;
  lines: {
    product_id: number;
    title: string;
    variant: string | null;
    unit_price_rial: number;
    qty: number;
    line_total_rial: number;
  }[];
  items_total_rial: number;
  total_rial: number;
  payment: {
    id: number;
    method: string;
    status: string;
    reference_id: string | null;
    paid_at: string | null;
  } | null;
  issued_at: string;
  branch: string;
}

/**
 * رسید سفارش (M60/R5).
 *
 * چرا مسیر جدا از `/shop/orders`: آن پاسخ برای لیست است (فقط عنوان/تعداد)،
 * این یکی اقلام با واریانت + وضعیت پرداخت + نام عضو را می‌دهد — همان چیزی
 * که انباردار برای تحویل چاپ می‌کند. کنترل مالکیت سمت سرور است.
 */
export const fetchOrderReceipt = (orderId: number, token = getToken(), signal?: AbortSignal) =>
  getJson<OrderReceipt>(`/shop/orders/${orderId}/receipt`, token, signal);

export const markOrderStatus = (orderId: number, status: ShopOrder["status"], token = getToken()) =>
  sendJson<{ id: number; status: string }>("PATCH", `/shop/orders/${orderId}`, { status }, token);

export const fetchGateways = (token = getToken(), signal?: AbortSignal) =>
  getJsonArray<ShopGateway>("/shop/gateways", token, signal);

export interface GatewayInput {
  kind: ShopGateway["kind"];
  title: string;
  is_enabled?: boolean;
  /** فقط هنگام نوشتن؛ در پاسخ فقط `card_number_masked` برمی‌گردد. */
  card_number?: string;
  card_holder?: string;
  bank_name?: string;
  public_key?: string;
  secret_key?: string;
  instructions?: string;
}

export const upsertGateway = (
  payload: GatewayInput,
  gatewayId?: number,
  token = getToken(),
) =>
  sendJson<ShopGateway>(
    gatewayId ? "PUT" : "POST",
    gatewayId ? `/shop/gateways/${gatewayId}` : "/shop/gateways",
    payload,
    token,
  );

export const fetchPrices = (category?: PriceRow["category"], token = getToken(), signal?: AbortSignal) =>
  getJsonArray<PriceRow>(`/shop/prices${category ? `?category=${category}` : ""}`, token, signal);

export const savePrice = (
  payload: {
    category: PriceRow["category"];
    code: string;
    title: string;
    price_rial: number;
    duration_days?: number | null;
    gender?: string;
  },
  token = getToken(),
) => sendJson<PriceRow>("POST", "/shop/prices", payload, token);

export const createProduct = (
  payload: {
    title: string;
    sku: string;
    category_id: number;
    price_rial: number;
    image_url?: string;
    stock_qty?: number;
    description?: string;
    variants?: { label: string; price_rial?: number | null; stock_qty?: number }[];
  },
  token = getToken(),
) => sendJson<ShopProduct>("POST", "/shop/products", payload, token);

export const fetchChangeRequests = (token = getToken(), signal?: AbortSignal) =>
  getJsonArray<ChangeRequest>("/shop/change-requests", token, signal);

export const askChangeRequest = (kind: string, payload: Record<string, unknown>, token = getToken()) =>
  sendJson<ChangeRequest>("POST", "/shop/change-requests", { kind, payload }, token);

export const reviewChangeRequest = (
  requestId: number,
  approve: boolean,
  note = "",
  token = getToken(),
) =>
  sendJson<ChangeRequest>("POST", `/shop/change-requests/${requestId}/review`, { approve, note }, token);

// ── فاز ۴ (QF-01) — دستگاه‌های فعال؛ سرور فقط شناسهٔ عمومی نشست می‌دهد ──

export interface DeviceSession {
  id: number;
  device_info: string;
  created_at: string;
  expires_at: string;
  current: boolean;
}

export function fetchSessions(token = getToken(), signal?: AbortSignal) {
  return getJsonArray<DeviceSession>("/auth/sessions", token, signal);
}

/**
 * خروج از همهٔ دستگاه‌ها (US-404). سرور نسخهٔ auth حساب را bump می‌کند، پس
 * **همهٔ** توکن‌های این حساب از جمله نشست همین مرورگر بی‌اعتبار می‌شوند؛ UI
 * پس از پاسخ موفق باید نشست محلی را هم پاک کند.
 */
export function logoutAllSessions(token = getToken()) {
  return sendJson<{ status: string }>("POST", "/auth/logout-all", undefined, token);
}

/** ابطال یک نشست/دستگاه. نشست کاربر دیگر از دید سرور ۴۰۴ است. */
export function revokeSession(sessionId: number, token = getToken()) {
  return sendJson<{ status: string; session_id: number }>(
    "DELETE",
    `/auth/sessions/${sessionId}`,
    undefined,
    token,
  );
}

// ── فاز ۶ (QF-08/QF-09) — صف بازبینی فیش کارت‌به‌کارت ──

export function fetchReviewQueue(token = getToken(), signal?: AbortSignal) {
  return getJsonArray<PaymentRow>("/payments?status=in_review", token, signal);
}

export function approveReceipt(paymentId: number, token = getToken()) {
  return postJson<{ id: number; status: string; membership_id: number | null }>(
    `/payments/${paymentId}/approve`,
    {},
    token,
  );
}

export function rejectReceipt(paymentId: number, reason: string, token = getToken()) {
  return postJson<{ payment_id: number; status: string; review_id: string }>(
    `/payments/${paymentId}/reject`,
    { reason },
    token,
  );
}
