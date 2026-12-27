import {
  AccountBookOutlined,
  BarChartOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  CoffeeOutlined,
  DashboardOutlined,
  ExperimentOutlined,
  MessageOutlined,
  ProfileOutlined,
  SettingOutlined,
  ShoppingOutlined,
  TeamOutlined,
  ThunderboltOutlined,
  WalletOutlined,
} from "./icons";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { canSeePage, financeAccess, isFinancePage, needsPersonalFinancePermission, parseRole, roleBadgeLabel, roleTier } from "../lib/roleNav";
import type { PageId } from "../stores/appStore";
import { navigateToPage, parseStudioRoute, useStudioLocation } from "../lib/navigation";
import { useAuth } from "../auth/AuthContext";
import { useMotionPreset } from "../lib/motion";
import { BrandLockup } from "./brand/BrandMark";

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
  { id: "payments", label: "پرداخت‌ها", icon: <WalletOutlined aria-hidden /> },
  { id: "finance", label: "مالی", icon: <WalletOutlined aria-hidden /> },
  { id: "expenses", label: "هزینه‌ها", icon: <AccountBookOutlined aria-hidden /> },
  { id: "history", label: "تاریخچه", icon: <ClockCircleOutlined aria-hidden /> },
  { id: "analytics", label: "تحلیل‌ها", icon: <BarChartOutlined aria-hidden /> },
  { id: "shop", label: "فروشگاه", icon: <ShoppingOutlined aria-hidden /> },
  { id: "settings", label: "تنظیمات", icon: <SettingOutlined aria-hidden /> },
  { id: "control", label: "مرکز کنترل", icon: <ThunderboltOutlined aria-hidden /> },
];

/**
 * گروه‌بندی منو بر پایهٔ سطح دسترسی (۲۰۲۶-۱۲-۱۹).
 *
 * هر صفحه دقیقاً در یک گروه است. گروه‌ها فقط برای خوانایی‌اند؛ مرز دسترسی
 * همچنان `canSeePage` و `PAGE_RULES` است و هر درخواست هم در سرور دوباره
 * بررسی می‌شود. اگر گروهی هیچ آیتم مجازی نداشت، اصلاً رندر نمی‌شود.
 */
const GROUPS: { id: string; title: string; ids: PageId[] }[] = [
  { id: "overview", title: "نگاه کلی", ids: ["dashboard", "analytics"] },
  {
    id: "operations",
    title: "اعضا و عملیات",
    ids: ["members", "checkin", "classes", "payments", "programs", "assessment", "nutrition", "chat", "shop"],
  },
  { id: "management", title: "مدیریت باشگاه", ids: ["finance", "expenses", "history", "settings"] },
  { id: "controlcenter", title: "مرکز کنترل", ids: ["control"] },
];

/**
 * صفحه‌هایی که بدون نقش شناخته‌شده نمایش داده نمی‌شوند (fail-closed):
 * دادهٔ مالی و پیکربندی نباید با یک توکن ناشناخته حتی در منو ظاهر شوند.
 */
const NEEDS_ROLE = new Set<PageId>(["payments", "finance", "expenses", "settings"]);

/**
 * نوار کناری با نشانگر متحرک و hover نرم.
 *
 * M60/R3: فقط صفحه‌هایی نمایش داده می‌شوند که نقش جاری مجاز است ببیند. پیش‌تر
 * پذیرش منوی «مالی» را می‌دید و با کلیک، صفحه‌ای باز می‌شد که همهٔ درخواست‌هایش
 * ۴۰۳ می‌گرفت — یعنی منو دکمهٔ دکوراتیو بود.
 *
 * بازطراحی ۲۰۲۶-۱۲-۱۹: ریل شیشه‌ای ۲۵۶px در دسکتاپ، گروه‌بندی موضوعی،
 * برچسب سطح دسترسی (سوپر ادمین / ادمین / کارکنان) و گرید فشرده در موبایل.
 */
export function Sidebar() {
  const route = parseStudioRoute(useStudioLocation());
  const page = route.type === "staff" ? route.page : "dashboard";
  const { signOut, profile, staffProfileChecked, staffProfileError, refreshStaffProfile } = useAuth();
  const motionPreset = useMotionPreset();
  const role = parseRole();
  const grants = profile?.role === role ? profile.finance_permissions : undefined;
  const access = financeAccess(role, grants);
  const showFinanceRefresh = needsPersonalFinancePermission(role) && staffProfileChecked && !isFinancePage(page) && !access.read && !access.write;
  const tier = roleTier(role);
  // بدون نقش قابل‌تشخیص، منو را پنهان نمی‌کنیم: کاربر تازه‌وارد باید بفهمد
  // باید وارد شود، نه اینکه با یک ستون خالی روبه‌رو شود. اما داده‌های حساس
  // (مالی/تنظیمات) فقط با نقش شناخته‌شده نمایش داده می‌شوند — جدول
  // STAFF_ONLY_ROLES در تست‌ها این را نگه می‌دارد.
  const allowed = role
    ? items.filter((i) => canSeePage(i.id, role, grants))
    : items.filter((i) => !NEEDS_ROLE.has(i.id));
  const allowedIds = new Set(allowed.map((i) => i.id));
  const byId = new Map(items.map((i) => [i.id, i]));

  return (
    /* پاسخ‌گویی: تا `lg` سایدبار یک کارت بالای محتوا است؛ از `lg` ریل چسبان. */
    <aside className="surface-card flex w-full flex-col gap-4 p-4 lg:sticky lg:top-8 lg:h-[calc(100vh-4rem)] lg:w-64 lg:shrink-0 lg:gap-5 lg:self-start lg:p-5">
      {/* نشان برند از یک منبع می‌آید (T-28). */}
      <div className="flex items-center justify-between gap-2">
        <BrandLockup subtitle="پنل مدیریت باشگاه" />
      </div>

      {/* سطح دسترسی — فقط نمایش؛ مرز واقعی در سرور است. */}
      <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.03] px-3 py-2.5">
        <span className="text-xs text-ink-dim">سطح دسترسی</span>
        <span className={`pill ${tier === "owner" ? "pill-gold" : tier === "admin" ? "pill-green" : "pill-muted"}`}>
          {roleBadgeLabel(role)}
        </span>
      </div>

      <nav aria-label="ناوبری استودیو" className="flex flex-col gap-4">
        {showFinanceRefresh && <button type="button" className="btn-ghost rounded-xl px-3 py-2 text-xs" onClick={() => void refreshStaffProfile().catch(() => undefined)}>
          بررسی مجوز مالی
        </button>}
        {showFinanceRefresh && staffProfileError && <p className="px-2 text-xs text-ink-dim" role="status">{staffProfileError}</p>}
        {GROUPS.map((group) => {
          const groupItems = group.ids
            .filter((id) => allowedIds.has(id))
            .map((id) => byId.get(id))
            .filter((item): item is { id: PageId; label: string; icon: ReactNode } => Boolean(item));
          if (groupItems.length === 0) return null;
          return (
            <div key={group.id} className="flex flex-col gap-1">
              <p className="hidden px-2 pb-1 text-xs font-semibold text-ink-dim lg:block">
                {group.title}
              </p>
              {/* منوی موبایل: گرید کامل، نه نوار اسکرولی. در `lg` ستون عمودی. */}
              <div className="grid grid-cols-3 gap-1 sm:grid-cols-4 lg:flex lg:flex-col lg:gap-1">
                {groupItems.map((item) => {
                  const active = page === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigateToPage(item.id)}
                      aria-current={active ? "page" : undefined}
                      className={`focus-ring group relative flex items-center justify-start gap-2 rounded-xl px-2 py-2.5 text-xs transition-colors duration-200 lg:gap-3 lg:rounded-2xl lg:px-3 lg:text-sm ${
                        active ? "text-white" : "text-ink-dim hover:bg-surface/70 hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={motionPreset.reduced ? undefined : "nav-pill"}
                          className="absolute inset-0 rounded-xl bg-gradient-to-l from-primary/30 via-primary/15 to-transparent ring-1 ring-primary/40 lg:rounded-2xl"
                          transition={
                            motionPreset.reduced
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 380, damping: 32 }
                          }
                        />
                      )}
                      <span
                        className={`relative z-10 text-base ${active ? "text-primary-light" : "opacity-80 group-hover:opacity-100"}`}
                      >
                        {item.icon}
                      </span>
                      <span className="relative z-10 truncate font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-3">
        <button
          type="button"
          className="focus-ring w-full rounded-xl border border-white/[0.06] px-3 py-2.5 text-right text-sm text-ink-dim transition-colors hover:border-danger/30 hover:bg-danger/10 hover:text-ink"
          onClick={() => void signOut()}
        >
          خروج از حساب
        </button>
      </div>
    </aside>
  );
}
