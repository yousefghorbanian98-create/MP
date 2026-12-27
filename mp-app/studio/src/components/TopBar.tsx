/**
 * نوار بالایی (M46-c2) — سه اصلاح واقعی:
 *
 * ۱) جست‌وجو فقط در صفحاتی نمایش داده می‌شود که واقعاً فیلتر دارند
 *    (پیش از این در ۷ صفحه بود ولی فقط «اعضا» آن را می‌خواند).
 * ۲) هویت واقعی از `GET /members/me` — نه «مربی مهدی / مدیر» hardcode.
 * ۳) دکمهٔ زنگ اعلان واقعاً باز می‌شود و تعداد خوانده‌نشده‌ها را از API می‌گیرد؛
 *    پیش از این `<button>` بدون `onClick` با نقطهٔ قرمزِ همیشگی بود.
 *
 * بازطراحی ۲۰۲۶-۱۲-۱۹: سربرگ صفحه با برچسب بخش، تیتر درشت‌تر، کارت هویت
 * با برچسب سطح دسترسی (سوپر ادمین / ادمین / کارکنان / کاربر عادی).
 */
import { m as motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { toLatinDigits } from "../lib/digits";
import { PhoneChangeDialog } from "./PhoneChangeDialog";
import { fetchMe, type Me } from "../lib/api";
import { toast } from "./Feedback";
import { useAppStore } from "../stores/appStore";
import { parseStudioRoute, useStudioLocation } from "../lib/navigation";
import { useMotionPreset } from "../lib/motion";
import { needsPersonalFinancePermission, parseRole } from "../lib/roleNav";
import { TextReveal } from "./ui/TextReveal";

const titles: Record<string, { title: string; sub: string }> = {
  dashboard: { title: "داشبورد", sub: "نمای کلی امروز باشگاه" },
  members: { title: "مدیریت اعضا", sub: "جست‌وجو، فیلتر و پروفایل اعضا" },
  programs: { title: "برنامه‌های تمرین", sub: "تأیید و ویرایش برنامه‌ها (خروجی موتور قواعد)" },
  nutrition: { title: "تغذیه", sub: "برنامه‌های غذایی و ثبت وعده‌ها" },
  assessment: { title: "ارزیابی", sub: "اندازه‌گیری‌ها و پروفایل بدنی اعضا" },
  chat: { title: "چت", sub: "گفتگو با اعضا" },
  checkin: { title: "حضور و چک‌این", sub: "نمای زندهٔ ورود اعضا" },
  classes: { title: "کلاس‌ها", sub: "ظرفیت و رزرو کلاس‌ها" },
  payments: { title: "پرداخت‌ها", sub: "ثبت، جست‌وجو و رسید پرداخت حضوری" },
  finance: { title: "مالی و پرداخت", sub: "خلاصهٔ مالی، کمیسیون و خروجی CSV" },
  expenses: { title: "هزینه‌ها", sub: "ثبت و ویرایش هزینه‌های باشگاه" },
  history: { title: "تاریخچه", sub: "خط زمانی پرداخت‌ها و ورودها با فیلتر تاریخ" },
  shop: { title: "فروشگاه", sub: "محصولات، سفارش‌ها و کوپن‌ها" },
  analytics: { title: "تحلیل‌ها", sub: "لیدربورد، ریسک ریزش و لاگ ممیزی" },
  settings: { title: "تنظیمات", sub: "پرچم‌های قابلیت و نقش کاربران" },
  control: { title: "مرکز کنترل", sub: "تنظیمات پیشرفتهٔ سوپر ادمین" },
};

/** برچسب بخش برای خط راهنمای بالای تیتر. */
const SECTIONS: Record<string, string> = {
  dashboard: "نگاه کلی",
  analytics: "نگاه کلی",
  members: "اعضا و عملیات",
  checkin: "اعضا و عملیات",
  classes: "اعضا و عملیات",
  payments: "اعضا و عملیات",
  programs: "اعضا و عملیات",
  assessment: "اعضا و عملیات",
  nutrition: "اعضا و عملیات",
  chat: "اعضا و عملیات",
  shop: "اعضا و عملیات",
  finance: "مدیریت باشگاه",
  expenses: "مدیریت باشگاه",
  history: "مدیریت باشگاه",
  settings: "مدیریت باشگاه",
  control: "مرکز کنترل",
};

/** نگاشت نقش به برچسب فارسی؛ سه سطح اصلی: سوپر ادمین، ادمین، کاربر عادی. */
const ROLE_FA: Record<string, string> = {
  super_admin: "سوپر ادمین",
  admin: "ادمین",
  manager: "سرپرست",
  coach: "مربی",
  reception: "پذیرش",
  member: "کاربر عادی",
  staff: "کارمند",
};

/** فقط این صفحه فیلتر جست‌وجو دارد؛ نمایش جست‌وجو در بقیه، دکور بود. */
const SEARCH_PAGES = new Set(["members"]);

export function TopBar() {
  const route = parseStudioRoute(useStudioLocation());
  const page = route.type === "staff" ? route.page : "dashboard";
  const search = useAppStore((state) => state.search);
  const setSearch = useAppStore((state) => state.setSearch);
  const { finishPhoneChange, refreshStaffProfile } = useAuth();
  const role = parseRole();
  const [me, setMe] = useState<Me | null>(null);
  const [meError, setMeError] = useState<string | null>(null);
  const [phoneChangeOpen, setPhoneChangeOpen] = useState(false);
  const motionPreset = useMotionPreset();
  const t = titles[page] ?? titles.dashboard;
  const section = SECTIONS[page] ?? "نگاه کلی";

  useEffect(() => {
    const ctrl = new AbortController();
    let active = true;
    const request = needsPersonalFinancePermission(role)
      ? refreshStaffProfile?.(ctrl.signal) ?? fetchMe(undefined, ctrl.signal)
      : fetchMe(undefined, ctrl.signal);
    request
      .then((result) => {
        if (active) setMe(result);
      })
      .catch((e: Error) => {
        if (active && e.name !== "AbortError") setMeError(e.message);
      });
    return () => {
      active = false;
      ctrl.abort();
    };
  }, [role, refreshStaffProfile]);

  const initials = me?.full_name
    ? me.full_name
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
    : "؟";

  return (
    <header className="mb-7 flex flex-wrap items-start justify-between gap-4">
      <motion.div key={page} {...motionPreset.slide} className="min-w-0">
        <p className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-primary-light">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
          {section}
        </p>
        <TextReveal as="h1" text={t.title} className="text-[26px] font-bold leading-tight sm:text-[30px]" />
        <p className="mt-1.5 text-sm text-ink-dim">{t.sub}</p>
      </motion.div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {SEARCH_PAGES.has(page) && (
          <div className="relative">
            <input
              value={search}
              onChange={(e) => setSearch(toLatinDigits(e.target.value))}
              placeholder="جست‌وجوی نام یا شماره…"
              aria-label="جست‌وجوی عضو"
              className="focus-ring w-56 rounded-xl border border-white/[0.08] bg-surface/70 py-2 pe-9 ps-3 text-sm placeholder:text-ink-dim sm:w-64"
            />
            <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-ink-dim" aria-hidden="true">
              ⌕
            </span>
          </div>
        )}

        <div
          className="flex items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-surface/70 px-3 py-2"
          title={me ? `${me.full_name} — ${me.phone}` : meError ?? "در حال دریافت هویت…"}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary/40 to-primary/10 text-xs font-bold text-primary-light ring-1 ring-primary/30">
            {initials}
          </div>
          <div className="text-xs leading-tight">
            <p className="font-semibold">{me?.full_name ?? (meError ? "نامعلوم" : "…")}</p>
            <p className="mt-0.5 text-ink-dim">{me ? (ROLE_FA[me.role] ?? me.role) : meError ? "بدون نشست" : "…"}</p>
          </div>
        </div>
        <button
          aria-label="تغییر شمارهٔ موبایل"
          className="focus-ring rounded-xl border border-white/[0.08] bg-surface/70 px-3 py-2.5 text-xs text-ink-dim transition-colors hover:border-primary/40 hover:text-ink"
          onClick={() => setPhoneChangeOpen(true)}
          type="button"
        >
          تغییر شماره
        </button>
      </div>
      {phoneChangeOpen && (
        <PhoneChangeDialog
          currentPhone={me?.phone}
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
      )}
    </header>
  );
}
