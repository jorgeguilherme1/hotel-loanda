"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const LOGO_RATIO = 121 / 560;

export function Logo({
  className,
  width = 150,
}: {
  className?: string;
  width?: number;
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
        priority
        className="h-auto w-auto"
        style={{ width }}
      />
    </Link>
  );
}
