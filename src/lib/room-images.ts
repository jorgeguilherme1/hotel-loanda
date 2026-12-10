import { getImageProps } from "next/image";

/** Shared settings for the large photo in the room detail modal. */
export const ROOM_MODAL_IMAGE = {
  sizes: "(max-width: 1024px) 100vw, 55vw",
  quality: 85,
} as const;

const prefetched = new Set<string>();

/**
 * Warm the browser cache with the exact optimized file the room modal will
 * request, so the photo is already there when the modal opens.
 */
export function prefetchRoomImages(images: readonly string[]) {
  if (typeof window === "undefined") return;
  for (const src of images) {
    if (prefetched.has(src)) continue;
    prefetched.add(src);
    const { props } = getImageProps({
      src,
      alt: "",
      fill: true,
      ...ROOM_MODAL_IMAGE,
    });
    const img = new window.Image();
    img.decoding = "async";
    if (props.sizes) img.sizes = props.sizes;
    if (props.srcSet) img.srcset = props.srcSet;
    img.src = props.src;
  }
}
