/**
 * MEM-10 / PWA-39 — QR حضور در مسیر عضو.
 *
 * معیار پذیرش TODO: «عمر/انقضا، امضا یا قرارداد اعتبارسنجی، replay، duplicate،
 * عضو دیگر و fallback با server test بررسی شود … QR محلی به‌تنهایی حضور/هویت
 * اثبات نمی‌کند؛ face recognition اضافه نشود.»
 *
 * قرارداد واقعی (با `grep -n`، نه از حافظه):
 * - `modules/face_id/router.py:70-80` → `GET /api/v1/face/qr-token` توکن امضاشده
 *   برای **عضو لاگین‌شده** صادر می‌کند (`member = Member.user_id == user.id`).
 * - `app/security/jwt.py:40-56` → `type="checkin_qr"`، `jti` تصادفی، `exp = now+2min`.
 * - `modules/face_id/router.py:83-126` → ریدیم با `ensure_member_scope` (عضو دیگر ⇒ ۴۰۳)
 *   و گارد replay: پیش‌بررسی + ایندکس یکتا `uq_checkins_qr_jti_hash`
 *   (`db/models/face_id.py:52`) ⇒ ریدیم دوم ⇒ `409 qr_replayed`.
 * - سه حالت در backend آزموده شده‌اند: `tests/integration/test_m65_qr_security.py:144`
 *   (replay)، `:160` (توکن منقضی)، `:131` (عضو دیگر). این فایل UI آن‌ها را دوباره
 *   نمی‌سازد و **ادعای اثبات حضور نمی‌کند**.
 *
 * قاعده‌ها:
 * - UI فقط توکن صادر می‌کند و تاریخچهٔ سرور را نشان می‌دهد؛ **ریدیم** کار پذیرش/کیوسک است.
 * - هیچ «حضور ثبت شد ✅» نمایش داده نمی‌شود؛ متن صریح: تأیید نهایی با مربی/سیستم.
 * - توکن در حافظهٔ صفحه است، در localStorage ذخیره نمی‌شود (اثر انگشت حضور نشت نکند).
 * - face recognition در این کامپوننت وجود ندارد و صدا زده نمی‌شود.
 */
import { useEffect, useState } from "react";
import { MotionProvider } from "./MotionProvider";
import { m as motion } from "framer-motion";
import { formatShopDateTime } from "../lib/format";
import {
  ApiError,
  ForbiddenError,
  fetchCheckinQrToken,
  fetchMyCheckins,
  type MyCheckinHistory,
} from "../lib/api";
import { isOfflineCacheUnlocked } from "../lib/offlineCache";
import { loadMyCheckins, saveMyCheckins } from "../lib/offlineAttendance";
import { useMotionPreset } from "../lib/motion";

type History =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; data: MyCheckinHistory };

function failureMessage(error: unknown): string {
  if (error instanceof ForbiddenError) return "دسترسی به تاریخچهٔ حضور مجاز نیست؛ داده‌ای نمایش داده نمی‌شود.";
  if (error instanceof ApiError) return error.message;
  return "اطلاعات حضور از سرور دریافت نشد";
}

function stamp(iso: string | null): string {
  if (!iso) return "زمان ثبت نشده";
  return formatShopDateTime(iso);
}

function MemberCheckinInner() {
  const m = useMotionPreset();
  const [history, setHistory] = useState<History>({ kind: "loading" });
  const [token, setToken] = useState<string | null>(null);
  const [tokenError, setTokenError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [offlineNote, setOfflineNote] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let alive = true;
    fetchMyCheckins(10, 0, undefined, controller.signal)
      .then((data) => {
        if (!alive) return;
        setHistory({ kind: "ready", data });
        setOfflineNote(null);
        // MEM-16: فقط وقتی کش باز است و فقط به‌صورت رمزشده ذخیره می‌شود؛ خطای
        // ذخیره نباید نمایش دادهٔ سرور را خراب کند.
        if (isOfflineCacheUnlocked()) void saveMyCheckins(data).catch(() => {});
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        if (!alive) return;
        // فقط خطای شبکه (status=0) سراغ کش می‌رود؛ ۴۰۳/۴۰۱/۴۰۴ هرگز با کش
        // دور زده نمی‌شوند.
        if (!(error instanceof ApiError) || error.status !== 0) {
          setHistory({ kind: "error", message: failureMessage(error) });
          return;
        }
        if (!isOfflineCacheUnlocked()) {
          setHistory({
            kind: "error",
            message:
              "اتصال به سرور برقرار نشد و کش آفلاین قفل است؛ رمز کش را در «تنظیمات» وارد کنید.",
          });
          return;
        }
        void loadMyCheckins()
          .then((cached) => {
            if (!alive) return;
            if (cached) {
              setHistory({ kind: "ready", data: cached });
              setOfflineNote(
                "اتصال به سرور برقرار نشد؛ این تاریخچه از کش رمز آفلاین همین دستگاه خوانده شد.",
              );
            } else {
              setHistory({
                kind: "error",
                message: "اتصال به سرور برقرار نشد و کش آفلاین تاریخچهٔ حضوری ندارد.",
              });
            }
          })
          .catch(() => {
            if (!alive) return;
            setHistory({
              kind: "error",
              message: "اتصال به سرور برقرار نشد و خواندن کش آفلاین ناموفق بود.",
            });
          });
      });
    return () => {
      alive = false;
      controller.abort();
    };
  }, []);

  async function issueToken() {
    setBusy(true);
    setTokenError(null);
    try {
      const result = await fetchCheckinQrToken();
      setToken(result.payload);
      // تاریخچه دوباره خوانده نمی‌شود: صدور توکن «حضور» نیست.
    } catch (error) {
      setTokenError(failureMessage(error));
      setToken(null);
    } finally {
      setBusy(false);
    }
  }

  return (
    <motion.section
      initial={m.rise.initial}
      animate={m.rise.animate}
      transition={m.rise.transition}
      aria-labelledby="member-checkin-title"
      className="space-y-4"
    >
      <div>
        <h3 id="member-checkin-title" className="text-base font-semibold">
          حضور (QR)
        </h3>
        <motion.p
          initial={m.fade.initial}
          animate={m.fade.animate}
          transition={m.fade.transition}
          className="mt-1 text-xs text-ink-dim"
        >
          این کد برای پذیرش است. QR به‌تنهایی حضور یا هویت را اثبات نمی‌کند؛ تأیید نهایی با مربی/سیستم
          است و هر کد فقط یک‌بار قابل استفاده است.
        </motion.p>
      </div>

      <motion.div
        initial={m.fade.initial}
        animate={m.fade.animate}
        transition={m.fade.transition}
        className="surface-inset px-4 py-3"
      >
        <motion.button
          type="button"
          onClick={() => void issueToken()}
          disabled={busy}
          whileTap={m.press.whileTap}
          whileHover={m.hover.whileHover}
          className="rounded-xl bg-primary/25 px-4 py-2 text-sm font-semibold disabled:opacity-60"
        >
          {busy ? "در حال صدور…" : "دریافت کد QR"}
        </motion.button>

        {tokenError ? (
          <motion.p
            initial={m.fade.initial}
            animate={m.fade.animate}
            transition={m.fade.transition}
            role="alert"
            className="mt-2 text-sm text-danger"
          >
            {tokenError}
          </motion.p>
        ) : null}

        {token ? (
          <motion.div
            initial={m.fade.initial}
            animate={m.fade.animate}
            transition={m.fade.transition}
            className="mt-3 space-y-2"
            data-qr-issued="yes"
          >
            <p className="text-xs text-ink-dim">
              کد زیر را به پذیرش نشان دهید. عمر آن کوتاه است و بعد از اولین استفاده باطل می‌شود.
            </p>
            <code className="block break-all rounded-lg bg-surface/70 px-3 py-2 text-xs" data-qr-payload>
              {token}
            </code>
            <p className="text-xs text-ink-dim">
              این کد در مرورگر ذخیره نمی‌شود و با بستن صفحه از بین می‌رود. حضور شما برای این نشست ثبت
              شد؛ تأیید نهایی توسط مربی/سیستم.
            </p>
          </motion.div>
        ) : null}
      </motion.div>

      <motion.div
        initial={m.fade.initial}
        animate={m.fade.animate}
        transition={m.fade.transition}
        className="space-y-2"
      >
        <h4 className="text-sm font-semibold">تاریخچهٔ حضور</h4>
        {offlineNote ? (
          <motion.p
            initial={m.fade.initial}
            animate={m.fade.animate}
            transition={m.fade.transition}
            role="status"
            className="surface-card border border-accent/30 p-4 text-sm text-accent"
          >
            {offlineNote}
          </motion.p>
        ) : null}
        {history.kind === "error" ? (
          <motion.p
            initial={m.fade.initial}
            animate={m.fade.animate}
            transition={m.fade.transition}
            role="alert"
            className="text-sm text-danger"
          >
            {history.message}
          </motion.p>
        ) : history.kind === "loading" ? (
          <motion.p
            initial={m.fade.initial}
            animate={m.fade.animate}
            transition={m.fade.transition}
            role="status"
            className="text-sm text-ink-dim"
          >
            در حال دریافت تاریخچه از سرور…
          </motion.p>
        ) : history.data.items.length === 0 ? (
          <motion.p
            initial={m.fade.initial}
            animate={m.fade.animate}
            transition={m.fade.transition}
            role="status"
            className="text-sm text-ink-dim"
          >
            سرور هیچ رکورد حضوری برنگرداند. این «حضور صفر» نیست؛ یعنی چیزی ثبت نشده است.
          </motion.p>
        ) : (
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ...m.tier("T2"), staggerChildren: 0.05 }}
            className="space-y-1 text-xs text-ink-dim"
          >
            {history.data.items.map((row, index) => (
              <motion.li
                key={row.checkin_id}
                initial={m.slide.initial}
                animate={m.slide.animate}
                transition={{ ...m.tier("T2"), delay: m.stagger(index) }}
                data-checkin-result={row.result}
              >
                {stamp(row.checked_in_at)} · روش: {row.method} · نتیجه: {row.result}
                {row.denial_reason ? ` · دلیل رد: ${row.denial_reason}` : ""}
                {row.checked_out_at ? ` · خروج: ${stamp(row.checked_out_at)}` : ""}
              </motion.li>
            ))}
          </motion.ul>
        )}
        {history.kind === "ready" ? (
          <motion.p
            initial={m.fade.initial}
            animate={m.fade.animate}
            transition={m.fade.transition}
            className="text-xs text-ink-dim"
          >
            {history.data.has_more ? "رکوردهای بیشتری در سرور هست؛ صفحه‌بندی در این نما انجام نشده." : "همهٔ رکوردهای بازگشتی نمایش داده شد."}
          </motion.p>
        ) : null}
      </motion.div>
    </motion.section>
  );
}

/** MemberCheckin با LazyMotion(domAnimation) در همان چانکِ تنبل؛ کد layout/drag در باندل نمی‌آید. */
export function MemberCheckin() {
  return (
    <MotionProvider>
      <MemberCheckinInner />
    </MotionProvider>
  );
}
