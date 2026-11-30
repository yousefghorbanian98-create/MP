/**
 * MEM-16 — کش آفلاین **رمز‌شده** (دور ۲۵). تصمیم مالک ۲۰۲۶-۱۱-۲۹.
 *
 * # تصمیم، در یک جمله
 *
 * «دادهٔ مجاز آفلاین فقط برنامهٔ تمرین و تاریخچهٔ حضور؛ رمزشده؛ پس از logout پاک؛
 * دستگاه گم شد ⇒ کلید محلی از کار بیفتد.»
 *
 * `offlinePolicy.ts` جملهٔ اول و سوم را قفل می‌کند (فهرست مجاز + پاک‌سازی) و این
 * فایل جملهٔ دوم و چهارم را: **هیچ داده‌ای بدون رمز نوشته نمی‌شود** و **کلید رمز
 * هیچ‌جا ذخیره نمی‌شود**.
 *
 * # چرا «کلید ذخیره نشود» مرکز ماجراست
 *
 * اگر کلید AES را در `localStorage` بگذاریم، رمزنگاری فقط یک لایهٔ تزئینی است:
 * هر کسی که دستگاه را بگیرد، کلید را هم گرفته و داده را باز می‌کند. پس کلید از
 * **رمز عبور کاربر** مشتق می‌شود (`PBKDF2-SHA256`، ۲۱۰٬۰۰۰ دور) و فقط در حافظهٔ
 * همین تب می‌ماند. دستگاه گم شد ⇒ رمز عبور نیست ⇒ کلید بازسازی نمی‌شود.
 *
 * این مدل، محدودیت صادقانه هم دارد: رمز عبور ضعیف با حملهٔ دیکشنری آفلاین
 * شکستنی است. `PBKDF2` فقط هزینه را بالا می‌برد؛ جای رمز قوی/مدیر رمز را نمی‌گیرد.
 *
 * # قالب رکورد
 *
 * ```json
 * {"v":1,"kdf":"PBKDF2-SHA256-210000","salt":"<b64>","iv":"<b64>","ct":"<b64>"}
 * ```
 *
 * `salt` **داخل همان رکورد** است، نه کلید جدا: هر کلید ذخیره‌سازی تازه باید در
 * رجیستری `offlinePolicy.ts` ثبت شود و `G42` هر کلید ثبت‌نشده را قرمز می‌کند.
 * با این کار تعداد کلیدها همان دو می‌ماند.
 *
 * # چه چیزی این‌جا نیست
 *
 * - همگام‌سازی/کش خودکار شبکه: این ماژول فقط «چگونه بنویسیم» است؛ این‌که چه
 *   زمانی برنامه fetch شود تصمیم لایهٔ بالاتر است.
 * - محافظت در برابر XSS همان لحظه: اسکریپتِ همان origin که رمز را در فرم دیده،
 *   می‌تواند کلید را هم بردارد. مرز واقعی، جداسازی origin/کوکی HttpOnly است.
 */
import { OFFLINE_ALLOWLIST, isOfflineKeyAllowed, type OfflineScope } from "./offlinePolicy";

export const OFFLINE_RECORD_VERSION = 1;
export const OFFLINE_KDF = {
  name: "PBKDF2",
  hash: "SHA-256",
  iterations: 210_000,
  saltBytes: 16,
  label: "PBKDF2-SHA256-210000",
} as const;
export const OFFLINE_CIPHER = "AES-GCM";
export const OFFLINE_IV_BYTES = 12;

export interface OfflineRecord {
  readonly v: number;
  readonly kdf: string;
  readonly salt: string;
  readonly iv: string;
  readonly ct: string;
}

interface UnlockedKey {
  readonly key: CryptoKey;
  readonly salt: Uint8Array;
}

/**
 * کلید فقط در حافظهٔ همین ماژول. هیچ‌گاه در storage نوشته نمی‌شود —
 * تست `key material never lands in any storage` همین را می‌سنجد.
 */
let unlocked: UnlockedKey | null = null;

function subtle(): SubtleCrypto {
  const value = globalThis.crypto?.subtle;
  if (!value) throw new Error("Web Crypto در این محیط نیست؛ کش آفلاین بدون رمز نوشته نمی‌شود");
  return value;
}

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function fromBase64(value: string): Uint8Array {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return bytes;
}

function storageKeyFor(scope: OfflineScope): string {
  const entry = OFFLINE_ALLOWLIST.find((candidate) => candidate.scope === scope);
  if (!entry) throw new Error(`محدودهٔ آفلاین ناشناس: ${scope}`);
  return entry.key;
}

function readRecord(key: string): OfflineRecord | null {
  const raw = globalThis.localStorage?.getItem(key);
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const record = parsed as Partial<OfflineRecord>;
    if (typeof record.iv !== "string" || typeof record.ct !== "string") return null;
    return record as OfflineRecord;
  } catch {
    return null;
  }
}

async function deriveKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  const material = await subtle().importKey(
    "raw",
    new TextEncoder().encode(passphrase),
    OFFLINE_KDF.name,
    false,
    ["deriveKey"],
  );
  return subtle().deriveKey(
    {
      name: OFFLINE_KDF.name,
      salt: salt as unknown as BufferSource,
      iterations: OFFLINE_KDF.iterations,
      hash: OFFLINE_KDF.hash,
    },
    material,
    { name: OFFLINE_CIPHER, length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

/**
 * قفل را با رمز عبور کاربر باز می‌کند.
 *
 * `salt` از رکورد موجود گرفته می‌شود تا دادهٔ قبلی همان کاربر باز شود؛ اگر هیچ
 * رکوردی نباشد، salt تازه ساخته می‌شود و همراه **همان** رکورد ذخیره می‌شود.
 * خروجی: آیا کلیدی در حافظه هست.
 */
export async function unlockOfflineCache(passphrase: string): Promise<boolean> {
  if (!passphrase) throw new Error("رمز عبور خالی، کلید نمی‌سازد");
  const existing = OFFLINE_ALLOWLIST.map((entry) => readRecord(entry.key)).find(
    (record) => record?.salt,
  );
  const salt = existing?.salt
    ? fromBase64(existing.salt)
    : globalThis.crypto.getRandomValues(new Uint8Array(OFFLINE_KDF.saltBytes));
  const key = await deriveKey(passphrase, salt);
  unlocked = { key, salt };
  return true;
}

/** کلید را از حافظه می‌اندازد. داده‌ها می‌مانند ولی بدون رمز خواندنی نیستند. */
export function lockOfflineCache(): void {
  unlocked = null;
}

export function isOfflineCacheUnlocked(): boolean {
  return unlocked !== null;
}

/** رمزگذاری یک محدودهٔ مجاز و نوشتن آن در `localStorage`. */
export async function saveOffline(scope: OfflineScope, value: unknown): Promise<void> {
  const key = storageKeyFor(scope);
  if (!isOfflineKeyAllowed(key)) throw new Error(`کلید آفلاین مجاز نیست: ${key}`);
  if (!unlocked) throw new Error("کش آفلاین قفل است؛ ابتدا unlockOfflineCache");
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(OFFLINE_IV_BYTES));
  const plaintext = new TextEncoder().encode(JSON.stringify(value));
  const ciphertext = await subtle().encrypt(
    { name: OFFLINE_CIPHER, iv: iv as unknown as BufferSource },
    unlocked.key,
    plaintext,
  );
  const record: OfflineRecord = {
    v: OFFLINE_RECORD_VERSION,
    kdf: OFFLINE_KDF.label,
    salt: toBase64(unlocked.salt),
    iv: toBase64(iv),
    ct: toBase64(new Uint8Array(ciphertext)),
  };
  globalThis.localStorage.setItem(key, JSON.stringify(record));
}

/** خواندن و رمزگشایی یک محدوده. رمز اشتباه/رکورد خراب ⇒ `null` (نه استثنا). */
export async function loadOffline(scope: OfflineScope): Promise<unknown | null> {
  const record = readRecord(storageKeyFor(scope));
  if (!record) return null;
  if (!unlocked) throw new Error("کش آفلاین قفل است؛ ابتدا unlockOfflineCache");
  try {
    const plaintext = await subtle().decrypt(
      { name: OFFLINE_CIPHER, iv: fromBase64(record.iv) as unknown as BufferSource },
      unlocked.key,
      fromBase64(record.ct) as unknown as BufferSource,
    );
    return JSON.parse(new TextDecoder().decode(plaintext));
  } catch {
    return null;
  }
}
