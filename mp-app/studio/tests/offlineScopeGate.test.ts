import { readFileSync, readdirSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { runInNewContext } from "node:vm";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  APP_STORAGE_KEYS,
  OFFLINE_ALLOWLIST,
  OFFLINE_SCOPES,
  SESSION_ONLY_KEYS,
  clearOfflineData,
  isKnownAppKey,
  isOfflineKeyAllowed,
} from "../src/lib/offlinePolicy";
import {
  ACCESS_TOKEN_KEY,
  REFRESH_TOKEN_KEY,
  getAccessToken,
  getRefreshToken,
  logoutSession,
  storeTokenPair,
} from "../src/lib/session";

/**
 * G42 `OFFLINE_SCOPE_HONOURED` — تصمیم MEM-16 در کد، نه در سند.
 *
 * # چرا این گیت
 *
 * `MEM-16` تا دور ۲۳ یک `OWNER_DECISION` باز بود. تصمیم مالک (۲۰۲۶-۱۱-۲۹) سه جمله
 * داشت: «دادهٔ مجاز آفلاین **فقط** برنامه و حضور»، «رمز شده»، «پس از logout پاک».
 * سند به‌تنهایی هیچ‌کدام را نگه نمی‌دارد؛ سه دام واقعی در همین مخزن پیدا شد:
 *
 * 1. **توکن بدون رمز در `localStorage`** (`src/lib/session.ts:65-66` پیش از این دور):
 *    تصمیم می‌گفت دادهٔ آفلاین رمز است، ولی خودِ نشست رمزنشده و ماندگار بود.
 *    ← تست ۱ و ۲: توکن فقط در `sessionStorage`؛ ماندگاری صفر.
 * 2. **کلید `mp-*` بی‌تصمیم** (`feedbackQueue` هم `localStorage` می‌نوشت): هر کلید
 *    تازه می‌توانست بی‌صدا دادهٔ شخصی را جابه‌جا کند. ← تست ۵: کل `src/**` اسکن
 *    می‌شود و هر کلید `mp`/`mp-` باید در رجیستری باشد.
 * 3. **کش سرویس‌ورکر** می‌توانست `/api/` را بگیرد: ← تست ۴ با اجرای واقعی `sw.js`
 *    در VM (نه فقط regex روی متن) ثابت می‌کند `/api/` هرگز کش نمی‌شود.
 *
 * # چه چیزی اثبات نمی‌کند
 *
 * - رمزنگاری دادهٔ آفلاین: خودِ کش ساخته نشده است (بند ساختنیِ باز در
 *   `RELEASE-READINESS.md`). این گیت **مرز** را قفل می‌کند، نه وجود کش را.
 * - حملهٔ XSS در همان لحظه: `sessionStorage` هم از اسکریپت همان origin خواندنی است؛
 *   فقط ماندگاری حذف شده. مرز واقعی کوکی HttpOnly است که در این معماری نیست.
 */

const root = resolve(__dirname, "..");
const srcDir = resolve(root, "src");

function mpKeysIn(storage: Storage): string[] {
  const keys: string[] = [];
  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index);
    if (key && key.startsWith("mp")) keys.push(key);
  }
  return keys;
}

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

describe("G42 — نشست روی دیسک نمی‌ماند", () => {
  it("never writes a token to localStorage, not even base64 of one", () => {
    storeTokenPair({ access_token: "access-AAA", refresh_token: "refresh-BBB" });

    expect(localStorage.getItem(ACCESS_TOKEN_KEY)).toBeNull();
    expect(localStorage.getItem(REFRESH_TOKEN_KEY)).toBeNull();
    const dump = Object.keys(localStorage).map((key) => localStorage.getItem(key) ?? "");
    expect(dump.join("|")).not.toContain("access-AAA");
    expect(dump.join("|")).not.toContain("refresh-BBB");
    expect(sessionStorage.getItem(ACCESS_TOKEN_KEY)).toBe("access-AAA");

    // و در کد هم راه بازگشت نمانده: session.ts هرگز در localStorage نمی‌نویسد.
    const source = readFileSync(resolve(srcDir, "lib/session.ts"), "utf8");
    expect(source).not.toContain("localStorage.setItem");
  });

  it("migrates a legacy plaintext session once and leaves no residue", () => {
    localStorage.setItem(ACCESS_TOKEN_KEY, "legacy-access");
    localStorage.setItem(REFRESH_TOKEN_KEY, "legacy-refresh");

    expect(getAccessToken()).toBe("legacy-access");
    expect(getRefreshToken()).toBe("legacy-refresh");
    // مهاجرت: در sessionStorage هست، روی دیسک نه.
    expect(sessionStorage.getItem(ACCESS_TOKEN_KEY)).toBe("legacy-access");
    expect(localStorage.getItem(ACCESS_TOKEN_KEY)).toBeNull();
    expect(localStorage.getItem(REFRESH_TOKEN_KEY)).toBeNull();
  });

  it("logout wipes every mp-* key on the device, in both storages", async () => {
    storeTokenPair({ access_token: "a", refresh_token: "b" });
    localStorage.setItem("mp_device_id", "device-1");
    localStorage.setItem("mp-offline-program", "{}");
    localStorage.setItem("mp-offline-attendance", "[]");
    localStorage.setItem("unrelated-app-key", "keep-me");

    await logoutSession();

    expect(mpKeysIn(localStorage)).toEqual([]);
    expect(mpKeysIn(sessionStorage)).toEqual([]);
    // کلید اپ دیگر دست‌نخورده می‌ماند — پاک‌سازی «همه‌چیز» نیست، «همهٔ مال ما» است.
    expect(localStorage.getItem("unrelated-app-key")).toBe("keep-me");
  });
});

describe("G42 — مرز کش سرویس‌ورکر", () => {
  type FakeResponse = {
    ok: boolean;
    status: number;
    type: string;
    headers: { get: (name: string) => string | null };
    clone: () => FakeResponse;
  };
  const response = (): FakeResponse => {
    const result: FakeResponse = {
      ok: true,
      status: 200,
      type: "basic",
      headers: { get: () => null },
      clone: () => result,
    };
    return result;
  };

  function loadWorker() {
    type Listener = (event: Record<string, unknown>) => void;
    const listeners = new Map<string, Listener>();
    const entries = new Map<string, Map<string, FakeResponse>>();
    const caches = {
      keys: vi.fn(async () => [...entries.keys()]),
      delete: vi.fn(async () => true),
      open: vi.fn(async (name: string) => {
        if (!entries.has(name)) entries.set(name, new Map());
        const values = entries.get(name)!;
        return {
          match: vi.fn(async (key: string | { url: string }) => {
            const url = typeof key === "string" ? key : key.url;
            return values.get(url) ?? null;
          }),
          put: vi.fn(async (key: string | { url: string }, value: FakeResponse) => {
            const url = typeof key === "string" ? key : key.url;
            values.set(url, value);
          }),
        };
      }),
    };
    const fetchMock = vi.fn(async (_request: unknown) => response());
    const self = {
      location: { origin: "https://pwa.example" },
      addEventListener: (type: string, listener: Listener) => listeners.set(type, listener),
      skipWaiting: vi.fn(),
      clients: { claim: vi.fn(async () => undefined) },
    };
    const script = readFileSync(resolve(root, "public/sw.js"), "utf8");
    runInNewContext(script, {
      self,
      caches,
      fetch: fetchMock,
      URL,
      Response: { error: () => ({ type: "error" }) },
      Promise,
    });
    return {
      entries,
      caches,
      fetchMock,
      dispatchFetch: (request: { url: string; method: string; mode: string }) => {
        let pending: Promise<unknown> | undefined;
        listeners.get("fetch")?.({
          request,
          respondWith: (value: Promise<unknown>) => (pending = Promise.resolve(value)),
        });
        return { intercepted: pending !== undefined, response: pending };
      },
    };
  }

  it("never caches an /api/ request and caches only hashed assets", async () => {
    const worker = loadWorker();

    for (const url of [
      "https://pwa.example/api/v1/members/me",
      "https://pwa.example/api/v1/programs/1",
      "https://pwa.example/api/v1/push/public-key",
      "https://pwa.example/api",
    ]) {
      expect(worker.dispatchFetch({ url, method: "GET", mode: "cors" }).intercepted).toBe(false);
    }
    // و در حالت navigate هم: کاربری که روی لینک API کلیک می‌کند نباید پاسخش از
    // کش بیاید. این حالت همان چیزی است که **بدون** گارد `isApiPath` می‌شکست
    // (جهش M84 فقط با همین دو خط قرمز شد) — mode=cors با گاردهای دیگر هم رد می‌شد.
    for (const url of ["https://pwa.example/api/v1/members/me", "https://pwa.example/api"]) {
      expect(worker.dispatchFetch({ url, method: "GET", mode: "navigate" }).intercepted).toBe(
        false,
      );
    }
    expect(worker.fetchMock).not.toHaveBeenCalled();

    const asset = "https://pwa.example/assets/index-AbCdef12.js";
    const dispatched = worker.dispatchFetch({ url: asset, method: "GET", mode: "cors" });
    expect(dispatched.intercepted).toBe(true);
    await dispatched.response;

    const cached = [...worker.entries.values()].flatMap((values) => [...values.keys()]);
    expect(cached).toContain(asset);
    expect(cached.filter((url) => url.includes("/api/"))).toEqual([]);
  });
});

describe("G42 — فهرست مجاز آفلاین", () => {
  it("allows exactly the program and attendance scopes, nothing else", () => {
    expect([...OFFLINE_SCOPES].sort()).toEqual(["attendance", "program"]);
    expect(OFFLINE_ALLOWLIST.map((entry) => entry.key).sort()).toEqual([
      "mp-offline-attendance",
      "mp-offline-program",
    ]);
    for (const entry of OFFLINE_ALLOWLIST) {
      expect(OFFLINE_SCOPES).toContain(entry.scope);
      expect(entry.sources.length).toBeGreaterThan(0);
    }
    // و هیچ کلید حساسی «آفلاین مجاز» نیست:
    for (const key of ["mp_token", "mp_refresh", "mp_device_id", "mp-wallet"]) {
      expect(isOfflineKeyAllowed(key)).toBe(false);
    }
    for (const key of SESSION_ONLY_KEYS) {
      expect(localStorage.getItem(key)).toBeNull();
    }
  });

  it("finds no unregistered mp key anywhere in src/", () => {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const full = resolve(dir, name);
        if (statSync(full).isDirectory()) walk(full);
        else if (/\.(ts|tsx)$/.test(name)) files.push(full);
      }
    };
    walk(srcDir);

    // فقط رشته‌هایی که **کلید ذخیره‌سازی** هستند، نه هر شناسهٔ CSS/DOM
    // (`mp-jalali-picker` یک id است، نه کلید storage). الگو: آرگومان صریح
    // setItem/getItem/removeItem، یا ثابت/فیلد نام‌دار key.
    const KEY_PATTERNS = [
      /(?:setItem|getItem|removeItem)\(\s*["'](mp[-_][A-Za-z0-9_-]+)["']/g,
      /(?:KEY|key)\s*[:=]\s*["'](mp[-_][A-Za-z0-9_-]+)["']/g,
    ];
    const found = new Map<string, string>();
    for (const file of files) {
      const text = readFileSync(file, "utf8");
      for (const pattern of KEY_PATTERNS) {
        for (const match of text.matchAll(pattern)) {
          found.set(match[1], file.slice(srcDir.length + 1));
        }
      }
    }

    expect(found.size).toBeGreaterThan(0);
    const unregistered = [...found.entries()].filter(([key]) => !isKnownAppKey(key));
    expect(unregistered).toEqual([]);
    // و هر کلید رجیستری واقعاً در کد استفاده می‌شود (رجیستری مرده ممنوع).
    for (const entry of APP_STORAGE_KEYS) {
      expect(found.has(entry.key)).toBe(true);
    }
  });

  it("clearOfflineData removes mp keys and keeps other apps untouched", () => {
    localStorage.setItem("mp_device_id", "d");
    localStorage.setItem("mp-offline-program", "p");
    localStorage.setItem("other", "x");
    sessionStorage.setItem("mp_token", "t");

    const removed = clearOfflineData();

    expect(removed.sort()).toEqual(["mp-offline-program", "mp_device_id", "mp_token"]);
    expect(localStorage.getItem("other")).toBe("x");
    expect(sessionStorage.length).toBe(0);
  });
});
