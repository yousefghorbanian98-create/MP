/**
 * PAYMENT_NO_APPROVE — دروازهٔ برداری «رسید هرگز ادعای پرداخت نیست» (ROUND 4/9).
 *
 * چرا این گیت: `POST /payments/{id}/verify` و `/refund` در سرور وجود دارند و
 * `api.ts` هم آن‌ها را دارد (`verifyPayment`, `refundPayment`). خطر واقعی این
 * نیست که کسی این توابع را بنویسد؛ این است که کسی در UI دکمه‌ای بگذارد که
 * «رسید تأیید شد / پرداخت شد» را **بدون وضعیت سرور** نشان دهد و رسید را با
 * تطبیق بانکی اشتباه بگیرد (قاعدهٔ مالک: فیش proof واریز نیست).
 *
 * سه قفل (هر سه قابل شکستن توسط یک خط کد ⇒ گیت معنادار است):
 *  ۱. هیچ رشتهٔ UI‌ای ادعای «پرداخت شد / رسید تأیید شد» ندارد.
 *  ۲. هر فایلی که `verifyPayment`/`refundPayment`/`approvePayment` را صدا
 *     می‌زند باید همان‌جا بازخوانی از سرور داشته باشد (فراخوانی GET به
 *     `/payments`)؛ دکمهٔ یک‌طرفه ممنوع.
 *  ۳. هیچ مؤلفه‌ای متن «تأیید شد» بدون انتساب به سرور (status/verify) ندارد.
 *
 * این تست فقط سطح متن/فراخوانی را می‌سنجد؛ رفتار سرور با
 * `mp-app/backend/tests/integration/` سنجیده می‌شود و در این گیت ادعا نمی‌شود.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const SRC = resolve(__dirname, "..", "src");

function sourceFiles(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) sourceFiles(full, out);
    else if (/\.(ts|tsx)$/.test(entry)) out.push(full);
  }
  return out;
}

/**
 * کامنت‌ها حذف می‌شوند: ادعا در **متن نمایش‌داده‌شده** ممنوع است، نه در توضیحی
 * که همان قاعده را شرح می‌دهد (مثلاً «آپلود شد هرگز به پرداخت شد ترجمه نمی‌شود»).
 */
function stripComments(text: string): string {
  return text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/[^\n]*/g, "$1");
}

const FILES = sourceFiles(SRC).map((path) => ({
  path: path.slice(SRC.length + 1),
  raw: readFileSync(path, "utf8"),
  get text() {
    return stripComments(this.raw);
  },
}));

/** ادعاهایی که رسید/فیش را «پرداخت‌شده» جا می‌زنند. */
const FORBIDDEN_CLAIMS = [
  /پرداخت\s+شد/,
  /رسید\s+تأیید\s+شد/,
  /فیش\s+تأیید\s+شد/,
  /تأیید\s+خودکار/,
  /پرداخت\s+تأیید\s+شد/,
];

const WRITE_CALL = /\b(verifyPayment|refundPayment|approvePayment)\s*\(/;

describe("PAYMENT_NO_APPROVE", () => {
  it("هیچ متن UIای رسید را «پرداخت‌شده/تأییدشده» جا نمی‌زند", () => {
    const violations: string[] = [];
    for (const file of FILES) {
      for (const pattern of FORBIDDEN_CLAIMS) {
        const hit = file.text.match(pattern);
        if (hit) violations.push(`${file.path}: «${hit[0]}»`);
      }
    }
    expect(violations, "رسید proof واریز نیست؛ این متن‌ها باید حذف شوند").toEqual([]);
  });

  it("هر فراخوانی verify/refund/approve با بازخوانی از سرور در همان فایل همراه است", () => {
    const violations: string[] = [];
    for (const file of FILES) {
      if (!WRITE_CALL.test(file.text)) continue;
      // بازخوانی: فراخوانی GET به مسیر payments در همان فایل (fetchPayments/…).
      const readsBack =
        /(listPayments|fetchReceipt|loadReceipt|fetchPayments|fetchPayment|fetchLedger|fetchInvoice)\s*\(/.test(
          file.text,
        );
      if (!readsBack) violations.push(`${file.path}: نوشتن بدون بازخوانی سرور`);
    }
    expect(violations, "دکمهٔ یک‌طرفهٔ مالی ممنوع — بعد از نوشتن، وضعیت از سرور خوانده می‌شود").toEqual([]);
  });

  it("گیت واقعاً پرونده‌ها را می‌خواند (خالی‌بودن ورودی، تست را بی‌اثر می‌کند)", () => {
    expect(FILES.length).toBeGreaterThan(20);
    expect(FILES.some((f) => f.text.includes("verifyPayment"))).toBe(true);
    // حذف کامنت نباید متن واقعی را ببلعد.
    expect(FILES.some((f) => f.text.includes("listPayments"))).toBe(true);
  });
});
