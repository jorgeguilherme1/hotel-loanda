"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const LOGO_RATIO = 121 / 560;

export function Logo({
  className,
  width = 150,
  eager = false,
}: {
  className?: string;
  width?: number;
  eager?: boolean;
}) {
  const { t } = useLang();
  const height = Math.round(width * LOGO_RATIO);

  return (
    <Link
      href="#home"
      aria-label={t.aria.logoHome}
      className={cn("inline-flex items-center", className)}
    >
      <Image
        src="/images/logo.png"
        alt={t.common.logoAlt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        className="h-auto w-auto"
        style={{ width }}
      />
    </Link>
  );
}
