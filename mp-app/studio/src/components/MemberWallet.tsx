/**
 * MEM-11 / PWA-3A — کیف پول و تاریخچهٔ مالی عضو.
 *
 * معیار پذیرش TODO: «مبلغ canonical backend، ترتیب، pagination، ریال و ownership؛
 * serialization عددی بدون float/گردکردن/unsafe integer JavaScript. هر رویداد
 * مالی منبع و وضعیت داشته باشد.»
 *
 * قرارداد واقعی (با `grep -n`):
 * - `modules/payments/router.py:228-241` → `GET /payments/ledger/{member_id}` با
 *   `balance_rial`، `reconcile{wallet_balance_rial, ledger_balance_rial, matches,
 *   difference_rial}` و `entries[]`.
 * - `modules/payments/ledger.py:86-95` → ترتیب `id desc` و `limit=200`؛ **offset ندارد**
 *   ⇒ صفحه‌بندی واقعی وجود ندارد و UI همین را می‌گوید.
 * - `ledger.py:189-203` → `serialize()` با `amount_rial` (عدد صحیح ریال)، `kind`،
 *   `source_type`، `source_id`، `reverses_entry_id`، `reversed_by_id`، `created_at`.
 * - `ledger.py:108-125` → `reconcile` اختلاف کیف پول و دفتر را برمی‌گرداند.
 *
 * قاعده‌ها:
 * - هیچ محاسبه‌ای در کلاینت: موجودی از `balance_rial` سرور می‌آید، نه جمع ردیف‌ها.
 * - مبلغ عدد صحیح ریال است؛ در UI با `fa-IR` گروه‌بندی می‌شود و **تقسیم/گرد کردن**
 *   انجام نمی‌شود.
 * - اگر `reconcile.matches === false` ⇒ هشدار قرمز با اختلاف؛ پنهان نمی‌شود.
 * - ردیف معکوس‌شده با `reversed_by_id` علامت می‌خورد؛ ردیف معکوس‌کننده با
 *   `reverses_entry_id` مشخص می‌شود.
 */
import { useEffect, useState } from "react";
import { MotionProvider } from "./MotionProvider";
import { m as motion } from "framer-motion";
import { formatShopDateTime } from "../lib/format";
import {
  ApiError,
  ForbiddenError,
  fetchMe,
  fetchMemberLedger,
  type LedgerRow,
  type MemberLedger,
} from "../lib/api";
import { useMotionPreset } from "../lib/motion";

// مقادیر واقعی `LedgerRow.kind` در تایپ کلاینت: charge | pay | refund | reversal
// (`lib/api.ts:229`). نگاشت «بدهکار/بستانکار» برای این قرارداد غلط بود.
const kindLabels: Record<string, string> = {
  charge: "شارژ حساب",
  pay: "پرداخت",
  refund: "بازگشت وجه",
  reversal: "معکوس‌سازی",
};

type Load =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; data: MemberLedger };

function rial(value: number): string {
  // عدد صحیح ریال؛ بدون float و بدون گرد کردن.
  return `${value.toLocaleString("fa-IR")} ریال`;
}

function stamp(iso: string | null): string {
  if (!iso) return "زمان ثبت نشده";
  return formatShopDateTime(iso);
}

function failureMessage(error: unknown): string {
  if (error instanceof ForbiddenError) return "دسترسی به کیف پول این عضو مجاز نیست؛ داده‌ای نمایش داده نمی‌شود.";
  if (error instanceof ApiError) return error.message;
  return "کیف پول از سرور دریافت نشد";
}

function EntryRow({ row, index, m }: { row: LedgerRow; index: number; m: ReturnType<typeof useMotionPreset> }) {
  const reversed = Boolean(row.reversed_by_entry_id);
  const isReversal = Boolean(row.reverses_entry_id);
  return (
    <motion.li
      initial={m.slide.initial}
      animate={m.slide.animate}
      transition={{ ...m.tier("T2"), delay: m.stagger(index) }}
      className="rounded-lg bg-white/[0.03] px-3 py-2 text-xs"
      data-entry-kind={row.kind}
      data-reversed={reversed ? "yes" : "no"}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold">
          {row.amount_rial > 0 ? "+" : ""}
          {rial(row.amount_rial)}
        </span>
        <span className="text-ink-dim">
          {kindLabels[row.kind] ?? row.kind} · {stamp(row.created_at)}
        </span>
      </div>
      <p className="mt-1 text-ink-dim">
        {row.source_type}
        {row.source_id === null ? "" : ` #${row.source_id.toLocaleString("fa-IR")}`}
        {isReversal ? ` · این ردیف معکوس‌کنندهٔ #${row.reverses_entry_id?.toLocaleString("fa-IR")} است` : ""}
        {reversed ? ` · توسط #${row.reversed_by_entry_id?.toLocaleString("fa-IR")} معکوس شده` : ""}
        {row.note ? ` · ${row.note}` : ""}
      </p>
    </motion.li>
  );
}

function MemberWalletInner({ memberId: memberIdProp }: { memberId?: number } = {}) {
  const m = useMotionPreset();
  const [memberId, setMemberId] = useState<number | null>(memberIdProp ?? null);
  const [load, setLoad] = useState<Load>({ kind: "loading" });

  useEffect(() => {
    if (memberIdProp !== undefined) return;
    const controller = new AbortController();
    fetchMe(undefined, controller.signal)
      .then((profile) => setMemberId(profile.id))
      .catch((error: unknown) => setLoad({ kind: "error", message: failureMessage(error) }));
    return () => controller.abort();
  }, [memberIdProp]);

  useEffect(() => {
    if (memberId === null) return;
    const controller = new AbortController();
    setLoad({ kind: "loading" });
    fetchMemberLedger(memberId, undefined, controller.signal)
      .then((data) => setLoad({ kind: "ready", data }))
      .catch((error: unknown) => setLoad({ kind: "error", message: failureMessage(error) }));
    return () => controller.abort();
  }, [memberId]);

  if (load.kind === "error") {
    return (
      <motion.section
        initial={m.fade.initial}
        animate={m.fade.animate}
        transition={m.fade.transition}
        aria-labelledby="member-wallet-title"
        className="space-y-3"
      >
        <h3 id="member-wallet-title" className="text-base font-semibold">
          کیف پول
        </h3>
        <p role="alert" className="text-sm text-danger">
          {load.message}
        </p>
      </motion.section>
    );
  }

  if (load.kind === "loading") {
    return (
      <motion.section
        initial={m.fade.initial}
        animate={m.fade.animate}
        transition={m.fade.transition}
        aria-labelledby="member-wallet-title"
        className="space-y-3"
      >
        <h3 id="member-wallet-title" className="text-base font-semibold">
          کیف پول
        </h3>
        <p role="status" className="text-sm text-ink-dim">
          در حال دریافت دفتر مالی از سرور…
        </p>
      </motion.section>
    );
  }

  const { data } = load;
  const mismatch = data.reconcile && data.reconcile.matches === false;

  return (
    <motion.section
      initial={m.rise.initial}
      animate={m.rise.animate}
      transition={m.rise.transition}
      aria-labelledby="member-wallet-title"
      className="space-y-4"
    >
      <div>
        <h3 id="member-wallet-title" className="text-base font-semibold">
          کیف پول
        </h3>
        <motion.p
          initial={m.fade.initial}
          animate={m.fade.animate}
          transition={m.fade.transition}
          className="mt-1 text-xs text-ink-dim"
        >
          موجودی و مبلغ‌ها از سرور می‌آید و به ریال نمایش داده می‌شود؛ این صفحه چیزی جمع نمی‌زند
          و مبلغی حساب نمی‌کند.
        </motion.p>
      </div>

      <motion.div
        initial={m.fade.initial}
        animate={m.fade.animate}
        transition={m.fade.transition}
        className="surface-inset px-4 py-3"
        data-balance-rial={data.balance_rial}
      >
        <p className="text-xs text-ink-dim">موجودی (از سرور)</p>
        <p className="mt-1 text-lg font-bold">{rial(data.balance_rial)}</p>
        <p className="mt-1 text-xs text-ink-dim">
          {/* INV-05: نبودِ تطبیق یعنی «نامعلوم»، نه صفر ریال — عدد ساختگی ممنوع. */}
          کیف پول: {data.reconcile ? rial(data.reconcile.wallet_balance_rial) : "نامعلوم"} · دفتر:{" "}
          {data.reconcile ? rial(data.reconcile.ledger_balance_rial) : "نامعلوم"}
        </p>
      </motion.div>

      {mismatch ? (
        <motion.p
          initial={m.fade.initial}
          animate={m.fade.animate}
          transition={m.fade.transition}
          role="alert"
          className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-2 text-xs"
        >
          کیف پول و دفتر مالی نمی‌خوانند: اختلاف {rial(data.reconcile.difference_rial)}. این اختلاف تا
          تطبیق توسط مالی نمایش داده می‌شود و پنهان نمی‌شود.
        </motion.p>
      ) : null}

      <motion.div
        initial={m.fade.initial}
        animate={m.fade.animate}
        transition={m.fade.transition}
        className="space-y-2"
      >
        <h4 className="text-sm font-semibold">رویدادهای مالی ({data.entries.length.toLocaleString("fa-IR")})</h4>
        {data.entries.length === 0 ? (
          <motion.p
            initial={m.fade.initial}
            animate={m.fade.animate}
            transition={m.fade.transition}
            role="status"
            className="text-sm text-ink-dim"
          >
            سرور هیچ رویداد مالی برنگرداند. این «پرداخت صفر» نیست؛ یعنی رویدادی ثبت نشده است.
          </motion.p>
        ) : (
          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ ...m.tier("T2"), staggerChildren: 0.05 }}
            className="space-y-2"
          >
            {data.entries.map((row, index) => (
              <EntryRow key={row.id} row={row} index={index} m={m} />
            ))}
          </motion.ul>
        )}
        <motion.p
          initial={m.fade.initial}
          animate={m.fade.animate}
          transition={m.fade.transition}
          className="text-xs text-ink-dim"
        >
          ترتیب: جدیدترین اول (سرور `id desc`) · حداکثر ۲۰۰ ردیف آخر؛ سرور صفحه‌بندی (offset) ندارد، پس
          «صفحهٔ بعد» ساخته نمی‌شود.
        </motion.p>
      </motion.div>
    </motion.section>
  );
}

/** MemberWallet با LazyMotion(domAnimation) در همان چانکِ تنبل؛ کد layout/drag در باندل نمی‌آید. */
export function MemberWallet(props: { memberId?: number } = {}) {
  return (
    <MotionProvider>
      <MemberWalletInner memberId={props.memberId} />
    </MotionProvider>
  );
}
