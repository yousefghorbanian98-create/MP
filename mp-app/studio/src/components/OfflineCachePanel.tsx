/**
 * MEM-16 — ورودی رمز کش آفلاین (یک‌بار در تنظیمات).
 *
 * تصمیم مالک ۲۰۲۶-۱۱-۲۹: دادهٔ مجاز آفلاین (فقط برنامهٔ تمرین و تاریخچهٔ حضور)
 * رمز‌شده است و کلید از رمز عبور مشتق می‌شود (`offlineCache.ts`). این کارت تنها
 * جای واردکردن آن رمز است:
 * - رمز نه در state پس از بازشدن می‌ماند، نه در storage نوشته می‌شود.
 * - کلید فقط در حافظهٔ همین تب است؛ با بستن تب یا «قفل کردن» از بین می‌رود.
 * - با خروج از حساب، `session.ts` داده و کلید را با هم پاک می‌کند.
 */
import { useId, useState, type FormEvent } from "react";
import {
  isOfflineCacheUnlocked,
  lockOfflineCache,
  unlockOfflineCache,
} from "../lib/offlineCache";
import { errorMessage } from "../lib/errors";

export function OfflineCachePanel() {
  const inputId = useId();
  const helpId = useId();
  const [passphrase, setPassphrase] = useState("");
  const [unlocked, setUnlocked] = useState(isOfflineCacheUnlocked());
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleUnlock(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!passphrase) {
      setError("رمز عبور را وارد کنید؛ رمز خالی کلیدی نمی‌سازد.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await unlockOfflineCache(passphrase);
      setUnlocked(true);
      setPassphrase("");
    } catch (caught) {
      setUnlocked(isOfflineCacheUnlocked());
      setError(errorMessage(caught, "باز کردن کش آفلاین ناموفق بود"));
    } finally {
      setBusy(false);
    }
  }

  function handleLock() {
    lockOfflineCache();
    setUnlocked(false);
    setPassphrase("");
    setError(null);
  }

  return (
    <div className="surface-card p-5">
      <h3 className="text-sm font-semibold">کش آفلاین برنامهٔ تمرین</h3>
      <p id={helpId} className="mt-1 text-xs leading-6 text-ink-dim">
        برای دیدن برنامهٔ ذخیره‌شده بدون اتصال، رمز عبور خود را وارد کنید. کلید فقط در
        حافظهٔ همین تب می‌ماند و رمز ذخیره نمی‌شود؛ با خروج از حساب، دادهٔ ذخیره‌شده پاک
        می‌شود.
      </p>

      {unlocked ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p role="status" className="text-sm text-accent-soft">
            کش آفلاین در این تب باز است.
          </p>
          <button
            type="button"
            onClick={handleLock}
            className="focus-ring rounded-xl border border-primary/30 px-3 py-2 text-sm font-semibold text-primary-light hover:bg-primary/10"
          >
            قفل کردن کش آفلاین
          </button>
        </div>
      ) : (
        <form onSubmit={(event) => void handleUnlock(event)} className="mt-3 space-y-3">
          <label htmlFor={inputId} className="block text-xs font-semibold text-ink-dim">
            رمز عبور کش آفلاین
          </label>
          <div className="flex flex-wrap gap-2">
            <input
              id={inputId}
              type="password"
              value={passphrase}
              onChange={(event) => setPassphrase(event.target.value)}
              autoComplete="off"
              aria-describedby={helpId}
              className="focus-ring min-w-0 flex-1 rounded-xl border border-primary/20 bg-surface/70 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              disabled={busy}
              className="focus-ring rounded-xl bg-primary/25 px-4 py-2 text-sm font-semibold disabled:opacity-60"
            >
              {busy ? "در حال باز کردن…" : "باز کردن کش آفلاین"}
            </button>
          </div>
        </form>
      )}

      {error && (
        <p role="alert" className="mt-3 rounded-xl border border-danger/20 px-3 py-2 text-xs text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
