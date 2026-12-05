/**
 * رقم‌ها در ورودی — «۳» و «3» یک چیزند، ولی برای سرور نه.
 *
 * # چرا این فایل
 *
 * کاربر ایرانی با صفحه‌کلید فارسی عدد را «۰۹۱۲…» تایپ می‌کند. سرور و اعتبارسنجی
 * پایتون آن را عدد نمی‌بینند: شمارهٔ موبایل نامعتبر، شناسهٔ عضو ۴۰۴، مبلغ صفر.
 * پیش از این فقط صفحهٔ ورود یک نرمال‌ساز محلی داشت (`Login.tsx`)؛ بقیهٔ ورودی‌ها
 * هیچ. یعنی همان ورودی، در یک صفحه کار می‌کرد و در صفحهٔ دیگر نه.
 *
 * # قاعده
 *
 * - `toLatinDigits`: فقط نگاشت رقم‌ها؛ برای هر ورودی متن‌مانندی امن است.
 * - `digitsOnly`: نگاشت + حذف هر چیز غیررقم؛ برای شناسه/موبایل/کد.
 * - `latinDecimal`: نگاشت + یکسان‌سازی جداکنندهٔ اعشار عربی؛ برای وزن/درصد.
 *
 * # چه چیزی انجام نمی‌دهد
 *
 * قالب‌بندی نمایش (گروه‌بندی هزارگان، ارقام فارسی) این‌جا نیست؛ آن کار
 * `src/lib/format.ts` و `money.ts` است. این فایل فقط **ورودی** را پاک می‌کند.
 */

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

/** هر رقم فارسی/عربی را به معادل ASCII تبدیل می‌کند و بقیهٔ متن را نگه می‌دارد. */
export function toLatinDigits(value: string): string {
  let out = "";
  for (const char of value) {
    const persian = PERSIAN_DIGITS.indexOf(char);
    if (persian !== -1) {
      out += String(persian);
      continue;
    }
    const arabic = ARABIC_DIGITS.indexOf(char);
    out += arabic !== -1 ? String(arabic) : char;
  }
  return out;
}

/** فقط رقم‌های ASCII؛ برای شناسه، شمارهٔ موبایل و کد یک‌بارمصرف. */
export function digitsOnly(value: string): string {
  return toLatinDigits(value).replace(/\D/g, "");
}

/**
 * عدد اعشاریِ ASCII: رقم‌ها نگاشت می‌شوند و جداکنندهٔ اعشارِ فارسی/عربی (٫)
 * و ممیز عربی (٬ هزارگان) درست می‌شود. کاراکترهای غیرعددی حذف نمی‌شوند تا
 * کاربر بتواند وسط تایپ «۷۲.» بماند.
 */
export function latinDecimal(value: string): string {
  return toLatinDigits(value)
    .replace(/\u066B/g, ".") // ٫ جداکنندهٔ اعشار عربی
    .replace(/\u066C/g, "") // ٬ جداکنندهٔ هزارگان عربی
    .replace(/٫/g, ".");
}

/** همان `latinDecimal`، ولی برای مقداری که باید عدد باشد؛ نامعتبر ⇒ null. */
export function parseDecimal(value: string): number | null {
  const cleaned = latinDecimal(value).trim();
  if (!cleaned) return null;
  const number = Number(cleaned);
  return Number.isFinite(number) ? number : null;
}
