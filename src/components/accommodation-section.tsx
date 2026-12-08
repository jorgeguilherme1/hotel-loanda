"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "@mui/material/Button";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { rooms, type Room } from "@/lib/content";
import { formatPrice } from "@/lib/utils";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { RoomDetailModal } from "./room-detail-modal";

export function AccommodationSection() {
  const { t, lang } = useLang();
  const [active, setActive] = useState<Room | null>(null);

  return (
    <section id="rooms" className="relative bg-charcoal py-24 lg:py-32">
      <div className="container-luxe">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow={t.rooms.eyebrow}
              titleA={t.rooms.titleA}
              titleB={t.rooms.titleB}
              subtitle={t.rooms.subtitle}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-xs leading-relaxed text-muted lg:text-right">
              {t.rooms.note}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room, index) => (
            <Reveal key={room.slug} delay={index * 0.06} className="h-full">
              <article className="group flex h-full flex-col border border-white/10 bg-ink/40 transition-colors duration-500 hover:border-champagne/40">
                <button
                  type="button"
                  onClick={() => setActive(room)}
                  aria-label={`${t.common.viewDetails} — ${room.name[lang]}`}
                  className="theme-dark card-shine relative block aspect-[4/3] w-full overflow-hidden"
                >
                  <Image
                    src={room.images[0]}
                    alt={room.name[lang]}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                  <span className="glass-strong absolute left-4 top-4 px-3 py-1.5 text-[0.56rem] uppercase tracking-[0.2em] text-champagne">
                    {room.size}
                  </span>
                  <span className="absolute bottom-4 right-4 flex size-10 items-center justify-center border border-white/25 bg-ink/40 text-ivory backdrop-blur transition-all duration-500 group-hover:border-champagne group-hover:bg-champagne group-hover:text-onaccent">
                    <ArrowUpRight className="size-4" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl text-ivory">
                    {room.name[lang]}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                    {room.description[lang]}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[0.68rem] text-sand/70">
                    <span>
                      {room.adults}{" "}
                      {room.adults === 1 ? t.common.adult : t.common.adults}
                    </span>
                    {room.children > 0 && (
                      <span>
                        {room.children}{" "}
                        {room.children === 1
                          ? t.common.child
                          : t.common.children}
                      </span>
                    )}
                    {room.bed && <span>{room.bed[lang]}</span>}
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                    <div>
                      <p className="text-[0.55rem] uppercase tracking-[0.22em] text-muted">
                        {t.common.from}
                      </p>
                      <p className="mt-1 font-display text-xl text-champagne">
                        {formatPrice(room.price, lang)}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="text"
                      size="small"
                      onClick={() => setActive(room)}
                      endIcon={<ArrowUpRight className="size-3.5" />}
                      className="text-ivory/80 hover:text-champagne"
                    >
                      {t.common.viewDetails}
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <RoomDetailModal room={active} onClose={() => setActive(null)} />
    </section>
  );
}
