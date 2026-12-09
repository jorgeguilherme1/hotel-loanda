"use client";

import { ArrowUpRight } from "lucide-react";
import { useMounted } from "@/lib/use-mounted";
import { Logo } from "./logo";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
  XIcon,
} from "./brand-icons";
import { useLang } from "@/lib/i18n";
import { hotel } from "@/lib/content";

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

export function SiteFooter() {
  const { t } = useLang();
  const mounted = useMounted();
  const year = mounted ? new Date().getFullYear() : null;

  const nav = [
    { href: "#home", label: t.nav.home },
    { href: "#hotel", label: t.nav.hotel },
    { href: "#rooms", label: t.nav.rooms },
    { href: "#experiences", label: t.nav.experiences },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer id="site-footer" className="relative border-t border-white/10 bg-ink">
      <div className="container-luxe py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo width={160} />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted">
              {t.footer.tagline}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-9 items-center justify-center border border-white/15 text-ivory/70 transition-colors hover:border-champagne hover:text-champagne"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="eyebrow">{t.footer.explore}</h3>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline transition-colors hover:text-champagne"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="eyebrow">{t.footer.contactTitle}</h3>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              {hotel.phones.map((phone, index) => (
                <li key={phone}>
                  <a
                    href={`tel:${hotel.phoneLinks[index]}`}
                    className="link-underline transition-colors hover:text-champagne"
                  >
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${hotel.emails.booking}`}
                  className="link-underline transition-colors hover:text-champagne"
                >
                  {hotel.emails.booking}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${hotel.emails.info}`}
                  className="link-underline transition-colors hover:text-champagne"
                >
                  {hotel.emails.info}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${hotel.emails.reception}`}
                  className="link-underline transition-colors hover:text-champagne"
                >
                  {hotel.emails.reception}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow">{t.footer.visitTitle}</h3>
            <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed text-muted">
              <p>{hotel.address}</p>
              <p>{t.contact.hoursValue}</p>
              <a
                href={hotel.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-champagne transition-colors hover:text-gold"
              >
                {t.common.openMaps}
                <ArrowUpRight className="size-3.5" />
              </a>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-[0.65rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year ? `${year} ` : ""}
            {hotel.name}. {t.footer.rights}
          </p>
          <p>{t.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
