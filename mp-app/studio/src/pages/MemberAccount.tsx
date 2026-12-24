import { lazy, Suspense, useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "../auth/AuthContext";
import { Skeleton, toast } from "../components/Feedback";
import { fetchMe, fetchMemberMemberships, type MemberMembership } from "../lib/api";
import {
  formatMemberConstraints,
  formatMemberDateTime,
  formatMemberGender,
  formatMemberGoal,
  getMemberMembershipView,
  type MemberMembershipState,
} from "../lib/memberAccount";
import { now } from "../lib/clock";
import { fa, useApi } from "../lib/useApi";
import { useMotionPreset } from "../lib/motion";

// تنبل: دیالوگ تغییر شماره تنها مصرف antd در این صفحه است و فقط با کلیک باز
// می‌شود؛ آوردنش به باندل ورودی، کل antd را به مسیر `/member` می‌کشید.
const PhoneChangeDialog = lazy(() =>
  import("../components/PhoneChangeDialog").then((m) => ({ default: m.PhoneChangeDialog })),
);

const statusPresentation: Record<MemberMembershipState, { label: string; className: string }> = {
  active: { label: "فعال", className: "pill-green" },
  expiring: { label: "رو به پایان", className: "pill-gold" },
  expired: { label: "منقضی", className: "pill-red" },
  cancelled: { label: "لغوشده", className: "pill-muted" },
  unknown: { label: "نامعلوم", className: "pill-muted" },
};

/**
 * اسکلتون با همان ارتفاع حالت واقعیِ عضو بدون سابقهٔ اشتراک.
 *
 * ۲۰۲۶-۱۲-۲۳ — اسکلتون قبلی دو کارت بزرگ‌تر از کارت واقعی رزرو می‌کرد
 * (۶۰۴px در برابر ۲۱۸px در Lighthouse موبایل) و هنگام رسیدن داده، پنل امنیت
 * ۳۸۶px بالا می‌رفت (CLS=۰٫۱۷۶). این نسخه همان ردپای ۲۱۸px را رزرو می‌کند.
 */
function AccountSkeleton() {
  return (
    <div className="min-h-[218px] space-y-5" aria-busy="true" aria-labelledby="member-account-title">
      <h3 id="member-account-title" className="text-lg font-bold">حساب و عضویت</h3>
      <section className="rounded-xl border border-primary/10 p-4">
        <Skeleton className="h-5 w-28" />
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i}>
              <Skeleton className="h-3 w-20" />
              <Skeleton className="mt-2 h-5 w-32" />
            </div>
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <Skeleton className="h-5 w-40" />
      </section>
      <p role="status" className="text-sm text-ink-dim">در حال دریافت حساب عضو…</p>
    </div>
  );
}

function RequestState({
  loading,
  error,
  needsSession,
  onRetry,
  loadingLabel,
}: {
  loading: boolean;
  error: string | null;
  needsSession: boolean;
  onRetry: () => void;
  loadingLabel: string;
}) {
  if (loading) {
    return <p role="status" className="py-4 text-sm text-ink-dim">{loadingLabel}</p>;
  }
  if (!error) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-danger/20 px-4 py-3">
      <p role="alert" className="text-sm text-danger">
        {needsSession ? "نشست معتبر نیست؛ دوباره با کد یک‌بارمصرف وارد شوید." : error}
      </p>
      <button type="button" onClick={onRetry} className="focus-ring rounded-lg px-3 py-2 text-sm text-primary-light underline">
        تلاش دوباره
      </button>
    </div>
  );
}

export function MemberAccount() {
  const { finishPhoneChange, profile: restoredProfile } = useAuth();
  const m = useMotionPreset();
  // پروفایل بازیابی نشست همان پاسخ `/members/me` است؛ درخواست دوم فقط یک
  // رفت‌وبرگشت اضافه و یک اسکلتون دوباره روی صفحهٔ عضو بود.
  const profile = useApi(
    (signal) => (restoredProfile ? Promise.resolve(restoredProfile) : fetchMe(undefined, signal)),
    [restoredProfile],
  );
  const [phoneChangeOpen, setPhoneChangeOpen] = useState(false);

  if (profile.loading && !profile.error) return <AccountSkeleton />;

  if (profile.error) {
    return (
      <motion.div
        initial={m.fade.initial}
        animate={m.fade.animate}
        transition={m.fade.transition}
        className="space-y-4"
        aria-labelledby="member-account-title"
      >
        <h3 id="member-account-title" className="text-lg font-bold">حساب و عضویت</h3>
        <RequestState
          loading={false}
          error={profile.error}
          needsSession={profile.needsSession}
          onRetry={profile.reload}
          loadingLabel="در حال دریافت حساب عضو…"
        />
      </motion.div>
    );
  }

  if (!profile.data || profile.data.role !== "member") {
    return (
      <motion.div
        initial={m.fade.initial}
        animate={m.fade.animate}
        transition={m.fade.transition}
        className="space-y-4"
        aria-labelledby="member-account-title"
      >
        <h3 id="member-account-title" className="text-lg font-bold">حساب و عضویت</h3>
        <p role="alert" className="rounded-xl border border-danger/20 px-4 py-3 text-sm text-danger">
          هویت حساب عضو از پاسخ سرور تأیید نشد؛ اطلاعات شخصی نمایش داده نمی‌شود.
        </p>
        <button type="button" onClick={profile.reload} className="focus-ring rounded-lg px-3 py-2 text-sm text-primary-light underline">
          تلاش دوباره
        </button>
      </motion.div>
    );
  }

  if (!Number.isSafeInteger(profile.data.id) || profile.data.id <= 0) {
    return (
      <motion.div
        initial={m.fade.initial}
        animate={m.fade.animate}
        transition={m.fade.transition}
        className="space-y-4"
        aria-labelledby="member-account-title"
      >
        <h3 id="member-account-title" className="text-lg font-bold">حساب و عضویت</h3>
        <p role="alert" className="rounded-xl border border-danger/20 px-4 py-3 text-sm text-danger">
          شناسهٔ پروفایل عضو از سرور معتبر نیست؛ سابقهٔ اشتراک درخواست نشد.
        </p>
      </motion.div>
    );
  }

  const constraints = formatMemberConstraints(profile.data.constraints ?? "");

  return (
    <motion.div
      initial={m.rise.initial}
      animate={m.rise.animate}
      transition={m.rise.transition}
      className="space-y-5"
      aria-labelledby="member-account-title"
    >
      <h3 id="member-account-title" className="text-lg font-bold">حساب و عضویت</h3>
      <section className="rounded-xl border border-primary/10 p-4" aria-labelledby="member-profile-title">
        <h4 id="member-profile-title" className="text-base font-semibold">پروفایل من</h4>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-ink-dim">نام</dt>
            <dd className="mt-1 text-sm">{profile.data.full_name || "نام ثبت نشده"}</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-dim">شمارهٔ همراه</dt>
            <dd className="mt-1 flex flex-wrap items-center gap-2 text-sm">
              <span dir="ltr">{profile.data.phone || "شماره ثبت نشده"}</span>
              <motion.button
                type="button"
                whileTap={m.press.whileTap}
                whileHover={m.hover.whileHover}
                className="focus-ring rounded-lg border border-primary/20 px-2 py-1 text-xs text-primary-light hover:bg-surface"
                onClick={() => setPhoneChangeOpen(true)}
              >
                تغییر شماره
              </motion.button>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-dim">هدف ثبت‌شده</dt>
            <dd className="mt-1 text-sm">{formatMemberGoal(profile.data.goal)}</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-dim">جنسیت ثبت‌شده</dt>
            <dd className="mt-1 text-sm">{formatMemberGender(profile.data.gender)}</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-dim">قد ثبت‌شده</dt>
            <dd className="mt-1 text-sm">
              {profile.data.height_cm == null ? "ثبت نشده" : `${fa(profile.data.height_cm)} سانتی‌متر`}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-ink-dim">محدودیت‌ها و آسیب‌های ثبت‌شده</dt>
            <dd className="mt-1 text-sm">
              {constraints.length === 0 ? (
                "محدودیتی ثبت نشده"
              ) : (
                <ul className="list-inside list-disc space-y-1">
                  {constraints.map((constraint, index) => (
                    <motion.li
                      key={`${constraint}-${index}`}
                      initial={m.slide.initial}
                      animate={m.slide.animate}
                      transition={{ ...m.tier("T2"), delay: m.stagger(index) }}
                    >
                      {constraint}
                    </motion.li>
                  ))}
                </ul>
              )}
            </dd>
          </div>
        </dl>
      </section>
      <MemberMembershipHistory memberId={profile.data.id} />
      {phoneChangeOpen && (
        <Suspense fallback={null}>
          <PhoneChangeDialog
            currentPhone={profile.data.phone}
            onClose={() => setPhoneChangeOpen(false)}
            onCompleted={async (_phone, guard) => {
              setPhoneChangeOpen(false);
              const outcome = await finishPhoneChange(guard);
              if (outcome === "different-account") {
                toast.info(
                  "شمارهٔ حساب قبلی تغییر کرد؛ این مرورگر اکنون با حساب دیگری وارد شده و نشست آن دست‌نخورده ماند.",
                );
              }
            }}
          />
        </Suspense>
      )}
    </motion.div>
  );
}

function MemberMembershipHistory({ memberId }: { memberId: number }) {
  const m = useMotionPreset();
  const history = useApi(
    (signal) => fetchMemberMemberships(memberId, undefined, signal),
    [memberId],
  );

  return (
    <motion.section
      initial={m.fade.initial}
      animate={m.fade.animate}
      transition={m.fade.transition}
      className="space-y-3"
      aria-labelledby="member-membership-title"
    >
      <div>
        <h4 id="member-membership-title" className="text-base font-semibold">وضعیت و تاریخچهٔ عضویت</h4>
        <p className="mt-1 text-xs text-ink-dim">تاریخ‌ها به تقویم فارسی و به وقت تهران نمایش داده می‌شوند.</p>
      </div>
      {history.loading && !history.error ? (
        // ارتفاع کارت اشتراک رزرو می‌شود؛ جای یک خط متن، همان کارت واقعی است
        // تا آمدن داده پنل را بلند نکند (CLS — ۲۰۲۶-۱۲-۱۲). همان ۱۷۴px با
        // حالت «بدون سابقه» هم‌اندازه است تا پنل امنیت هنگام پاسخ خالی نپرد.
        <div className="min-h-[174px] rounded-xl border border-primary/10 p-4" aria-busy="true">
          <div className="flex items-center justify-between gap-3">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-6 w-16" />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-9 w-full" />
          </div>
          <p role="status" className="mt-3 text-xs text-ink-dim">در حال دریافت سابقهٔ عضویت از سرور…</p>
        </div>
      ) : (
        <RequestState
          loading={false}
          error={history.error}
          needsSession={history.needsSession}
          onRetry={history.reload}
          loadingLabel="در حال دریافت سابقهٔ عضویت از سرور…"
        />
      )}
      {!history.loading && !history.error && history.data?.length === 0 && (
        <p
          role="status"
          className="flex min-h-[174px] items-center justify-center rounded-xl border border-primary/10 px-4 py-4 text-center text-sm text-ink-dim"
        >
          سابقهٔ اشتراکی در حساب شما ثبت نشده است؛ این وضعیت به معنی «منقضی» نیست.
        </p>
      )}
      {!history.loading && !history.error && history.data && history.data.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...m.tier("T2"), staggerChildren: 0.08 }}
          className="min-h-[174px] space-y-3"
        >
          {history.data.map((membership, index) => (
            <MembershipCard key={membership.id} membership={membership} index={index} />
          ))}
        </motion.div>
      )}
    </motion.section>
  );
}

function MembershipCard({ membership, index }: { membership: MemberMembership; index: number }) {
  const m = useMotionPreset();
  const view = getMemberMembershipView(membership, now());
  const presentation = statusPresentation[view.state];

  return (
    <motion.article
      initial={m.slide.initial}
      animate={m.slide.animate}
      transition={{ ...m.tier("T2"), delay: m.stagger(index) }}
      className="rounded-xl border border-primary/10 p-4"
      aria-label={`اشتراک ${membership.plan_name || "بدون نام"}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h5 className="font-semibold">{membership.plan_name || "نام پلن ثبت نشده"}</h5>
        <span className={presentation.className}>{presentation.label}</span>
      </div>
      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-ink-dim">شروع</dt>
          <dd className="mt-1 text-sm">
            <time dateTime={membership.started_at}>{formatMemberDateTime(membership.started_at)}</time>
          </dd>
        </div>
        <div>
          <dt className="text-xs text-ink-dim">اعتبار تا</dt>
          <dd className="mt-1 text-sm">
            <time dateTime={membership.expires_at}>{formatMemberDateTime(membership.expires_at)}</time>
          </dd>
        </div>
      </dl>
      {(view.state === "active" || view.state === "expiring") && view.daysLeft !== null && (
        <p className="mt-3 text-xs text-ink-dim">{fa(view.daysLeft)} روز تا پایان اعتبار</p>
      )}
    </motion.article>
  );
}
