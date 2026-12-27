import { useMemo, useState } from "react";
import { m as motion } from "framer-motion";
import { Button, Input } from "../lib/antdShim";
import { useMotionPreset } from "../lib/motion";
import {
  bookClass,
  cancelClassBooking,
  fetchCheckinFeed,
  fetchClassRoster,
  fetchClasses,
  type ClassBookingResult,
  type ClassRoster,
} from "../lib/api";
import { useApi } from "../lib/useApi";
import { fa } from "../lib/useApi";
import { toDate } from "../lib/clock";
import { StateView } from "../components/StateView";
import { canSeePage, parseRole } from "../lib/roleNav";
import { errorMessage } from "../lib/errors";

/**
 * STAFF-04 (PWA-43) — کلاس‌ها و حضور برای کارکنان، همه از سرور.
 *
 * قاعده‌هایی که این صفحه رعایت می‌کند (همان درس MEM-10/MEM-12):
 *
 *  ۱. **ظرفیت و شمارش رزرو از سرور است.** `GET /classes` هر کلاس را با
 *     `capacity`/`confirmed`/`waitlisted`/`seats_left` می‌دهد
 *     (`modules/classes/service.py:198-211`). هیچ عددی در مرورگر ساخته یا
 *     جمع زده نمی‌شود.
 *  ۲. **فهرست نام‌دار رزروها از `GET /classes/{class_id}/roster` می‌آید (F10-13).**
 *     تا پیش از این endpoint، صفحه roster جعلی نمی‌ساخت؛ اکنون فقط با درخواست
 *     کاربر و از پاسخ سرور (نام، وضعیت، ترتیب انتظار) نمایش داده می‌شود.
 *  ۳. **رزرو/لغو یک‌طرفه نیست.** `POST /classes/book|cancel` وضعیت را از سرور
 *     برمی‌گرداند (`confirmed` / `waitlisted` / `cancelled`) و همان نمایش داده
 *     می‌شود؛ سپس فهرست دوباره از سرور خوانده می‌شود (شمارش‌ها دستی +/- نمی‌شوند).
 *  ۴. **حضور ادعا نمی‌شود.** `POST /face/checkin` فقط توسط خود عضو (یا
 *     دستگاه پذیرش با توکن همان عضو) صدا زده می‌شود و `result`/`denial_reason`
 *     برمی‌گرداند؛ این صفحه هیچ دکمهٔ «حاضر شد» ندارد. آنچه نشان می‌دهد
 *     جریان واقعی `GET /admin/checkins` است و وضعیت هر ردیف **از سرور**
 *     خوانده می‌شود: `result=ok` ⇒ «ورود ثبت‌شده در سرور»، غیر آن ⇒ رد با
 *     دلیل. ردیف باز/بسته هم از `is_open` سرور می‌آید.
 */
export function Classes() {
  const motionPreset = useMotionPreset();
  const role = parseRole();
  const classes = useApi((s) => fetchClasses(undefined, s), []);
  const feed = useApi((s) => fetchCheckinFeed(15, undefined, s), []);

  const rows = useMemo(() => classes.data ?? [], [classes.data]);

  // ── رزرو/لغو برای پذیرش (STAFF-04) ──
  const [memberId, setMemberId] = useState<string>("");
  const [busyClass, setBusyClass] = useState<number | null>(null);
  const [bookingResult, setBookingResult] = useState<{ classId: number; result: ClassBookingResult } | null>(null);
  const [bookingError, setBookingError] = useState<{ classId: number; message: string } | null>(null);

  // ── فهرست نام‌دار رزروها/لیست انتظار (F10-13) ──
  const [rosterClassId, setRosterClassId] = useState<number | null>(null);
  const [roster, setRoster] = useState<ClassRoster | null>(null);
  const [rosterLoading, setRosterLoading] = useState(false);
  const [rosterError, setRosterError] = useState<string | null>(null);

  async function toggleRoster(classId: number) {
    if (rosterClassId === classId) {
      setRosterClassId(null);
      setRoster(null);
      setRosterError(null);
      return;
    }
    setRosterClassId(classId);
    setRoster(null);
    setRosterError(null);
    setRosterLoading(true);
    try {
      setRoster(await fetchClassRoster(classId));
    } catch (e) {
      setRosterError(errorMessage(e));
    } finally {
      setRosterLoading(false);
    }
  }

  async function mutateBooking(classId: number, action: "book" | "cancel") {
    const id = Number(memberId.trim());
    if (!Number.isSafeInteger(id) || id <= 0) {
      setBookingError({ classId, message: "شناسهٔ عضو معتبر نیست" });
      return;
    }
    setBusyClass(classId);
    setBookingError(null);
    setBookingResult(null);
    try {
      const result = action === "book" ? await bookClass(classId, id) : await cancelClassBooking(classId, id);
      // وضعیت از پاسخ سرور است، نه از فرض کلاینت؛ سپس شمارش‌ها بازخوانی می‌شوند.
      setBookingResult({ classId, result });
      classes.reload();
    } catch (e) {
      setBookingError({ classId, message: errorMessage(e) });
    } finally {
      setBusyClass(null);
    }
  }

  const bookingLabel = (status: string): string =>
    status === "confirmed"
      ? "رزرو تأیید شد (سرور)"
      : status === "waitlisted"
        ? "در لیست انتظار ثبت شد (سرور)"
        : status === "cancelled"
          ? "رزرو لغو شد (سرور)"
          : `وضعیت سرور: ${status}`;
  const recent = useMemo(() => feed.data?.items ?? [], [feed.data]);

  if (role && !canSeePage("classes", role)) {
    return (
      <div className="surface-card p-5 text-sm text-ink-dim" role="alert">
        کلاس‌ها برای نقش شما مجاز نیست. سرور هم این را رد می‌کند (۴۰۳) — این پیام فقط
        توضیح می‌دهد چرا صفحه خالی است.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
      <motion.div {...motionPreset.fade} className="surface-card overflow-hidden xl:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-primary/10 px-5 py-4">
          <h2 className="text-base font-semibold">کلاس‌ها — ظرفیت و رزرو</h2>
          <label className="flex items-center gap-2 text-xs text-ink-dim">
            شناسهٔ عضو
            <Input
              size="small"
              className="w-24"
              value={memberId}
              onChange={(e) => setMemberId(e.target.value)}
              data-testid="booking-member-id"
              placeholder="مثلاً ۱۲"
            />
          </label>
          <span className="text-xs text-ink-dim">
            {classes.loading ? "در حال دریافت…" : `${fa(rows.length)} کلاس`}
            {classes.data?.length ? " · منبع: سرور" : ""}
          </span>
        </div>

        <StateView
          loading={classes.loading}
          error={classes.error}
          empty={!classes.loading && !classes.error && rows.length === 0}
          emptyMessage="هیچ کلاسی ثبت نشده — دادهٔ نمایشی ساخته نمی‌شود."
        >
          <div className="divide-y divide-primary/5">
            {rows.map((c) => {
            const full = c.seats_left <= 0;
            return (
              <div key={c.id} className="flex flex-wrap items-center gap-3 px-5 py-3" data-testid={`class-${c.id}`}>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{c.name}</p>
                  <p className="truncate text-xs text-ink-dim">
                    {c.schedule_text || "زمان اعلام نشده"}
                    {c.coach_id == null ? " · مربی نامشخص" : ` · مربی #${fa(c.coach_id)}`}
                  </p>
                </div>
                <div className="text-left text-xs text-ink-dim">
                  <p>
                    ظرفیت {fa(c.capacity)} · تأییدشده {fa(c.confirmed)} · انتظار {fa(c.waitlisted)}
                  </p>
                  <p className={full ? "text-accent" : "text-success-soft"}>
                    {full ? "ظرفیت پر — فقط لیست انتظار" : `${fa(c.seats_left)} جای خالی`}
                  </p>
                  <div className="mt-2 flex items-center gap-1">
                    <Button
                      size="small"
                      loading={busyClass === c.id}
                      onClick={() => void mutateBooking(c.id, "book")}
                      data-testid={`book-${c.id}`}
                    >
                      رزرو
                    </Button>
                    <Button
                      size="small"
                      loading={busyClass === c.id}
                      onClick={() => void mutateBooking(c.id, "cancel")}
                      data-testid={`cancel-${c.id}`}
                    >
                      لغو
                    </Button>
                    <Button
                      size="small"
                      onClick={() => void toggleRoster(c.id)}
                      data-testid={`roster-${c.id}`}
                    >
                      {rosterClassId === c.id ? "بستن فهرست" : "فهرست رزروها"}
                    </Button>
                  </div>
                  {bookingResult?.classId === c.id && (
                    <p
                      data-testid={`booking-status-${c.id}`}
                      className={
                        bookingResult.result.status === "confirmed"
                          ? "mt-1 text-success-soft"
                          : "mt-1 text-accent"
                      }
                    >
                      {bookingLabel(bookingResult.result.status)} · #{fa(bookingResult.result.id)}
                    </p>
                  )}
                  {bookingError?.classId === c.id && (
                    <p role="alert" className="mt-1 text-danger">
                      {bookingError.message}
                    </p>
                  )}
                  {rosterClassId === c.id && (
                    <div
                      className="mt-2 rounded-md border border-stroke-subtle p-2 text-right"
                      data-testid={`roster-panel-${c.id}`}
                    >
                      {rosterLoading && <p>در حال دریافت فهرست…</p>}
                      {rosterError && (
                        <p role="alert" className="text-danger">
                          {rosterError}
                        </p>
                      )}
                      {roster && (
                        <>
                          <p>
                            فهرست رزروها از سرور: {fa(roster.confirmed_count)} تأییدشده ·{" "}
                            {fa(roster.waitlisted_count)} در انتظار
                          </p>
                          {roster.confirmed.length > 0 && (
                            <ul className="mt-1 space-y-0.5" data-testid={`roster-confirmed-${c.id}`}>
                              {roster.confirmed.map((r) => (
                                <li key={r.booking_id}>
                                  {r.full_name || `عضو #${fa(r.member_id)}`} — تأییدشده
                                </li>
                              ))}
                            </ul>
                          )}
                          {roster.waitlisted.length > 0 && (
                            <ol className="mt-1 space-y-0.5" data-testid={`roster-waitlist-${c.id}`}>
                              {roster.waitlisted.map((r) => (
                                <li key={r.booking_id}>
                                  {r.full_name || `عضو #${fa(r.member_id)}`} — لیست انتظار
                                </li>
                              ))}
                            </ol>
                          )}
                          {roster.confirmed.length === 0 && roster.waitlisted.length === 0 && (
                            <p className="mt-1">هیچ رزرو فعالی برای این کلاس نیست.</p>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        </StateView>

        <p className="border-t border-primary/10 px-5 py-3 text-xs text-ink-dim">
          فهرست نام‌دار رزروها از `GET /classes/:class_id/roster` خوانده می‌شود؛ شمارش‌های این
          صفحه همچنان از `GET /classes` می‌آید.
        </p>
      </motion.div>

      <motion.div {...motionPreset.fade} className="surface-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-primary/10 px-5 py-4">
          <h2 className="text-base font-semibold">آخرین ورودها</h2>
          <span className="text-xs text-ink-dim">{feed.loading ? "…" : `${fa(recent.length)} ردیف`}</span>
        </div>
        <StateView
          loading={feed.loading}
          error={feed.error}
          empty={!feed.loading && !feed.error && recent.length === 0}
          emptyMessage="ورودی ثبت نشده — «حاضر» ادعا نمی‌شود."
        >
          <div className="divide-y divide-primary/5">
            {recent.map((row) => {
            const accepted = row.result === "ok";
            return (
              <div key={row.checkin_id} className="px-5 py-3 text-xs" data-testid={`checkin-${row.checkin_id}`}>
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate font-semibold">{row.member_name || `عضو #${fa(row.member_id)}`}</p>
                  <span className={accepted ? "text-success-soft" : "text-danger"}>
                    {accepted
                      ? row.is_open
                        ? "در باشگاه (باز)"
                        : "ورود ثبت‌شده در سرور"
                      : "رد شد"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-ink-dim">
                  {row.checked_in_at ? toDate(row.checked_in_at).toISOString().slice(11, 16) : "زمان نامعلوم"}
                  {" · "}
                  {row.method === "qr" ? "QR" : row.method === "face" ? "چهره" : "دستی"}
                  {!accepted && row.denial_reason ? ` · دلیل سرور: ${row.denial_reason}` : ""}
                </p>
              </div>
            );
          })}
        </div>
        </StateView>
        <p className="border-t border-primary/10 px-5 py-3 text-xs text-ink-dim">
          تأیید حضور توسط مربی endpoint ندارد؛ دکمه‌ای ساخته نمی‌شود. وضعیت هر ردیف از
          `GET /admin/checkins` خوانده می‌شود.
        </p>
      </motion.div>
    </div>
  );
}
