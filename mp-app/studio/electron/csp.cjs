// MP Studio — سیاست امنیت محتوا (CSP)، تک‌منبع برای وب و دسکتاپ.
//
// چرا این فایل وجود دارد (۲۰۲۶-۱۱-۲۷): در کل مخزن هیچ هدر CSP نبود — نه در
// nginx، نه در index.html، نه در Electron. برای یک PWA/دسکتاپ که دادهٔ سلامت
// نشان می‌دهد، نبودِ CSP یعنی هر XSS کوچک اجازهٔ اجرای اسکریپت دلخواه و
// ارسال داده به دامنهٔ مهاجم را دارد.
//
// قاعده‌ها (چرا هر جزء):
//   • script-src 'self'            — بیلد Vite هیچ اسکریپت درون‌خطی ندارد
//                                    (`npm run build` → dist/index.html فقط
//                                    <script src>). 'unsafe-inline' عمداً نیست.
//   • style-src 'unsafe-inline'    — antd با @ant-design/cssinjs استایل را
//                                    در زمان اجرا در <style> تزریق می‌کند.
//                                    بدون این، کل تم می‌شکند.
//   • img-src data: blob:          — آواتار/QR و پریویوهای blob
//   • connect-src 'self'           — API هم‌مبدأ است (`/api/v1`)؛ هیچ دامنهٔ
//                                    بیرونی مجاز نیست (G38 تلمتری حداقلی)
//   • object-src 'none'            — <object>/<embed> هیچ‌جا استفاده نمی‌شود
//   • frame-ancestors 'none'       — جلوگیری از clickjacking (جای X-Frame-Options)
//   • base-uri 'self'              — جلوگیری از تزریق <base> برای بازنویسی مسیرها
//   • form-action 'self'           — فرم‌ها فقط به خودمان
//
// این ماژول CommonJS است چون Electron main آن را با require می‌خواند و تست
// Vitest هم با createRequire همان رشته را می‌خواند؛ یک منبع، دو مصرف‌کننده.

const WEB_CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "manifest-src 'self'",
  "worker-src 'self'",
].join("; ");

/**
 * سیاست Electron. در حالت production دقیقاً همان WEB_CSP است (تا دو سطح
 * امنیتی از هم جدا نشوند). در حالت dev، HMR به وب‌سوکت نیاز دارد و dev server
 * روی localhost است؛ آن دو استثنا فقط وقتی `devUrl` داده شود اضافه می‌شوند و
 * در بیلد production هیچ‌وقت فعال نیستند.
 */
function electronCsp({ devUrl } = {}) {
  if (!devUrl) return WEB_CSP;
  let origin;
  try {
    origin = new URL(devUrl).origin;
  } catch {
    origin = "http://localhost:5173";
  }
  const devConnect = `connect-src 'self' ${origin} ws://localhost:* ws://127.0.0.1:*`;
  const devScript = `script-src 'self' ${origin}`;
  return WEB_CSP.replace("connect-src 'self'", devConnect).replace(
    "script-src 'self'",
    devScript,
  );
}

const CSP_HEADER = "Content-Security-Policy";

/**
 * هدر را روی همهٔ پاسخ‌های همین نشست می‌گذارد. `onHeadersReceived` تنها نقطه‌ای
 * است که در Electron هم صفحهٔ local و هم پاسخ‌های شبکه را می‌گیرد.
 */
function applyCsp(session, { devUrl } = {}) {
  const policy = electronCsp({ devUrl });
  session.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        [CSP_HEADER]: [policy],
      },
    });
  });
  return policy;
}

module.exports = { WEB_CSP, CSP_HEADER, electronCsp, applyCsp };
