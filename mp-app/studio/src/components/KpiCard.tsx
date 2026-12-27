import { m as motion } from "framer-motion";
import { useMotionPreset } from "../lib/motion";
import { NumberTicker } from "./ui/NumberTicker";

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
        {value == null ? (
          <span className="text-lg font-medium text-ink-dim">نامعلوم</span>
        ) : (
          <>
            <NumberTicker value={value} locale="fa-IR" duration={motionPreset.tier("T3").duration * 1000} />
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
