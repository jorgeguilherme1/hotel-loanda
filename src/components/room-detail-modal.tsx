"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useBooking } from "@/lib/booking-context";
import type { Room } from "@/lib/content";
import { cn, formatPrice } from "@/lib/utils";
import { useMounted } from "@/lib/use-mounted";

export function RoomDetailModal({
  room,
  onClose,
}: {
  room: Room | null;
  onClose: () => void;
}) {
  const mounted = useMounted();

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {room && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            aria-hidden
            onClick={onClose}
            className="absolute inset-0 bg-ink/85 backdrop-blur-md"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="room-detail-title"
            initial={{ y: 48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="glass-strong relative z-10 max-h-[94vh] w-full max-w-5xl overflow-y-auto sm:max-h-[90vh] lg:overflow-hidden"
          >
            <RoomDetailPanel key={room.slug} room={room} onClose={onClose} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function RoomDetailPanel({
  room,
  onClose,
}: {
  room: Room;
  onClose: () => void;
}) {
  const { t, lang } = useLang();
  const { open } = useBooking();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight")
        setIndex((prev) => (prev + 1) % room.images.length);
      if (event.key === "ArrowLeft")
        setIndex(
          (prev) => (prev - 1 + room.images.length) % room.images.length,
        );
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [room, onClose]);

  const total = room.images.length;
  const safeIndex = index % total;
  const go = (direction: number) => {
    setIndex((prev) => (prev + direction + total) % total);
  };

  return (
    <div className="grid lg:grid-cols-[1.15fr_1fr]">
      <div className="theme-dark relative bg-ink">
        <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[520px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={safeIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0"
            >
              {/* Blurred fill behind the photo, so any orientation fits without cropping. */}
              <Image
                src={room.images[safeIndex]}
                alt=""
                aria-hidden
                fill
                quality={75}
                sizes="10vw"
                className="scale-110 object-cover opacity-60 blur-2xl"
              />
              <Image
                src={room.images[safeIndex]}
                alt={`${room.name[lang]} — ${safeIndex + 1}`}
                fill
                quality={85}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain"
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-ink/30" />

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={t.aria.prev}
                className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-ink/50 text-ivory backdrop-blur transition-colors hover:border-champagne hover:text-champagne"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={t.aria.next}
                className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-ink/50 text-ivory backdrop-blur transition-colors hover:border-champagne hover:text-champagne"
              >
                <ChevronRight className="size-5" />
              </button>
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                {room.images.map((image, dotIndex) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setIndex(dotIndex)}
                    aria-label={`${dotIndex + 1}`}
                    className={cn(
                      "h-1.5 w-6 transition-colors",
                      dotIndex === safeIndex
                        ? "bg-champagne"
                        : "bg-white/30 hover:bg-white/60",
                    )}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {total > 1 && (
          <div className="hidden gap-2 p-3 lg:flex">
            {room.images.map((image, thumbIndex) => (
              <button
                key={image}
                type="button"
                onClick={() => setIndex(thumbIndex)}
                aria-label={`${room.name[lang]} — ${thumbIndex + 1}`}
                className={cn(
                  "relative aspect-[4/3] w-20 overflow-hidden border transition-all",
                  thumbIndex === safeIndex
                    ? "border-champagne opacity-100"
                    : "border-transparent opacity-60 hover:opacity-100",
                )}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative p-6 sm:p-8">
        <IconButton
          type="button"
          onClick={onClose}
          aria-label={t.common.close}
          size="small"
          sx={{ position: "absolute", right: 20, top: 20 }}
        >
          <X className="size-4" />
        </IconButton>

        <span className="eyebrow">{t.rooms.detailTitle}</span>
        <h3
          id="room-detail-title"
          className="mt-3 pr-10 font-display text-3xl text-ivory sm:text-4xl"
        >
          {room.name[lang]}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          {room.description[lang]}
        </p>

        <div className="mt-5 border-y border-white/10 py-4 text-xs">
          <div className="grid grid-cols-[1fr_1fr] gap-x-4">
            <div />
            <div className="grid grid-cols-2 gap-2 text-center text-[0.55rem] uppercase tracking-[0.12em] text-muted">
              <span>{t.rooms.individual}</span>
              <span>{t.rooms.double}</span>
            </div>
          </div>
          {room.weekdaySingle || room.weekdayDouble ? (
            <div className="mt-2 grid grid-cols-[1fr_1fr] gap-x-4">
              <span className="text-sand">{t.rooms.weekdayRates}</span>
              <div className="grid grid-cols-2 gap-2 text-right text-ivory">
                <span>
                  {room.weekdaySingle ? formatPrice(room.weekdaySingle, lang) : "—"}
                  {room.usd?.weekdaySingle && <small className="block text-[0.58rem] text-muted">{room.usd.weekdaySingle}</small>}
                </span>
                <span>
                  {room.weekdayDouble ? formatPrice(room.weekdayDouble, lang) : "—"}
                  {room.usd?.weekdayDouble && <small className="block text-[0.58rem] text-muted">{room.usd.weekdayDouble}</small>}
                </span>
              </div>
            </div>
          ) : null}
          {room.weekendSingle || room.weekendDouble ? (
            <div className="mt-2 grid grid-cols-[1fr_1fr] gap-x-4">
              <span className="text-sand">{t.rooms.weekendRates}</span>
              <div className="grid grid-cols-2 gap-2 text-right text-ivory">
                <span>
                  {room.weekendSingle ? formatPrice(room.weekendSingle, lang) : "—"}
                  {room.usd?.weekendSingle && <small className="block text-[0.58rem] text-muted">{room.usd.weekendSingle}</small>}
                </span>
                <span>
                  {room.weekendDouble ? formatPrice(room.weekendDouble, lang) : "—"}
                  {room.usd?.weekendDouble && <small className="block text-[0.58rem] text-muted">{room.usd.weekendDouble}</small>}
                </span>
              </div>
            </div>
          ) : null}
          {room.extraBed ? (
            <div className="mt-2 flex justify-between border-t border-white/10 pt-2">
              <span className="text-sand">{t.rooms.extraBed}</span>
              <span className="text-right text-champagne">
                {formatPrice(room.extraBed, lang)}
                {room.usd?.extraBed && <small className="block text-[0.58rem] text-muted">{room.usd.extraBed}</small>}
              </span>
            </div>
          ) : null}
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-5 text-sm">
          <div>
            <dt className="text-[0.55rem] uppercase tracking-[0.2em] text-muted">
              {t.common.size}
            </dt>
            <dd className="mt-1 text-ivory">{room.size}</dd>
          </div>
          <div>
            <dt className="text-[0.55rem] uppercase tracking-[0.2em] text-muted">
              {t.common.guests}
            </dt>
            <dd className="mt-1 text-ivory">
              {room.adults}{" "}
              {room.adults === 1 ? t.common.adult : t.common.adults}
              {room.children > 0
                ? ` · ${room.children} ${
                    room.children === 1
                      ? t.common.child
                      : t.common.children
                  }`
                : ""}
            </dd>
          </div>
          {room.bed && (
            <div>
              <dt className="text-[0.55rem] uppercase tracking-[0.2em] text-muted">
                {t.common.bed}
              </dt>
              <dd className="mt-1 text-ivory">{room.bed[lang]}</dd>
            </div>
          )}
          {room.layout && (
            <div>
              <dt className="text-[0.55rem] uppercase tracking-[0.2em] text-muted">
                {t.common.layout}
              </dt>
              <dd className="mt-1 text-ivory">{room.layout[lang]}</dd>
            </div>
          )}
        </dl>

        <div className="mt-6">
          <p className="text-[0.55rem] uppercase tracking-[0.2em] text-muted">
            {t.rooms.rateLabel}
          </p>
          <p className="mt-1 font-display text-3xl text-champagne">
            {formatPrice(room.price, lang)}
          </p>
        </div>

        <Button
          type="button"
          variant="contained"
          fullWidth
          onClick={() => {
            open({ roomSlug: room.slug });
            onClose();
          }}
          className="mt-6"
        >
          {t.common.reserveThis}
        </Button>
      </div>
    </div>
  );
}
