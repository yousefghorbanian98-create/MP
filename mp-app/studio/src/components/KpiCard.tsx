import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fa } from "../lib/useApi";
import { useMotionPreset } from "../lib/motion";

/**
 * شمارش آرام فقط برای دادهٔ واقعی (T-31).
 *
 * `null` هرگز شروع نمی‌شود (هیچ rAFی برنامه‌ریزی نمی‌شود) و در حالت کاهش حرکت
 * عدد نهایی بدون انیمیشن می‌آید؛ `aria` همیشه عدد نهایی را دارد چون متن
 * داخل span استاتیک عوض نمی‌شود (فقط visual عدد).
 */
function useCountUp(target: number | null, reduced: boolean, durationMs: number): number | null {
  const [display, setDisplay] = useState<number | null>(target == null || reduced ? target : 0);

  useEffect(() => {
    if (target == null) {
      setDisplay(null);
      return;
    }
    if (reduced || durationMs <= 0) {
      setDisplay(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / durationMs));
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, reduced, durationMs]);

  return display;
}

/**
 * کارت KPI (M45-c1) — از دادهٔ واقعی `/admin/kpis`.
 *
 * `value === null` یعنی داده موجود نیست (مثلاً ظرفیت کلاس ثبت نشده).
 * در آن حالت «نامعلوم» نوشته می‌شود، نه صفر و نه نمودار ساختگی.
 * sparkline حذف شد: سری زمانی واقعی KPI وجود ندارد، پس کشیدنش ادعا بود.
 *
 * پاس رنگ unslop (۲۰۲۶-۱۲-۰۹): شیشه، درخشش بنفش و نوار گرادیان بالای کارت حذف
 * شد. سطح مات + hairline خنثی؛ عدد کارت با `tabular-nums` تراز می‌شود. کارت
 * حالا عضوی از یک سلسله‌مراتب است، نه یک شیء درخشان.
 * پاس تایپ unslop (۲۰۲۶-۱۲-۰۹): همهٔ اندازه‌ها از مقیاس توکن مشترک
 * (`design-tokens.json`) می‌آیند: برچسب body ۱۴، عدد title ۲۴، راهنما caption ۱۲.
 * پیش‌تر عدد ۳۰px و راهنما ۱۱px بود؛ هر دو بیرون از مقیاس
 */
export function KpiCard({
  label,
  value,
  unit = "",
  hint,
  index,
}: {
  label: string;
  value: number | null;
  unit?: string;
  hint?: string;
  index: number;
}) {
  const motionPreset = useMotionPreset();
  const shown = useCountUp(value, motionPreset.reduced, motionPreset.tier("T3").duration * 1000);

  return (
    <motion.div
      {...motionPreset.rise}
      transition={{ ...motionPreset.rise.transition, delay: motionPreset.stagger(index) }}
      whileHover={
        motionPreset.hover.whileHover
          ? { ...motionPreset.hover.whileHover, transition: motionPreset.tier("T1") }
          : undefined
      }
      className="mp-surface-raised p-5"
    >
      <span
        aria-hidden="true"
        className={`mb-4 block h-1 w-9 rounded-full bg-gradient-to-l ${[
          "from-primary to-primary-light",
          "from-info to-primary-light",
          "from-accent to-accent-soft",
          "from-success to-success-soft",
        ][index % 4]}`}
      />
      <p className="text-sm text-ink-dim">{label}</p>
      <div className="mt-2 text-2xl font-semibold tracking-tight tabular-nums">
        {value == null || shown == null ? (
          <span className="text-lg font-medium text-ink-dim">نامعلوم</span>
        ) : (
          <>
            {fa(shown)}
            {unit ? (
              <span className="me-1 text-sm font-medium text-ink-dim">{unit}</span>
            ) : null}
          </>
        )}
      </div>
      {hint && <p className="mt-2 text-xs leading-5 text-ink-dim">{hint}</p>}
    </motion.div>
  );
}
