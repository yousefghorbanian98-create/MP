import { Jp7TrendCard } from "../components/Jp7TrendPanel";
import { RemindersPanel } from "../components/RemindersPanel";
import { SegmentalPanel } from "../components/SegmentalPanel";
import { fetchJp7Trend } from "../lib/api";
import { useApi } from "../lib/useApi";
import { useAppStore } from "../stores/appStore";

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
  const memberId = useAppStore((s) => s.selectedMemberId);

  const trend = useApi(
    (s) => (memberId === null ? Promise.resolve(null) : fetchJp7Trend(memberId, undefined, s)),
    [memberId],
  );

  if (memberId === null) {
    return (
      <div className="glass-card p-10 text-center text-sm text-ink-dim">
        برای دیدن روند ارزیابی، اول یک عضو را از صفحهٔ «اعضا» انتخاب کنید.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {trend.loading && (
        <p className="text-sm text-ink-dim" role="status">
          در حال دریافت داده‌های ارزیابی…
        </p>
      )}
      {trend.error && (
        <p className="rounded-lg bg-danger/10 px-3 py-2 text-xs text-danger" role="alert">
          خطا در دریافت داده‌های ارزیابی — {trend.error}
        </p>
      )}
      <Jp7TrendCard data={trend.data} needsSession={trend.needsSession} />
      <SegmentalPanel />
      <RemindersPanel />
    </div>
  );
}
