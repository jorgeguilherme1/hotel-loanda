"use client";

import { Quote } from "lucide-react";
import { InstagramIcon } from "./brand-icons";
import { useLang } from "@/lib/i18n";
import { testimonials } from "@/lib/content";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function TestimonialsSection() {
  const { t, lang } = useLang();

  return (
    <section className="relative bg-ink py-24 lg:py-32">
      <div className="container-luxe">
        <Reveal>
          <SectionHeading
            eyebrow={t.testimonials.eyebrow}
            titleA={t.testimonials.titleA}
            titleB={t.testimonials.titleB}
            subtitle={t.testimonials.subtitle}
            align="center"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.handle} delay={index * 0.08} className="h-full">
              <figure className="glass-soft flex h-full flex-col p-8">
                <Quote className="size-8 text-champagne/60" />
                <blockquote className="mt-6 flex-1 font-display text-xl italic leading-relaxed text-ivory sm:text-2xl">
                  {item.quote[lang]}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
                  <span className="flex size-9 items-center justify-center rounded-full border border-champagne/30 text-champagne">
                    <InstagramIcon className="size-4" />
                  </span>
                  <span>
                    <span className="block text-sm text-ivory">
                      @{item.handle}
                    </span>
                    <span className="block text-[0.55rem] uppercase tracking-[0.2em] text-muted">
                      {t.testimonials.guestLabel}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
