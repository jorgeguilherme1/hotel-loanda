"use client";

import Image from "next/image";
import Button from "@mui/material/Button";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { hotel } from "@/lib/content";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function AboutSection() {
  const { t } = useLang();

  const stats = [
    { value: String(hotel.rooms), label: t.about.statRooms },
    { value: String(hotel.founded), label: t.about.statFounded },
    { value: String(hotel.reopened), label: t.about.statReopened },
    { value: t.about.statCategoryValue, label: t.about.statCategory },
  ];

  return (
    <section
      id="hotel"
      className="relative overflow-hidden bg-ink py-24 lg:py-32"
    >
      <div className="animate-float-soft pointer-events-none absolute -right-40 top-0 size-[42rem] rounded-full bg-champagne/[0.045] blur-3xl" />

      <div className="container-luxe grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <Reveal className="relative">
          <div className="relative">
            <div className="theme-dark relative aspect-[4/5] w-[86%] overflow-hidden">
              <Image
                src="/images/reception.webp"
                alt={t.about.imageAlt}
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-8 right-0 hidden w-[48%] overflow-hidden border-4 border-ink shadow-luxe sm:block">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/sculpture.webp"
                  alt={t.about.secondaryAlt}
                  fill
                  sizes="30vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="pointer-events-none absolute left-0 top-0 h-full w-[86%] translate-x-3 -translate-y-3 border border-champagne/25" />

            <div className="glass-strong absolute bottom-4 left-4 flex items-center gap-3 px-4 py-3">
              <span className="h-px w-8 bg-champagne" />
              <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ivory/80">
                {t.about.caption}
              </span>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionHeading
              eyebrow={t.about.eyebrow}
              titleA={t.about.titleA}
              titleB={t.about.titleB}
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-white/10 pt-8 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-display text-3xl text-champagne sm:text-4xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-[0.58rem] uppercase tracking-[0.2em] text-muted">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.24}>
            <Button
              href="#experiences"
              variant="text"
              size="small"
              endIcon={<ArrowRight className="size-4" />}
              className="mt-10 text-champagne hover:text-gold"
            >
              {t.about.cta}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
