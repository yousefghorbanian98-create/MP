import { lazy, Suspense, useEffect, useMemo, type ComponentType } from "react";
import { LogoutOutlined, ThunderboltFilled, UserOutlined } from "@ant-design/icons";
import { ConfigProvider, theme as antdTheme } from "antd";
import { AnimatePresence, motion } from "framer-motion";
import { ToastViewport } from "./components/Feedback";
import { UpdateBanner } from "./components/UpdateBanner";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
// صفحه‌های کارکنان عمداً lazy هستند: هر کدام جدول antd، نمودار یا تاریخ‌ساز خود
// را دارد. وقتی همه eager باشند، کاربر صفحهٔ عضو همان باندل سنگین را هم می‌گیرد
// (Lighthouse: ۲٫۱s JS استفاده‌نشده، ۱٬۱۸۰ms فقط در vendor-antd).
const CheckIn = lazy(() => import("./pages/CheckIn").then((m) => ({ default: m.CheckIn })));
const Classes = lazy(() => import("./pages/Classes").then((m) => ({ default: m.Classes })));
const Finance = lazy(() => import("./pages/Finance").then((m) => ({ default: m.Finance })));
const Expenses = lazy(() => import("./pages/Expenses").then((m) => ({ default: m.Expenses })));
const Analytics = lazy(() => import("./pages/Analytics").then((m) => ({ default: m.Analytics })));
const Dashboard = lazy(() => import("./pages/Dashboard").then((m) => ({ default: m.Dashboard })));
const Members = lazy(() => import("./pages/Members").then((m) => ({ default: m.Members })));
const Assessment = lazy(() => import("./pages/Assessment").then((m) => ({ default: m.Assessment })));
const Chat = lazy(() => import("./pages/Chat").then((m) => ({ default: m.Chat })));
const Nutrition = lazy(() => import("./pages/Nutrition").then((m) => ({ default: m.Nutrition })));
const Programs = lazy(() => import("./pages/Programs").then((m) => ({ default: m.Programs })));
const Settings = lazy(() => import("./pages/Settings").then((m) => ({ default: m.Settings })));
const Shop = lazy(() => import("./pages/Shop").then((m) => ({ default: m.Shop })));
import { useAppStore, type PageId } from "./stores/appStore";
import { AuthProvider, useAuth } from "./auth/AuthContext";
import { Login } from "./pages/Login";
import { MemberAccount } from "./pages/MemberAccount";
import { MemberSecurity } from "./components/MemberSecurity";
import { MemberCheckin } from "./components/MemberCheckin";
import { MemberClasses } from "./components/MemberClasses";
import { MemberJp7Trend } from "./components/MemberJp7Trend";
import { MemberNutrition } from "./components/MemberNutrition";
import { MemberShop } from "./components/MemberShop";
import { MemberChat } from "./components/MemberChat";
import { MemberInbox } from "./components/MemberInbox";
import { MemberPayments } from "./components/MemberPayments";
import { MemberWallet } from "./components/MemberWallet";
import { MemberTodayProgram } from "./components/MemberTodayProgram";
import { canSeePage, parseRole } from "./lib/roleNav";
import {
  canonicalRouteHref,
  homePathForRole,
  isStaffRole,
  loginPath,
  navigateTo,
  type MemberPage,
  parseStudioRoute,
  postLoginPath,
  useStudioLocation,
} from "./lib/navigation";
import { useMotionPreset } from "./lib/motion";
import { LiquidGlass } from "./components/LiquidGlass";
import { useGlassPointer } from "./lib/liquidGlass";

const pages: Record<PageId, ComponentType> = {
  dashboard: Dashboard,
  members: Members,
  programs: Programs,
  nutrition: Nutrition,
  assessment: Assessment,
  chat: Chat,
  checkin: CheckIn,
  classes: Classes,
  finance: Finance,
  expenses: Expenses,
  analytics: Analytics,
  settings: Settings,
  shop: Shop,
};

/** نشست پیش از هر route محافظت‌شده بررسی می‌شود؛ URL جای مجوز سمت سرور نیست. */
function AppContent() {
  const { status, signOut } = useAuth();
  const location = useStudioLocation();
  const route = useMemo(() => parseStudioRoute(location), [location]);
  const role = parseRole();
  const motionPreset = useMotionPreset(); // حالت نامعلوم نیز محافظه‌کارانه reduced است

  useEffect(() => {
    if (route.type === "staff" && useAppStore.getState().page !== route.page) {
      // Keep transient UI state aligned when the browser history changes routes.
      useAppStore.getState().setPage(route.page);
    }
  }, [route]);

  useEffect(() => {
    if (route.type === "not-found") return;
    const canonical = canonicalRouteHref(route);
    if (location !== canonical) navigateTo(canonical, true);
  }, [location, route]);

  useEffect(() => {
    if (status !== "unauthenticated") return;
    if (route.type === "home") navigateTo(loginPath("/"), true);
    else if (route.type === "staff" || route.type === "member") {
      navigateTo(loginPath(route.path), true);
    }
  }, [route, status]);

  useEffect(() => {
    if (status !== "authenticated") return;
    if (route.type === "home") {
      const destination = homePathForRole(role);
      if (destination) navigateTo(destination, true);
    } else if (route.type === "login") {
      const destination = postLoginPath(route.returnTo, role);
      if (destination) navigateTo(destination, true);
    }
  }, [role, route, status]);

  if (route.type === "not-found") return <NotFound />;
  if (status === "checking") {
    return <main role="status" className="flex min-h-screen items-center justify-center text-ink-dim">در حال بررسی نشست…</main>;
  }
  if (status === "unauthenticated") {
    if (route.type === "login") return <Login />;
    return <RoutePending />;
  }
  if (route.type === "home" || route.type === "login") return <RoutePending />;

  if (route.type === "member") {
    if (role !== "member") return <AccessDenied />;
    return <MemberShell page={route.page} onSignOut={() => void signOut()} />;
  }

  if (!isStaffRole(role)) return <AccessDenied />;
  const Page = pages[route.page];
  const pageAllowed = canSeePage(route.page, role);

  return (
    <div className="flex min-h-screen flex-col gap-6 p-6 lg:flex-row">
      {/* پوسته تا `lg` عمودی می‌شود: سایدبار ثابت ۲۲۴px در ۳۹۰px صفحه را سرریز می‌کرد. */}
      <Sidebar />
      <main className="min-w-0 flex-1">
        <TopBar />
        <AnimatePresence mode="wait">
          <motion.div
            key={route.page}
            {...(motionPreset.reduced ? motionPreset.fade : motionPreset.rise)}
            exit={
              motionPreset.reduced
                ? { opacity: 0, transition: motionPreset.fade.transition }
                : { opacity: 0, y: -10 }
            }
          >
            {pageAllowed ? (
              <Suspense fallback={<PagePending />}>
                <Page />
              </Suspense>
            ) : (
              <div className="glass-card p-5 text-sm text-ink-dim" role="alert">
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
  );
}

function PagePending() {
  // ارتفاع رزرو می‌شود تا آمدن چانک صفحه، محتوا را جابه‌جا نکند (CLS).
  return (
    <div role="status" className="min-h-[60vh] animate-pulse rounded-2xl bg-white/5 p-6 text-sm text-ink-dim">
      در حال بارگذاری صفحه…
    </div>
  );
}

function RoutePending() {
  return <main role="status" className="flex min-h-screen items-center justify-center text-ink-dim">در حال انتقال…</main>;
}

function AccessDenied() {
  return (
    <main dir="rtl" className="flex min-h-screen items-center justify-center p-5">
      <p className="glass-card max-w-lg p-5 text-sm text-ink-dim" role="alert">
        دسترسی به این مسیر برای نقش جاری مجاز نیست.
      </p>
    </main>
  );
}

function NotFound() {
  return (
    <main dir="rtl" className="flex min-h-screen flex-col items-center justify-center gap-4 p-5 text-center">
      <h1 className="text-xl font-bold">صفحه پیدا نشد</h1>
      <p className="text-sm text-ink-dim">این مسیر در استودیو تعریف نشده است.</p>
      <button type="button" className="btn-primary rounded-xl px-4 py-2" onClick={() => navigateTo("/")}>
        بازگشت به شروع
      </button>
    </main>
  );
}

const memberNavigation: { page: MemberPage; href: string; label: string }[] = [
  { page: "home", href: "/member", label: "خانه" },
  { page: "today", href: "/member/today", label: "امروز" },
  { page: "progress", href: "/member/progress", label: "ارزیابی و روند" },
  { page: "nutrition", href: "/member/nutrition", label: "تغذیه" },
  { page: "classes", href: "/member/classes", label: "کلاس و رزرو" },
  { page: "checkin", href: "/member/checkin", label: "حضور" },
  { page: "payments", href: "/member/payments", label: "پرداخت و فیش" },
  { page: "inbox", href: "/member/inbox", label: "اعلان‌ها" },
  { page: "chat", href: "/member/chat", label: "گفتگو" },
  { page: "wallet", href: "/member/wallet", label: "کیف پول" },
  { page: "shop", href: "/member/shop", label: "فروشگاه" },
];

/**
 * پوستهٔ عضو — سطح روشن و موبایل‌محور.
 *
 * مرجع بصری: ویدئوی مالک (Chat2DB/1796806230190.mp4). زبان طرح: پس‌زمینهٔ
 * بنفش‌خاکستری روشن، کارت سفید با شعاع بزرگ و سایهٔ نرم، تب‌های قرص‌شکل با تب
 * فعالِ تقریباً سیاه، تیتر بزرگ با فاصلهٔ حروف منفی، و دکمهٔ اصلی سیاه‌ـ‌قرصی.
 * رنگ‌ها فقط داخل `.mp-app` (styles/index.css) بازتعریف شده‌اند تا پنل کارکنان
 * تیره بماند؛ توکن‌های مشترک دست‌نخورده‌اند.
 */
const memberTitles: Record<MemberPage, string> = {
  home: "خانهٔ عضو",
  today: "امروز",
  progress: "ارزیابی و روند",
  nutrition: "تغذیه",
  classes: "کلاس و رزرو",
  checkin: "حضور",
  payments: "پرداخت‌ها",
  inbox: "اعلان‌ها",
  chat: "گفتگو با مربی",
  wallet: "کیف پول",
  shop: "فروشگاه",
};

const memberSubtitles: Record<MemberPage, string> = {
  home: "حساب، عضویت و امنیت ورود شما در یک نگاه.",
  today: "تمرین‌های امروز و آنچه تا پایان روز باید انجام شود.",
  progress: "روند هفتگی و ارزیابی‌های ثبت‌شده در باشگاه.",
  nutrition: "برنامهٔ غذایی و اهداف روزانهٔ شما.",
  classes: "کلاس‌های باشگاه و رزروهای شما.",
  checkin: "ثبت حضور در باشگاه با کد QR.",
  payments: "پرداخت‌ها و فیش‌های ارسالی شما.",
  inbox: "اعلان‌ها و پیام‌های باشگاه.",
  chat: "گفتگو با مربی و کادر باشگاه.",
  wallet: "موجودی و رویدادهای مالی حساب.",
  shop: "اقلام و خدمات باشگاه.",
};

/** تم روشن antd فقط برای مسیر عضو؛ دیالوگ و فرم‌های antd در پنل کارکنان تیره می‌مانند. */
const memberAntdTheme = {
  algorithm: antdTheme.defaultAlgorithm,
  token: {
    colorPrimary: "#7c3aed",
    colorBgContainer: "#ffffff",
    colorBgElevated: "#ffffff",
    colorText: "#14141a",
    colorBorder: "rgba(20, 20, 26, 0.12)",
    borderRadius: 14,
    fontFamily: "inherit",
  },
};

/** Member account uses its own authenticated API vertical slice; today stays an honest placeholder. */
function MemberShell({ page, onSignOut }: { page: MemberPage; onSignOut: () => void }) {
  const title = memberTitles[page];
  // یک شنوندهٔ واگذارشده برای همهٔ سطح‌های شیشه‌ای این صفحه (نور دنبال اشاره‌گر).
  const glassRoot = useGlassPointer<HTMLElement>();

  return (
    <ConfigProvider theme={memberAntdTheme}>
      <main ref={glassRoot} dir="rtl" className="mp-app min-h-screen px-4 pb-14 pt-5 sm:px-6 lg:py-10">
        <div className="relative mx-auto flex w-full max-w-[520px] flex-col gap-5 lg:max-w-[720px] lg:gap-6">
          {/* گوی‌های رنگی پشت شیشه: بدون آن‌ها backdrop-filter چیزی برای شکستن ندارد. */}
          <div className="mp-orbs" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          {/* نوار بالا: نشان برند در قرص شیشه‌ای، سپس خروج و آواتار — مثل مرجع */}
          <header className="flex items-center gap-2">
            <LiquidGlass
              variant="control"
              displacement={24}
              blur={12}
              className="py-1.5 pe-4 ps-1.5"
            >
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="mp-brand-mark grid h-9 w-9 place-items-center rounded-full bg-[linear-gradient(140deg,#b06bff_0%,#7c3aed_55%,#4f46e5_100%)] text-[17px] text-white"
                >
                  <ThunderboltFilled />
                </span>
                <span className="leading-tight">
                  <span className="block text-[11px] font-medium tracking-[0.08em] text-[#8a8a95]">MUSCLE PARADISE</span>
                  <h1 className="mt-0.5 text-[15px] font-bold tracking-tight">فضای عضو</h1>
                </span>
              </div>
            </LiquidGlass>
            <span className="flex-1" />
            <button
              type="button"
              aria-label="خروج از حساب"
              title="خروج از حساب"
              onClick={onSignOut}
              className="mp-glass focus-ring grid h-11 w-11 place-items-center rounded-full text-[#67676f] hover:text-[#14141a]"
            >
              <LogoutOutlined />
            </button>
            <span
              aria-hidden="true"
              className="grid h-11 w-11 place-items-center overflow-hidden rounded-full border border-white bg-[linear-gradient(150deg,#efe9fe,#dbeafe)] text-[#7c3aed] shadow-[0_1px_2px_rgba(20,20,26,0.05)]"
            >
              <UserOutlined className="text-base" />
            </span>
          </header>

          <div className="px-1 pt-1">
            <h2
              id="member-page-title"
              className="text-[2rem] font-bold leading-[1.15] tracking-[-0.02em] text-[#14141a] sm:text-[2.25rem]"
            >
              {title}
            </h2>
            <p className="mt-2 max-w-[34ch] text-sm leading-7 text-[#67676f]">{memberSubtitles[page]}</p>
          </div>

          {/*
           * نوار تب: در موبایل افقی اسکرول می‌شود (۱۱ آیتم در ۳۹۰px جا نمی‌شود و
           * گرید دوستونه آیتم آخر را تمام‌عرض می‌کرد). از `lg` همه در چند ردیف
           * می‌شکنند. `flex-wrap` برای گیت G53 در همین رشته است.
           */}
          <LiquidGlass variant="nav" displacement={32} blur={18} className="rounded-full p-1.5 lg:rounded-[26px]">
          <nav
            aria-label="ناوبری عضو"
            className="mp-scrollbar-none -mx-1 flex flex-nowrap gap-1 overflow-x-auto lg:mx-0 lg:flex-wrap lg:overflow-visible"
          >
            {memberNavigation.map((item) => (
              <a
                key={item.page}
                href={item.href}
                aria-current={page === item.page ? "page" : undefined}
                onClick={(event) => {
                  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  if (page !== item.page) navigateTo(item.href);
                }}
                className={`mp-tab focus-ring shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-center text-[13px] font-semibold lg:basis-[calc(16.666%-0.25rem)] lg:flex-none ${
                  page === item.page ? "" : "text-[#5c5d6d] hover:bg-white/60 hover:text-[#14141a]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          </LiquidGlass>

          <LiquidGlass
            as="section"
            variant="panel"
            aria-labelledby="member-page-title"
            className="min-h-48 p-5 sm:p-6"
          >
            {page === "home" ? (
            <div className="mt-4 space-y-6">
              <MemberAccount />
              <MemberSecurity />
            </div>
          ) : page === "progress" ? (
            <div className="mt-4">
              <MemberJp7Trend />
            </div>
          ) : page === "nutrition" ? (
            <div className="mt-4">
              <MemberNutrition />
            </div>
          ) : page === "classes" ? (
            <div className="mt-4">
              <MemberClasses />
            </div>
          ) : page === "checkin" ? (
            <div className="mt-4">
              <MemberCheckin />
            </div>
          ) : page === "payments" ? (
            <div className="mt-4">
              <MemberPayments />
            </div>
          ) : page === "inbox" ? (
            <div className="mt-4">
              <MemberInbox />
            </div>
          ) : page === "chat" ? (
            <div className="mt-4">
              <MemberChat />
            </div>
          ) : page === "wallet" ? (
            <div className="mt-4">
              <MemberWallet />
            </div>
          ) : page === "shop" ? (
            <div className="mt-4">
              <MemberShop />
            </div>
          ) : (
            <div className="mt-4">
              <MemberTodayProgram />
            </div>
          )}
          </LiquidGlass>
          <ToastViewport />
          <p className="pb-2 text-center text-[11px] leading-5 text-[#8a8a95]">
            Muscle Paradise — باشگاه
          </p>
        </div>
      </main>
    </ConfigProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
