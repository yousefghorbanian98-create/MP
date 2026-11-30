/**
 * Browser session for Studio: OTP, rotating refresh token, one 401 retry, and logout.
 *
 * MEM-16 / G42 (تصمیم مالک ۲۰۲۶-۱۱-۲۹): توکن‌ها در `sessionStorage` می‌نشینند، نه
 * `localStorage`. تفاوت عملی: بستن تب/پنجره نشست را پایان می‌دهد به‌جای این‌که
 * توکن روزها روی دیسک بماند و هر اسکریپتی در همین origin بخواندش.
 *
 * صداقت دربارهٔ مرز: این هنوز HttpOnly-cookie نیست و در برابر XSSِ همان لحظه
 * محافظت نمی‌کند؛ فقط **ماندگاری** را حذف می‌کند. نشستِ قدیمی که در
 * `localStorage` مانده، در اولین خواندن به `sessionStorage` منتقل و از
 * `localStorage` حذف می‌شود (مهاجرت یک‌بارهٔ بی‌قطع‌شدن کاربر).
 */
import { lockOfflineCache } from "./offlineCache";
import { clearOfflineData } from "./offlinePolicy";
export const API_BASE = "/api/v1";
export const ACCESS_TOKEN_KEY = "mp_token";
export const REFRESH_TOKEN_KEY = "mp_refresh";
export const SESSION_EXPIRED_EVENT = "mp:session-expired";

const AUTH_PATHS_WITHOUT_REFRESH = new Set([
  `${API_BASE}/auth/otp/request`,
  `${API_BASE}/auth/otp/verify`,
  `${API_BASE}/auth/refresh`,
  `${API_BASE}/auth/logout`,
]);

export interface TokenPair {
  access_token: string;
  refresh_token: string;
  token_type?: string;
  user?: { id: number; phone: string; role: string; full_name: string } | null;
}

export interface OtpRequestResult {
  phone: string;
  expires_in: number;
  dev_code?: string | null;
}

export interface PhoneChangeStepResult {
  challenge_id: string;
  expires_in: number;
  dev_code?: string | null;
}

export interface PhoneChangeResult {
  status: "phone_changed";
  phone: string;
}

interface RefreshOutcome {
  succeeded: boolean;
  pair: TokenPair | null;
}

interface RefreshFlight {
  generation: number;
  promise: Promise<RefreshOutcome>;
}

let sessionGeneration = 0;
let refreshInFlight: RefreshFlight | null = null;

function sessionStore(): Storage | undefined {
  try {
    return globalThis.sessionStorage ?? undefined;
  } catch {
    return undefined;
  }
}

function legacyStore(): Storage | undefined {
  try {
    return globalThis.localStorage ?? undefined;
  } catch {
    return undefined;
  }
}

/**
 * خواندن توکن از sessionStorage؛ اگر نبود، از نشست قدیمیِ localStorage و
 * **مهاجرت یک‌باره** (نوشتن در sessionStorage + حذف از localStorage).
 *
 * چرا مهاجرت: بدون آن، هر کاربری که از قبل وارد شده بود بی‌دلیل logout می‌شد.
 * چرا حذف: همان دلیل وجود G42 — توکن نباید روی دیسک بماند.
 */
const TOKEN_KEYS = [ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY] as const;

function migrateLegacySession(): void {
  const session = sessionStore();
  const legacy = legacyStore();
  if (!legacy) return;
  for (const key of TOKEN_KEYS) {
    if (session?.getItem(key) ?? null) {
      // نسخهٔ تازه‌تر در sessionStorage است؛ نسخهٔ قدیمی روی دیسک باید برود.
      legacy.removeItem(key);
      continue;
    }
    const stored = legacy.getItem(key);
    if (!stored) continue;
    try {
      session?.setItem(key, stored);
    } catch {
      // storage پر/مسدود — توکن فقط در حافظهٔ همین صفحه استفاده می‌شود.
    }
    legacy.removeItem(key);
  }
}

function readToken(key: string): string | null {
  // هر دو کلید با هم مهاجرت می‌کنند: جریان «نشست را نگه دار ولی سرور در دسترس
  // نیست» فقط توکن دسترسی را می‌خواند؛ اگر refresh جا بماند، نشست نیمه‌مهاجرت
  // می‌شود و با بستن تب کاربر نشستش را از دست می‌دهد.
  migrateLegacySession();
  return sessionStore()?.getItem(key) ?? null;
}

export function getAccessToken(): string | null {
  return readToken(ACCESS_TOKEN_KEY);
}

export function getRefreshToken(): string | null {
  return readToken(REFRESH_TOKEN_KEY);
}

function persistTokenPair(pair: TokenPair): void {
  const storage = sessionStore();
  if (!storage) throw new Error("ذخیرهٔ نشست در این محیط ممکن نیست");
  storage.setItem(ACCESS_TOKEN_KEY, pair.access_token);
  storage.setItem(REFRESH_TOKEN_KEY, pair.refresh_token);
  // اگر نشستی از قرارداد قبلی مانده، حالا که نسخهٔ تازه نوشته شد حذف می‌شود.
  const legacy = legacyStore();
  legacy?.removeItem(ACCESS_TOKEN_KEY);
  legacy?.removeItem(REFRESH_TOKEN_KEY);
}

export function storeTokenPair(pair: TokenPair): void {
  if (!pair.access_token || !pair.refresh_token) {
    throw new Error("پاسخ ورود توکن دسترسی یا نوسازی ندارد");
  }
  // A fresh login supersedes any refresh response still in flight for the old session.
  sessionGeneration += 1;
  persistTokenPair(pair);
}

export function clearSession(): void {
  // Invalidate refresh work before clearing storage so a late response cannot restore it.
  sessionGeneration += 1;
  sessionStore()?.removeItem(ACCESS_TOKEN_KEY);
  sessionStore()?.removeItem(REFRESH_TOKEN_KEY);
  // نشست قدیمی هم پاک می‌شود تا پس از logout چیزی برای خواندن نماند.
  legacyStore()?.removeItem(ACCESS_TOKEN_KEY);
  legacyStore()?.removeItem(REFRESH_TOKEN_KEY);
}

/** شناسهٔ حساب (`sub`) از payload توکن — فقط تفکیک نشست؛ مجوز همیشه سمت سرور است. */
export function tokenSubject(token: string | null): string | null {
  if (!token) return null;
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const json = JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/"))) as {
      sub?: unknown;
    };
    if (typeof json?.sub === "string" && json.sub !== "") return json.sub;
    if (typeof json?.sub === "number" && Number.isFinite(json.sub)) return String(json.sub);
    return null;
  } catch {
    return null;
  }
}

/**
 * Recognises the account that owned the browser session when a privileged step
 * (phone change) started. The confirm response can arrive after the browser has
 * moved on to a different account, and only this identity check keeps that late
 * callback from clearing or revoking the wrong session.
 */
export interface SessionGuard {
  readonly account: string | null;
}

export type SessionEndOutcome = "ended" | "different-account" | "signed-out";

export function captureSessionGuard(): SessionGuard {
  return { account: tokenSubject(getAccessToken()) };
}

function hasStoredSession(): boolean {
  return Boolean(getAccessToken() || getRefreshToken());
}

/**
 * Ends the local session only when it still belongs to the guarded account.
 * `different-account` is a refusal, not a failure: another account now owns this
 * browser and its credentials must stay untouched. An unreadable token fails
 * closed the same way; the next 401 then ends that dead session normally.
 */
export function clearSessionForAccount(guard: SessionGuard): SessionEndOutcome {
  const current = captureSessionGuard();
  if (!hasStoredSession()) return "signed-out";
  if (current.account === null || current.account !== guard.account) return "different-account";
  clearSession();
  return "ended";
}

function sessionExpired(): void {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
}

async function responseError(response: Response, fallback: string): Promise<Error> {
  try {
    const body = (await response.json()) as {
      error?: { message?: string };
      detail?: string;
    };
    return new Error(body.error?.message ?? body.detail ?? fallback);
  } catch {
    return new Error(fallback);
  }
}

async function readTokenPair(response: Response): Promise<TokenPair> {
  if (!response.ok) throw await responseError(response, `درخواست ناموفق بود (${response.status})`);
  const body = (await response.json()) as Partial<TokenPair>;
  if (typeof body.access_token !== "string" || typeof body.refresh_token !== "string") {
    throw new Error("پاسخ سرور برای نشست معتبر نیست");
  }
  return body as TokenPair;
}

export async function requestOtp(phone: string): Promise<OtpRequestResult> {
  const response = await fetch(`${API_BASE}/auth/otp/request`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone }),
  });
  if (!response.ok) throw await responseError(response, "ارسال کد ورود ناموفق بود");
  return (await response.json()) as OtpRequestResult;
}

export async function verifyOtp(phone: string, code: string): Promise<TokenPair> {
  const response = await fetch(`${API_BASE}/auth/otp/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone, code }),
  });
  return readTokenPair(response);
}

async function readAuthenticatedResponse<T>(response: Response): Promise<T> {
  if (!response.ok) throw await responseError(response, "درخواست احراز هویت ناموفق بود");
  return (await response.json()) as T;
}

export async function requestPhoneChange(newPhone: string): Promise<PhoneChangeStepResult> {
  const response = await sessionFetch(`${API_BASE}/auth/phone-change/request`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ new_phone: newPhone }),
  });
  return readAuthenticatedResponse<PhoneChangeStepResult>(response);
}

export async function verifyOldPhoneChange(
  challengeId: string,
  code: string,
): Promise<PhoneChangeStepResult> {
  const response = await sessionFetch(`${API_BASE}/auth/phone-change/verify-old`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ challenge_id: challengeId, code }),
  });
  return readAuthenticatedResponse<PhoneChangeStepResult>(response);
}

export async function confirmPhoneChange(
  challengeId: string,
  code: string,
): Promise<PhoneChangeResult> {
  const response = await sessionFetch(`${API_BASE}/auth/phone-change/confirm`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ challenge_id: challengeId, code }),
  });
  return readAuthenticatedResponse<PhoneChangeResult>(response);
}

function expireSessionIfCurrent(generation: number, refreshToken: string | null): void {
  if (sessionGeneration !== generation || getRefreshToken() !== refreshToken) return;
  clearSession();
  sessionExpired();
}

async function refreshSessionRequest(
  generation: number,
  refreshToken: string | null,
): Promise<RefreshOutcome> {
  if (!refreshToken) {
    expireSessionIfCurrent(generation, refreshToken);
    return { succeeded: false, pair: null };
  }
  try {
    const response = await fetch(`${API_BASE}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });
    if (!response.ok) {
      expireSessionIfCurrent(generation, refreshToken);
      return { succeeded: false, pair: null };
    }
    const pair = (await response.json()) as Partial<TokenPair>;
    if (typeof pair.access_token !== "string" || typeof pair.refresh_token !== "string") {
      expireSessionIfCurrent(generation, refreshToken);
      return { succeeded: false, pair: null };
    }
    // A logout, new login, or another tab's token rotation makes this response stale.
    if (sessionGeneration !== generation || getRefreshToken() !== refreshToken) {
      return { succeeded: false, pair: null };
    }
    persistTokenPair(pair as TokenPair);
    return { succeeded: true, pair: pair as TokenPair };
  } catch {
    expireSessionIfCurrent(generation, refreshToken);
    return { succeeded: false, pair: null };
  }
}

/** Refresh callers share one request, preventing a burst of 401s rotating one token repeatedly. */
export function refreshSession(): Promise<boolean> {
  const generation = sessionGeneration;
  const existing = refreshInFlight;
  if (existing?.generation === generation) {
    return existing.promise.then((outcome) => outcome.succeeded);
  }

  const refreshToken = getRefreshToken();
  const flight: RefreshFlight = {
    generation,
    promise: Promise.resolve({ succeeded: false, pair: null }),
  };
  refreshInFlight = flight;
  flight.promise = refreshSessionRequest(generation, refreshToken).finally(() => {
    if (refreshInFlight === flight) refreshInFlight = null;
  });
  return flight.promise.then((outcome) => outcome.succeeded);
}

function isAuthEndpoint(input: RequestInfo | URL): boolean {
  const raw = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  try {
    const pathname = new URL(
      raw,
      // WEB-01: پایهٔ تجزیه همیشه یک origin ساختگی است — هیچ میزبان شبکه‌ای در کلاینت نیست.
      typeof window === "undefined" ? "https://studio.invalid" : window.location.href,
    ).pathname;
    return AUTH_PATHS_WITHOUT_REFRESH.has(pathname);
  } catch {
    return false;
  }
}

/**
 * Adds the current bearer token and retries one 401 after refreshing. 403 is never
 * refreshed. Bodies are replayed once; request callers use JSON/text bodies.
 */
function headerRecord(headers?: HeadersInit): Record<string, string> {
  if (!headers) return {};
  if (typeof Headers !== "undefined" && headers instanceof Headers) {
    return Object.fromEntries(headers.entries());
  }
  if (Array.isArray(headers)) return Object.fromEntries(headers);
  return { ...(headers as Record<string, string>) };
}

function setHeader(headers: Record<string, string>, name: string, value: string): void {
  const existing = Object.keys(headers).find((key) => key.toLowerCase() === name.toLowerCase());
  if (existing) delete headers[existing];
  headers[name] = value;
}

function deleteHeader(headers: Record<string, string>, name: string): void {
  const existing = Object.keys(headers).find((key) => key.toLowerCase() === name.toLowerCase());
  if (existing) delete headers[existing];
}

export async function sessionFetch(
  input: RequestInfo | URL,
  init: RequestInit = {},
): Promise<Response> {
  const requestGeneration = sessionGeneration;
  const accessTokenAtRequest = getAccessToken();
  const requestBase = typeof Request !== "undefined" && input instanceof Request ? input.clone() : input;
  const requestHeaders =
    typeof Request !== "undefined" && requestBase instanceof Request
      ? headerRecord(requestBase.headers)
      : {};
  const buildInit = (retry: boolean): RequestInit => {
    const headers = { ...requestHeaders };
    for (const [key, value] of Object.entries(headerRecord(init.headers))) {
      setHeader(headers, key, value);
    }
    if (retry) {
      const token = getAccessToken();
      if (token) setHeader(headers, "Authorization", `Bearer ${token}`);
      else deleteHeader(headers, "Authorization");
    } else if (!Object.keys(headers).some((key) => key.toLowerCase() === "authorization")) {
      const token = getAccessToken();
      if (token) setHeader(headers, "Authorization", `Bearer ${token}`);
    }
    return { ...init, headers };
  };
  const send = (retry: boolean) => {
    const request =
      typeof Request !== "undefined" && requestBase instanceof Request
        ? requestBase.clone()
        : requestBase;
    return fetch(request, buildInit(retry));
  };

  const response = await send(false);
  if (response.status !== 401 || isAuthEndpoint(input)) return response;
  if (sessionGeneration !== requestGeneration) return response;

  // A concurrent request may already have rotated this session's access token.
  // Retry with it instead of rotating the refresh token a second time.
  const accessTokenChanged = getAccessToken() !== accessTokenAtRequest;
  const canRetry = accessTokenChanged
    ? Boolean(getAccessToken())
    : await refreshSession();
  if (!canRetry || sessionGeneration !== requestGeneration) return response;

  const retryAccessToken = getAccessToken();
  const retried = await send(true);
  if (
    retried.status === 401 &&
    sessionGeneration === requestGeneration &&
    getAccessToken() === retryAccessToken
  ) {
    clearSession();
    sessionExpired();
  }
  return retried;
}

/**
 * Always clears the local session **and** every `mp-*` key on this device;
 * the result tells the UI whether server revocation was confirmed.
 *
 * MEM-16: «پس از logout پاک» — پس پاک‌سازی فقط توکن نیست. دلیلش ساده است:
 * برنامهٔ تمرین و تاریخچهٔ حضور دادهٔ شخصی‌اند و روی دستگاه مشترک نباید بمانند.
 */
export async function logoutSession(refreshTokenOverride?: string): Promise<boolean> {
  const refreshToken = refreshTokenOverride ?? getRefreshToken();
  // Remove browser credentials synchronously; server revocation may be slow or fail.
  clearSession();
  clearOfflineData();
  // MEM-16 (دور ۲۵): کلید رمز کش آفلاین هم از حافظه می‌رود؛ دادهٔ رمزشده هم پاک شد.
  lockOfflineCache();
  if (!refreshToken) return false;
  try {
    const response = await fetch(`${API_BASE}/auth/logout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });
    return response.ok;
  } catch {
    return false;
  }
}
