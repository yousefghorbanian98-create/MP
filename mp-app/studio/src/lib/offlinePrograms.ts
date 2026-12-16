/**
 * MEM-16 — لایهٔ پارتیشن‌بندی روی دو محدودهٔ مجاز `program`/`attendance`.
 *
 * `offlineCache.ts` فقط یک رکورد رمز‌شده برای هر محدوده می‌نویسد و گیت‌های
 * G42/G43 دقیقاً دو کلید و دو محدوده را قفل کرده‌اند. این فایل **کلید تازه‌ای
 * نمی‌سازد**؛ داخل همان کلید `mp-offline-program` یک پاکت پارتیشن‌بندی‌شده
 * نگه می‌دارد تا دادهٔ هر عضو و هر فیلتر جدا بماند:
 *
 * | پارتیشن | مصرف‌کننده |
 * |---|---|
 * | `staff[all]`، `staff[approved]`، … | صفحهٔ «برنامه‌ها» (فیلتر وضعیت) |
 * | `members[<member_id>]` | برنامهٔ خود عضو (`MemberTodayProgram`) |
 *
 * نتیجه: ذخیرهٔ فیلتر «تأییدشده» دادهٔ «در انتظار» را بازنویسی نمی‌کند و کش
 * عضو ۱۷ هرگز به عضو ۱۸ نشان داده نمی‌شود. رکورد قدیمی (پیش از این پاکت) که
 * مستقیم `ProgramsSummary` بود، برای فیلتر «همه» خوانده می‌شود تا ارتقا داده را
 * از دست ندهد.
 */
import type { Me, MemberProgram, ReadinessReport } from "./api";
import { loadOffline, saveOffline } from "./offlineCache";
import { getAccessToken, tokenSubject } from "./session";

export const OFFLINE_PROGRAM_ENVELOPE_VERSION = 1;

export interface OfflineMemberProgram {
  profile: Me;
  programs?: MemberProgram[];
  readiness?: ReadinessReport | null;
}

export interface OfflineProgramEnvelope {
  version: number;
  activeMemberId: number | null;
  activeAccount: string | null;
  staff: Record<string, unknown>;
  members: Record<string, OfflineMemberProgram>;
}

function emptyEnvelope(): OfflineProgramEnvelope {
  return {
    version: OFFLINE_PROGRAM_ENVELOPE_VERSION,
    activeMemberId: null,
    activeAccount: null,
    staff: {},
    members: {},
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function asEnvelope(value: unknown): OfflineProgramEnvelope | null {
  if (!isRecord(value)) return null;
  if (value.version !== OFFLINE_PROGRAM_ENVELOPE_VERSION) return null;
  if (!isRecord(value.staff) || !isRecord(value.members)) return null;
  return {
    version: OFFLINE_PROGRAM_ENVELOPE_VERSION,
    activeMemberId:
      typeof value.activeMemberId === "number" && Number.isSafeInteger(value.activeMemberId)
        ? value.activeMemberId
        : null,
    activeAccount: typeof value.activeAccount === "string" ? value.activeAccount : null,
    staff: value.staff as Record<string, unknown>,
    members: value.members as Record<string, OfflineMemberProgram>,
  };
}

/** خواندن خام: یا پاکت معتبر، یا رکورد قدیمی/خالی. */
async function readStored(): Promise<{ envelope: OfflineProgramEnvelope | null; raw: unknown }> {
  const raw = await loadOffline("program");
  return { envelope: asEnvelope(raw), raw };
}

// نوشتن‌ها روی یک زنجیره‌اند: دو fetch هم‌زمان (مثلاً برنامه و آمادگی) نباید
// همدیگر را بازنویسی کنند چون saveOffline کل پاکت را با یک رکورد تازه جایگزین می‌کند.
let writeChain: Promise<void> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = writeChain.then(task, task);
  writeChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

function staffKey(status: string | null): string {
  return status ?? "all";
}

export function isProgramsArray(value: unknown): value is MemberProgram[] {
  return Array.isArray(value);
}

export function isOfflineMemberProgram(value: unknown): value is OfflineMemberProgram {
  if (!isRecord(value)) return false;
  const profile = value.profile;
  if (!isRecord(profile) || typeof profile.id !== "number") return false;
  if (value.programs !== undefined && !Array.isArray(value.programs)) return false;
  if (value.readiness !== undefined && value.readiness !== null && !isRecord(value.readiness)) {
    return false;
  }
  return true;
}

/** ذخیرهٔ فهرست برنامهٔ کارکنان برای یک فیلتر وضعیت (کلید داخل پاکت: `status ?? "all"`). */
export async function saveStaffPrograms(status: string | null, value: unknown): Promise<void> {
  await enqueue(async () => {
    const { envelope } = await readStored();
    const next = envelope ?? emptyEnvelope();
    next.staff[staffKey(status)] = value;
    await saveOffline("program", next);
  });
}

/**
 * خواندن فهرست برنامهٔ کارکنان برای همان فیلتر.
 * فقط فیلتر «همه» رکورد قدیمی (بدون پاکت) را می‌خواند؛ فیلتر دیگر با رکورد قدیمی
 * نمی‌تواند ثابت کند پاسخ سرور همان فیلتر بوده، پس `null` برمی‌گردد.
 */
export async function loadStaffPrograms(status: string | null): Promise<unknown | null> {
  const { envelope, raw } = await readStored();
  if (envelope) return envelope.staff[staffKey(status)] ?? null;
  if (status === null && raw !== null) return raw;
  return null;
}

/**
 * ذخیره/ادغام دادهٔ برنامهٔ یک عضو در پارتیشن `members[<member_id>]`.
 * فقط فیلدهای داده‌شده جایگزین می‌شوند تا رسیدن دیرهنگام آمادگی، برنامهٔ ذخیره‌شده
 * را پاک نکند و برعکس.
 */
export async function saveMemberProgram(
  memberId: number,
  patch: OfflineMemberProgram,
): Promise<void> {
  if (!Number.isSafeInteger(memberId) || memberId <= 0) return;
  await enqueue(async () => {
    const { envelope } = await readStored();
    const next = envelope ?? emptyEnvelope();
    const key = String(memberId);
    const current = next.members[key];
    const merged: OfflineMemberProgram = {
      profile: patch.profile,
      ...(patch.programs !== undefined
        ? { programs: patch.programs }
        : current?.programs !== undefined
          ? { programs: current.programs }
          : {}),
      ...(patch.readiness !== undefined
        ? { readiness: patch.readiness }
        : current?.readiness !== undefined
          ? { readiness: current.readiness }
          : {}),
    };
    next.members[key] = merged;
    next.activeMemberId = memberId;
    next.activeAccount = tokenSubject(getAccessToken());
    await saveOffline("program", next);
  });
}

/** خواندن کش یک عضو مشخص. پارتیشن عضو دیگر هرگز برنمی‌گردد. */
export async function loadMemberProgram(memberId: number): Promise<OfflineMemberProgram | null> {
  if (!Number.isSafeInteger(memberId) || memberId <= 0) return null;
  const { envelope } = await readStored();
  const entry: unknown = envelope?.members[String(memberId)];
  return isOfflineMemberProgram(entry) ? entry : null;
}

/**
 * خواندن کش «آخرین عضو فعال همین دستگاه» — فقط وقتی `GET /members/me` در دسترس
 * نیست و شناسهٔ عضو را از سرور نمی‌دانیم.
 *
 * اگر پاکت به حساب نشست گره خورده باشد (`activeAccount`) و حساب توکن فعلی چیز
 * دیگری باشد، `null` برمی‌گردد تا کش عضو قبلی به حساب تازه نشان داده نشود.
 */
export async function loadActiveMemberProgram(): Promise<OfflineMemberProgram | null> {
  const { envelope } = await readStored();
  if (!envelope || envelope.activeMemberId === null) return null;
  const currentAccount = tokenSubject(getAccessToken());
  if (envelope.activeAccount !== null && envelope.activeAccount !== currentAccount) return null;
  const entry: unknown = envelope.members[String(envelope.activeMemberId)];
  return isOfflineMemberProgram(entry) ? entry : null;
}
