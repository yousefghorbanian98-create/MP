import type { MouseEvent } from "react";
import { HeroShader } from "../components/landing/HeroShader";
import { BrandLockup } from "../components/brand/BrandMark";
import { TextReveal } from "../components/ui/TextReveal";
import { navigateTo } from "../lib/navigation";

/**
 * لندینگ عمومی (T-37) — یک hero، یک CTA، یک ردیف proof.
 *
 * قاعده‌ها (DESIGN.md §۱.۲، §۷):
 *   • فقط یک امضای بصری: HeroShader. نشان هدر با glow={false} است و وردمارک
 *     تکرار نمی‌شود.
 *   • proof فقط از قابلیت‌هایی می‌گوید که در همین مخزن کد دارند؛ عدد، قیمت یا
 *     آمار ادعایی نیست.
 *   • مسیر `/welcome` عمومی است و از Login هم به آن لینک می‌شود.
 */
const PROOF: ReadonlyArray<{ title: string; body: string }> = [
  {
    title: "ورود با کد یک‌بارمصرف",
    body: "حساب با شمارهٔ موبایل و کد شش‌رقمی باز می‌شود.",
  },
  {
    title: "حضور با کد QR",
    body: "ثبت حضور اعضا در صفحهٔ حضور انجام می‌شود.",
  },
  {
    title: "روند پیشرفت",
    body: "ارزیابی‌ها و روند هفتگی در صفحهٔ پیشرفت دیده می‌شود.",
  },
];

function goToLogin(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  navigateTo("/login");
}

export function Landing() {
  return (
    <main dir="rtl" className="mp-app relative min-h-screen px-4 py-6 sm:px-6 lg:py-10">
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <BrandLockup size="md" glow={false} subtitle="باشگاه" />
          <a
            href="/login"
            onClick={goToLogin}
            className="motion-feedback focus-ring rounded-full px-4 py-2 text-sm font-semibold text-ink hover:bg-white/10"
          >
            ورود
          </a>
        </header>

        <section
          aria-labelledby="landing-title"
          className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"
        >
          <div className="surface-card rounded-[26px] p-6 sm:p-8">
            <p className="text-xs font-semibold text-primary">Muscle Paradise</p>
            <TextReveal
              id="landing-title"
              as="h1"
              text="برنامهٔ تمرین، حضور و پیشرفت در یک جا"
              className="mt-3 text-[2rem] font-bold leading-[1.25] text-ink sm:text-[2.5rem]"
            />
            <p className="mt-4 max-w-[46ch] text-sm leading-7 text-ink-dim">
              اعضا برنامه و روند خود را می‌بینند و مربی برنامه را بازبینی می‌کند. ورود با کد یک‌بارمصرف
              انجام می‌شود.
            </p>
            <a
              href="/login"
              onClick={goToLogin}
              className="btn-primary motion-feedback focus-ring mt-6 px-5 py-3 text-[15px]"
            >
              ورود به حساب
            </a>
          </div>
          <HeroShader className="min-h-64 lg:min-h-80" />
        </section>

        <section aria-labelledby="landing-proof-title" className="surface-card rounded-[26px] p-5 sm:p-6">
          <TextReveal
            id="landing-proof-title"
            as="h2"
            text="آنچه در محصول هست"
            className="text-base font-bold text-ink"
          />
          {PROOF.length === 0 ? (
            <p className="mt-4 text-sm text-ink-dim" role="status">
              فعلاً موردی برای نمایش وجود ندارد؛ این بخش خالی است.
            </p>
          ) : (
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {PROOF.map((item) => (
                <li
                  key={item.title}
                  className="animate-rise-in rounded-2xl border border-white/10 bg-white/[0.04] p-4 motion-reduce:animate-none"
                >
                  <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1 text-xs leading-6 text-ink-dim">{item.body}</p>
                </li>
              ))}
            </ul>
          )}
        </section>

        <p className="pb-2 text-center text-xs leading-5 text-ink-dim">Muscle Paradise — باشگاه</p>
      </div>
    </main>
  );
}
