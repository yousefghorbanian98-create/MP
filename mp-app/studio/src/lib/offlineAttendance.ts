/**
 * MEM-16 — کش آفلاین تاریخچهٔ حضور عضو (دومین محدودهٔ مجاز).
 *
 * `offlinePolicy.ts` فقط دو محدوده را مجاز کرده: `program` و `attendance`.
 * `offlinePrograms.ts` محدودهٔ `program` را سیم‌کشی کرده بود؛ این فایل همان کار
 * را برای `attendance` می‌کند: یک پاکت رمز‌شده زیر همان کلید `mp-offline-attendance`
 * (بدون کلید تازه) که به حساب نشست فعلی گره خورده است:
 *
 * ```json
 * {"version":1,"account":"<subject یا توکن>","history":{...},"queue":[...]}
 * ```
 *
 * - نوشتن فقط با `saveOffline` (رمزنگاری‌شده) انجام می‌شود.
 * - خواندن فقط وقتی حساب نشست فعلی همان حساب پاکت باشد؛ پس روی دستگاه مشترک،
 *   تاریخچهٔ حضور عضو قبلی به عضو بعدی نشان داده نمی‌شود.
 * - با خروج از حساب، `clearOfflineData` هر دو کلید `mp-*` را پاک می‌کند.
 *
 * # صف چک‌این آفلاین پذیرش (F10-04)
 *
 * `queue` همان پاکت `attendance` را شریک است — کلید تازه‌ای ساخته نمی‌شود.
 * هر قلم یک `client_request_id` یکتا دارد که عیناً به سرور فرستاده می‌شود؛
 * سرور با ایندکس یکتا همان ردیف را برمی‌گرداند، پس ارسال دوباره ردیف دوم
 * نمی‌سازد. فقط خطای شبکه (وضعیت ۰) صف می‌شود؛ ۴۰۳/۴۰۰/۴۰۹ پاسخ سرور است.
 */
import type { MyCheckinHistory } from "./api";
import { loadOffline, saveOffline } from "./offlineCache";
import { getAccessToken, tokenSubject } from "./session";

export const OFFLINE_ATTENDANCE_VERSION = 1;
export const OFFLINE_CHECKIN_QUEUE_LIMIT = 100;

export interface OfflineCheckinQueueItem {
  client_request_id: string;
  member_id: number;
  queued_at: string;
  note?: string;
}

interface OfflineAttendanceEnvelope {
  version: number;
  account: string;
  history: MyCheckinHistory | null;
  queue: OfflineCheckinQueueItem[];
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

export function isOfflineCheckinQueueItem(value: unknown): value is OfflineCheckinQueueItem {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const item = value as Partial<OfflineCheckinQueueItem>;
  return (
    typeof item.client_request_id === "string" &&
    item.client_request_id.length >= 8 &&
    typeof item.member_id === "number" &&
    Number.isSafeInteger(item.member_id) &&
    item.member_id > 0 &&
    typeof item.queued_at === "string"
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

/** خواندن پاکت همین حساب. پاکت حساب دیگر یا نسخهٔ ناشناس ⇒ خالی. */
async function readEnvelope(): Promise<{
  history: MyCheckinHistory | null;
  queue: OfflineCheckinQueueItem[];
}> {
  const raw = await loadOffline("attendance");
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { history: null, queue: [] };
  }
  const envelope = raw as Partial<OfflineAttendanceEnvelope>;
  if (envelope.version !== OFFLINE_ATTENDANCE_VERSION) return { history: null, queue: [] };
  if (envelope.account !== currentAccount()) return { history: null, queue: [] };
  const history = isMyCheckinHistory(envelope.history) ? envelope.history : null;
  const queue = Array.isArray(envelope.queue)
    ? envelope.queue.filter(isOfflineCheckinQueueItem)
    : [];
  return { history, queue };
}

async function writeEnvelope(
  history: MyCheckinHistory | null,
  queue: OfflineCheckinQueueItem[],
): Promise<void> {
  const envelope: OfflineAttendanceEnvelope = {
    version: OFFLINE_ATTENDANCE_VERSION,
    account: currentAccount(),
    history,
    queue,
  };
  await saveOffline("attendance", envelope);
}

/** ذخیرهٔ رمزشدهٔ تاریخچهٔ حضور برای حساب نشست فعلی (صف دست‌نخورده می‌ماند). */
export async function saveMyCheckins(history: MyCheckinHistory): Promise<void> {
  if (!isMyCheckinHistory(history)) return;
  await enqueue(async () => {
    const current = await readEnvelope();
    await writeEnvelope(history, current.queue);
  });
}

/**
 * خواندن کش تاریخچهٔ حضور همین حساب. پاکت حساب دیگر یا رکورد خراب ⇒ `null`.
 * اگر کش قفل باشد `loadOffline` استثنا می‌دهد؛ مصرف‌کننده اول `isOfflineCacheUnlocked`
 * را می‌سنجد.
 */
export async function loadMyCheckins(): Promise<MyCheckinHistory | null> {
  return (await readEnvelope()).history;
}

/** افزودن یک ورود به صف همگام‌سازی؛ کلید تکراری قلم دوم نمی‌سازد. */
export async function enqueueOfflineCheckin(item: OfflineCheckinQueueItem): Promise<void> {
  if (!isOfflineCheckinQueueItem(item)) return;
  await enqueue(async () => {
    const current = await readEnvelope();
    if (current.queue.some((row) => row.client_request_id === item.client_request_id)) return;
    const next = [...current.queue, item].slice(-OFFLINE_CHECKIN_QUEUE_LIMIT);
    await writeEnvelope(current.history, next);
  });
}

/** فهرست قلم‌های در انتظار همگام‌سازی همین حساب. */
export async function loadOfflineCheckinQueue(): Promise<OfflineCheckinQueueItem[]> {
  return (await readEnvelope()).queue;
}

/** حذف قلم پس از موفقیت (یا پاسخ قطعی سرور) در همگام‌سازی. */
export async function removeOfflineCheckin(clientRequestId: string): Promise<void> {
  await enqueue(async () => {
    const current = await readEnvelope();
    const next = current.queue.filter((row) => row.client_request_id !== clientRequestId);
    if (next.length === current.queue.length) return;
    await writeEnvelope(current.history, next);
  });
}
