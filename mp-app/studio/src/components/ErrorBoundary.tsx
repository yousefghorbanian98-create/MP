import { Component, type ErrorInfo, type ReactNode } from "react";

/**
 * مرز خطا — «صفحهٔ سفید» نباید حالت پیش‌فرضِ یک باگ باشد.
 *
 * چرا این کامپوننت اضافه شد (۲۰۲۶-۱۱-۲۷): در این درخت هیچ ErrorBoundary
 * وجود نداشت. یک استثنا در رندر هر کامپوننت (نه فقط صفحهٔ جاری) کل درخت
 * React را unmount می‌کند و کاربر یک صفحهٔ خالی می‌بیند — بدون پیام، بدون
 * راه بازگشت. بستهٔ handoff سه نمونهٔ واقعی از همین کلاس باگ ثبت کرده بود
 * (CRASH-2) و راه‌حلش هم همین بود: مرز خطا در ریشه.
 *
 * دامنهٔ پوشش (صادقانه):
 *   • خطای رندر، خطای lifecycle و خطای سازندهٔ کلاس فرزند → گرفته می‌شود.
 *   • خطای داخل event handler، setTimeout، و پرامیس reject‌شده → گرفته
 *     **نمی‌شود** (رفتار خود React). آن‌ها باید در همان محل با try/catch و
 *     پیام کاربر مدیریت شوند.
 *
 * در حالت خطا هیچ جزئیات فنی به کاربر نشان داده نمی‌شود (نه stack، نه پیام
 * سرور)؛ فقط `console.error` برای توسعه‌دهنده و یک مسیر بازگشت.
 */

interface ErrorBoundaryProps {
  children: ReactNode;
  /** برای تست یا پوستهٔ متفاوت؛ پیش‌فرض: متن فارسی و دکمهٔ بازگشت. */
  fallback?: (reset: () => void, error: Error) => ReactNode;
  /** قلاب گزارش — پیش‌فرض فقط console.error. */
  onError?: (error: Error, info: ErrorInfo) => void;
}

interface ErrorBoundaryState {
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // چرا اینجا هیچ `console.*` نیست: گیت G28 (`PRIVACY_NO_SECRET_LOGGING`)
    // هر console در `src` را ممنوع می‌کند، چون پیام خطا می‌تواند شیءِ خطاِ
    // سرور یا توکن را با خودش ببرد. پس گزارش فقط از راه `onError` ممکن است —
    // همان قلابی که تست و میزبان (مثلاً Electron) می‌دهند. پیش‌فرض: بی‌صدا.
    this.props.onError?.(error, info);
  }

  private reset = (): void => {
    this.setState({ error: null });
  };

  render(): ReactNode {
    const { error } = this.state;
    if (!error) return this.props.children;
    if (this.props.fallback) return this.props.fallback(this.reset, error);

    return (
      <div
        className="flex min-h-screen items-center justify-center bg-bg p-6"
        dir="rtl"
        role="alert"
        data-testid="error-boundary"
      >
        <div className="surface-card max-w-md space-y-4 p-6 text-center">
          <h1 className="text-lg font-semibold text-ink">این بخش بارگذاری نشد</h1>
          <p className="text-sm text-ink-dim">
            خطایی رخ داد و صفحه بسته شد تا بقیهٔ برنامه سالم بماند. داده‌های شما تغییری نکرده
            است.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.reset}
              className="focus-ring rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-bg"
            >
              تلاش دوباره
            </button>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="focus-ring rounded-lg border border-brand-border px-4 py-2 text-sm text-ink"
            >
              بارگذاری کامل
            </button>
          </div>
        </div>
      </div>
    );
  }
}
