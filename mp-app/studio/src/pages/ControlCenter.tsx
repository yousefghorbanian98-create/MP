import { motion } from "framer-motion";
import { useMotionPreset } from "../lib/motion";
import { StateView } from "../components/StateView";

export function ControlCenter() {
  const motionPreset = useMotionPreset();
  return (
    <motion.div {...motionPreset.rise} className="space-y-4">
      <div className="glass-card p-5">
        <h2 className="text-lg font-bold">مرکز کنترل</h2>
        <p className="mt-1 text-sm text-ink-dim">
          فقط برای سوپر ادمین. تنظیمات پیشرفته در اینجا قرار می‌گیرند.
        </p>
      </div>
      <StateView empty emptyMessage="بخش‌های مرکز کنترل به‌زودی اضافه می‌شوند." />
    </motion.div>
  );
}