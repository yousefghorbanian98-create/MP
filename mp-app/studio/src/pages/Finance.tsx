import { WarningOutlined } from "../components/icons";
import { m as motion } from "framer-motion";
import { PaymentPanel } from "../components/PaymentPanel";
import { CouponPanel } from "../components/CouponPanel";
import { LedgerPanel } from "../components/LedgerPanel";
import { ReceiptQueue } from "../components/ReceiptQueue";
import { latinDecimal, toLatinDigits } from "../lib/digits";
import { PeriodReportPanel } from "../components/PeriodReportPanel";
import { FinanceAnomalyPanel } from "../components/FinanceAnomalyPanel";
import { useState } from "react";
import { Input } from "../lib/antdShim";
import { useMountEffect } from "../lib/useMountEffect";
import {
  fetchCommission,
  fetchFinanceSummary,
  fetchPaymentsCsv,
  type CommissionResult,
  type FinanceSummary,
} from "../lib/api";
import { useMotionPreset } from "../lib/motion";
import { canSeePage, financeAccess, parseRole, paymentActions } from "../lib/roleNav";
import { useAuth } from "../auth/AuthContext";
import { StateView } from "../components/StateView";
import { fa } from "../lib/useApi";
import { errorMessage } from "../lib/errors";

/**
 * مالی — خلاصه، کمیسیون مربی، خروجی CSV (M27/باز-۴).
 *
 * باگ M52-c1: این صفحه با `fetch` خام و **بدون هدر Authorization** صدا
 * می‌زد، پس هر سه دکمه در عمل ۴۰۱ می‌گرفتند — صفحهٔ مالی کاملاً مرده بود.
 * حالا از لایهٔ مشترک api استفاده می‌شود که bearer نشست را می‌گذارد؛ ۴۰۱
 * پیام ورود دوباره با OTP می‌دهد و ۴۰۳ جداگانه به‌عنوان نداشتن مجوز نمایش داده می‌شود.
 */
export function Finance() {
  // F10-20: نقش فقط نامزد است؛ مجوز مالی مؤثر از پروفایل سرور می‌آید.
  // نقش ناشناخته در تست/توکن قدیمی، مانند قبل، تصمیم را به سرور می‌سپارد؛
  // اپ واقعی برای مسیر کارکنان به نقش احراز‌شده نیاز دارد.
  const role = parseRole();
  const { profile } = useAuth();
  const grants = profile?.role === role ? profile.finance_permissions : undefined;
  const access = financeAccess(role, grants);
  const actions = paymentActions(role, grants);
  const canRead = role === null || access.read;
  const canWrite = role === null || access.write;
  const canExport = canRead;
  const motionPreset = useMotionPreset();
  const [coachId, setCoachId] = useState("");
  const [rate, setRate] = useState("10");
  const [commission, setCommission] = useState<CommissionResult | null>(null);
  const [summary, setSummary] = useState<FinanceSummary | null>(null);
  const [summaryError, setSummaryError] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const call = async (fn: () => Promise<void>) => {
    setError("");
    setBusy(true);
    try {
      await fn();
    } catch (e) {
      setError(errorMessage(e, "خطای ناشناخته"));
    } finally {
      setBusy(false);
    }
  };

  const fetchSummary = async () => {
    setSummaryError("");
    setBusy(true);
    setSummaryLoading(true);
    try {
      setSummary(await fetchFinanceSummary());
    } catch (e) {
      setSummaryError(errorMessage(e, "خطای ناشناخته"));
    } finally {
      setBusy(false);
      setSummaryLoading(false);
    }
  };

  // خلاصه هنگام باز شدن صفحه بارگذاری می‌شود — صفحهٔ مالی نباید تا کلیک
  // کاربر خالی بماند و «خراب» به نظر برسد.
  useMountEffect(() => {
    if (canRead) void fetchSummary();
  });

  const calculateCommission = () =>
    call(async () => {
      if (!coachId.trim()) throw new Error("شناسهٔ مربی را وارد کنید");
      const id = Number(coachId);
      if (!Number.isFinite(id) || id < 1) throw new Error("شناسهٔ مربی باید عدد مثبت باشد");
      const pct = Number(rate);
      if (!Number.isFinite(pct) || pct < 0 || pct > 100) {
        throw new Error("درصد کمیسیون باید بین ۰ تا ۱۰۰ باشد");
      }
      setCommission(await fetchCommission(id, pct / 100));
    });

  const downloadCsv = () =>
    call(async () => {
      const blob = await fetchPaymentsCsv();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "payments-export.csv";
      a.click();
      URL.revokeObjectURL(url);
    });

  if (role && !canSeePage("finance", role, grants)) {
    return (
      <div className="surface-card p-5 text-sm text-ink-dim" role="alert">
        گزارش مالی برای این حساب مجاز نیست. برای admin/manager مجوز شخصی فعال لازم است.
      </div>
    );
  }

  return (
    <motion.div {...motionPreset.rise} className="space-y-4">
      {canRead && <div className="surface-card space-y-4 p-5">
        <h2 className="text-sm font-bold">گزارش مالی</h2>
        <div className="flex items-center gap-3">
          <button onClick={fetchSummary} disabled={busy} className="focus-ring rounded-xl bg-primary px-4 py-2 text-sm text-bg transition-transform hover:scale-[1.02] active:scale-95 motion-reduce:hover:transform-none motion-reduce:active:transform-none">
            خلاصهٔ مالی
          </button>
          {canExport && (
            <button onClick={downloadCsv} disabled={busy} className="focus-ring rounded-xl border border-primary/40 px-4 py-2 text-sm text-primary-light transition-colors hover:bg-primary/10">
              دانلود CSV حسابداری
            </button>
          )}
        </div>
        <StateView
          loading={summaryLoading}
          error={summaryError || null}
          empty={!summaryLoading && !summaryError && !summary}
          emptyMessage="هیچ گزارش مالی ثبت نشده — دادهٔ نمایشی ساخته نمی‌شود."
          onRetry={fetchSummary}
        >
          {summary && (
            <motion.div {...motionPreset.rise} className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-primary/10 p-3">
              <p className="text-xs text-ink-dim">پرداخت‌شده (ریال)</p>
              <p className="text-lg font-bold">{fa(summary.total_paid_rial)}</p>
            </div>
            <div className="rounded-xl bg-primary/10 p-3">
              <p className="text-xs text-ink-dim">در انتظار (ریال)</p>
              <p className="text-lg font-bold">{fa(summary.total_pending_rial)}</p>
            </div>
            <div className="rounded-xl bg-primary/10 p-3">
              <p className="text-xs text-ink-dim">تعداد پرداخت موفق</p>
              <p className="text-lg font-bold">{fa(summary.paid_count)}</p>
            </div>
          </motion.div>
          )}
        </StateView>
      </div>}

      {canRead && <FinanceAnomalyPanel />}

      <PaymentPanel canVerify={actions.verify} canRefund={actions.refund} />

      {canWrite && <CouponPanel />}

      <ReceiptQueue canWrite={canWrite} />

      <LedgerPanel canWrite={canWrite} />

      {canRead && <div className="surface-card space-y-4 p-5">
        <h2 className="text-sm font-bold">سود و زیان دوره‌ای (QF-10)</h2>
        <PeriodReportPanel />
      </div>}

      {canWrite && <div className="surface-card space-y-4 p-5">
        <h2 className="text-sm font-bold">کمیسیون مربی</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Input
            value={coachId}
            onChange={(e) => setCoachId(toLatinDigits(e.target.value))}
            placeholder="شناسهٔ مربی"
            inputMode="numeric"
            className="focus-ring !w-36"
          />
          <Input
            value={rate}
            onChange={(e) => setRate(latinDecimal(e.target.value))}
            placeholder="درصد"
            inputMode="decimal"
            className="focus-ring !w-24"
          />
          <button onClick={calculateCommission} disabled={busy} className="focus-ring rounded-xl bg-primary px-4 py-2 text-sm text-bg transition-transform hover:scale-[1.02] active:scale-95 motion-reduce:hover:transform-none motion-reduce:active:transform-none">
            محاسبه
          </button>
        </div>
        {commission && (
          <motion.div {...motionPreset.rise} className="rounded-xl bg-primary/10 p-4 text-sm leading-7">
            <p>مربی: <b>{commission.coach_name}</b> (#{commission.coach_id})</p>
            <p>پرداخت‌های منتسب: <b>{fa(commission.attributed_payments_rial)}</b> ریال</p>
            <p>کمیسیون {fa(commission.rate * 100)}٪: <b className="text-primary-light">{fa(commission.commission_rial)}</b> ریال</p>
          </motion.div>
        )}
      </div>}

      {error && (
        <motion.p {...motionPreset.fade} className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-2 text-sm text-danger">
          <WarningOutlined aria-hidden className="ml-1" /> {error}
        </motion.p>
      )}
    </motion.div>
  );
}
