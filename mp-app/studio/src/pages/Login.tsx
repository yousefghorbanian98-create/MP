import { useState } from "react";
import { digitsOnly } from "../lib/digits";
import { requestOtp } from "../lib/session";
import { useAuth } from "../auth/AuthContext";
import { LiquidGlass } from "../components/LiquidGlass";
import { BrandMark } from "../components/brand/BrandMark";
import { BrandWordmark } from "../components/brand/BrandWordmark";
import { useGlassPointer } from "../lib/liquidGlass";
import { navigateTo } from "../lib/navigation";
import { errorMessage } from "../lib/errors";

/**
 * ورود با کد یک‌بارمصرف — همان جریان و همان متن‌های آزمون‌شده، با زبان طراحی
 * روشن پوستهٔ عضو (`.mp-app`): کارت سفید بزرگ، ورودی‌های خاکستری کمرنگ و
 * دکمهٔ اصلی سیاهِ قرصی. منطق/خطاها/کد آزمایشی تغییر نکرده‌اند.
 *
 * بازطراحی ۲۰۲۶-۱۲-۱۹: چیدمان دوپنلی در دسکتاپ. پنل آغازین تیره (شبکهٔ
 * برند + وردمارک + سه قابلیت واقعی محصول) در کنار کارت شیشه‌ای فرم؛ در
 * موبایل روی هم می‌نشینند. امضای بصری صفحه همان ورود یک‌بارهٔ وردمارک است؛
 * درخشش نشان خاموش می‌ماند (`glow={false}`) و افکت دائمی تازه‌ای اضافه نشده.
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
      setError(errorMessage(err, "ارسال کد ناموفق بود"));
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
      setError(errorMessage(err, "ورود ناموفق بود"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <main
      ref={glassRoot}
      dir="rtl"
      className="mp-app flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:py-12"
    >
      <div className="mp-orbs" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <section
        className="relative z-10 grid w-full max-w-5xl gap-4 lg:grid-cols-[1.02fr_0.98fr] lg:items-stretch"
        aria-labelledby="login-title"
      >
        {/* پنل آغازین: هویت برند و سه قابلیت واقعی محصول */}
        <div className="mp-auth-stage flex flex-col justify-between gap-8 p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-3">
            <BrandMark size="lg" glow={false} />
            <BrandWordmark className="mt-1" />
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[var(--m-accent-light)]">
              MUSCLE PARADISE
            </p>
            <h1
              id="login-title"
              className="mt-3 text-[1.75rem] font-bold leading-tight tracking-[-0.02em] text-[var(--m-accent-pale)] sm:text-[2rem]"
            >
              ورود به Muscle Paradise
            </h1>
            <p className="mt-3 max-w-[38ch] text-sm leading-7 text-[var(--m-accent-gray)]">
              با کد یک‌بارمصرف وارد حساب عضو یا کارکنان شوید.
            </p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {[
              { title: "کد یک‌بارمصرف", body: "بدون رمز عبور" },
              { title: "حضور با QR", body: "ثبت ورود در باشگاه" },
              { title: "روند پیشرفت", body: "ارزیابی و برنامه" },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-white/[0.05] px-3.5 py-3"
              >
                <p className="text-[13px] font-semibold text-[var(--m-accent-pale)]">{feature.title}</p>
                <p className="mt-0.5 text-[11px] leading-5 text-[var(--m-accent-muted)]">{feature.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* فرم ورود */}
        <div className="flex flex-col justify-center">
          <LiquidGlass variant="panel" blur={20} displacement={54} className="p-5 sm:p-6">
            <div className="space-y-4">
              <label className="block space-y-1.5 text-sm">
                <span className="text-[13px] font-medium text-[var(--m-soft)]">شمارهٔ موبایل</span>
                <input
                  autoComplete="tel"
                  inputMode="tel"
                  dir="ltr"
                  maxLength={11}
                  value={phone}
                  onChange={(event) => setPhone(digitsOnly(event.target.value).replace(/\D/g, ""))}
                  className="focus-ring w-full rounded-2xl border border-[var(--m-line)] px-3.5 py-3 text-[15px] text-ink outline-none"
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
                    <span className="text-[13px] font-medium text-[var(--m-soft)]">کد یک‌بارمصرف</span>
                    <input
                      autoComplete="one-time-code"
                      inputMode="numeric"
                      dir="ltr"
                      maxLength={6}
                      value={code}
                      onChange={(event) => setCode(digitsOnly(event.target.value).replace(/\D/g, ""))}
                      className="focus-ring w-full rounded-2xl border border-[var(--m-line)] px-3.5 py-3 text-[15px] tracking-[0.35em] text-ink outline-none"
                      placeholder="••••••"
                      aria-label="کد یک‌بارمصرف"
                    />
                  </label>
                  <p className="text-xs text-[var(--m-soft)]">
                    کد برای {phone} ارسال شد{expiresIn ? `؛ اعتبار ${expiresIn} ثانیه` : ""}.
                  </p>
                  {devCode && (
                    <p
                      className="rounded-2xl bg-[var(--m-warning-bg)] px-3.5 py-2.5 text-xs text-[var(--m-warning-text)]"
                      role="status"
                    >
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
                    className="w-full rounded-full px-4 py-2.5 text-xs text-[var(--m-soft)] transition-colors hover:bg-[var(--m-hover-bg)] hover:text-ink"
                    onClick={() => void requestCode()}
                    disabled={busy}
                  >
                    ارسال دوبارهٔ کد
                  </button>
                </>
              )}
            </div>
            {notice && (
              <p
                role="status"
                className="mt-4 rounded-2xl bg-[var(--m-warning-bg)] px-3.5 py-2.5 text-sm text-[var(--m-warning-text)]"
              >
                {notice}
              </p>
            )}
            {error && (
              <p role="alert" className="mt-4 rounded-2xl bg-[var(--m-danger-bg)] px-3.5 py-2.5 text-sm text-[var(--m-danger-text)]">
                {error}
              </p>
            )}
          </LiquidGlass>

          <p className="mt-5 px-2 text-center text-xs leading-6 text-[var(--m-muted-text)]">
            توکن نشست فقط در این مرورگر نگه‌داری می‌شود. کد آزمایشی فقط وقتی سرور در حالت development
            باشد نمایش داده می‌شود.
          </p>
          <p className="mt-3 text-center">
            <a
              href="/welcome"
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                navigateTo("/welcome");
              }}
              className="focus-ring rounded text-xs font-semibold text-ink-dim hover:text-ink"
            >
              صفحهٔ اصلی
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
