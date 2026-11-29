// قالب‌بندی نمایشی — یک دروازهٔ واحد برای تاریخ/زمان فارسی (WEB-05).
//
// # چرا این فایل
//
// پنج کامپوننت هرکدام `new Intl.DateTimeFormat("fa-IR", …)` خودشان را داشتند و
// `Programs.tsx` هم `toLocaleDateString("fa-IR")` جدا صدا می‌زد. یعنی «تاریخ فارسی»
// پنج نسخه بود: تغییر منطقهٔ زمانی یا قالب، پنج ویرایش می‌خواست و هیچ گیتی نمی‌دید
// اگر یکی جا بیفتد. گیت `webShellContractGate` حالا هر `Intl.DateTimeFormat("fa-IR"`
// بیرون از `src/lib/` را قرمز می‌کند.
//
// # قاعده
//
// «زمان نامعتبر» و «بدون زمان» متن‌اند نه قالب؛ پس جای‌شان در کامپوننت می‌ماند و
// اینجا فقط `whenEmpty` داده می‌شود.

import { toDate } from "./clock";

/** قالب کوتاه تاریخ+ساعت در تقویم و منطقهٔ نمایشی فارسی. */
const dateTimeFormatter = new Intl.DateTimeFormat("fa-IR", {
  dateStyle: "short",
  timeStyle: "short",
});

/** قالب تاریخِ تنها (بدون ساعت) — برای فهرست‌های فشرده. */
const dateFormatter = new Intl.DateTimeFormat("fa-IR", { dateStyle: "short" });

/** ISO/epoch از سرور ⇒ «۱۴۰۴/۹/۸، ۱۴:۰۵»؛ مقدار نامعتبر ⇒ متن ثابت. */
export function formatShopDateTime(value: string | number | Date): string {
  const date = toDate(value);
  if (Number.isNaN(date.getTime())) return "زمان نامعتبر";
  return dateTimeFormatter.format(date);
}

/** همان بالا، ولی برای فیلد خالی متنِ فراخوان را برمی‌گرداند (نه «invalid»). */
export function formatShopDateTimeOr(
  value: string | null | undefined,
  whenEmpty: string,
): string {
  if (!value) return whenEmpty;
  return formatShopDateTime(value);
}

/** ISO/epoch ⇒ تاریخ تنها؛ نامعتبر ⇒ متن ثابت. */
export function formatShopDate(value: string | number | Date): string {
  const date = toDate(value);
  if (Number.isNaN(date.getTime())) return "تاریخ نامعتبر";
  return dateFormatter.format(date);
}
