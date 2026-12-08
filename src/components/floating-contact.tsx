"use client";

import { useEffect, useState } from "react";
import Fab from "@mui/material/Fab";
import IconButton from "@mui/material/IconButton";
import { ArrowUp, MessageCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { hotel } from "@/lib/content";
import { cn } from "@/lib/utils";

export function FloatingContact() {
  const { t, lang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { rootMargin: "0px 0px -15% 0px" },
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const visible = scrolled && !footerVisible;

  const message =
    lang === "pt"
      ? "Olá! Gostaria de informações sobre o Hotel Loanda."
      : "Hello! I would like information about Hotel Loanda.";

  const whatsapp = `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent(
    message,
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-[80] flex flex-col items-center gap-3">
      <IconButton
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={t.common.backToTop}
        size="small"
        className={cn(
          "transition-all duration-500",
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0",
        )}
        sx={{
          display: { xs: "none", sm: "inline-flex" },
          backgroundColor: "rgba(8,8,10,0.7)",
          backdropFilter: "blur(8px)",
        }}
      >
        <ArrowUp className="size-4" />
      </IconButton>

      <Fab
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.common.whatsapp}
        size="medium"
        className={cn(
          "animate-pulse-ring shadow-glow",
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0",
        )}
        sx={{
          backgroundColor: "primary.main",
          color: "#0b0b0d",
          "&:hover": { backgroundColor: "primary.light" },
        }}
      >
        <MessageCircle className="size-5" />
      </Fab>
    </div>
  );
}
