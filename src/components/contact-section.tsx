"use client";

import type { ComponentType, ReactNode } from "react";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
  XIcon,
} from "./brand-icons";
import { useLang } from "@/lib/i18n";
import { useBooking } from "@/lib/booking-context";
import { hotel } from "@/lib/content";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const socials = [
  { label: "Facebook", href: hotel.socials.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: hotel.socials.instagram, Icon: InstagramIcon },
  { label: "X", href: hotel.socials.x, Icon: XIcon },
  { label: "TikTok", href: hotel.socials.tiktok, Icon: TikTokIcon },
  {
    label: "WhatsApp",
    href: `https://wa.me/${hotel.whatsapp}`,
    Icon: WhatsAppIcon,
  },
];

function InfoRow({
  icon: Icon,
  label,
  children,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-4 border-b border-white/10 pb-5">
      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-champagne/25 text-champagne">
        <Icon className="size-4" />
      </span>
      <div>
        <dt className="text-[0.55rem] uppercase tracking-[0.22em] text-muted">
          {label}
        </dt>
        <dd className="mt-1.5 text-sm leading-relaxed text-sand">
          {children}
        </dd>
      </div>
    </div>
  );
}

export function ContactSection() {
  const { t } = useLang();
  const { open } = useBooking();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-charcoal py-24 lg:py-32"
    >
      <div className="container-luxe grid gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <SectionHeading
              eyebrow={t.contact.eyebrow}
              titleA={t.contact.titleA}
              titleB={t.contact.titleB}
              subtitle={t.contact.subtitle}
            />
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-10 space-y-5">
              <InfoRow icon={MapPin} label={t.contact.addressLabel}>
                <a
                  href={hotel.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline transition-colors hover:text-champagne"
                >
                  {hotel.address}
                </a>
              </InfoRow>

              <InfoRow icon={Phone} label={t.contact.phoneLabel}>
                <span className="flex flex-col gap-1">
                  {hotel.phones.map((phone, index) => (
                    <a
                      key={phone}
                      href={`tel:${hotel.phoneLinks[index]}`}
                      className="link-underline w-fit transition-colors hover:text-champagne"
                    >
                      {phone}
                    </a>
                  ))}
                </span>
              </InfoRow>

              <InfoRow icon={Mail} label={t.contact.emailLabel}>
                <span className="flex flex-col gap-1">
                  <a
                    href={`mailto:${hotel.emails.booking}`}
                    className="link-underline w-fit transition-colors hover:text-champagne"
                  >
                    {hotel.emails.booking}
                  </a>
                  <a
                    href={`mailto:${hotel.emails.info}`}
                    className="link-underline w-fit transition-colors hover:text-champagne"
                  >
                    {hotel.emails.info}
                  </a>
                  <a
                    href={`mailto:${hotel.emails.reception}`}
                    className="link-underline w-fit transition-colors hover:text-champagne"
                  >
                    {hotel.emails.reception}
                  </a>
                </span>
              </InfoRow>

              <InfoRow icon={Clock} label={t.contact.hoursLabel}>
                {t.contact.hoursValue}
              </InfoRow>
            </dl>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button type="button" variant="contained" onClick={() => open()}>
                {t.contact.cta}
              </Button>
              <Button
                href={hotel.maps}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                endIcon={<ArrowUpRight className="size-4" />}
              >
                {t.common.openMaps}
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-10">
              <p className="text-[0.55rem] uppercase tracking-[0.24em] text-muted">
                {t.contact.follow}
              </p>
              <div className="mt-4 flex gap-3">
                {socials.map(({ label, href, Icon }) => (
                  <IconButton
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    size="small"
                  >
                    <Icon className="size-4" />
                  </IconButton>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12} className="relative">
          <div className="relative h-[420px] w-full overflow-hidden border border-white/10 sm:h-[540px]">
            <iframe
              title={t.contact.mapTitle}
              src="https://maps.google.com/maps?q=Rua%20Joaquim%20Kapango%2083%2C%20Ingombota%2C%20Luanda&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="h-full w-full grayscale-[0.3] contrast-[1.05]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-champagne/10" />
            <div className="glass-strong absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 p-4">
              <div>
                <p className="font-display text-lg text-ivory">{hotel.name}</p>
                <p className="text-xs text-muted">{hotel.shortAddress}</p>
              </div>
              <IconButton
                href={hotel.maps}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.common.openMaps}
                size="small"
                sx={{
                  borderColor: "rgba(201,168,106,0.4)",
                  color: "primary.main",
                  "&:hover": {
                    backgroundColor: "primary.main",
                    color: "#0b0b0d",
                  },
                }}
              >
                <ArrowUpRight className="size-4" />
              </IconButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
