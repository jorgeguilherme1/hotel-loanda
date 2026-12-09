"use client";

import { useEffect, useState } from "react";
import Button from "@mui/material/Button";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Logo } from "./logo";
import { useLang } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { useBooking } from "@/lib/booking-context";
import { hotel } from "@/lib/content";
import { cn } from "@/lib/utils";

const sectionIds = [
  "home",
  "hotel",
  "rooms",
  "experiences",
  "gallery",
  "contact",
] as const;

type SectionId = (typeof sectionIds)[number];

export function SiteHeader() {
  const { t, lang, setLang } = useLang();
  const { theme, toggle } = useTheme();
  const { open } = useBooking();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<SectionId>("home");

  const navItems: { id: SectionId; label: string }[] = [
    { id: "home", label: t.nav.home },
    { id: "hotel", label: t.nav.hotel },
    { id: "rooms", label: t.nav.rooms },
    { id: "experiences", label: t.nav.experiences },
    { id: "gallery", label: t.nav.gallery },
    { id: "contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id as SectionId);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[100] transition-all duration-500",
          scrolled || menuOpen
            ? "border-b border-white/10 bg-ink/85 py-3 backdrop-blur-xl"
            : "theme-dark bg-gradient-to-b from-ink/70 to-transparent py-5",
        )}
      >
        <div className="container-luxe flex items-center justify-between gap-6">
          <Logo width={130} className="shrink-0" eager />

          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  "relative text-[0.68rem] uppercase tracking-[0.22em] transition-colors",
                  active === item.id
                    ? "text-champagne"
                    : "text-ivory/70 hover:text-ivory",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute -bottom-1.5 left-0 h-px bg-champagne transition-all duration-500",
                    active === item.id ? "w-full" : "w-0",
                  )}
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-1 text-[0.65rem] uppercase tracking-[0.16em] sm:flex">
              {(["pt", "en"] as const).map((code, index) => (
                <span key={code} className="flex items-center">
                  {index > 0 && (
                    <span className="mx-1 text-ivory/25">/</span>
                  )}
                  <button
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={cn(
                      "px-0.5 py-1 transition-colors",
                      lang === code
                        ? "text-champagne"
                        : "text-ivory/50 hover:text-ivory",
                    )}
                  >
                    {code}
                  </button>
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={toggle}
              aria-label={t.common.toggleTheme}
              aria-pressed={theme === "light"}
              className="flex size-9 shrink-0 items-center justify-center border border-white/15 text-ivory transition-colors hover:border-champagne hover:text-champagne"
            >
              {theme === "dark" ? (
                <Sun className="size-4" />
              ) : (
                <Moon className="size-4" />
              )}
            </button>

            <Button
              type="button"
              variant="contained"
              onClick={() => open()}
              sx={{
                display: { xs: "none", sm: "inline-flex" },
                minHeight: 44,
                px: 3,
              }}
            >
              {t.common.book}
            </Button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? t.aria.closeMenu : t.aria.openMenu}
              className="flex size-10 items-center justify-center border border-white/15 text-ivory transition-colors hover:border-champagne hover:text-champagne lg:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[95] lg:hidden"
          >
            <div
              aria-hidden
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-ink/95 backdrop-blur-xl"
            />
            <motion.nav
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full flex-col justify-center px-8 pb-10 pt-24"
            >
              <div className="flex flex-col">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + index * 0.05, duration: 0.4 }}
                    className="flex items-baseline gap-4 border-b border-white/10 py-4 font-display text-3xl text-ivory transition-colors hover:text-champagne"
                  >
                    <span className="text-[0.6rem] tracking-[0.2em] text-champagne/70">
                      0{index + 1}
                    </span>
                    {item.label}
                  </motion.a>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <span className="text-[0.6rem] uppercase tracking-[0.24em] text-muted">
                    {t.common.language}
                  </span>
                  <div className="flex items-center gap-2">
                    {(["pt", "en"] as const).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLang(code)}
                        aria-pressed={lang === code}
                        className={cn(
                          "border px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.2em] transition-colors",
                          lang === code
                            ? "border-champagne text-champagne"
                            : "border-white/15 text-ivory/60",
                        )}
                      >
                        {code}
                      </button>
                    ))}
                    <span className="mx-1 h-6 w-px bg-white/10" />
                    <button
                      type="button"
                      onClick={toggle}
                      aria-label={t.common.toggleTheme}
                      aria-pressed={theme === "light"}
                      className="flex size-9 items-center justify-center border border-white/15 text-ivory transition-colors hover:border-champagne hover:text-champagne"
                    >
                      {theme === "dark" ? (
                        <Sun className="size-4" />
                      ) : (
                        <Moon className="size-4" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="contained"
                  fullWidth
                  onClick={() => {
                    setMenuOpen(false);
                    open();
                  }}
                >
                  {t.common.bookNow}
                </Button>

                <a
                  href={`tel:${hotel.phoneLinks[0]}`}
                  className="text-center text-xs tracking-[0.15em] text-muted transition-colors hover:text-champagne"
                >
                  {hotel.phones[0]}
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
