/**
 * تأیید/رد برنامهٔ مربی — STAFF-03 (PWA-42).
 *
 * قاعده‌ها:
 *   • دلیل رد با کنترل کتابخانه‌ای (antd Modal/Input) گرفته می‌شود، نه `window.prompt`
 *     — دیالوگ مرورگر نه قابل آزمون است نه RTL/keyboard را رعایت می‌کند (Q11).
 *   • متن نتیجه از پاسخ سرور ساخته می‌شود: `status`، `approved_by`، `reject_reason`.
 *     اگر سرور وضعیت مورد انتظار را برنگرداند، هیچ ادعای «تأیید شد» ساخته نمی‌شود.
 *   • بعد از هر نوشتن `onSettled` صدا زده می‌شود تا فهرست از سرور بازخوانی شود.
 */
import { Button, TextArea, Modal } from "../lib/antdShim";
import { useState } from "react";
import { approveProgram, rejectProgram, type ProgramSummaryRow } from "../lib/api";
import { errorMessage } from "../lib/errors";

type Result = {
  action: "approve" | "reject";
  row: ProgramSummaryRow | null;
  fallbackStatus: string;
};

export function ProgramReviewActions({
  programId,
  onSettled,
}: {
  programId: number;
  onSettled?: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [rejecting, setRejecting] = useState(false);
  const [reason, setReason] = useState("");

  async function approve() {
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      const row = await approveProgram(programId);
      setResult({ action: "approve", row, fallbackStatus: "unknown" });
      onSettled?.();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  async function submitReject() {
    const trimmed = reason.trim();
    if (trimmed.length < 3) return;
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      const row = await rejectProgram(programId, trimmed);
      setResult({ action: "reject", row, fallbackStatus: "unknown" });
      setRejecting(false);
      setReason("");
      onSettled?.();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  const serverStatus = result ? String(result.row?.status ?? result.fallbackStatus) : "";

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="flex gap-2">
        <Button type="primary" size="small" loading={busy} onClick={() => void approve()}>
          تأیید
        </Button>
        <Button size="small" danger onClick={() => setRejecting(true)}>
          رد
        </Button>
      </div>

      {error && (
        <p role="alert" className="text-[11px] text-danger">
          {error}
        </p>
      )}

      {result && (
        <p
          data-testid="program-action-result"
          className={
            serverStatus === "approved"
              ? "text-[11px] text-success-soft"
              : serverStatus === "rejected"
                ? "text-[11px] text-accent"
                : "text-[11px] text-danger"
          }
        >
          {result.action === "approve"
            ? serverStatus === "approved"
              ? "تأیید ثبت شد"
              : "تأیید ثبت نشد"
            : serverStatus === "rejected"
              ? "رد ثبت شد"
              : "رد ثبت نشد"}{" "}
          · وضعیت سرور: {serverStatus}
          {result.action === "approve" && serverStatus === "approved" && (
            <> · تأییدکننده: #{result.row?.approved_by ?? "نامشخص"}</>
          )}
          {result.action === "reject" && result.row?.reject_reason
            ? ` · دلیل ثبت‌شده: ${result.row.reject_reason}`
            : ""}
        </p>
      )}

      <Modal
        title="رد برنامه"
        open={rejecting}
        okText="ثبت رد"
        cancelText="انصراف"
        okButtonProps={{ disabled: reason.trim().length < 3, loading: busy }}
        onOk={() => void submitReject()}
        onCancel={() => {
          setRejecting(false);
          setReason("");
        }}
      >
        <p className="mb-2 text-xs text-ink-dim">
          دلیل رد (حداقل ۳ کاراکتر) ثبت و با نام شما در ممیزی می‌ماند.
        </p>
        <TextArea
          aria-label="دلیل رد برنامه"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows={3}
          maxLength={1000}
        />
      </Modal>
    </div>
  );
}
