/**
 * M60/R3 — یک منبع حقیقت برای نقش، مشترک بین صفحات.
 *
 * قبل از این فایل، `pages/Shop.tsx` نقش را خودش از توکن می‌خواند و بقیهٔ صفحات
 * (مالی، تحلیل‌ها، تنظیمات) **هیچ** گیتی نداشتند. یعنی:
 *   - پذیرش منوی «مالی» را می‌دید (سرور بعد از M60/R3 با ۴۰۳ رد می‌کرد، ولی
 *     UI دکمه‌ای نشان می‌داد که کار نمی‌کند — همان «دکمهٔ دکوراتیو»).
 *   - دو پیاده‌سازی جدا از یک قاعده = دو جای باگ.
 *
 * قاعده: نقش از payload توکن خوانده می‌شود، چون سرور همان را امضا کرده؛ ولی
 * **این تنها لایه نیست** — هر endpoint در بک‌اند دوباره بررسی می‌کند (rbac.py).
 * پنهان‌کردن دکمه UX است، نه امنیت.
 */

import type { FinancePermissions } from "./api";
import { getAccessToken } from "./session";

export type Role = "super_admin" | "admin" | "manager" | "coach" | "reception" | "member" | "guest";

export interface NavRule {
  /** حداقل نقش‌هایی که این صفحه را می‌بینند. */
  roles: readonly Role[];
  /** توضیح چرایی — تا کسی حدس نزند. */
  why: string;
}

const ALL_STAFF: readonly Role[] = [
  "super_admin",
  "admin",
  "manager",
  "coach",
  "reception",
  "member",
];

/**
 * نگاشت صفحه → نقش‌های مجاز. آینهٔ `security/rbac.py` است؛ اگر سرور تغییر کرد
 * و این‌جا نه، گیت تست `roleNav.test.ts` این را می‌گیرد.
 */
export const PAGE_RULES: Record<string, NavRule> = {
  dashboard: { roles: ALL_STAFF, why: "خلاصهٔ روز برای همه" },
  members: { roles: ["super_admin", "admin", "manager", "coach", "reception"], why: "عضو عادی فهرست اعضا را نمی‌بیند" },
  programs: { roles: ["super_admin", "admin", "manager", "coach", "member"], why: "عضو برنامهٔ خودش را می‌بیند" },
  nutrition: { roles: ["super_admin", "admin", "manager", "coach", "member"], why: "عضو برنامهٔ غذایی خودش" },
  assessment: { roles: ["super_admin", "admin", "manager", "coach", "member"], why: "ارزیابی خودِ عضو مجاز است" },
  chat: { roles: ALL_STAFF, why: "چت برای همهٔ نقش‌ها باز است" },
  checkin: { roles: ALL_STAFF, why: "حضور برای همه" },
  // STAFF-04: کلاس/ظرفیت برای کارکنان؛ عضو در اپ عضو مسیر /member/classes دارد.
  classes: {
    roles: ["super_admin", "admin", "manager", "coach", "reception"],
    why: "ظرفیت و رزرو کلاس دادهٔ عملیاتی کارکنان است؛ نقش member به اپ عضو هدایت می‌شود",
  },
  payments: {
    roles: ["super_admin", "admin", "manager", "reception"],
    why: "ثبت و جست‌وجوی پرداخت عملیاتی؛ مستقل از گزارش مالی و مجوز شخصی آن",
  },
  // F10-20: نقش‌ها فقط نامزدند؛ admin/manager دست‌کم یک مجوز شخصی فعال لازم دارند.
  finance: {
    roles: ["super_admin", "admin", "manager"],
    why: "دادهٔ مالی؛ admin/manager پیش‌فرض خاموش و فقط با finance.read یا finance.write",
  },
  expenses: {
    roles: ["super_admin", "admin", "manager"],
    why: "هزینه‌ها؛ خواندن finance.read و نوشتن finance.write؛ مالک همیشه مجاز است",
  },
  analytics: {
    roles: ["super_admin", "admin", "manager", "coach"],
    why: "تحلیل عملکرد؛ پذیرش داده‌ای برای تحلیل ندارد",
  },
  // WC-407 / G-04 — تاریخچهٔ یکپارچه: کارکنان طبق RBAC با سقف بازهٔ سرور
  // (مربی ۷ روز و فقط حضور، پذیرش ۳۰ روز، سرپرست ۹۰ روز).
  history: {
    roles: ["super_admin", "admin", "manager", "coach", "reception"],
    why: "تاریخچهٔ پرداخت/حضور برای نقش‌های عملیاتی با بازهٔ محدود؛ عضو و مهمان نه",
  },
  // ── R3: نوشتن پیکربندی ──
  // قیمت/محصول/درگاه فقط super_admin (خواستهٔ صریح کارفرما)؛ admin فقط
  // درخواست تغییر می‌دهد. صفحه برای admin باز است تا درخواست ببیند.
  settings: {
    roles: ["super_admin", "admin"],
    why: "تنظیمات و نقش‌ها — manager/coach/reception/member نمی‌بینند",
  },
  shop: { roles: ALL_STAFF, why: "فروشگاه برای همه باز است؛ تب‌ها داخلش گیت می‌شوند" },
  control: { roles: ["super_admin"], why: "مرکز کنترل فقط برای سوپر ادمین است" },
};

export const ROLE_LABELS: Record<Role, string> = {
  super_admin: "مالک",
  admin: "مدیر",
  manager: "سرپرست",
  coach: "مربی",
  reception: "پذیرش",
  member: "عضو",
  guest: "مهمان",
};

/**
 * سه سطح اصلی دسترسی (خواستهٔ مالک، ۲۰۲۶-۱۲-۱۹):
 *   • owner  → سوپر ادمین (`super_admin`) — همهٔ بخش‌ها
 *   • admin  → ادمین (`admin`) — مدیریت باشگاه
 *   • staff  → نقش‌های عملیاتی (`manager`/`coach`/`reception`)
 *   • member → کاربر عادی (اپ عضو)
 *   • guest  → بدون نشست
 * این نگاشت فقط **نمایش** است؛ مرز واقعی همان `PAGE_RULES` و RBAC سرور است.
 */
export type AccessTier = "owner" | "admin" | "staff" | "member" | "guest";

export const TIER_LABELS: Record<AccessTier, string> = {
  owner: "سوپر ادمین",
  admin: "ادمین",
  staff: "کارکنان",
  member: "کاربر عادی",
  guest: "مهمان",
};

/** سطح دسترسی را از نقش می‌سازد (نقش نامعلوم → مهمان، fail-closed). */
export function roleTier(role: Role | null): AccessTier {
  if (role === "super_admin") return "owner";
  if (role === "admin") return "admin";
  if (role === "manager" || role === "coach" || role === "reception") return "staff";
  if (role === "member") return "member";
  return "guest";
}

/** برچسب کوتاه نقش برای نشان‌دادن در پوسته و سربرگ. */
export function roleBadgeLabel(role: Role | null): string {
  if (role === null) return TIER_LABELS.guest;
  if (role === "super_admin" || role === "admin") return TIER_LABELS[roleTier(role)];
  return ROLE_LABELS[role];
}

/** نقش را از payload توکن می‌خواند. بدون توکن → guest (نه member). */
export function roleFromToken(token: string | null | undefined = readToken()): Role {
  if (!token) return "guest";
  try {
    const part = token.split(".")[1];
    if (!part) return "guest";
    const json = JSON.parse(atob(part.replace(/-/g, "+").replace(/_/g, "/")));
    const role = typeof json?.role === "string" ? json.role : "";
    return (role in ROLE_LABELS ? role : "guest") as Role;
  } catch {
    return "guest";
  }
}

function readToken(): string | null {
  // The token role is only a UI hint; every protected API enforces RBAC server-side.
  return getAccessToken();
}

/**
 * نقش را از توکن می‌خواند، اما اگر توکن **قابل‌پارس نباشد** `null` می‌دهد.
 *
 * تفاوت مهم است: «توکن نداریم چون وارد نشده‌ایم» با «توکن داریم ولی
 * خراب/غیر-JWT است» یکی نیست. نسخهٔ اول این فایل هر دو را `guest` می‌کرد و
 * نتیجه‌اش این شد که تست‌های موجود (با توکن `tok-123`) و کاربری که توکن
 * قدیمی دارد، منوی **کاملاً خالی** می‌دیدند — بدتر از قبل.
 */
export function parseRole(token: string | null | undefined = readToken()): Role | null {
  if (!token) return null;
  try {
    const part = token.split(".")[1];
    if (!part) return null;
    const json = JSON.parse(atob(part.replace(/-/g, "+").replace(/_/g, "/")));
    const role = typeof json?.role === "string" ? json.role : "";
    return (role in ROLE_LABELS ? role : null) as Role | null;
  } catch {
    return null;
  }
}

export function isFinancePage(page: string): boolean {
  return page === "finance" || page === "expenses";
}

export function needsPersonalFinancePermission(role: Role | null): boolean {
  return role === "admin" || role === "manager";
}

/** دادهٔ سرورِ نشست، نه نقش یا توکن، منبع مجوزهای مالی است. */
export function financeAccess(role: Role | null, permissions?: FinancePermissions | null): FinancePermissions {
  if (role === "super_admin") return { read: true, write: true };
  if (!needsPersonalFinancePermission(role)) return { read: false, write: false };
  return { read: permissions?.read === true, write: permissions?.write === true };
}

/** عملیات عملیاتی پرداخت؛ تأیید دستی برای پذیرش مجاز است ولی بازگشت وجه نه. */
export function paymentActions(role: Role | null, permissions?: FinancePermissions | null) {
  const canWrite = financeAccess(role, permissions).write;
  return {
    verify: role === null || role === "reception" || role === "super_admin" || canWrite,
    refund: role === null || role === "super_admin" || canWrite,
  };
}

/** آیا این نقش این صفحه را می‌بیند؟ صفحهٔ ناشناخته → نه (fail-closed). */
export function canSeePage(page: string, role: Role, permissions?: FinancePermissions | null): boolean {
  const rule = PAGE_RULES[page];
  if (!rule || !rule.roles.includes(role)) return false;
  if (isFinancePage(page)) {
    const access = financeAccess(role, permissions);
    return access.read || access.write;
  }
  return true;
}

/** فهرست صفحه‌هایی که این نقش می‌بیند — برای ساخت منو. */
export function visiblePages(role: Role, permissions?: FinancePermissions | null): string[] {
  return Object.keys(PAGE_RULES).filter((p) => canSeePage(p, role, permissions));
}
