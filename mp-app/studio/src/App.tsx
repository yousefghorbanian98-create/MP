import { lazy, Suspense, useEffect, useMemo } from "react";
import { ToastViewport } from "./components/Feedback";
import { useAppStore } from "./stores/appStore";
import { AuthProvider, useAuth } from "./auth/AuthContext";
import { MemberAccount } from "./pages/MemberAccount";
// ۲۰۲۶-۱۲-۲۲ — MemberSecurity عمداً eager است: نسخهٔ lazy باعث می‌شد کل
// Suspense پنل اول یک خط «در حال بارگذاری…» نشان دهد و سپس محتوا باز شود؛
// Lighthouse روی /member همان را CLS≈۰٫۲۶ اندازه گرفت. این کامپوننت فقط
// ۳KB است و بارگذاری اولیهٔ آن از پرش چیدمان مهم‌تر است.
import { MemberSecurity } from "./components/MemberSecurity";
// ۲۰۲۶-۱۲-۱۲ — پوستهٔ کارکنان و صفحهٔ ورود تنبل شدند تا antd و
// framer-motion (۳۴۲KB gzip با هم) از باندل ورودی مسیر `/member` بیرون بروند.
// اندازه‌گیری CI پیش از این تغییر: LCP=4.0s، CLS=0.298.
const StaffShell = lazy(() => import("./components/StaffShell").then((m) => ({ default: m.StaffShell })));
const Login = lazy(() => import("./pages/Login").then((m) => ({ default: m.Login })));
// T-37: لندینگ عمومی تنبل است تا باندل ورودی `/member` و `/login` سنگین نشود.
const Landing = lazy(() => import("./pages/Landing").then((m) => ({ default: m.Landing })));
// ۲۰۲۶-۱۲-۲۳ — صفحه‌های غیرِخانهٔ عضو تنبل شدند: پیش‌تر هر هفت کامپوننت در
// باندل ورودی بودند و روی `/member` هم دانلود و ارزیابی می‌شدند (TBT بالا در
// perf-budget). خانه فقط MemberAccount و MemberSecurity را لازم دارد.
const MemberCheckin = lazy(() => import("./components/MemberCheckin").then((m) => ({ default: m.MemberCheckin })));
const MemberClasses = lazy(() => import("./components/MemberClasses").then((m) => ({ default: m.MemberClasses })));
const MemberJp7Trend = lazy(() => import("./components/MemberJp7Trend").then((m) => ({ default: m.MemberJp7Trend })));
const MemberNutrition = lazy(() => import("./components/MemberNutrition").then((m) => ({ default: m.MemberNutrition })));
const MemberShop = lazy(() => import("./components/MemberShop").then((m) => ({ default: m.MemberShop })));
const MemberWallet = lazy(() => import("./components/MemberWallet").then((m) => ({ default: m.MemberWallet })));
const MemberTodayProgram = lazy(() => import("./components/MemberTodayProgram").then((m) => ({ default: m.MemberTodayProgram })));
// این سه از antd استفاده می‌کنند و تنبل می‌مانند: import ساده‌ی آن‌ها کل باندل
// antd (۳۰۴KB gzip) را به باندل ورودی مسیر `/member` برمی‌گرداند (۲۰۲۶-۱۲-۱۲).
const MemberChat = lazy(() => import("./components/MemberChat").then((m) => ({ default: m.MemberChat })));
const MemberInbox = lazy(() => import("./components/MemberInbox").then((m) => ({ default: m.MemberInbox })));
const MemberPayments = lazy(() => import("./components/MemberPayments").then((m) => ({ default: m.MemberPayments })));
import { parseRole } from "./lib/roleNav";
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
import { LiquidGlass } from "./components/LiquidGlass";
import { BrandMark } from "./components/brand/BrandMark";
import { useGlassPointer } from "./lib/liquidGlass";

/** نشست پیش از هر route محافظت‌شده بررسی می‌شود؛ URL جای مجوز سمت سرور نیست. */
function AppContent() {
  const { status, signOut } = useAuth();
  const location = useStudioLocation();
  const route = useMemo(() => parseStudioRoute(location), [location]);
  const role = parseRole();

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
  if (route.type === "landing") {
    return (
      <Suspense fallback={<RoutePending />}>
        <Landing />
      </Suspense>
    );
  }
  if (status === "checking") {
    return <main role="status" className="flex min-h-screen items-center justify-center text-ink-dim">در حال بررسی نشست…</main>;
  }
  if (status === "unauthenticated") {
    if (route.type === "login") {
      return (
        <Suspense fallback={<RoutePending />}>
          <Login />
        </Suspense>
      );
    }
    return <RoutePending />;
  }
  if (route.type === "home" || route.type === "login") return <RoutePending />;

  if (route.type === "member") {
    if (role !== "member") return <AccessDenied />;
    return <MemberShell page={route.page} onSignOut={() => void signOut()} />;
  }

  if (!isStaffRole(role)) return <AccessDenied />;

  return (
    <Suspense fallback={<RoutePending />}>
      <StaffShell page={route.page} role={role} />
    </Suspense>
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

/**
 * دو آیکن کوچک هدر عضو به‌صورت SVG درون‌خطی.
 *
 * ۲۰۲۶-۱۲-۱۲ — پیش از این از `@ant-design/icons` می‌آمدند و چون آن بسته در
 * `manualChunks` کنار `antd` بود، صفحهٔ عضو کل باندل ۳۰۴KB را دانلود می‌کرد.
 * ۲۰۲۶-۱۲-۱۴ — صاعقه به `BrandMark` رفت (T-28): یک منبع برای علامت.
 */

function LogoutIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" />
      <path d="M10 17l5-5-5-5" />
      <path d="M15 12H3" />
    </svg>
  );
}

function UserAvatarIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
    </svg>
  );
}

/** Member account uses its own authenticated API vertical slice; today stays an honest placeholder. */
function MemberShell({ page, onSignOut }: { page: MemberPage; onSignOut: () => void }) {
  const title = memberTitles[page];
  // یک شنوندهٔ واگذارشده برای همهٔ سطح‌های شیشه‌ای این صفحه (نور دنبال اشاره‌گر).
  const glassRoot = useGlassPointer<HTMLElement>();

  return (
    <>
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
                <BrandMark size="sm" />
                <span className="leading-tight">
                  <span className="block text-[11px] font-medium tracking-[0.08em] text-[var(--m-subtle)]">MUSCLE PARADISE</span>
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
              className="mp-glass focus-ring grid h-11 w-11 place-items-center rounded-full text-[var(--m-soft)] hover:text-ink"
            >
              <LogoutIcon />
            </button>
            <span
              aria-hidden="true"
              className="grid h-11 w-11 place-items-center overflow-hidden rounded-full border border-white bg-[linear-gradient(150deg,var(--m-avatar-from),var(--m-avatar-to))] text-[var(--m-avatar-icon)] shadow-[0_1px_2px_rgba(20,20,26,0.05)]"
            >
              <UserAvatarIcon />
            </span>
          </header>

          <div className="px-1 pt-1">
            <h2
              id="member-page-title"
              className="text-[2rem] font-bold leading-[1.15] tracking-[-0.02em] text-ink sm:text-[2.25rem]"
            >
              {title}
            </h2>
            <p className="mt-2 max-w-[34ch] text-sm leading-7 text-[var(--m-soft)]">{memberSubtitles[page]}</p>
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
                  page === item.page ? "" : "text-ink-dim hover:bg-white/60 hover:text-ink"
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
            <Suspense fallback={<p role="status" className="mt-4 py-6 text-sm text-[var(--m-soft)]">در حال بارگذاری…</p>}>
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
            </Suspense>
          </LiquidGlass>
          <ToastViewport />
          <p className="pb-2 text-center text-[11px] leading-5 text-[var(--m-subtle)]">
            Muscle Paradise — باشگاه
          </p>
        </div>
      </main>
    </>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
