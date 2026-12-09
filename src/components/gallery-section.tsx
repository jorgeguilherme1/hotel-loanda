"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import IconButton from "@mui/material/IconButton";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { gallery } from "@/lib/content";
import { useMounted } from "@/lib/use-mounted";
import { GalleryVideo } from "./gallery-video";
import { Reveal } from "./reveal";
import { MuiScope } from "./mui-scope";
import { SectionHeading } from "./section-heading";

export function GallerySection() {
  const { t, lang } = useLang();
  const mounted = useMounted();
  const [active, setActive] = useState<number | null>(null);

  const isOpen = active !== null;

  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight")
        setActive((prev) =>
          prev === null ? prev : (prev + 1) % gallery.length,
        );
      if (event.key === "ArrowLeft")
        setActive((prev) =>
          prev === null
            ? prev
            : (prev - 1 + gallery.length) % gallery.length,
        );
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const current = active !== null ? gallery[active] : null;

  const go = (direction: number) => {
    setActive((prev) =>
      prev === null
        ? prev
        : (prev + direction + gallery.length) % gallery.length,
    );
  };

  return (
    <section id="gallery" className="relative bg-charcoal py-24 lg:py-32">
      <div className="container-luxe">
        <Reveal>
          <SectionHeading
            eyebrow={t.gallery.eyebrow}
            titleA={t.gallery.titleA}
            titleB={t.gallery.titleB}
            subtitle={t.gallery.subtitle}
            align="center"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <GalleryVideo />
        </Reveal>

        <p className="mt-10 text-center text-[0.6rem] uppercase tracking-[0.28em] text-muted">
          {t.gallery.hint}
        </p>

        <ul className="mx-auto mt-5 grid max-w-5xl grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6">
          {gallery.map((item, index) => (
            <li key={item.src}>
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`${t.aria.openLightbox} — ${item.caption[lang]}`}
                className="theme-dark group relative block aspect-square w-full overflow-hidden border border-white/10 transition-colors duration-300 hover:border-champagne/60 focus-visible:border-champagne"
              >
                <Image
                  src={item.src}
                  alt={item.alt[lang]}
                  fill
                  sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 160px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-ink/45 text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Maximize2 className="size-4" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {current && active !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="theme-dark fixed inset-0 z-[130] flex flex-col bg-ink/95 backdrop-blur-xl"
              >
                <MuiScope mode="dark">
                <div className="flex items-center justify-between px-5 py-5 sm:px-8">
                  <span className="text-[0.65rem] uppercase tracking-[0.28em] text-ivory/70">
                    {String(active + 1).padStart(2, "0")} /{" "}
                    {String(gallery.length).padStart(2, "0")}
                  </span>
                  <IconButton
                    type="button"
                    onClick={() => setActive(null)}
                    aria-label={t.aria.closeLightbox}
                    size="small"
                    sx={{ borderColor: "rgba(255,255,255,0.2)" }}
                  >
                    <X className="size-5" />
                  </IconButton>
                </div>

                <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16">
                  <motion.div
                    key={current.src}
                    initial={{ opacity: 0, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="relative h-full max-h-[74vh] w-full max-w-6xl"
                  >
                    <Image
                      src={current.src}
                      alt={current.alt[lang]}
                      fill
                      quality={85}
                      sizes="100vw"
                      className="object-contain"
                    />
                  </motion.div>

                  <IconButton
                    type="button"
                    onClick={() => go(-1)}
                    aria-label={t.aria.prev}
                    sx={{
                      position: "absolute",
                      top: "50%",
                      transform: "translateY(-50%)",
                      left: { xs: 8, sm: 16 },
                      backgroundColor: "rgba(8,8,10,0.4)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    <ChevronLeft className="size-5" />
                  </IconButton>
                  <IconButton
                    type="button"
                    onClick={() => go(1)}
                    aria-label={t.aria.next}
                    sx={{
                      position: "absolute",
                      top: "50%",
                      transform: "translateY(-50%)",
                      right: { xs: 8, sm: 16 },
                      backgroundColor: "rgba(8,8,10,0.4)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    <ChevronRight className="size-5" />
                  </IconButton>
                </div>

                <div className="px-6 pb-7 text-center">
                  <p className="font-display text-xl text-ivory">
                    {current.caption[lang]}
                  </p>
                </div>
                </MuiScope>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
