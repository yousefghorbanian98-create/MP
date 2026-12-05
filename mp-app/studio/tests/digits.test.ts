import { describe, expect, it } from "vitest";

import { digitsOnly, latinDecimal, parseDecimal, toLatinDigits } from "../src/lib/digits";

/**
 * ورودی فارسی — «۳» باید مثل «3» رفتار کند (بدهیِ `T-10`، دور ۲۶).
 *
 * قبل از این: فقط `Login.tsx` یک `normalizeDigits` محلی داشت. بقیهٔ ورودی‌ها
 * (شناسهٔ عضو، مبلغ، وزن، جست‌وجو) رقم فارسی را همان‌طور به API می‌فرستادند و
 * پاسخش «۴۰۴ عضو یافت نشد» یا «مبلغ نامعتبر» بود — همان ورودی، در یک صفحه
 * کار می‌کرد و در صفحهٔ دیگر نه.
 */

describe("toLatinDigits — نگاشت خالص", () => {
  it("ارقام فارسی را به ASCII می‌برد و بقیه را دست نمی‌زند", () => {
    expect(toLatinDigits("۰۹۱۲۳۴۵۶۷۸۹")).toBe("09123456789");
    expect(toLatinDigits("کد ۱۲۳")).toBe("کد 123");
    expect(toLatinDigits("۱۲٫۵")).toBe("12٫5"); // اعشار عربی جدا مدیریت می‌شود
  });

  it("ارقام عربی-هندی (مصر/عربستان) را هم می‌برد", () => {
    expect(toLatinDigits("٠١٢٣٤٥٦٧٨٩")).toBe("0123456789");
  });

  it("رشتهٔ خالی و بدون رقم سالم برمی‌گردد", () => {
    expect(toLatinDigits("")).toBe("");
    expect(toLatinDigits("سلام")).toBe("سلام");
  });
});

describe("digitsOnly — شناسه و موبایل", () => {
  it("هر چیز غیررقم را حذف می‌کند بعد از نگاشت", () => {
    expect(digitsOnly("۰۹۱۲-۳۴۵ ۶۷۸۹")).toBe("09123456789");
    expect(digitsOnly("شناسه ۷")).toBe("7");
    expect(digitsOnly("abc")).toBe("");
  });
});

describe("latinDecimal — وزن و درصد", () => {
  it("جداکنندهٔ اعشار فارسی/عربی را نقطه می‌کند", () => {
    expect(latinDecimal("۷۲٫۵")).toBe("72.5");
    expect(latinDecimal("۰٫۲۵")).toBe("0.25");
  });

  it("جداکنندهٔ هزارگان عربی را حذف می‌کند، رقم‌ها را نه", () => {
    expect(latinDecimal("۵۰۰٬۰۰۰")).toBe("500000");
  });

  it("نقطهٔ ASCII و متن را خراب نمی‌کند", () => {
    expect(latinDecimal("72.5")).toBe("72.5");
    expect(latinDecimal("7.")).toBe("7.");
  });
});

describe("parseDecimal — عدد یا null، نه NaN", () => {
  it("مقدار معتبر ⇒ عدد", () => {
    expect(parseDecimal("۷۲٫۵")).toBe(72.5);
    expect(parseDecimal("10")).toBe(10);
  });

  it("خالی/نامعتبر ⇒ null (نه NaN، نه ۰)", () => {
    expect(parseDecimal("")).toBeNull();
    expect(parseDecimal("   ")).toBeNull();
    expect(parseDecimal("abc")).toBeNull();
  });
});
