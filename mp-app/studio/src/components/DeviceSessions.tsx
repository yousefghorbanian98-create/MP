/**
 * دستگاه‌های فعال — فاز ۴ (QF-01).
 *
 * سرور منبع حقیقت است: فهرست از `GET /auth/sessions` می‌آید و ابطال با
 * `DELETE /auth/sessions/{id}` انجام و سپس **بازخوانی** می‌شود. هیچ ردیف
 * نمونه/حدسی ساخته نمی‌شود و وضعیت «ابطال شد» پیش از پاسخ سرور نمایش
 * داده نمی‌شود. نشست جاری با برچسب «این دستگاه» مشخص است و دکمهٔ ابطال
 * ندارد؛ ابطال خود با «خروج» انجام می‌شود تا کاربر ناخواسته بیرون نیفتد.
 * شناسهٔ نمایش‌داده‌شده `RefreshToken.id` است، نه هش توکن (که سرور افشا نمی‌کند).
 *
 * ۲۰۲۶-۱۲-۱۲ — کامپوننت‌های antd (`Button`/`Tag`/`Spin`/`Empty`/`Popconfirm`)
 * با عنصرهای سادهٔ HTML جایگزین شدند. این کارت روی `/member` همیشه دیده
 * می‌شود و همین importها کل باندل antd را به مسیر عضو می‌کشاندند
 * (CI: PER-04 fail، LCP=4.0s). رفتار و متن‌ها تغییر نکرده‌اند؛ تأیید ابطال
 * حالا دو مرحله‌ای و درون‌خطی است.
 */
import { useCallback, useEffect, useState } from "react";
import { AuthError, fetchSessions, revokeSession, type DeviceSession } from "../lib/api";
import { formatShopDateTimeOr } from "../lib/format";
import { errorMessage } from "../lib/errors";

/** تاریخ‌ها مثل بقیهٔ پوستهٔ عضو به تقویم فارسی و وقت تهران می‌آیند. */
function stamp(iso: string | null): string {
  return formatShopDateTimeOr(iso, "نامشخص");
}

export function DeviceSessions() {
  const [sessions, setSessions] = useState<DeviceSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [needsSession, setNeedsSession] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [confirmId, setConfirmId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const rows = await fetchSessions();
      setSessions(rows);
      setNeedsSession(false);
    } catch (err) {
      if (err instanceof AuthError) {
        setNeedsSession(true);
        setSessions([]);
      }
      setError(errorMessage(err, "دریافت دستگاه‌ها ناموفق بود"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function revoke(row: DeviceSession): Promise<void> {
    setBusyId(row.id);
    setError(null);
    try {
      await revokeSession(row.id);
      await load();
    } catch (err) {
      setError(errorMessage(err, "ابطال نشست ناموفق بود"));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="surface-inset p-4" aria-label="دستگاه‌های فعال">
      <header className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">دستگاه‌های فعال</h3>
        <button
          type="button"
          onClick={() => void load()}
          disabled={loading}
          className="focus-ring rounded-lg border border-primary/20 px-2.5 py-1 text-xs font-semibold text-primary-light hover:bg-surface disabled:opacity-50"
        >
          بازخوانی
        </button>
      </header>
      <p className="mt-1 text-xs text-ink-dim">
        فقط نشست‌های معتبر همین حساب نمایش داده می‌شوند؛ ابطال هر دستگاه بلافاصله اعمال می‌شود.
      </p>

      {needsSession && (
        <p className="mt-3 rounded-xl border border-warning/30 p-3 text-xs text-warning">
          نشست معتبر نیست؛ با کد یک‌بارمصرف دوباره وارد شوید.
        </p>
      )}

      {error && (
        <p role="alert" className="mt-3 rounded-xl border border-danger/30 p-3 text-xs text-danger">
          {error}
        </p>
      )}

      {/* ارتفاع رزرو شده: فهرست نشست‌ها بعد از پاسخ سرور می‌آید و قبلاً کارت را
          از صفر تا چند ردیف باز می‌کرد؛ Lighthouse همان را CLS=۰٫۳۱۹ روی /member
          اندازه گرفت (بزرگ‌ترین عنصر متحرک همین کارت). */}
      <div className="mt-4 h-[240px] overflow-y-auto">
        {loading ? (
          <div className="flex justify-center py-4" role="status" aria-busy="true">
            <span className="h-4 w-4 animate-pulse rounded-full bg-primary/40 motion-reduce:animate-none" />
            <span className="sr-only">در حال دریافت دستگاه‌ها…</span>
          </div>
        ) : sessions.length === 0 ? (
          <p className="py-4 text-center text-xs text-ink-dim">نشست فعالی برای این حساب ثبت نشده</p>
        ) : (
          <ul className="divide-y divide-primary/10">
            {sessions.map((row) => (
              <li key={row.id} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-semibold">
                    {row.device_info || "دستگاه ناشناس"}
                    {row.current && (
                      <span className="pill-green me-2 text-[11px]">این دستگاه</span>
                    )}
                  </p>
                  <p className="mt-1 text-xs tabular-nums text-ink-dim">
                    نشست {row.id.toLocaleString("fa-IR")} · ساخته‌شده {stamp(row.created_at)} · انقضا{" "}
                    {stamp(row.expires_at)}
                  </p>
                </div>
                {!row.current &&
                  (confirmId === row.id ? (
                    <div className="flex items-center gap-1.5" role="group" aria-label="تأیید خروج دستگاه">
                      <button
                        type="button"
                        disabled={busyId === row.id}
                        onClick={() => {
                          setConfirmId(null);
                          void revoke(row);
                        }}
                        className="focus-ring rounded-lg bg-danger px-2.5 py-1 text-xs font-bold text-white disabled:opacity-50"
                      >
                        خارج کن
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmId(null)}
                        className="focus-ring rounded-lg px-1.5 py-1 text-xs text-ink-dim underline"
                      >
                        انصراف
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={busyId === row.id}
                      onClick={() => setConfirmId(row.id)}
                      className="focus-ring rounded-lg border border-danger/30 px-2.5 py-1 text-xs text-danger hover:bg-danger/10 disabled:opacity-50"
                    >
                      خروج دستگاه
                    </button>
                  ))}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
