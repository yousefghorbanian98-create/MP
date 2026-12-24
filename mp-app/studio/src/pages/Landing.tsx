import type { MouseEvent } from "react";
import { motion } from "framer-motion";
import { HeroShader } from "../components/landing/HeroShader";
import { LottieIllustration } from "../components/landing/LottieIllustration";
import { BrandLockup } from "../components/brand/BrandMark";
import { navigateTo } from "../lib/navigation";
import { useMotionPreset } from "../lib/motion";

/**
 * لندینگ عمومی (T-37) — یک hero، یک CTA، یک ردیف proof.
 *
 * قاعده‌ها (DESIGN.md §۱.۲، §۴، §۷):
 *   • فقط یک امضای بصری: HeroShader. نشان هدر با glow={false} است و وردمارک
 *     تکرار نمی‌شود.
 *   • proof فقط از قابلیت‌هایی می‌گوید که در همین مخزن کد دارند؛ عدد، قیمت یا
 *     آمار ادعایی نیست.
 *   • مسیر `/welcome` عمومی است و از Login هم به آن لینک می‌شود.
 *   • حرکت: حداکثر ۲–۳ افکت (ورود hero، ورود proof cards، فشردن دکمه)، فقط
 *     transform/opacity، احترام به prefers-reduced-motion.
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
  const m = useMotionPreset();

  return (
    <main dir="rtl" className="mp-app relative min-h-screen px-4 py-6 sm:px-6 lg:py-10">
      <div className="mp-orbs" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <motion.div
            initial={m.rise.initial}
            animate={m.rise.animate}
            transition={m.rise.transition}
            className="focus-ring"
          >
            <BrandLockup size="md" glow={false} subtitle="باشگاه" />
          </motion.div>
          <motion.a
            href="/login"
            onClick={goToLogin}
            whileTap={m.press.whileTap}
            whileHover={m.hover.whileHover}
            className="focus-ring rounded-full px-4 py-2 text-sm font-semibold text-ink hover:bg-white/60"
          >
            ورود
          </motion.a>
        </header>

        <section
          aria-labelledby="landing-title"
          className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center"
        >
          <div className="mp-glass rounded-[26px] p-6 sm:p-8">
            <motion.p
              initial={m.fade.initial}
              animate={m.fade.animate}
              transition={m.fade.transition}
              className="text-xs font-semibold text-primary"
            >
              Muscle Paradise
            </motion.p>
            <motion.h1
              id="landing-title"
              initial={m.rise.initial}
              animate={m.rise.animate}
              transition={m.rise.transition}
              className="mt-3 text-[2rem] font-bold leading-[1.25] tracking-[-0.02em] text-ink sm:text-[2.5rem]"
            >
              برنامهٔ تمرین، حضور و پیشرفت در یک جا
            </motion.h1>
            <motion.p
              initial={m.fade.initial}
              animate={m.fade.animate}
              transition={m.fade.transition}
              className="mt-4 max-w-[46ch] text-sm leading-7 text-ink-dim"
            >
              اعضا برنامه و روند خود را می‌بینند و مربی برنامه را بازبینی می‌کند. ورود با کد یک‌بارمصرف
              انجام می‌شود.
            </motion.p>
            <motion.a
              href="/login"
              onClick={goToLogin}
              initial={m.rise.initial}
              animate={m.rise.animate}
              transition={m.rise.transition}
              whileTap={m.press.whileTap}
              whileHover={m.hover.whileHover}
              className="btn-primary focus-ring mt-6 px-5 py-3 text-[15px] inline-block"
            >
              ورود به حساب
            </motion.a>
          </div>
          <div className="relative">
            <HeroShader className="min-h-64 lg:min-h-80" />
            <LottieIllustration className="absolute -right-6 -bottom-6 lg:-right-10 lg:-bottom-10" size={120} />
          </div>
        </section>

        <section
          aria-labelledby="landing-proof-title"
          className="mp-glass rounded-[26px] p-5 sm:p-6"
        >
          <h2 id="landing-proof-title" className="text-base font-bold text-ink">
            آنچه در محصول هست
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {PROOF.map((item, i) => (
              <motion.li
                key={item.title}
                initial={m.slide.initial}
                animate={m.slide.animate}
                transition={{
                  ...m.tier("T2"),
                  delay: m.stagger(i),
                }}
                className="rounded-2xl border border-white/50 bg-white/50 p-4"
              >
                <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-xs leading-6 text-ink-dim">{item.body}</p>
              </motion.li>
            ))}
          </ul>
        </section>

        <p className="pb-2 text-center text-[11px] leading-5 text-ink-dim">
          Muscle Paradise — باشگاه
        </p>
      </div>
    </main>
  );
}
