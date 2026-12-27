import { m as motion } from "framer-motion";
import { useEffect, useState } from "react";
import { API_BASE, AuthError, ForbiddenError } from "../lib/api";
import { getAccessToken, sessionFetch } from "../lib/session";
import { useMotionPreset } from "../lib/motion";
import { errorMessage } from "../lib/errors";

/**
 * برنامهٔ امروز (M45-c2) — از `GET /classes` واقعی.
 *
 * قبلاً از `data/mock.ts` می‌آمد و «ارزیابی/تمدید» جعلی نشان می‌داد.
 * اکنون فقط کلاس‌های واقعیِ تعریف‌شده نمایش داده می‌شوند؛ اگر کلاسی نباشد،
 * همان را می‌گوید.
 */
interface ClassRow {
  id: number;
  name: string;
  capacity: number;
  schedule_text: string | null;
  coach_id: number | null;
  confirmed?: number;
  waitlisted?: number;
}

export function ScheduleTimeline() {
  const motionPreset = useMotionPreset();
  const [rows, setRows] = useState<ClassRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    const token = getAccessToken();
    sessionFetch(`${API_BASE}/classes`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      signal: ctrl.signal,
    })
      .then(async (r) => {
        if (r.status === 401) throw new AuthError("برای دیدن کلاس‌ها وارد حساب خود شوید");
        if (r.status === 403) throw new ForbiddenError("اجازهٔ دیدن کلاس‌ها را ندارید");
        if (!r.ok) throw new Error("برنامهٔ کلاس‌ها دریافت نشد");
        // قرارداد: این endpoint آرایهٔ کلاس‌هاست. اگر سرور شکل دیگری بدهد
        // (مثلاً `{items: []}` بعد از تغییر قرارداد)، پیش‌تر `rows.length` روی
        // شیء اجرا می‌شد و `undefined.toLocaleString` کل صفحه را می‌انداخت.
        // اکنون صریح شکست می‌خورد و همان پیام قابل‌خواندن در کارت می‌نشیند.
        const payload: unknown = await r.json();
        if (!Array.isArray(payload)) throw new Error("پاسخ کلاس‌ها قالب درست ندارد");
        return payload as ClassRow[];
      })
      .then(setRows)
      .catch((e: unknown) => {
        if (e instanceof DOMException && e.name === "AbortError") return;
        setError(errorMessage(e, "خطای ناشناخته"));
      });
    return () => ctrl.abort();
  }, []);

  /*
   * پاس فاصله/رنگ unslop: خط عمودی ۱px در این سطح دیده نمی‌شد و نقطه‌ها از متن
   * جدا می‌افتادند. نقطه حالا هم‌ردیف متن است (گپ ۱۲px از مقیاس ۴px).
   */
  return (
    <div className="surface-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">کلاس‌های باشگاه</h3>
        <span className="text-xs text-ink-dim">
          {rows ? `${rows.length.toLocaleString("fa-IR")} کلاس` : ""}
        </span>
      </div>

      {error ? (
        <p className="surface-inset p-4 text-sm text-danger">{error}</p>
      ) : rows === null ? (
        <p className="text-xs text-ink-dim">در حال دریافت…</p>
      ) : rows.length === 0 ? (
        <p className="surface-inset p-4 text-xs text-ink-dim">
          هنوز هیچ کلاسی تعریف نشده است.
        </p>
      ) : (
        <ol className="space-y-4">
          {rows.slice(0, 6).map((c, i) => (
            <motion.li
              key={c.id}
              {...motionPreset.slide}
              transition={{ ...motionPreset.slide.transition, delay: motionPreset.stagger(i) }}
              className="flex gap-3"
            >
              <span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-ink-dim/60" />
              <div className="min-w-0">
                <p className="text-xs text-ink-dim">{c.schedule_text ?? "زمان نامشخص"}</p>
                <p className="text-sm font-semibold">{c.name}</p>
                <p className="text-xs leading-5 tabular-nums text-ink-dim">
                  ظرفیت {c.capacity.toLocaleString("fa-IR")}
                  {c.confirmed != null ? ` · ثبت‌نام ${c.confirmed.toLocaleString("fa-IR")}` : ""}
                  {c.waitlisted ? ` · انتظار ${c.waitlisted.toLocaleString("fa-IR")}` : ""}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      )}
    </div>
  );
}
