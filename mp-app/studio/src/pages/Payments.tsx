import { useAuth } from "../auth/AuthContext";
import { PaymentPanel } from "../components/PaymentPanel";
import { canSeePage, parseRole, paymentActions } from "../lib/roleNav";

/** عملیات پرداخت کارکنان؛ گزارش مالی و هزینه به مجوز شخصی جدا وابسته‌اند. */
export function Payments() {
  const role = parseRole();
  const { profile } = useAuth();
  const grants = profile?.role === role ? profile.finance_permissions : undefined;
  const actions = paymentActions(role, grants);

  if (role && !canSeePage("payments", role)) {
    return <div className="surface-card p-5 text-sm text-ink-dim" role="alert">پرداخت عملیاتی برای نقش شما مجاز نیست.</div>;
  }

  return <PaymentPanel canVerify={actions.verify} canRefund={actions.refund} />;
}
