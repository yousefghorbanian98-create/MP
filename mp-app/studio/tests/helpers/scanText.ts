/**
 * ابزار مشترک اسکن متن برای گیت‌های «شمارشی».
 *
 * چرا جدا شد (۲۰۲۶-۱۱-۲۷): گیت Q11 با regex روی متن خام می‌شمود و کامنت را هم
 * می‌گرفت. یعنی یک نمونهٔ مستند مثل `// <select>` می‌توانست بودجه را پر کند یا
 * برعکس، یک کنترلِ واقعی را در سایهٔ کامنت پنهان کند. رفتار درست: پیش از
 * شمارش، کامنت‌ها حذف شوند — بدون تغییر شمارهٔ خط‌ها.
 */

/** کامنت خطی `//…`، بلوکی `/* … *\/` و JSX `{/* … *\/}` را خالی می‌کند. */
export function stripComments(text: string): string {
  return text
    .replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, (m) => " ".repeat(m.length))
    .replace(/\/\*[\s\S]*?\*\//g, (m) => " ".repeat(m.length))
    .replace(/(^|[^:])\/\/[^\n]*/g, (m, prefix: string) => prefix + " ".repeat(m.length - prefix.length));
}

/** تعداد تطبیق یک الگو در متنِ بدون کامنت. */
export function countInCode(text: string, pattern: RegExp): number {
  const matches = stripComments(text).match(pattern);
  return matches ? matches.length : 0;
}
