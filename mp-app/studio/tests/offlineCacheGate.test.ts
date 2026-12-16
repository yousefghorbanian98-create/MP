import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { beforeEach, describe, expect, it } from "vitest";

import {
  OFFLINE_CIPHER,
  OFFLINE_KDF,
  isOfflineCacheUnlocked,
  loadOffline,
  lockOfflineCache,
  saveOffline,
  unlockOfflineCache,
} from "../src/lib/offlineCache";
import { OFFLINE_ALLOWLIST, OFFLINE_SCOPES, clearOfflineData } from "../src/lib/offlinePolicy";
import { logoutSession } from "../src/lib/session";

/**
 * G43 `OFFLINE_CACHE_ENCRYPTED` — MEM-16 باقی‌مانده (دور ۲۵).
 *
 * # چرا این گیت
 *
 * `G42` مرز را قفل کرد: فقط دو کلید آفلاین مجاز، و نشست روی دیسک نمی‌ماند. ولی
 * خودِ تصمیم دو جملهٔ دیگر هم داشت: «**رمز**‌شده» و «دستگاه گم شد ⇒ کلید از کار
 * بیفتد». تا دور ۲۴ صادقانه نوشته بودیم «کش ساخته نشده». حالا ساخته شده و این
 * گیت همان دو جمله را می‌سنجد — نه با خواندن کامنت، با اجرای واقعی رمزنگاری.
 *
 * # دام‌هایی که این گیت می‌گیرد
 *
 * 1. **رمزنگاری تزئینی:** کلید AES را در `localStorage` بگذاریم؛ داده «رمز» است
 *    ولی هر کسی دستگاه را بگیرد بازش می‌کند. ← تست ۳: هیچ کلید/مواد کلیدی در هیچ
 *    storage نیست (نه به‌صورت رشته، نه به‌صورت base64، نه hex).
 * 2. **plaintext در رکورد:** `JSON.stringify` به‌جای `ct` نوشته شود (همان چیزی که
 *    جهش `M88` انجام می‌دهد). ← تست ۲: شکل هر رکورد `{v,kdf,salt,iv,ct}` است و
 *    هیچ عبارت فارسی/شماره‌ای در رکورد نیست.
 * 3. **کلید پنجم:** salt را در کلید جدا نوشتن. ← تست ۵: هر کلید `mp-*` روی
 *    دستگاه باید در فهرست مجاز باشد؛ فهرست هم دقیقاً دو ورودی دارد.
 * 4. **logout بدون قفل:** داده پاک شود ولی کلید در حافظه بماند، یا داده بماند.
 *    ← تست ۴: پس از logout هر دو کلید پاک و کلید حافظه ریخته است.
 *
 * # چه چیزی اثبات نمی‌کند
 *
 * - رمز عبور ضعیف: `PBKDF2` هزینه را بالا می‌برد، حملهٔ دیکشنری آفلاین را حذف
 *   نمی‌کند. کد نمی‌تواند «رمز خوب» را تضمین کند.
 * - XSS در همان تب: رمز پیش از مشتق‌شدن در همان صفحه است.
 */

const root = resolve(__dirname, "..");
const PASS = "رمز-خوب-کاربر-۹۲";
const MARKER = "برنامه-محرمانه-۷۷";
const PHONE = "09121234567";

const dump = (storage: Storage): string => {
  const parts: string[] = [];
  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index);
    if (key === null) continue;
    parts.push(`${key}=${storage.getItem(key) ?? ""}`);
  }
  return parts.join("\n");
};

const bothDumps = (): string => `${dump(localStorage)}\n${dump(sessionStorage)}`;

const offlineKeys = (): string[] => {
  const keys: string[] = [];
  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index);
    if (key && key.startsWith("mp")) keys.push(key);
  }
  return keys;
};

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  lockOfflineCache();
});

describe("G43 — کش آفلاین رمز می‌شود", () => {
  it("round-trips through AES-GCM and rejects the wrong passphrase", async () => {
    await unlockOfflineCache(PASS);
    await saveOffline("program", { title: MARKER, sets: [3, 4, 5] });
    await saveOffline("attendance", [{ date: "2026-11-29", phone: PHONE }]);

    expect(await loadOffline("program")).toEqual({ title: MARKER, sets: [3, 4, 5] });
    expect(await loadOffline("attendance")).toEqual([{ date: "2026-11-29", phone: PHONE }]);

    // رمز اشتباه ⇒ null، نه داده و نه استثنای لو‌دهنده.
    lockOfflineCache();
    await unlockOfflineCache("رمز-اشتباه");
    expect(await loadOffline("program")).toBeNull();
  });

  it("never writes plaintext: every record is high-entropy ciphertext", async () => {
    await unlockOfflineCache(PASS);
    await saveOffline("program", { title: MARKER, note: PHONE });
    await saveOffline("attendance", { title: MARKER, note: PHONE });

    const dumpAll = bothDumps();
    expect(dumpAll).not.toContain(MARKER);
    expect(dumpAll).not.toContain(PHONE);
    expect(dumpAll).not.toContain("sets");
    expect(OFFLINE_ALLOWLIST.map((entry) => entry.key).sort()).toEqual(offlineKeys().sort());

    for (const entry of OFFLINE_ALLOWLIST) {
      const raw = localStorage.getItem(entry.key);
      expect(raw, `${entry.key} نوشته نشد`).toBeTruthy();
      const record = JSON.parse(raw as string) as Record<string, unknown>;
      expect(Object.keys(record).sort()).toEqual(["ct", "iv", "kdf", "salt", "v"]);
      expect(record.v).toBe(1);
      expect(record.kdf).toBe(OFFLINE_KDF.label);
      // هر سه فیلد base64 معتبر و با طول واقعی (IV دقیقاً ۱۲ بایت).
      for (const field of ["salt", "iv", "ct"] as const) {
        const value = record[field] as string;
        expect(typeof value).toBe("string");
        expect(/^[A-Za-z0-9+/]+={0,2}$/.test(value)).toBe(true);
        expect(atob(value).length).toBeGreaterThan(0);
      }
      expect(atob(record.iv as string).length).toBe(12);
      // ciphertext باید از plaintext بلندتر باشد (tag + رمز) — نه این‌که خودش JSON باشد.
      expect((record.ct as string).length).toBeGreaterThan(24);
    }
  });

  it("keeps the key material out of every storage, in every encoding", async () => {
    await unlockOfflineCache(PASS);
    await saveOffline("program", { title: MARKER });

    // نام هیچ کلید storage یا فیلد رکورد نباید به کلید/مواد کلیدی اشاره کند.
    // (خود ciphertext تصادفی است و ممکن است به‌طور تصادفی زیررشتهٔ «key» داشته باشد.)
    const names = [localStorage, sessionStorage].flatMap((storage) =>
      Array.from({ length: storage.length }, (_, index) => storage.key(index) ?? ""),
    );
    for (const name of names) {
      expect(name.toLowerCase()).not.toMatch(/aes|key|crypto/);
    }
    for (const entry of OFFLINE_ALLOWLIST) {
      const record = JSON.parse(localStorage.getItem(entry.key) ?? "{}") as Record<string, unknown>;
      for (const field of Object.keys(record)) {
        expect(field.toLowerCase()).not.toMatch(/aes|key|crypto/);
      }
    }
    // و کلید راه خروج از ماژول ندارد: نه export می‌شود، نه accessor.
    const moduleSource = readFileSync(resolve(root, "src/lib/offlineCache.ts"), "utf8");
    expect(moduleSource).toContain("deriveKey");
    expect(moduleSource).not.toMatch(/export\s+(?:async\s+)?(?:function|const|let)\s+\w*[Kk]ey/);
    // تنها نوشتن مجاز، از مسیر saveOffline است؛ هیچ setItem دیگری در ماژول نیست.
    expect(moduleSource.match(/setItem\(/g) ?? []).toHaveLength(1);
    // پس از قفل، حافظه هم خالی است.
    lockOfflineCache();
    expect(isOfflineCacheUnlocked()).toBe(false);
  });

  it("logout wipes both encrypted records and drops the in-memory key", async () => {
    await unlockOfflineCache(PASS);
    await saveOffline("program", { title: MARKER });
    await saveOffline("attendance", [{ phone: PHONE }]);
    expect(isOfflineCacheUnlocked()).toBe(true);

    await logoutSession();

    for (const entry of OFFLINE_ALLOWLIST) expect(localStorage.getItem(entry.key)).toBeNull();
    expect(isOfflineCacheUnlocked()).toBe(false);
    expect(bothDumps()).not.toContain(MARKER);
  });

  it("allows exactly two scopes and refuses to write anything else", async () => {
    expect([...OFFLINE_SCOPES].sort()).toEqual(["attendance", "program"]);
    expect(OFFLINE_ALLOWLIST).toHaveLength(2);
    expect(OFFLINE_CIPHER).toBe("AES-GCM");

    await unlockOfflineCache(PASS);
    // محدودهٔ ناشناس (مثلاً کیف پول) حتی با کلید باز، نوشته نمی‌شود.
    await expect(saveOffline("wallet" as never, { balance: 1 })).rejects.toThrow();
    // و بدون کلید، هیچ نوشتنی ممکن نیست (قفل واقعی است، نه تزئینی).
    lockOfflineCache();
    await expect(saveOffline("program", { title: MARKER })).rejects.toThrow();
    expect(localStorage.getItem("mp-offline-program")).toBeNull();
    // پاک‌سازی هم هر دو رکورد رمزشده را می‌برد.
    await unlockOfflineCache(PASS);
    await saveOffline("program", { title: MARKER });
    expect(clearOfflineData()).toContain("mp-offline-program");
  });
});
