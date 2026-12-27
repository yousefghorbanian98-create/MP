/**
 * پوستهٔ کارکنان — تنها جایی که antd و framer-motion لازم‌اند.
 *
 * چرا از `App.tsx` جدا شد (۲۰۲۶-۱۲-۱۲): صفحهٔ عضو و صفحهٔ ورود به این پوسته
 * نیازی ندارند. وقتی همه‌چیز در یک ماژول بود، باندل ورودی `vendor-antd`
 * (۳۰۴KB gzip) و `vendor-motion` را همیشه دانلود می‌کرد و LCP صفحهٔ عضو در CI
 * ۴٫۰s شد. این فایل تنبل (lazy) بارگذاری می‌شود، پس مسیر عضو آن را نمی‌گیرد.
 *
 * بازطراحی ۲۰۲۶-۱۲-۱۹: لایهٔ پس‌زمینهٔ شفق‌دار، ریل چسبان ۲۵۶px، محتوای
 * هم‌عرض با `max-w-[1440px]` و سربرگ تازهٔ TopBar. منطق مسیر/نقش/حرکت تغییر
 * نکرده است.
 */
import { lazy, Suspense, useState, type ComponentType } from "react";
import { MotionProvider } from "./MotionProvider";
import { AnimatePresence, m as motion } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { UpdateBanner } from "./UpdateBanner";
import { ToastViewport } from "./Feedback";
import { canSeePage, isFinancePage, needsPersonalFinancePermission, type Role } from "../lib/roleNav";
import { useAuth } from "../auth/AuthContext";
import { errorMessage } from "../lib/errors";
import type { PageId } from "../stores/appStore";
import { useMotionPreset } from "../lib/motion";

const CheckIn = lazy(() => import("../pages/CheckIn").then((m) => ({ default: m.CheckIn })));
const Classes = lazy(() => import("../pages/Classes").then((m) => ({ default: m.Classes })));
const Payments = lazy(() => import("../pages/Payments").then((m) => ({ default: m.Payments })));
const Finance = lazy(() => import("../pages/Finance").then((m) => ({ default: m.Finance })));
const Expenses = lazy(() => import("../pages/Expenses").then((m) => ({ default: m.Expenses })));
const History = lazy(() => import("../pages/History").then((m) => ({ default: m.History })));
const Analytics = lazy(() => import("../pages/Analytics").then((m) => ({ default: m.Analytics })));
const Dashboard = lazy(() => import("../pages/Dashboard").then((m) => ({ default: m.Dashboard })));
const Members = lazy(() => import("../pages/Members").then((m) => ({ default: m.Members })));
const Assessment = lazy(() => import("../pages/Assessment").then((m) => ({ default: m.Assessment })));
const Chat = lazy(() => import("../pages/Chat").then((m) => ({ default: m.Chat })));
const Nutrition = lazy(() => import("../pages/Nutrition").then((m) => ({ default: m.Nutrition })));
const Programs = lazy(() => import("../pages/Programs").then((m) => ({ default: m.Programs })));
const Settings = lazy(() => import("../pages/Settings").then((m) => ({ default: m.Settings })));
const Shop = lazy(() => import("../pages/Shop").then((m) => ({ default: m.Shop })));
const ControlCenter = lazy(() => import("../pages/ControlCenter").then((m) => ({ default: m.ControlCenter })));

const pages: Record<PageId, ComponentType> = {
  dashboard: Dashboard,
  members: Members,
  programs: Programs,
  nutrition: Nutrition,
  assessment: Assessment,
  chat: Chat,
  checkin: CheckIn,
  classes: Classes,
  payments: Payments,
  finance: Finance,
  expenses: Expenses,
  history: History,
  analytics: Analytics,
  settings: Settings,
  shop: Shop,
  control: ControlCenter,
};

function PagePending() {
  // ارتفاع رزرو می‌شود تا آمدن چانک صفحه، محتوا را جابه‌جا نکند (CLS).
  return (
    <div role="status" className="surface-card min-h-[60vh] p-6">
      <div className="skeleton h-8 w-40" />
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="surface-inset h-24 p-4">
            <div className="skeleton h-3 w-20" />
            <div className="skeleton mt-3 h-6 w-24" />
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm text-ink-dim">در حال بارگذاری صفحه…</p>
    </div>
  );
}

function StaffShellInner({ page, role }: { page: PageId; role: Role }) {
  const motionPreset = useMotionPreset(); // حالت نامعلوم نیز محافظه‌کارانه reduced است
  const { profile, staffProfileChecked, staffProfileError, refreshStaffProfile } = useAuth();
  const [retrying, setRetrying] = useState(false);
  const [grantError, setGrantError] = useState("");
  const Page = pages[page];
  const grants = profile?.role === role ? profile.finance_permissions : undefined;
  const pageAllowed = canSeePage(page, role, grants);
  const financePending = isFinancePage(page) && needsPersonalFinancePermission(role) && !staffProfileChecked && !grants && !staffProfileError;

  async function retryFinanceAccess() {
    setRetrying(true);
    setGrantError("");
    try {
      await refreshStaffProfile();
    } catch (error) {
      setGrantError(errorMessage(error, "مجوز مالی تأیید نشد"));
    } finally {
      setRetrying(false);
    }
  }

  return (
    <div dir="rtl" className="relative min-h-screen">
      <div aria-hidden="true" className="mp-shell-bg pointer-events-none fixed inset-0 -z-10" />
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 p-4 sm:p-6 lg:flex-row lg:gap-8 lg:p-8">
        {/* پوسته تا `lg` عمودی می‌شود: ریل ۲۵۶px در ۳۹۰px صفحه را سرریز می‌کرد. */}
        <Sidebar />
        <main className="relative min-w-0 flex-1 pb-4">
          <TopBar />
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              {...(motionPreset.reduced ? motionPreset.fade : motionPreset.rise)}
              exit={
                motionPreset.reduced
                  ? { opacity: 0, transition: motionPreset.fade.transition }
                  : { opacity: 0, y: -10 }
              }
            >
              {financePending ? (
                <div className="surface-card p-5 text-sm text-ink-dim" role="status">
                  در حال بررسی مجوز شخصی مالی…
                </div>
              ) : pageAllowed ? (
                <Suspense fallback={<PagePending />}>
                  <Page />
                </Suspense>
              ) : isFinancePage(page) && needsPersonalFinancePermission(role) ? (
                <div className="surface-card space-y-3 p-5 text-sm text-ink-dim" role="alert">
                  <p>{staffProfileError ? "تأیید مجوز مالی از سرور ممکن نشد؛ دوباره بررسی کنید." : "برای دسترسی به مالی یا هزینه‌ها مجوز شخصی لازم است. اگر مالک مجوز را اعطا کرده، دوباره بررسی کنید."}</p>
                  {(grantError || staffProfileError) && <p>{grantError || staffProfileError}</p>}
                  <button type="button" className="btn-primary rounded-xl px-4 py-2" disabled={retrying} onClick={() => void retryFinanceAccess()}>
                    {retrying ? "در حال بررسی…" : "بررسی دوبارهٔ مجوز مالی"}
                  </button>
                </div>
              ) : (
                <div className="surface-card p-5 text-sm text-ink-dim" role="alert">
                  دسترسی به این صفحه برای نقش جاری مجاز نیست.
                </div>
              )}
            </motion.div>
          </AnimatePresence>
          <UpdateBanner current={__APP_VERSION__} />
          <ToastViewport />
          <footer className="mt-10 pb-2 text-center text-xs text-ink-dim">
            Muscle Paradise — سیستم مدیریت باشگاه
          </footer>
        </main>
      </div>
    </div>
  );
}

/** StaffShell با LazyMotion(domAnimation) در همان چانکِ تنبل؛ کد layout/drag در باندل نمی‌آید. */
export function StaffShell(props: { page: PageId; role: Role }) {
  return (
    <MotionProvider>
      <StaffShellInner page={props.page} role={props.role} />
    </MotionProvider>
  );
}
