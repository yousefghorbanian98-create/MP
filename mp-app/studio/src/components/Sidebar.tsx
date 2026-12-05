import {
  AccountBookOutlined,
  BarChartOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  CoffeeOutlined,
  DashboardOutlined,
  ExperimentOutlined,
  MessageOutlined,
  ProfileOutlined,
  SettingOutlined,
  ShoppingOutlined,
  TeamOutlined,
  WalletOutlined,
} from "@ant-design/icons";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { canSeePage, parseRole } from "../lib/roleNav";
import type { PageId } from "../stores/appStore";
import { navigateToPage, parseStudioRoute, useStudioLocation } from "../lib/navigation";
import { useAuth } from "../auth/AuthContext";
import { useMotionPreset } from "../lib/motion";

/**
 * آیکون‌ها SVG‌اند، نه کاراکتر.
 *
 * چرا (۲۰۲۶-۱۱-۲۷): پیش‌تر هر آیتم منو یک کاراکتر یونیکد بود (◈ ◉ ▤ ✉ ⚙).
 * کاراکتر مشکلات واقعی دارد: فونتِ دستگاه شکلش را عوض می‌کند، در RTL جهت
 * می‌گیرد، اندازه/رنگش با توکن کنترل نمی‌شود، و صفحه‌خوان آن را به‌عنوان متن
 * می‌خواند. آیکون SVG با `aria-hidden` تزئینی می‌ماند و نام دسترس‌پذیر همان
 * `label` دکمه است.
 */
const items: { id: PageId; label: string; icon: ReactNode }[] = [
  { id: "dashboard", label: "داشبورد", icon: <DashboardOutlined aria-hidden /> },
  { id: "members", label: "اعضا", icon: <TeamOutlined aria-hidden /> },
  { id: "programs", label: "برنامه‌ها", icon: <ProfileOutlined aria-hidden /> },
  { id: "nutrition", label: "تغذیه", icon: <CoffeeOutlined aria-hidden /> },
  { id: "assessment", label: "ارزیابی", icon: <ExperimentOutlined aria-hidden /> },
  { id: "chat", label: "چت", icon: <MessageOutlined aria-hidden /> },
  { id: "checkin", label: "حضور", icon: <CheckCircleOutlined aria-hidden /> },
  { id: "classes", label: "کلاس‌ها", icon: <CalendarOutlined aria-hidden /> },
  { id: "finance", label: "مالی", icon: <WalletOutlined aria-hidden /> },
  { id: "expenses", label: "هزینه‌ها", icon: <AccountBookOutlined aria-hidden /> },
  { id: "analytics", label: "تحلیل‌ها", icon: <BarChartOutlined aria-hidden /> },
  { id: "shop", label: "فروشگاه", icon: <ShoppingOutlined aria-hidden /> },
  { id: "settings", label: "تنظیمات", icon: <SettingOutlined aria-hidden /> },
];

/**
 * صفحه‌هایی که بدون نقش شناخته‌شده نمایش داده نمی‌شوند (fail-closed):
 * دادهٔ مالی و پیکربندی نباید با یک توکن ناشناخته حتی در منو ظاهر شوند.
 */
const NEEDS_ROLE = new Set<PageId>(["finance", "expenses", "settings"]);

/**
 * نوار کناری با نشانگر متحرک و hover نرم.
 *
 * M60/R3: فقط صفحه‌هایی نمایش داده می‌شوند که نقش جاری مجاز است ببیند. پیش‌تر
 * پذیرش منوی «مالی» را می‌دید و با کلیک، صفحه‌ای باز می‌شد که همهٔ درخواست‌هایش
 * ۴۰۳ می‌گرفتند — یعنی منو دکمهٔ دکوراتیو بود.
 */
export function Sidebar() {
  const route = parseStudioRoute(useStudioLocation());
  const page = route.type === "staff" ? route.page : "dashboard";
  const { signOut } = useAuth();
  const motionPreset = useMotionPreset();
  const role = parseRole();
  // بدون نقش قابل‌تشخیص، منو را پنهان نمی‌کنیم: کاربر تازه‌وارد باید بفهمد
  // باید وارد شود، نه اینکه با یک ستون خالی روبه‌رو شود. اما داده‌های حساس
  // (مالی/تنظیمات) فقط با نقش شناخته‌شده نمایش داده می‌شوند — جدول
  // STAFF_ONLY_ROLES در تست‌ها این را نگه می‌دارد.
  const allowed = role
    ? items.filter((i) => canSeePage(i.id, role))
    : items.filter((i) => !NEEDS_ROLE.has(i.id));

  return (
    <aside className="glass-card sticky top-6 flex h-[calc(100vh-3rem)] w-56 flex-col gap-2 p-4">
      <div className="mb-6 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-lg text-primary-light shadow-glow">
          MP
        </div>
        <div>
          <p className="text-sm font-bold">Muscle Paradise</p>
          <p className="text-xs text-ink-dim">پنل مربی / مدیر</p>
        </div>
      </div>

      <nav className="relative flex flex-col gap-1">
        {allowed.map((item) => {
          const active = page === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigateToPage(item.id)}
              className={`focus-ring relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors duration-200 ${
                active ? "text-white" : "text-ink-dim hover:bg-surface/70 hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId={motionPreset.reduced ? undefined : "nav-pill"}
                  className="absolute inset-0 rounded-xl bg-primary/20 ring-1 ring-primary/40"
                  transition={
                    motionPreset.reduced
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 380, damping: 32 }
                  }
                />
              )}
              <span className="relative z-10 text-base">{item.icon}</span>
              <span className="relative z-10 font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto">
        <div className="glass-card p-3 text-xs text-ink-dim">
          <div className="mb-1 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse-soft motion-reduce:animate-none" />
            <span>سیستم فعال — گیت ورود متصل</span>
          </div>
          <p>نسخهٔ ۱.۰ · ساخت M06</p>
        </div>
        <button
          type="button"
          className="mt-2 w-full rounded-xl px-3 py-2 text-right text-sm text-ink-dim hover:bg-surface/70 hover:text-ink"
          onClick={() => void signOut()}
        >
          خروج از حساب
        </button>
      </div>
    </aside>
  );
}
