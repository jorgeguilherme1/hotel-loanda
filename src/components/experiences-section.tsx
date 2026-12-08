"use client";

import type { ComponentType } from "react";
import Image from "next/image";
import {
  CarFront,
  Clock,
  Martini,
  PartyPopper,
  Plane,
  UtensilsCrossed,
  Wifi,
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import { experiences, hotel, services } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const serviceIcons: Record<string, ComponentType<{ className?: string }>> = {
  wifi: Wifi,
  events: PartyPopper,
  dining: UtensilsCrossed,
  snack: Martini,
  valet: CarFront,
  transfer: Plane,
  concierge: Clock,
};

export function ExperiencesSection() {
  const { t, lang } = useLang();

  return (
    <section
      id="experiences"
      className="relative overflow-hidden bg-ink py-24 lg:py-32"
    >
      <div className="animate-float-soft pointer-events-none absolute -left-40 top-1/3 size-[36rem] rounded-full bg-champagne/[0.035] blur-3xl" />

      <div className="container-luxe">
        <Reveal>
          <SectionHeading
            eyebrow={t.experiences.eyebrow}
            titleA={t.experiences.titleA}
            titleB={t.experiences.titleB}
            subtitle={t.experiences.subtitle}
            align="center"
          />
        </Reveal>

        <div className="mt-16 space-y-20 lg:mt-24 lg:space-y-28">
          {experiences.map((experience) => (
            <Reveal key={experience.slug} delay={0.05}>
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div
                  className={cn(
                    "relative",
                    experience.align === "right" ? "lg:order-2" : "lg:order-1",
                  )}
                >
                  <div className="pointer-events-none absolute inset-0 hidden translate-x-3 translate-y-3 border border-champagne/20 sm:block" />
                  <div className="theme-dark group relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={experience.image}
                      alt={experience.name[lang]}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/5 to-transparent" />
                    <span className="absolute left-5 top-4 font-display text-5xl text-ivory/75">
                      {experience.index}
                    </span>
                  </div>
                </div>

                <div
                  className={cn(
                    experience.align === "right" ? "lg:order-1" : "lg:order-2",
                  )}
                >
                  <div className="flex items-center gap-4">
                    <span className="eyebrow">{experience.kicker[lang]}</span>
                    <span className="h-px w-8 bg-champagne/50" />
                  </div>
                  <p className="mt-3 text-[0.58rem] uppercase tracking-[0.3em] text-muted">
                    {experience.name[lang]}
                  </p>
                  <h3 className="mt-4 font-display text-3xl leading-tight text-ivory sm:text-4xl lg:text-[2.85rem]">
                    {experience.title[lang]}
                  </h3>
                  <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                    {experience.description[lang]}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-24 lg:mt-32">
          <Reveal>
            <SectionHeading
              eyebrow={hotel.name}
              titleA={t.experiences.servicesTitle}
              subtitle={t.experiences.servicesSubtitle}
              align="center"
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.key] ?? Clock;
              return (
                <Reveal key={service.key} delay={index * 0.05} className="h-full">
                  <div className="glass-soft group flex h-full flex-col p-6 transition-colors duration-500 hover:border-champagne/40">
                    <span className="flex size-11 items-center justify-center rounded-full border border-champagne/30 text-champagne transition-colors duration-500 group-hover:bg-champagne group-hover:text-onaccent">
                      <Icon className="size-5" />
                    </span>
                    <h4 className="mt-5 font-display text-xl text-ivory">
                      {service.name[lang]}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-muted">
                      {service.description[lang]}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal className="mt-20">
          <div className="relative overflow-hidden border border-champagne/20 px-6 py-14 text-center">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,106,0.1),transparent_70%)]" />
            <p className="relative font-display text-2xl italic text-ivory sm:text-3xl lg:text-4xl">
              “{t.experiences.quote}”
            </p>
            <p className="eyebrow relative mt-5">
              {t.experiences.quoteSub}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
