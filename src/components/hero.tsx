"use client";

import Image from "next/image";
import Button from "@mui/material/Button";
import { motion, useReducedMotion, type MotionProps } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { MuiScope } from "./mui-scope";
import { BookingWidget } from "./booking-widget";

export function Hero() {
  const { t } = useLang();
  const reduce = useReducedMotion();

  const fade = (delay: number): MotionProps => ({
    initial: reduce ? false : { opacity: 0, y: 26 },
    animate: reduce ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <MuiScope mode="dark">
      <section
        id="home"
        className="theme-dark relative flex min-h-[100svh] items-end overflow-hidden"
      >
      <Image
        src="/images/hero-exterior.webp"
        alt={t.hero.imageAlt}
        fill
        preload
        fetchPriority="high"
        quality={85}
        sizes="100vw"
        className="animate-kenburns object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/55 to-ink/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(8,8,10,0.7)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-ink/70 to-transparent" />

      <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        <div className="animate-aura absolute -left-24 top-1/4 size-[38rem] rounded-full bg-[radial-gradient(circle,rgba(201,168,106,0.26),transparent_65%)] blur-2xl" />
        <div className="animate-aura-slow absolute -right-20 top-1/3 size-[32rem] rounded-full bg-[radial-gradient(circle,rgba(220,192,138,0.2),transparent_65%)] blur-3xl" />
      </div>

      <div className="absolute left-6 top-1/2 z-10 hidden -translate-y-1/2 items-center gap-4 xl:flex">
        <span className="rotate-180 text-[0.6rem] uppercase tracking-[0.4em] text-ivory/50 [writing-mode:vertical-rl]">
          {t.hero.rail}
        </span>
        <span className="h-24 w-px bg-gradient-to-b from-transparent via-champagne/60 to-transparent" />
      </div>

      <div className="container-luxe relative z-10 pb-10 pt-32 sm:pb-14 lg:pb-16 lg:pt-36">
        <div className="max-w-3xl">
          <motion.div
            {...fade(0.05)}
            className="flex items-center gap-4"
          >
            <span className="h-px w-12 bg-champagne/70" />
            <span className="eyebrow">{t.hero.eyebrow}</span>
          </motion.div>

          <motion.h1
            {...fade(0.15)}
            className="mt-6 font-display text-[2.75rem] leading-[1.02] text-ivory text-shadow-luxe sm:text-6xl lg:text-[5.2rem]"
          >
            <span className="block">{t.hero.titleA}</span>
            <span className="block italic text-champagne">{t.hero.titleB}</span>
          </motion.h1>

          <motion.p
            {...fade(0.25)}
            className="mt-6 max-w-xl text-sm leading-relaxed text-sand/90 sm:text-base"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            {...fade(0.35)}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button
              href="#rooms"
              variant="contained"
              endIcon={<ArrowDownRight className="size-4" />}
            >
              {t.hero.explore}
            </Button>
            <Button href="#hotel" variant="outlined">
              {t.nav.hotel}
            </Button>
          </motion.div>
        </div>

        <motion.div {...fade(0.5)} className="mt-10 max-w-4xl">
          <BookingWidget />
        </motion.div>
      </div>

      <div className="absolute bottom-6 right-6 z-10 hidden flex-col items-center gap-3 lg:flex">
        <span className="text-[0.55rem] uppercase tracking-[0.3em] text-ivory/45 [writing-mode:vertical-rl]">
          {t.hero.scroll}
        </span>
        <span className="animate-scroll-line h-10 w-px bg-champagne/50" />
      </div>
      </section>
    </MuiScope>
  );
}
