import { useState } from "react";
import { digitsOnly } from "../lib/digits";
import { requestOtp } from "../lib/session";
import { useAuth } from "../auth/AuthContext";
import { LiquidGlass } from "../components/LiquidGlass";
import { BrandMark } from "../components/brand/BrandMark";
import { BrandWordmark } from "../components/brand/BrandWordmark";
import { useGlassPointer } from "../lib/liquidGlass";
import { navigateTo } from "../lib/navigation";

/**
 * ورود با کد یک‌بارمصرف — همان جریان و همان متن‌های آزمون‌شده، با زبان طراحی
 * روشن پوستهٔ عضو (`.mp-app`): کارت سفید بزرگ، ورودی‌های خاکستری کمرنگ و
 * دکمهٔ اصلی سیاهِ قرصی. منطق/خطاها/کد آزمایشی تغییر نکرده‌اند.
 */
export function Login() {
  const { signIn, notice } = useAuth();
  const glassRoot = useGlassPointer<HTMLElement>();
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [requested, setRequested] = useState(false);
  const [expiresIn, setExpiresIn] = useState<number | null>(null);
  const [devCode, setDevCode] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestCode = async () => {
    setError(null);
    if (!/^09\d{9}$/.test(phone)) {
      setError("شمارهٔ موبایل باید ۱۱ رقم و با ۰۹ شروع شود");
      return;
    }
    setBusy(true);
    try {
      const result = await requestOtp(phone);
      setRequested(true);
      setExpiresIn(result.expires_in);
      setDevCode(import.meta.env.DEV ? result.dev_code ?? null : null);
      setCode("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "ارسال کد ناموفق بود");
    } finally {
      setBusy(false);
    }
  };

  const verifyCode = async () => {
    setError(null);
    if (!/^\d{6}$/.test(code)) {
      setError("کد ورود باید شش رقم باشد");
      return;
    }
    setBusy(true);
    try {
      await signIn(phone, code);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ورود ناموفق بود");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main ref={glassRoot} dir="rtl" className="mp-app flex min-h-screen items-center justify-center px-4 py-10">
      <section className="w-full max-w-[420px]" aria-labelledby="login-title">
        <header className="mb-6 flex flex-col items-center text-center">
          <BrandMark size="lg" glow={false} className="mb-3" />
          <BrandWordmark className="mb-2" />
          <h1 id="login-title" className="text-[1.75rem] font-bold leading-tight tracking-[-0.02em]">
            ورود به Muscle Paradise
          </h1>
          <p className="mt-2 text-sm leading-7 text-[#67676f]">
            با کد یک‌بارمصرف وارد حساب عضو یا کارکنان شوید.
          </p>
        </header>

        <LiquidGlass variant="panel" blur={20} displacement={54} className="p-5 sm:p-6">
          <div className="space-y-4">
            <label className="block space-y-1.5 text-sm">
              <span className="text-[13px] font-medium text-[#67676f]">شمارهٔ موبایل</span>
              <input
                autoComplete="tel"
                inputMode="tel"
                dir="ltr"
                maxLength={11}
                value={phone}
                onChange={(event) => setPhone(digitsOnly(event.target.value).replace(/\D/g, ""))}
                className="focus-ring w-full rounded-2xl border border-[#14141a]/10 px-3.5 py-3 text-[15px] text-[#14141a] outline-none"
                placeholder="09121234567"
                aria-label="شمارهٔ موبایل"
              />
            </label>

            {!requested ? (
              <button
                type="button"
                className="btn-primary w-full px-4 py-3 text-[15px] disabled:cursor-not-allowed disabled:opacity-50"
                onClick={() => void requestCode()}
                disabled={busy}
              >
                {busy ? "در حال ارسال…" : "دریافت کد ورود"}
              </button>
            ) : (
              <>
                <label className="block space-y-1.5 text-sm">
                  <span className="text-[13px] font-medium text-[#67676f]">کد یک‌بارمصرف</span>
                  <input
                    autoComplete="one-time-code"
                    inputMode="numeric"
                    dir="ltr"
                    maxLength={6}
                    value={code}
                    onChange={(event) => setCode(digitsOnly(event.target.value).replace(/\D/g, ""))}
                    className="focus-ring w-full rounded-2xl border border-[#14141a]/10 px-3.5 py-3 text-[15px] tracking-[0.35em] text-[#14141a] outline-none"
                    placeholder="••••••"
                    aria-label="کد یک‌بارمصرف"
                  />
                </label>
                <p className="text-xs text-[#67676f]">
                  کد برای {phone} ارسال شد{expiresIn ? `؛ اعتبار ${expiresIn} ثانیه` : ""}.
                </p>
                {devCode && (
                  <p className="rounded-2xl bg-[#fff3d1] px-3.5 py-2.5 text-xs text-[#6f4a00]" role="status">
                    کد آزمایشی محیط توسعه: <b dir="ltr">{devCode}</b>
                  </p>
                )}
                <button
                  type="button"
                  className="btn-primary w-full px-4 py-3 text-[15px] disabled:cursor-not-allowed disabled:opacity-50"
                  onClick={() => void verifyCode()}
                  disabled={busy}
                >
                  {busy ? "در حال بررسی…" : "ورود امن"}
                </button>
                <button
                  type="button"
                  className="w-full rounded-full px-4 py-2.5 text-xs text-[#67676f] transition-colors hover:bg-[#f3f2f6] hover:text-[#14141a]"
                  onClick={() => void requestCode()}
                  disabled={busy}
                >
                  ارسال دوبارهٔ کد
                </button>
              </>
            )}
          </div>
          {notice && (
            <p role="status" className="mt-4 rounded-2xl bg-[#fff3d1] px-3.5 py-2.5 text-sm text-[#6f4a00]">
              {notice}
            </p>
          )}
          {error && (
            <p role="alert" className="mt-4 rounded-2xl bg-[#fde8ef] px-3.5 py-2.5 text-sm text-[#a30f3a]">
              {error}
            </p>
          )}
        </LiquidGlass>

        <p className="mt-5 px-2 text-center text-xs leading-6 text-[#8a8a95]">
          توکن نشست فقط در این مرورگر نگه‌داری می‌شود. کد آزمایشی فقط وقتی سرور در حالت development باشد نمایش داده می‌شود.
        </p>
        <p className="mt-3 text-center">
          <a
            href="/welcome"
            onClick={(event) => {
              if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              navigateTo("/welcome");
            }}
            className="focus-ring rounded text-xs font-semibold text-[#5c5d6d] hover:text-[#14141a]"
          >
            صفحهٔ اصلی
          </a>
        </p>
      </section>
    </main>
  );
}
