import { ScanOutlined } from "../components/icons";
import { m as motion } from "framer-motion";
import { SCAN_LOOP, useMotionPreset } from "../lib/motion";
import { useEffect, useState } from "react";
import { ApiError, createManualCheckin, fetchCheckinFeed } from "../lib/api";
import { isOfflineCacheUnlocked } from "../lib/offlineCache";
import {
  enqueueOfflineCheckin,
  loadOfflineCheckinQueue,
  removeOfflineCheckin,
  type OfflineCheckinQueueItem,
} from "../lib/offlineAttendance";
import { Input } from "../lib/antdShim";
import { useApi } from "../lib/useApi";
import { now, toDate } from "../lib/clock";
import { StateView } from "../components/StateView";
import { canSeePage, parseRole } from "../lib/roleNav";

/**
 * نمای زندهٔ چک‌این (M45-c2) — جریان ورودها از `GET /admin/checkins`.
 *
 * فهرست ثابت قبلی ساختگی بود (نام‌های محلی + زمان‌های دستی). اکنون فقط
 * چک‌این‌های واقعی نمایش داده می‌شوند، شامل ورودهای رد‌شده با دلیل رد.
 * خود اسکنر چهره یک شبیه‌سازی بصری است (دوربین مرورگر در دسترس نیست) و
 * همین را صریح می‌گوید.
 */
const methodLabel: Record<string, string> = {
  qr: "QR",
  face: "چهره",
  manual: "دستی",
};

let fallbackRequestCounter = 0;

function newClientRequestId(): string {
  const cryptoApi = globalThis.crypto;
  if (cryptoApi && typeof cryptoApi.randomUUID === "function") {
    return `ci-${cryptoApi.randomUUID()}`;
  }
  if (cryptoApi && typeof cryptoApi.getRandomValues === "function") {
    const bytes = new Uint8Array(8);
    cryptoApi.getRandomValues(bytes);
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    return `ci-${now().getTime()}-${hex}`;
  }
  // INV-05: بدون Math.random؛ شمارندهٔ محلی یکتایی کلید را در همان نشست حفظ می‌کند.
  fallbackRequestCounter += 1;
  return `ci-${now().getTime()}-${fallbackRequestCounter}`;
}

export function CheckIn() {
  const motionPreset = useMotionPreset();
  const role = parseRole();
  const [scanning, setScanning] = useState(true);
  const [manualMemberId, setManualMemberId] = useState("");
  const [manualBusy, setManualBusy] = useState(false);
  const [manualNote, setManualNote] = useState<string | null>(null);
  const [manualError, setManualError] = useState<string | null>(null);
  const [queue, setQueue] = useState<OfflineCheckinQueueItem[]>([]);
  const { data, loading, error } = useApi((s) => fetchCheckinFeed(20, undefined, s), []);
  const feed = data?.items ?? [];

  const syncQueue = async () => {
    if (!isOfflineCacheUnlocked()) return;
    let pending: OfflineCheckinQueueItem[] = [];
    try {
      pending = await loadOfflineCheckinQueue();
    } catch {
      return;
    }
    setQueue(pending);
    if (pending.length === 0) return;
    let networkFailed = false;
    let serverError = "";
    for (const item of pending) {
      try {
        await createManualCheckin(item.member_id, item.client_request_id);
        await removeOfflineCheckin(item.client_request_id);
      } catch (err) {
        if (err instanceof ApiError && err.status === 0) {
          networkFailed = true;
          break;
        }
        // فقط تأیید قطعی تکراری بودن همین کلید (۴۰۹ duplicate_checkin) قلم را حذف می‌کند؛
        // ارسال دوباره با همان کلید هرگز موفق نمی‌شود. خطاهای موقت/نامعلوم (۵۰۰/۴۲۹/۴۰۱/۴۰۳/…)
        // در صف می‌مانند تا دوباره فرستاده شوند.
        if (err instanceof ApiError && err.status === 409 && err.code === "duplicate_checkin") {
          await removeOfflineCheckin(item.client_request_id);
          continue;
        }
        serverError = err instanceof ApiError ? err.message : "پاسخ نامعتبر سرور";
      }
    }
    const remaining = await loadOfflineCheckinQueue();
    setQueue(remaining);
    if (networkFailed) {
      setManualNote("اتصال همچنان برقرار نیست؛ موردها در انتظار همگام‌سازی ماندند.");
    } else if (serverError) {
      setManualError(
        `همگام‌سازی با خطای سرور روبه‌رو شد (موردها در صف ماندند): ${serverError}`,
      );
    } else if (remaining.length === 0) {
      setManualNote("صف همگام‌سازی خالی شد — همهٔ ورودهای محلی به سرور رسیدند.");
    }
  };

  useEffect(() => {
    void syncQueue();
    // فقط یک بار هنگام باز شدن صفحه؛ همگام‌سازی دستی هم دکمه دارد.
  }, []);

  const submitManual = async () => {
    setManualError(null);
    setManualNote(null);
    const memberId = Number(manualMemberId);
    if (!Number.isSafeInteger(memberId) || memberId < 1) {
      setManualError("شناسهٔ عضو باید عدد مثبت باشد");
      return;
    }
    setManualBusy(true);
    const clientRequestId = newClientRequestId();
    try {
      const result = await createManualCheckin(memberId, clientRequestId);
      setManualNote(
        result.result === "ok"
          ? "ورود ثبت شد."
          : `ورود ثبت شد؛ نتیجه: ${result.result}${result.denial_reason ? ` (${result.denial_reason})` : ""}`,
      );
      setManualMemberId("");
    } catch (err) {
      if (err instanceof ApiError && err.status === 0) {
        if (!isOfflineCacheUnlocked()) {
          setManualError(
            "اتصال به سرور برقرار نشد و کش آفلاین قفل است؛ رمز کش را در «تنظیمات» وارد کنید.",
          );
        } else {
          await enqueueOfflineCheckin({
            client_request_id: clientRequestId,
            member_id: memberId,
            queued_at: now().toISOString(),
          });
          setQueue(await loadOfflineCheckinQueue());
          setManualNote(
            "در انتظار همگام‌سازی — ورود محلی ثبت شد و با برگشت شبکه دوباره فرستاده می‌شود.",
          );
          setManualMemberId("");
        }
      } else {
        setManualError(err instanceof ApiError ? err.message : "ثبت ورود انجام نشد");
      }
    } finally {
      setManualBusy(false);
    }
  };

  if (role && !canSeePage("checkin", role)) {
    return (
      <div className="surface-card p-5 text-sm text-ink-dim" role="alert">
        حضور برای نقش شما مجاز نیست.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
      <motion.div {...motionPreset.fade} className="surface-card relative overflow-hidden xl:col-span-3">
        <div className="relative flex h-[420px] items-center justify-center bg-[radial-gradient(600px_300px_at_50%_20%,rgba(0,184,106,0.12),transparent)]">
          {/* قاب تشخیص چهره */}
          <div className="relative h-64 w-52">
            <div className="absolute inset-0 rounded-[28px] border-2 border-primary/50" />
            {(["right-0 top-0 border-t-2 border-r-2", "left-0 top-0 border-t-2 border-l-2", "right-0 bottom-0 border-b-2 border-r-2", "left-0 bottom-0 border-b-2 border-l-2"] as const).map((cls) => (
              <span key={cls} className={`absolute h-10 w-10 border-primary ${cls}`} />
            ))}
            {/*
              خط اسکن: تکرار بی‌پایان (repeat: Infinity) بدترین حالت برای
              حساسیت دهلیزی است. در حالت کاهش حرکت، حرکت رفت‌وبرگشتی حذف
              می‌شود و یک خط ثابت + تغییر وضعیت متنی جای آن را می‌گیرد —
              اطلاعات («در حال اسکن») از دست نمی‌رود، حرکت می‌رود.
            */}
            {scanning &&
              (motionPreset.reduced ? (
                <span
                  data-testid="scan-static"
                  className="absolute inset-x-4 top-1/2 h-px bg-primary/70"
                />
              ) : (
                <motion.span
                  data-testid="scan-motion"
                  className="absolute inset-x-4 top-4 h-px bg-gradient-to-l from-transparent via-primary to-transparent shadow-[0_0_18px_rgba(0,184,106,0.8)]"
                  animate={{ y: [0, 220, 0] }}
                  transition={{ ...SCAN_LOOP, repeat: Infinity }}
                />
              ))}
            <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-30">
              <ScanOutlined aria-hidden />
            </div>
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
            <p className="text-sm text-ink-dim">
              {scanning ? "در حال اسکن..." : "اسکن متوقف شد"}
            </p>
            <p className="mt-1 text-xs text-ink-dim">
              شبیه‌سازی بصری — دوربین واقعی در این نسخه وصل نیست
            </p>
            <button onClick={() => setScanning((s) => !s)} className="btn-ghost mt-3 px-3 py-1.5 text-xs">
              {scanning ? "توقف اسکن" : "شروع اسکن"}
            </button>
          </div>
        </div>
      </motion.div>

      <div className="space-y-4 xl:col-span-2">
        <div className="surface-card space-y-3 p-5">
          <div>
            <h2 className="text-base font-semibold">ثبت ورود دستی (پذیرش)</h2>
            <p className="mt-1 text-xs text-ink-dim">
              اگر شبکه قطع باشد ورود در صف محلی می‌ماند و بعد از اتصال دوباره فرستاده می‌شود؛ کلید
              یکتا از ثبت دوباره جلوگیری می‌کند.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Input
              value={manualMemberId}
              onChange={(e) => setManualMemberId(e.target.value)}
              placeholder="شناسهٔ عضو"
              inputMode="numeric"
              aria-label="شناسهٔ عضو برای ورود دستی"
              className="focus-ring !w-36"
            />
            <button
              type="button"
              onClick={() => void submitManual()}
              disabled={manualBusy}
              className="rounded-xl bg-primary/25 px-4 py-2 text-sm font-semibold disabled:opacity-60"
            >
              {manualBusy ? "در حال ثبت…" : "ثبت ورود"}
            </button>
          </div>
          {manualError ? (
            <p role="alert" className="text-sm text-danger">
              {manualError}
            </p>
          ) : null}
          {manualNote ? (
            <p role="status" className="text-sm text-accent">
              {manualNote}
            </p>
          ) : null}
          {queue.length > 0 && (
            <div className="space-y-1" data-checkin-queue>
              <p role="status" className="text-xs text-warning">
                {queue.length} مورد در انتظار همگام‌سازی
              </p>
              <ul className="space-y-1 text-xs text-ink-dim">
                {queue.map((item) => (
                  <li key={item.client_request_id}>
                    عضو #{item.member_id} · در انتظار همگام‌سازی
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => void syncQueue()}
                disabled={manualBusy}
                className="btn-ghost px-3 py-1.5 text-xs"
              >
                همگام‌سازی الان
              </button>
            </div>
          )}
        </div>

        <div className="surface-card p-5">
          <h2 className="mb-3 flex items-center justify-between text-base font-semibold">
            <span>ورودهای اخیر</span>
            {data && <span className="text-xs font-normal text-ink-dim">{data.rule_version}</span>}
          </h2>
          <StateView
            loading={loading}
            error={error}
            empty={!loading && !error && feed.length === 0}
            emptyMessage="هیچ ورودی ثبت نشده — دادهٔ نمایشی ساخته نمی‌شود."
          >
            <div className="max-h-[26rem] space-y-3 overflow-y-auto pe-1">
              {feed.map((f, i) => (
              <motion.div
                key={f.checkin_id}
                {...motionPreset.slide}
                transition={{ ...motionPreset.slide.transition, delay: motionPreset.stagger(i) }}
                className="flex items-center justify-between rounded-xl bg-surface/60 px-3 py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-2 w-2 rounded-full ${f.result === "ok" ? "bg-primary" : "bg-danger"}`}
                  />
                  <div>
                    <p className="text-sm font-medium">{f.member_name || "بدون نام"}</p>
                    <p className="text-xs text-ink-dim">
                      {methodLabel[f.method] ?? f.method}
                      {f.is_open ? " · در باشگاه" : ""}
                    </p>
                  </div>
                </div>
                <div className="text-left">
                  <p className="text-xs text-ink-dim">
                    {f.checked_in_at
                      ? toDate(f.checked_in_at).toLocaleTimeString("fa-IR", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "—"}
                  </p>
                  {f.result !== "ok" && (
                    <p className="text-xs text-danger">{f.denial_reason || "رد شد"}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
          </StateView>
        </div>

        <div className="surface-card border-accent/25 p-5">
          <h2 className="text-sm font-semibold">SLO گیت ورود</h2>
          <div className="mt-2 flex items-end justify-between">
            <p className="text-lg font-bold text-ink-dim">اندازه‌گیری‌نشده</p>
            <span className="pill-muted">نیازمند سنجش واقعی</span>
          </div>
          <p className="mt-2 text-xs text-ink-dim">
            عدد قبلی (۱.۴ ثانیه / ۹۹٪) ساختگی بود و حذف شد — تا اجرای benchmark واقعی روی
            دستگاه، هیچ ادعای SLO نمی‌شود.
          </p>
        </div>
      </div>
    </div>
  );
}
