"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import IconButton from "@mui/material/IconButton";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { gallery } from "@/lib/content";
import { cn } from "@/lib/utils";
import { useMounted } from "@/lib/use-mounted";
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

        <p className="mt-6 text-center text-[0.6rem] uppercase tracking-[0.28em] text-muted">
          {t.gallery.hint}
        </p>

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {gallery.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`${t.aria.openLightbox} — ${item.caption[lang]}`}
              className="theme-dark group relative mb-4 block w-full break-inside-avoid overflow-hidden text-left"
            >
              <div className={cn("relative w-full", item.aspect)}>
                <Image
                  src={item.src}
                  alt={item.alt[lang]}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1300ms] ease-out group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="eyebrow">{item.caption[lang]}</span>
              </div>
              <span className="absolute right-4 top-4 flex size-9 items-center justify-center border border-white/25 bg-ink/40 text-ivory opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100">
                <Maximize2 className="size-4" />
              </span>
            </button>
          ))}
        </div>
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
