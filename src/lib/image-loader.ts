"use client";

// Serves the pre-generated files made by scripts/optimize-images.mjs
// (public/images/opt/<name>-<width>.webp) instead of resizing on request.
// Keep WIDTHS in sync with that script and with next.config.ts.
const WIDTHS = [128, 256, 384, 640, 828, 1080, 1440, 1920];

export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (!src.startsWith("/images/") || src.startsWith("/images/opt/")) {
    return src;
  }
  const w = WIDTHS.find((candidate) => candidate >= width) ?? 1920;
  const name = src.slice("/images/".length).replace(/\.[^.]+$/, "");
  return `/images/opt/${name}-${w}.webp`;
}
