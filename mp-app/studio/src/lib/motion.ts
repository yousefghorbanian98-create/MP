/**
 * M60/G4 — توکن‌های حرکت + یک نقطهٔ تصمیم برای reduced-motion.
 *
 * # چرا این فایل لازم شد
 *
 * اندازه‌گیری روی ۸ صفحه: همه انیمیشن داشتند، هیچ‌کدام `useReducedMotion` را
 * نمی‌خواندند. فقط `App.tsx` و `Feedback.tsx` رعایتش می‌کردند. یعنی کاربری که
 * در سیستم «کاهش حرکت» را روشن کرده بود، در صفحهٔ مالی/چک‌این/فروشگاه همچنان
 * انیمیشن می‌دید. برای افرادی با حساسیت دهلیزی این فقط «سلیقه» نیست؛
 * سرگیجه و سردرد است.
 *
 * قاعدهٔ منبع: reduced-motion نباید «هیچ فیدبکی» بدهد — باید حرکت را با
 * تغییر حالت (فید/رنگ) عوض کند تا اطلاعات از دست نرود.
 *
 * # قاعدهٔ استفاده
 *
 * ```tsx
 * const m = useMotionPreset();
 * <motion.div {...m.rise}>…</motion.div>
 * ```
 *
 * نه `duration` دستی در صفحه، نه `initial/animate` پراکنده.
 */

import { useSyncExternalStore } from "react";

/** منحنی مشترک: خروج نرم، بدون پرش انتهایی. */
export const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * رده‌های حرکت (DESIGN.md §۵، T-33/BM-08) — منبع یکتای مدت و منحنی.
 *
 * هر صفحه/کامپوننت باید از `motionPreset.tier("T1"|"T2"|"T3")` بخواند؛
 * `duration`/`ease` عددی در JSX ممنوع است (گیت G52).
 */
export const MOTION_TIERS = {
  /** micro — hover، فشار دکمه، تغییر آیکون (motion.fast = 150ms) */
  T1: { duration: 0.15, ease: EASE },
  /** base — ورود کارت/ردیف، تعویض تب، Toast (motion.base = 250ms) */
  T2: { duration: 0.25, ease: EASE },
  /**
   * emphasis — ورود صفحه/مودال. تست G52 سقف `DURATION.page ≤ 0.4s` را
   * نگه می‌دارد، پس ۰٫۳۴s می‌ماند؛ توکن `motion.slow` برابر ۴۵۰ms است و
   * هم‌سان‌سازی‌اش تغییر گیت و تصمیم جداست.
   */
  T3: { duration: 0.34, ease: EASE },
} as const;

export type MotionTier = keyof typeof MOTION_TIERS;
export type MotionTierSpec = (typeof MOTION_TIERS)[MotionTier];

/** زمان‌بندی‌های قدیمی — alias رده‌ها برای مصرف‌کننده‌های موجود. */
export const DURATION = {
  /** بازخورد فوری فشار دکمه */
  press: MOTION_TIERS.T1.duration,
  /** ورود کارت/ردیف */
  enter: MOTION_TIERS.T2.duration,
  /** حرکت بزرگ (شیت، صفحه) */
  page: MOTION_TIERS.T3.duration,
} as const;

/** حلقهٔ اسکن CheckIn — عدد و منحنی از motion.ts، نه از صفحه. */
export const SCAN_LOOP = { duration: 2.8, ease: "easeInOut" } as const;

/**
 * شکل یک «ورودی حرکت». عمداً باز است (نه سه تایپ دقیق و جدا):
 * در حالت reduced-motion هر سه (rise/fade/slide) به یک فید ساده تبدیل
 * می‌شوند — همان جانشینی که منابع توصیه می‌کنند — و تایپِ باریک این تبدیل را
 * غیرمجاز می‌دانست. اطلاعاتی که اهمیت دارد این است که هر سه یک شکل دارند.
 */
export interface MotionEntry {
  initial: { opacity: number; y?: number; x?: number };
  animate: { opacity: number; y?: number; x?: number };
  transition: { duration: number; ease?: readonly number[] };
}

/** شیل‌ورودی hover-lift — برای کارت‌های تعاملی؛ در reduced خالی است. */
export interface HoverLift {
  whileHover?: { y: number };
}

/** شیل‌ورودی scale-press — برای دکمه‌های primary؛ در reduced خالی است. */
export interface ScalePress {
  whileTap?: { scale: number };
}

/** شیل‌ورودی stagger-list — تأخیر پله‌ای برای ردیف‌ها. */
export interface StaggerList {
  stagger: (i: number) => number;
}

export interface MotionPreset {
  /** آیا کاربر کاهش حرکت خواسته است؟ */
  reduced: boolean;
  /** ورود از پایین + فید — در reduced: فید */
  rise: MotionEntry;
  /** فید ساده — جانشین امن هر حرکت */
  fade: MotionEntry;
  /** ورود از کنار (فهرست‌ها) — در reduced: فید */
  slide: MotionEntry;
  /** بازخورد فشار — در حالت کاهش حرکت خالی است */
  press: ScalePress;
  /** هاور — فقط وقتی حرکت مجاز است */
  hover: HoverLift;
  /** تأخیر پله‌ای مهارشده: فهرست بلند هرگز کند حس نمی‌شود */
  stagger: StaggerList["stagger"];
  /** مدت/منحنی یک رده؛ در حالت کاهش حرکت صفر (بدون حرکت) */
  tier: (name: MotionTier) => { duration: number; ease?: readonly number[] };
}

/** سقف تأخیر پله‌ای — ۱۲ آیتم بعد از آن هم‌زمان می‌آیند. */
const STAGGER_CAP = 12;
const STAGGER_STEP = 0.045;

/**
 * منطق خالص: یک ورودی (آیا کاهش حرکت؟) → یک پریست.
 *
 * چرا جدا از هوک: نسخهٔ اول فقط هوک بود و تستش شکست، چون framer-motion مقدار
 * `matchMedia` را در زمان بارگذاری ماژول می‌خواند و بعد از آن تغییر stub اثر
 * نمی‌کند. منطقِ خالص هم تست‌پذیر است و هم می‌شود بدون مرورگر سنجیدش.
 */
export function buildPreset(reduced: boolean): MotionPreset {
  if (reduced) {
    // هیچ جابه‌جایی، هیچ مقیاسی. فید کوتاه می‌ماند تا «اتفاق افتاد» معلوم باشد.
    const fade: MotionEntry = {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: DURATION.press },
    };
    return {
      reduced: true,
      rise: fade,
      fade,
      slide: fade,
      press: {},
      hover: {},
      stagger: () => 0,
      tier: () => ({ duration: 0 }),
    };
  }

  return {
    reduced: false,
    rise: {
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: DURATION.enter, ease: EASE },
    },
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: DURATION.enter },
    },
    slide: {
      initial: { opacity: 0, x: 14 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: DURATION.enter, ease: EASE },
    },
    press: { whileTap: { scale: 0.95 } },
    hover: { whileHover: { y: -4 } },
    stagger: (i: number) => Math.min(i, STAGGER_CAP) * STAGGER_STEP,
    tier: (name) => MOTION_TIERS[name],
  };
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
type MatchMediaSource = (query: string) => MediaQueryList;

interface ReducedMotionMedia {
  source: MatchMediaSource;
  queryList: MediaQueryList;
}

/** اگر ثبت/پاک‌سازی listener در یک پیاده‌سازی شکست بخورد، fail-closed می‌مانیم. */
const failedSubscriptions = new WeakSet<MatchMediaSource>();
const NOOP_UNSUBSCRIBE = (): void => undefined;

function supportsChangeEvents(queryList: MediaQueryList): boolean {
  try {
    return (
      (typeof queryList.addEventListener === "function" &&
        typeof queryList.removeEventListener === "function") ||
      (typeof queryList.addListener === "function" &&
        typeof queryList.removeListener === "function")
    );
  } catch {
    return false;
  }
}

/**
 * نبودن window/matchMedia، خطای API یا نبودن API قابل پاک‌سازی، preference را
 * نامعلوم می‌کند؛ نامعلوم را محافظه‌کارانه reduced فرض می‌کنیم.
 */
function readReducedMotionMedia(): ReducedMotionMedia | null {
  try {
    if (typeof window === "undefined") return null;
    const source = window.matchMedia;
    if (typeof source !== "function" || failedSubscriptions.has(source)) return null;

    const queryList = source.call(window, REDUCED_MOTION_QUERY);
    if (!queryList || !supportsChangeEvents(queryList)) return null;
    return { source, queryList };
  } catch {
    return null;
  }
}

function getReducedMotionSnapshot(): boolean {
  const media = readReducedMotionMedia();
  if (!media) return true;
  try {
    return media.queryList.matches;
  } catch {
    return true;
  }
}

/** SSR/عدم دسترسی مرورگر تا hydration، نیز باید حالت محافظه‌کار داشته باشد. */
function getServerReducedMotionSnapshot(): boolean {
  return true;
}

function subscribeToReducedMotion(onStoreChange: () => void): () => void {
  const media = readReducedMotionMedia();
  if (!media) return NOOP_UNSUBSCRIBE;

  const { queryList, source } = media;
  const onChange = (): void => onStoreChange();

  try {
    if (
      typeof queryList.addEventListener === "function" &&
      typeof queryList.removeEventListener === "function"
    ) {
      queryList.addEventListener("change", onChange);
      return () => {
        try {
          queryList.removeEventListener("change", onChange);
        } catch {
          failedSubscriptions.add(source);
        }
      };
    }

    queryList.addListener(onChange);
    return () => {
      try {
        queryList.removeListener(onChange);
      } catch {
        failedSubscriptions.add(source);
      }
    };
  } catch {
    failedSubscriptions.add(source);
    onStoreChange();
    return NOOP_UNSUBSCRIBE;
  }
}

/**
 * هوک مصرفی: تغییر زندهٔ media query را subscribe می‌کند؛ محیط نامعلوم،
 * بدون پشتیبانی، یا دارای API ناسالم به حالت reduced برمی‌گردد.
 */
export function useMotionPreset(): MotionPreset {
  const reduced = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
  return buildPreset(reduced);
}
