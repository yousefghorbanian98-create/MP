import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

import { fetchClasses, listPayments } from "../src/lib/api";
import { ResponseShapeError, describeShape, expectArray, expectRecord } from "../src/lib/shape";

/**
 * قرارداد پاسخ — گیتِ لایهٔ مرز (بدهیِ سنجیده‌شدهٔ `T-09`، دور ۲۶).
 *
 * سه چیز قفل می‌شود:
 *   ۱. `expectArray`/`expectRecord` شکل غلط را **بلند** رد می‌کنند، نه ساکت.
 *   ۲. هر ۲۲ endpoint فهرست‌دار از `getJsonArray` می‌گذرند؛ پاسخ شیء ⇒ استثنا،
 *      نه `undefined.toLocaleString`.
 *   ۳. گیت منبع: دیگر هیچ `getJson<X[]>` در `api.ts` نیست. اگر کسی endpoint
 *      فهرست‌دار تازه را با مسیر قدیمی بنویسد، همین تست قرمز می‌شود.
 *
 * چیزی که این تست **نمی‌سنجد** (و نباید ادعا کند): فیلدهای درون هر شیء. آن کار
 * به یک کتابخانهٔ schema و به نوشتن دستیِ ۵۲ شکل نیاز دارد؛ تا آن روز، بدهیِ
 * مکتوب است در `evidence/2026-11-27-LOOP/AUDITS.md`، نه بدهیِ پنهان.
 */

const ROOT = resolve(__dirname, "..");
const apiSource = readFileSync(join(ROOT, "src", "lib", "api.ts"), "utf8");

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe("shape — شکل بیرونی پاسخ", () => {
  it("آرایه می‌گذرد، شیء بلند رد می‌شود", () => {
    expect(expectArray([], "/classes")).toEqual([]);
    expect(() => expectArray({ items: [] }, "/classes")).toThrow(ResponseShapeError);
    expect(() => expectArray(null, "/classes")).toThrow(/\/classes/);
  });

  it("شیء می‌گذرد، آرایه و null رد می‌شوند", () => {
    expect(expectRecord({ a: 1 }, "/admin/kpis")).toEqual({ a: 1 });
    expect(() => expectRecord([], "/admin/kpis")).toThrow(ResponseShapeError);
    expect(() => expectRecord(null, "/admin/kpis")).toThrow(ResponseShapeError);
  });

  it("پیام خطا فارسی و بدون نشت داده است", () => {
    try {
      expectArray({ secret: "x" }, "/payments");
      throw new Error("نباید برسد");
    } catch (error) {
      expect(error).toBeInstanceOf(ResponseShapeError);
      const message = (error as Error).message;
      expect(message).toContain("آرایه");
      expect(message).toContain("/payments");
      expect(message).not.toContain("secret");
    }
  });

  it("نام شکل‌ها برای پیام کاربر فارسی است", () => {
    expect(describeShape([])).toBe("آرایه");
    expect(describeShape({})).toBe("شیء");
    expect(describeShape(null)).toBe("تهی");
    expect(describeShape("x")).toBe("رشته");
    expect(describeShape(1)).toBe("عدد");
  });
});

describe("getJsonArray — مرز واقعی", () => {
  it("پاسخ شیء برای endpoint فهرست‌دار ⇒ استثنای قرارداد", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => json({ items: [] })));
    await expect(fetchClasses()).rejects.toBeInstanceOf(ResponseShapeError);
  });

  it("پاسخ آرایه مثل قبل برمی‌گردد", async () => {
    const rows = [{ id: 1, name: "کلاس" }];
    vi.stubGlobal("fetch", vi.fn(async () => json(rows)));
    await expect(fetchClasses()).resolves.toEqual(rows);
  });

  it("endpoint دوم هم همان مرز را دارد (نه یک استثنا)", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => json({ payments: [] })));
    await expect(listPayments()).rejects.toBeInstanceOf(ResponseShapeError);
  });
});

describe("گیت منبع — مسیر قدیمی بسته است", () => {
  it("هیچ getJson<…[]> در api.ts نمانده — جز بدنهٔ خودِ getJsonArray", () => {
    const legacy = apiSource.match(/getJson<[^>\n]*\[\]>/g) ?? [];
    // تنها استثنای مجاز، همان یک خطی است که wrapper را می‌سازد؛ هر خط دوم یعنی
    // یک endpoint فهرست‌دار از مرز رد شده است.
    expect(legacy).toEqual(["getJson<T[]>"]);
    expect(apiSource).toContain("function getJsonArray<T>(");
  });

  it("getJsonArray واقعاً به‌کار رفته (نه کد مرده)", () => {
    const uses = apiSource.match(/getJsonArray</g) ?? [];
    expect(uses.length).toBeGreaterThanOrEqual(20);
  });
});
