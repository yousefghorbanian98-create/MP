/**
 * دیالوگ تأیید برای عملیات برگشت‌ناپذیر (حذف، تأیید قیمت، تسویه).
 *
 * Q11 (۲۰۲۶-۱۱-۱۹): دست‌ساز نیست؛ پوستهٔ نازک روی `Modal` کتابخانهٔ antd است
 * (فوکوس‌تراپ، Escape، aria-modal و بازگشت فوکوس در خود کتابخانه آزموده‌اند).
 *
 * از `Feedback.tsx` جدا شد (۲۰۲۶-۱۲-۱۲) تا `antd` از باندل ورودی بیرون برود؛
 * فقط صفحه‌ای که دیالوگ تأیید می‌خواهد (مثل فروشگاه) این ماژول را می‌گیرد.
 */
import { StyleProvider } from "@ant-design/cssinjs";
import { ConfigProvider, Modal } from "antd";
import faIR from "antd/locale/fa_IR";

export function ConfirmDialog({
  open,
  title,
  body,
  confirmLabel = "تأیید",
  danger = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  body?: string;
  confirmLabel?: string;
  danger?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <StyleProvider layer>
      <ConfigProvider direction="rtl" locale={faIR}>
      <Modal
        centered
        cancelText="انصراف"
        okButtonProps={{ danger }}
        okText={confirmLabel}
        open={open}
        title={title}
        onCancel={onCancel}
        onOk={onConfirm}
      >
        {body && <p className="text-sm leading-6 text-ink-dim">{body}</p>}
      </Modal>
      </ConfigProvider>
    </StyleProvider>
  );
}
