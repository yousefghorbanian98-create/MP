/**
 * شکل پاسخ سرور — یک دروازهٔ کوچک، نه یک لایهٔ اعتبارسنجی کامل.
 *
 * # چرا این فایل
 *
 * `getJson<T>` فقط یک `as T` روی پاسخ می‌گذاشت: تایپ در زمان اجرا وجود ندارد.
 * باگ واقعی ۲۰۲۶-۱۱-۲۷ همین بود — `GET /classes` به‌جای آرایه یک شیء داد،
 * `rows.length` عدد نبود و `undefined.toLocaleString` کل SPA را سفید کرد.
 *
 * # چرا فقط دو شکل
 *
 * ادعای «۵۲ نقطه اعتبارسنجی» با یک کتابخانهٔ schema جواب می‌داد، ولی یک
 * وابستگی محصول تازه است و همهٔ فیلدهای هر ۵۲ پاسخ را باید کسی دستی بنویسد و
 * نگه دارد. چیزی که واقعاً کرش می‌کند، **شکل بیرونی** است: آرایه یا شیء.
 * پس لایهٔ اول دقیقاً همان دو چیز را می‌سنجد و بقیه (فیلدبه‌فیلد) بدهیِ
 * سنجیده‌شده می‌ماند — نه بدهیِ پنهان.
 *
 * # قاعدهٔ خطا
 *
 * خطا **بلند** است، نه ساکت: پاسخ بدشکل ⇒ استثنا با مسیر و شکل واقعی، تا
 * `ErrorBoundary`/`catch` همان صفحه پیام فارسی نشان دهد. هیچ‌جا آرایهٔ خالی
 * جانشین نمی‌شود؛ «آرایهٔ خالی» یک ادعای دروغ دربارهٔ داده است.
 */

/** خطای قرارداد پاسخ: سرور شکل دیگری داد. جدا از `ApiError` چون HTTP سالم بود. */
export class ResponseShapeError extends Error {
  constructor(
    readonly where: string,
    readonly expected: string,
    readonly got: string,
  ) {
    super(`پاسخ سرور برای ${where} باید ${expected} باشد، ولی ${got} بود`);
    this.name = "ResponseShapeError";
  }
}

/** نام فارسیِ شکل واقعیِ مقدار، برای پیام خطا (نه برای منطق). */
export function describeShape(value: unknown): string {
  if (value === null) return "تهی";
  if (Array.isArray(value)) return "آرایه";
  if (typeof value === "object") return "شیء";
  if (typeof value === "string") return "رشته";
  if (typeof value === "number") return "عدد";
  if (typeof value === "boolean") return "بولین";
  return typeof value;
}

/** پاسخ باید آرایه باشد؛ وگرنه `ResponseShapeError` با مسیر همان endpoint. */
export function expectArray(value: unknown, where: string): unknown[] {
  if (!Array.isArray(value)) throw new ResponseShapeError(where, "آرایه", describeShape(value));
  return value;
}

/** پاسخ باید شیء (نه آرایه، نه null) باشد. */
export function expectRecord(value: unknown, where: string): Record<string, unknown> {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    throw new ResponseShapeError(where, "شیء", describeShape(value));
  }
  return value as Record<string, unknown>;
}
