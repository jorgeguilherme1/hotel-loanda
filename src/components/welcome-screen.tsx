"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

const WELCOME_DURATION = 4000;

export function WelcomeScreen() {
  const { t } = useLang();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!visible) return;

    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(
      () => setVisible(false),
      WELCOME_DURATION,
    );

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = original;
    };
  }, [visible]);

  return (
    <>
      <noscript>
        <style>{`[data-welcome-screen]{display:none!important}`}</style>
      </noscript>
      <AnimatePresence>
        {visible && (
          <motion.div
            key="welcome"
            data-welcome-screen
            role="status"
            aria-live="polite"
            aria-label={t.welcome.title}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="theme-dark fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden bg-ink px-6 text-ivory"
          >
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 size-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,168,106,0.16),transparent_66%)] blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_28%,rgba(8,8,10,0.82)_100%)]" />
            <div className="absolute inset-6 border border-white/[0.06] sm:inset-10" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center text-center"
          >
            <Image
              src="/images/logo.png"
              alt={t.common.logoAlt}
              width={200}
              height={43}
              loading="eager"
              fetchPriority="high"
              className="h-auto w-[176px] sm:w-[200px]"
            />

            <span className="mt-9 h-px w-14 bg-champagne/70" />

            <p className="mt-6 font-display text-3xl leading-tight text-ivory sm:text-[2.6rem]">
              {t.welcome.title}
            </p>
            <p className="mt-4 text-[0.62rem] uppercase tracking-[0.34em] text-champagne/80">
              {t.welcome.subtitle}
            </p>

            <div className="mt-11 w-64 max-w-[70vw]">
              <div className="relative h-[3px] w-full overflow-hidden bg-white/15">
                <motion.div
                  data-welcome-progress
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: WELCOME_DURATION / 1000,
                    ease: "linear",
                  }}
                  style={{
                    transformOrigin: "left",
                    boxShadow: "0 0 18px rgba(201,168,106,0.65)",
                  }}
                  className="absolute inset-0 bg-gradient-to-r from-bronze via-champagne to-gold"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[0.55rem] uppercase tracking-[0.28em] text-muted">
                <span>{t.welcome.loading}</span>
                <span className="text-champagne/70">1972</span>
              </div>
            </div>
          </motion.div>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.9 }}
            className="absolute bottom-8 text-[0.55rem] uppercase tracking-[0.42em] text-muted"
          >
            Luanda · Angola
          </motion.span>
        </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
