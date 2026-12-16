import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { AttendancePoint } from "../lib/api";
import { colorWithAlpha, designTokens } from "../lib/designTokens";
import { useMotionPreset } from "../lib/motion";

const { color, typography, radius } = designTokens;

/**
 * پاس متن unslop (۲۰۲۶-۱۲-۰۹): تاریخ محور افقی با رقم فارسی نوشته می‌شود.
 * صاحب باشگاه «۱۲/۰۹» می‌خواند، نه «12/09».
 */
const faDigits = (value: string) => value.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

/**
 * نمودار حضور (M45-c1) — داده از `/admin/attendance`، نه از mock.
 *
 * فقط یک سری واقعی داریم (چک‌این تأییدشده)؛ «بازدید» مرجع داده ندارد، پس
 * خط طلایی نمایش داده نمی‌شود تا عدد ساختگی وارد نمودار نشود.
 *
 * پاس رنگ unslop (۲۰۲۶-۱۲-۰۹): پرکنندهٔ گرادیانی و شبکهٔ رنگی حذف شد. یک
 * اکسنت (خط داده) و شبکهٔ hairline خنثی؛ نمودار تنها «لحظهٔ رنگی» صفحه است.
 */
export function AttendanceChart({ series }: { series: AttendancePoint[] }) {
  const motionPreset = useMotionPreset();
  const data = series.map((p) => ({
    day: faDigits(p.date.slice(5).replace("-", "/")),
    checkins: p.count,
  }));

  return (
    <div className="h-64" dir="ltr">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
          <CartesianGrid stroke={colorWithAlpha(color.textPrimary, 0.07)} vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fill: color.textSecondary, fontSize: typography.caption }}
            axisLine={false}
            tickLine={false}
            reversed
          />
          <YAxis
            tick={{ fill: color.textSecondary, fontSize: typography.caption }}
            axisLine={false}
            tickLine={false}
            orientation="right"
            allowDecimals={false}
            tickFormatter={(value: number) => faDigits(String(value))}
          />
          <Tooltip
            isAnimationActive={!motionPreset.reduced}
            labelFormatter={(label: string) => faDigits(String(label))}
            formatter={(value: number | string) => [faDigits(String(value)), "ورود به باشگاه"]}
            contentStyle={{
              background: color.surface,
              border: `1px solid ${color.border}`,
              borderRadius: radius.md,
              color: color.textPrimary,
              direction: "rtl",
              fontFamily: typography.fontFamily,
            }}
          />
          <Area
            isAnimationActive={!motionPreset.reduced}
            type="monotone"
            dataKey="checkins"
            name="ورود به باشگاه"
            stroke={color.primary}
            strokeWidth={2.2}
            fill={color.primary}
            fillOpacity={0.08}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
