import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { needsPersonalFinancePermission, roleFromToken } from "../lib/roleNav";
import { fetchMe, logoutAllSessions, type Me } from "../lib/api";
import { errorMessage } from "../lib/errors";
import {
  API_BASE,
  SESSION_EXPIRED_EVENT,
  clearSession,
  clearSessionForAccount,
  getAccessToken,
  getRefreshToken,
  logoutSession,
  sessionFetch,
  storeTokenPair,
  verifyOtp,
  type SessionEndOutcome,
  type SessionGuard,
} from "../lib/session";

export type AuthStatus = "checking" | "authenticated" | "unauthenticated";

interface AuthContextValue {
  status: AuthStatus;
  notice: string | null;
  /** پروفایل تأییدشدهٔ `/members/me` از بازیابی نشست؛ MemberAccount دوباره درخواست نمی‌زند. */
  profile: Me | null;
  /** برای admin/manager، عدم پاسخ سرور با «مجوز ندارد» یکی نیست. */
  staffProfileChecked: boolean;
  staffProfileError: string | null;
  refreshStaffProfile: (signal?: AbortSignal) => Promise<Me>;
  signIn: (phone: string, code: string) => Promise<void>;
  signOut: () => Promise<boolean>;
  /**
   * پس از تغییر شماره: نشست محلی را فقط اگر هنوز به همان حساب تعلق دارد می‌بندد.
   * پاسخ دیررسِ `confirm` نباید نشست حساب دیگری را که در این مرورگر باز شده پاک کند.
   */
  finishPhoneChange: (guard: SessionGuard) => Promise<SessionEndOutcome>;
  /** خروج از همهٔ دستگاه‌ها؛ `false` یعنی سرور ابطال را تأیید نکرد و نشست محلی حفظ شد. */
  signOutEverywhere: () => Promise<boolean>;
}

const noProvider: AuthContextValue = {
  status: "authenticated",
  notice: null,
  profile: null,
  staffProfileChecked: false,
  staffProfileError: null,
  refreshStaffProfile: (signal) => fetchMe(undefined, signal),
  signIn: async () => undefined,
  signOut: async () => false,
  finishPhoneChange: async () => "signed-out",
  signOutEverywhere: async () => false,
};
const AuthContext = createContext<AuthContextValue>(noProvider);

const APP_ROLES = new Set(["super_admin", "admin", "manager", "coach", "reception", "member"]);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>("checking");
  const [notice, setNotice] = useState<string | null>(null);
  const [profile, setProfile] = useState<Me | null>(null);
  const [staffProfileChecked, setStaffProfileChecked] = useState(false);
  const [staffProfileError, setStaffProfileError] = useState<string | null>(null);
  const profileGeneration = useRef(0);

  const refreshStaffProfile = useCallback(async (signal?: AbortSignal): Promise<Me> => {
    const generation = profileGeneration.current;
    const role = roleFromToken(getAccessToken());
    const active = () => !signal?.aborted && generation === profileGeneration.current && needsPersonalFinancePermission(role);
    if (active()) setStaffProfileError(null);
    try {
      const identity = await fetchMe(undefined, signal);
      if (identity.role !== role) {
        if (active()) setProfile(null);
        throw new Error("نقش نشست با هویت حساب در سرور هم‌خوان نیست");
      }
      if (active()) {
        setProfile(identity);
        setStaffProfileChecked(true);
      }
      return identity;
    } catch (error) {
      if (active()) setStaffProfileError(errorMessage(error, "تأیید مجوز مالی از سرور ممکن نشد"));
      throw error;
    }
  }, []);

  useEffect(() => {
    let active = true;
    const onSessionExpired = () => {
      profileGeneration.current += 1;
      setProfile(null);
      setStaffProfileChecked(false);
      setStaffProfileError(null);
      setNotice("نشست منقضی یا لغو شده است؛ دوباره وارد شوید.");
      setStatus("unauthenticated");
    };
    window.addEventListener(SESSION_EXPIRED_EVENT, onSessionExpired);

    const restore = async () => {
      if (!getAccessToken() && !getRefreshToken()) {
        if (active) setStatus("unauthenticated");
        return;
      }
      try {
        const response = await sessionFetch(`${API_BASE}/members/me`);
        const role = roleFromToken(getAccessToken());
        if (response.ok) {
          const identity = await response.json().catch(() => null) as (Partial<Me> & { role?: unknown }) | null;
          if (APP_ROLES.has(role) && identity?.role === role) {
            if (active) {
              setProfile(identity as Me);
              if (needsPersonalFinancePermission(role)) {
                setStaffProfileChecked(true);
                setStaffProfileError(null);
              }
              setStatus("authenticated");
            }
            return;
          }
          await logoutSession();
          if (active) {
            setNotice("نقش نشست با هویت حساب در سرور هم‌خوان نیست؛ دوباره وارد شوید.");
            setStatus("unauthenticated");
          }
          return;
        }
        if (response.status >= 500) {
          if (active) {
            setNotice("سرور نتوانست نشست را بررسی کند؛ اتصال را بررسی و دوباره تلاش کنید.");
            setStatus("unauthenticated");
          }
          return;
        }
        clearSession();
        if (active) {
          if (response.status !== 401) setNotice("نشست معتبر نیست؛ دوباره وارد شوید.");
          setStatus("unauthenticated");
        }
      } catch {
        // A network error cannot restore a protected screen; retain credentials for an explicit retry.
        if (active) {
          setNotice("برای بررسی نشست به سرور دسترسی نیست؛ اتصال را بررسی و دوباره وارد شوید.");
          setStatus("unauthenticated");
        }
      }
    };
    void restore();

    return () => {
      active = false;
      window.removeEventListener(SESSION_EXPIRED_EVENT, onSessionExpired);
    };
  }, []);

  const signIn = useCallback(async (phone: string, code: string) => {
    const pair = await verifyOtp(phone, code);
    const role = roleFromToken(pair.access_token);
    if (!APP_ROLES.has(role)) {
      await logoutSession(pair.refresh_token);
      throw new Error("این حساب مجاز به ورود به برنامه نیست");
    }
    storeTokenPair(pair);
    profileGeneration.current += 1;
    setProfile(null);
    setStaffProfileChecked(false);
    setStaffProfileError(null);
    setNotice(null);
    setStatus("authenticated");
  }, []);

  const signOut = useCallback(async () => {
    const revocation = logoutSession();
    // Hide protected UI immediately; the server call only confirms remote revocation.
    profileGeneration.current += 1;
    setProfile(null);
    setStaffProfileChecked(false);
    setStaffProfileError(null);
    setStatus("unauthenticated");
    const serverRevoked = await revocation;
    setNotice(
      serverRevoked
        ? "از حساب خارج شدید."
        : "از این مرورگر خارج شدید، اما لغو نشست سرور تأیید نشد.",
    );
    return serverRevoked;
  }, []);

  const finishPhoneChange = useCallback(async (guard: SessionGuard) => {
    const refreshToken = getRefreshToken();
    const outcome = clearSessionForAccount(guard);
    if (outcome !== "ended") return outcome;
    // `confirm` already revoked every refresh token server-side; this call only
    // reports the outcome and must never delay leaving the protected screens.
    if (refreshToken) void logoutSession(refreshToken);
    profileGeneration.current += 1;
    setProfile(null);
    setStaffProfileChecked(false);
    setStaffProfileError(null);
    setStatus("unauthenticated");
    setNotice("شمارهٔ موبایل تغییر کرد و همهٔ نشست‌ها بسته شد؛ با شمارهٔ جدید وارد شوید.");
    return outcome;
  }, []);

  const signOutEverywhere = useCallback(async () => {
    try {
      await logoutAllSessions();
    } catch {
      // The server still owns valid sessions; keeping local credentials lets the
      // user retry instead of pretending every device was signed out.
      return false;
    }
    clearSession();
    profileGeneration.current += 1;
    setProfile(null);
    setStaffProfileChecked(false);
    setStaffProfileError(null);
    setStatus("unauthenticated");
    setNotice("همهٔ دستگاه‌ها از این حساب خارج شدند؛ دوباره وارد شوید.");
    return true;
  }, []);

  return (
    <AuthContext.Provider
      value={{ status, notice, profile, staffProfileChecked, staffProfileError, refreshStaffProfile, signIn, signOut, finishPhoneChange, signOutEverywhere }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  return useContext(AuthContext);
}
