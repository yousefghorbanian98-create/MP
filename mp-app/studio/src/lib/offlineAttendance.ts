/**
 * MEM-16 — کش آفلاین تاریخچهٔ حضور عضو (دومین محدودهٔ مجاز).
 *
 * `offlinePolicy.ts` فقط دو محدوده را مجاز کرده: `program` و `attendance`.
 * `offlinePrograms.ts` محدودهٔ `program` را سیم‌کشی کرده بود؛ این فایل همان کار
 * را برای `attendance` می‌کند: یک پاکت رمز‌شده زیر همان کلید `mp-offline-attendance`
 * (بدون کلید تازه) که به حساب نشست فعلی گره خورده است:
 *
 * ```json
 * {"version":1,"account":"<subject یا توکن>","history":{...}}
 * ```
 *
 * - نوشتن فقط با `saveOffline` (رمزنگاری‌شده) انجام می‌شود.
 * - خواندن فقط وقتی حساب نشست فعلی همان حساب پاکت باشد؛ پس روی دستگاه مشترک،
 *   تاریخچهٔ حضور عضو قبلی به عضو بعدی نشان داده نمی‌شود.
 * - با خروج از حساب، `clearOfflineData` هر دو کلید `mp-*` را پاک می‌کند.
 */
import type { MyCheckinHistory } from "./api";
import { loadOffline, saveOffline } from "./offlineCache";
import { getAccessToken, tokenSubject } from "./session";

export const OFFLINE_ATTENDANCE_VERSION = 1;

interface OfflineAttendanceEnvelope {
  version: number;
  account: string;
  history: MyCheckinHistory;
}

export function isMyCheckinHistory(value: unknown): value is MyCheckinHistory {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const candidate = value as Partial<MyCheckinHistory>;
  return (
    Array.isArray(candidate.items) &&
    typeof candidate.limit === "number" &&
    typeof candidate.offset === "number" &&
    typeof candidate.has_more === "boolean" &&
    typeof candidate.rule_version === "string" &&
    typeof candidate.generated_at === "string"
  );
}

function currentAccount(): string {
  const token = getAccessToken();
  return tokenSubject(token) ?? token ?? "";
}

// نوشتن‌ها روی یک زنجیره‌اند تا دو ذخیرهٔ هم‌زمان همدیگر را بازنویسی نکنند.
let writeChain: Promise<void> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = writeChain.then(task, task);
  writeChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

/** ذخیرهٔ رمزشدهٔ تاریخچهٔ حضور برای حساب نشست فعلی. */
export async function saveMyCheckins(history: MyCheckinHistory): Promise<void> {
  if (!isMyCheckinHistory(history)) return;
  const account = currentAccount();
  await enqueue(async () => {
    const envelope: OfflineAttendanceEnvelope = {
      version: OFFLINE_ATTENDANCE_VERSION,
      account,
      history,
    };
    await saveOffline("attendance", envelope);
  });
}

/**
 * خواندن کش تاریخچهٔ حضور همین حساب. پاکت حساب دیگر یا رکورد خراب ⇒ `null`.
 * اگر کش قفل باشد `loadOffline` استثنا می‌دهد؛ مصرف‌کننده اول `isOfflineCacheUnlocked`
 * را می‌سنجد.
 */
export async function loadMyCheckins(): Promise<MyCheckinHistory | null> {
  const raw = await loadOffline("attendance");
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const envelope = raw as Partial<OfflineAttendanceEnvelope>;
  if (envelope.version !== OFFLINE_ATTENDANCE_VERSION) return null;
  if (envelope.account !== currentAccount()) return null;
  return isMyCheckinHistory(envelope.history) ? envelope.history : null;
}
