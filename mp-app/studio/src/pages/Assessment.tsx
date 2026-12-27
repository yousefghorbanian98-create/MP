import { Jp7EntryPanel } from "../components/Jp7EntryPanel";
import { Jp7TrendCard } from "../components/Jp7TrendPanel";
import { RemindersPanel } from "../components/RemindersPanel";
import { SegmentalPanel } from "../components/SegmentalPanel";
import { fetchJp7Trend } from "../lib/api";
import { useApi } from "../lib/useApi";
import { useAppStore } from "../stores/appStore";
import { StateView } from "../components/StateView";
import { canSeePage, parseRole } from "../lib/roleNav";

/**
 * ارزیابی — روند شاخص‌های بدنی عضو انتخاب‌شده.
 *
 * مثل صفحهٔ تغذیه، بدون انتخاب عضو هیچ عضوی فرض نمی‌شود: نمایش دادهٔ
 * یک عضو تصادفی، بدتر از نمایش «انتخاب کنید» است.
 *
 * دادهٔ روند در همین صفحه گرفته می‌شود تا سه حالت loading/error/empty در
 * سطح صفحه صریح باشند؛ پنل یادآوری و سگمنتال حالت‌های خودشان را دارند.
 */
export function Assessment() {
  const role = parseRole();
  const allowed = !role || canSeePage("assessment", role);
  // F10-12 / WC-60 — ورود دادهٔ پیکرسنجی فقط نقش‌های مجاز؛ عضو فقط روند خودش را می‌بیند.
  const canEnterAnthropometry =
    role === null || ["super_admin", "admin", "manager", "coach"].includes(role);
  const memberId = useAppStore((s) => s.selectedMemberId);

  // قلاب‌ها باید قبل از هر بازگشت شرطی اجرا شوند (قاعدهٔ hook)؛ درخواست هم
  // برای نقش غیرمجاز فرستاده نمی‌شود.
  const trend = useApi(
    (s) =>
      !allowed || memberId === null
        ? Promise.resolve(null)
        : fetchJp7Trend(memberId, undefined, s),
    [allowed, memberId],
  );

  if (!allowed) {
    return (
      <div className="surface-card p-5 text-sm text-ink-dim" role="alert">
        ارزیابی برای نقش شما مجاز نیست. سرور هم این را رد می‌کند (۴۰۳) — این پیام فقط
        توضیح می‌دهد چرا صفحه خالی است.
      </div>
    );
  }

  if (memberId === null) {
    return (
      <div className="surface-card p-10 text-center text-sm text-ink-dim">
        برای دیدن روند ارزیابی، اول یک عضو را از صفحهٔ «اعضا» انتخاب کنید.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <StateView
        loading={trend.loading}
        empty={!trend.loading && !trend.error && trend.data == null}
        emptyMessage="دادهٔ ارزیابی‌ای ثبت نشده — روندی نمایش داده نمی‌شود."
        error={trend.error}
        onRetry={trend.reload}
        className="surface-card p-5"
      >
        {trend.data !== null && (
          <Jp7TrendCard data={trend.data} needsSession={trend.needsSession} />
        )}
      </StateView>
      {canEnterAnthropometry && (
        <Jp7EntryPanel memberId={memberId} onRecorded={trend.reload} />
      )}
      <SegmentalPanel canEntry={canEnterAnthropometry} />
      <RemindersPanel />
    </div>
  );
}
