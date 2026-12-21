/**
 * MEM-16 — سیاست دادهٔ آفلاین (تصمیم مالک ۲۰۲۶-۱۱-۲۹).
 *
 * تصمیم، یک جمله بود: «دادهٔ مجاز آفلاین **فقط** برنامهٔ تمرین و تاریخچهٔ حضور؛
 * رمزشده؛ پس از logout پاک؛ دستگاه گم شد ⇒ کلید محلی از کار می‌افتد.»
 *
 * این فایل همان جمله را ماشین‌خوان می‌کند تا هر چیز بیرونش در گیت G42 قرمز شود:
 *
 * | محدوده | کلید | چرا مجاز است |
 * |---|---|---|
 * | `program` | `mp-offline-program` | برنامهٔ تمرین همان چیزی است که در سالن بدون شبکه لازم است |
 * | `attendance` | `mp-offline-attendance` | تاریخچهٔ حضور، برای دیدن «چند جلسه مانده» |
 *
 * **هر کلید دیگری مجاز نیست** — نه کیف پول، نه پیام، نه رسید، نه چهره، نه توکن.
 * گیت `tests/offlineScopeGate.test.tsx` این را دو طرفه می‌سنجد: هر کلید `mp-*` که
 * در کد نوشته می‌شود باید در همین فهرست باشد، و هر ورودی فهرست باید فقط از دو
 * محدودهٔ بالا باشد.
 *
 * # وضعیت سیم‌کشی
 *
 * نوشتن/خواندن رمزشده هر دو محدوده ساخته شده است: `offlinePrograms.ts` برای
 * `program` (صفحهٔ برنامهٔ کارکنان و برنامهٔ عضو) و `offlineAttendance.ts` برای
 * `attendance` (تاریخچهٔ حضور عضو در `MemberCheckin.tsx`). این فایل مرز را قفل
 * می‌کند تا دادهٔ بیرون‌از‌مجاز جایی برای ماندن نداشته باشد؛ کلید از رمز کاربر
 * مشتق می‌شود و ذخیره نمی‌شود (`offlineCache.ts`).
 */

export const OFFLINE_SCOPES = ["program", "attendance"] as const;

export type OfflineScope = (typeof OFFLINE_SCOPES)[number];

export interface OfflineAllowlistEntry {
  readonly key: string;
  readonly scope: OfflineScope;
  /** مسیرهای API که همین محدوده را می‌سازند — برای بازبینی، نه برای کش خودکار. */
  readonly sources: readonly string[];
}

/** جای نگه‌داری هر کلید — سه دستهٔ بسته، هیچ کلید چهارمی وجود ندارد. */
export type StoragePlacement = "offline" | "operational" | "session";

export interface AppStorageKey {
  readonly key: string;
  readonly placement: StoragePlacement;
  readonly why: string;
}

/**
 * رجیستری همهٔ کلیدهایی که این اپ در مرورگر می‌نویسد.
 *
 * چرا رجیستری و نه فقط فهرست آفلاین: گیت G42 کل `src/**` را می‌گردد؛ هر رشته‌ای
 * مثل `mp_token`/`mp_device_id` که در کد نوشته شود و این‌جا نباشد، قرمز می‌شود.
 * یعنی «کلید تازهٔ بی‌تصمیم» همان باگی است که MEM-16 می‌خواست ببندد.
 */
export const APP_STORAGE_KEYS: readonly AppStorageKey[] = [
  {
    key: "mp_token",
    placement: "session",
    why: "توکن دسترسی — فقط sessionStorage (MEM-16/G42)؛ هرگز در localStorage",
  },
  {
    key: "mp_refresh",
    placement: "session",
    why: "توکن نوسازی — فقط sessionStorage؛ با بستن تب پاک می‌شود",
  },
  {
    key: "mp_device_id",
    placement: "operational",
    why: "شناسهٔ تصادفی دستگاه برای کلید idempotent نوشتن ست (MEM-05)؛ دادهٔ شخصی نیست",
  },
  {
    key: "mp-offline-program",
    placement: "offline",
    why: "برنامهٔ تمرین — یکی از دو دادهٔ مجاز آفلاین (MEM-16)",
  },
  {
    key: "mp-offline-attendance",
    placement: "offline",
    why: "تاریخچهٔ حضور — دومین و آخرین دادهٔ مجاز آفلاین (MEM-16)",
  },
] as const;

/** آیا این کلید در رجیستری است؟ (کلید ناشناس = نه) */
export function isKnownAppKey(key: string): boolean {
  return APP_STORAGE_KEYS.some((entry) => entry.key === key);
}

export const OFFLINE_ALLOWLIST: readonly OfflineAllowlistEntry[] = [
  {
    key: "mp-offline-program",
    scope: "program",
    sources: ["/api/v1/programs/", "/api/v1/programs/sync/set-feedback"],
  },
  {
    key: "mp-offline-attendance",
    scope: "attendance",
    sources: ["/api/v1/members/me/checkins"],
  },
] as const;

/**
 * پیشوندهای کلیدهای همین اپ — logout همهٔ این‌ها را پاک می‌کند.
 *
 * دو پیشوند وجود دارد (`mp_token` از قرارداد قدیمی، `mp-offline-*` از این تصمیم).
 * یک پیشوند گرفتن یعنی `mp_token` از پاک‌سازی جا بماند — همان اشتباهی که در
 * نسخهٔ اول همین تابع رخ داد و گیت گرفت.
 */
export const APP_KEY_PREFIXES: readonly string[] = ["mp-", "mp_"];

export function isAppKey(key: string): boolean {
  return APP_KEY_PREFIXES.some((prefix) => key.startsWith(prefix));
}

/** آیا این کلید اجازهٔ نگه‌داری دادهٔ آفلاین دارد؟ (کلید ناشناس = نه) */
export function isOfflineKeyAllowed(key: string): boolean {
  return OFFLINE_ALLOWLIST.some((entry) => entry.key === key);
}

/** کلیدهای نشست هرگز نباید در localStorage بنشینند (G42). */
export const SESSION_ONLY_KEYS: readonly string[] = APP_STORAGE_KEYS.filter(
  (entry) => entry.placement === "session",
).map((entry) => entry.key);

function safeStorage(name: "localStorage" | "sessionStorage"): Storage | undefined {
  try {
    return globalThis[name] ?? undefined;
  } catch {
    return undefined;
  }
}

function keysOf(storage: Storage | undefined): string[] {
  if (!storage) return [];
  const keys: string[] = [];
  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index);
    if (key !== null) keys.push(key);
  }
  return keys;
}

/**
 * پاک‌سازی کامل دادهٔ محلی این اپ — MEM-16: «پس از logout پاک».
 *
 * چرا **همهٔ** کلیدهای `mp-*` و نه فقط فهرست بالا: اگر روزی کسی کلیدی بیرون از
 * فهرست بنویسد، logout باید آن را هم ببرد، نه این‌که بی‌صدا بماند. فهرست بالا
 * تعیین می‌کند «چه چیزی مجاز است بماند»، این تابع تضمین می‌کند «هیچ‌چیز نمی‌ماند».
 */
export function clearOfflineData(): string[] {
  const removed: string[] = [];
  for (const storage of [safeStorage("localStorage"), safeStorage("sessionStorage")]) {
    if (!storage) continue;
    for (const key of keysOf(storage)) {
      if (!isAppKey(key)) continue;
      storage.removeItem(key);
      removed.push(key);
    }
  }
  return removed;
}
