/**
 * سیاست سمت-UI تاریخچهٔ یکپارچه (WC-407) — آینهٔ `modules/history/service.py`.
 *
 * فقط برای «پیشنهاد ندادن بازه/رویداد/روش ممنوع» است؛ مرز واقعی همان سرور
 * است و در صورت درخواست مستقیم ۴۰۳ برمی‌گرداند.
 */
import { inclusiveDaySpan, shiftIsoDay, today } from "./clock";
import type { Role } from "./roleNav";

export type HistoryEventKind = "payment" | "checkin";
export type HistoryEventFilter = "all" | HistoryEventKind;

export const PAYMENT_METHODS = ["cash", "card", "card_to_card", "wallet"] as const;
export const CHECKIN_METHODS = ["qr", "face", "manual"] as const;

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  cash: "نقدی",
  card: "کارت‌خوان",
  card_to_card: "کارت‌به‌کارت",
  wallet: "کیف‌پول",
};

export const CHECKIN_METHOD_LABELS: Record<string, string> = {
  qr: "QR",
  face: "چهره",
  manual: "دستی",
};

export const EVENT_LABELS: Record<HistoryEventKind, string> = {
  payment: "پرداخت",
  checkin: "ورود",
};

export const HISTORY_PRESETS: readonly { days: number; label: string }[] = [
  { days: 1, label: "امروز" },
  { days: 7, label: "۷ روز" },
  { days: 30, label: "۳۰ روز" },
  { days: 90, label: "۹۰ روز" },
  { days: 365, label: "یک سال" },
];

export interface HistoryPolicy {
  maxRangeDays: number | null;
  events: HistoryEventKind[];
  methods: string[];
}

const ALL_METHODS = [...PAYMENT_METHODS, ...CHECKIN_METHODS];

export const HISTORY_ROLE_POLICY: Record<string, HistoryPolicy> = {
  super_admin: { maxRangeDays: null, events: ["payment", "checkin"], methods: ALL_METHODS },
  admin: { maxRangeDays: null, events: ["payment", "checkin"], methods: ALL_METHODS },
  manager: { maxRangeDays: 90, events: ["payment", "checkin"], methods: ALL_METHODS },
  reception: { maxRangeDays: 30, events: ["payment", "checkin"], methods: ALL_METHODS },
  coach: { maxRangeDays: 7, events: ["checkin"], methods: [...CHECKIN_METHODS] },
};

const NO_ROLE_POLICY: HistoryPolicy = {
  maxRangeDays: null,
  events: ["payment", "checkin"],
  methods: ALL_METHODS,
};
const FORBIDDEN_POLICY: HistoryPolicy = { maxRangeDays: 0, events: [], methods: [] };

/** سیاست نقش؛ توکن غیرقابل‌پارس (null) سمت کلاینت محدود نمی‌شود و سرور تصمیم می‌گیرد. */
export function historyPolicyFor(role: Role | null): HistoryPolicy {
  if (!role) return NO_ROLE_POLICY;
  return HISTORY_ROLE_POLICY[role] ?? FORBIDDEN_POLICY;
}

/** دکمه‌های آمادهٔ بازه که از سقف نقش رد نمی‌شوند. */
export function visiblePresets(policy: HistoryPolicy) {
  return HISTORY_PRESETS.filter(
    (preset) => policy.maxRangeDays === null || preset.days <= policy.maxRangeDays,
  );
}

/** روش‌های مجاز برای نوع رویداد انتخاب‌شده در همان نقش. */
export function methodOptionsFor(policy: HistoryPolicy, eventType: HistoryEventFilter): string[] {
  if (eventType === "payment") {
    return policy.methods.filter((m) => (PAYMENT_METHODS as readonly string[]).includes(m));
  }
  if (eventType === "checkin") {
    return policy.methods.filter((m) => (CHECKIN_METHODS as readonly string[]).includes(m));
  }
  return [...policy.methods];
}

export interface HistoryFilters {
  from: string;
  to: string;
  eventType: HistoryEventFilter;
  method: string;
  memberId: string;
}

export function defaultHistoryFilters(): HistoryFilters {
  const to = today();
  return {
    from: shiftIsoDay(to, -6),
    to,
    eventType: "all",
    method: "",
    memberId: "",
  };
}

const ISO_RE = /^\d{4}-\d{2}-\d{2}$/;

/** اعتبارسنجی سمت-UI؛ null یعنی درخواست امن است. */
export function validateHistoryFilters(
  filters: HistoryFilters,
  policy: HistoryPolicy,
  todayIso: string = today(),
): string | null {
  if (!ISO_RE.test(filters.from) || !ISO_RE.test(filters.to)) {
    return "تاریخ شروع و پایان را انتخاب کنید.";
  }
  const span = inclusiveDaySpan(filters.from, filters.to);
  if (span === null || span < 1) {
    return "تاریخ شروع باید قبل یا مساوی تاریخ پایان باشد.";
  }
  if (filters.to > todayIso) {
    return "تاریخ پایان نمی‌تواند بعد از امروز باشد.";
  }
  if (policy.maxRangeDays !== null && span > policy.maxRangeDays) {
    return `بازهٔ مجاز نقش شما حداکثر ${policy.maxRangeDays.toLocaleString("fa-IR")} روز است — بازه را کوتاه‌تر کنید.`;
  }
  if (filters.eventType !== "all" && !policy.events.includes(filters.eventType)) {
    return "این نوع رویداد برای نقش شما مجاز نیست.";
  }
  if (filters.method && !policy.methods.includes(filters.method)) {
    return "این روش برای نقش شما مجاز نیست.";
  }
  const member = filters.memberId.trim();
  if (member && !/^\d+$/.test(member)) {
    return "شناسهٔ عضو باید عدد مثبت باشد.";
  }
  return null;
}
