"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useLang } from "@/lib/i18n";

const SRC = "/videos/hotel-loanda.mp4";
const POSTER = "/images/exterior-full.webp";

/**
 * Presentation video: starts muted and plays by itself while on screen.
 * Nothing is downloaded until the section is about to scroll into view, and it
 * pauses when off screen. Sound only plays after the visitor turns it on.
 */
export function GalleryVideo() {
  const { t } = useLang();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | undefined>(undefined);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  // Load the file only when the video is close to the viewport.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || src) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSrc(SRC);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  // Play while visible, pause when scrolled away.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused && !reduceMotion) {
          video.play().catch(() => {});
        } else if (!entry.isIntersecting) {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [src, userPaused]);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !muted;
    video.muted = next;
    setMuted(next);
    if (!next && video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  const buttonClass =
    "flex size-8 items-center sm:size-10 justify-center border border-white/25 bg-ink/55 text-ivory backdrop-blur transition-colors hover:border-champagne hover:text-champagne focus-visible:border-champagne focus-visible:outline-none";

  return (
    <div className="theme-dark relative mx-auto mt-12 aspect-video w-full max-w-5xl overflow-hidden border border-white/10 bg-ink shadow-luxe">
      <video
        ref={videoRef}
        src={src}
        poster={POSTER}
        muted={muted}
        loop
        playsInline
        preload="none"
        aria-label={t.gallery.videoLabel}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onClick={togglePlay}
        className="absolute inset-0 size-full cursor-pointer object-cover"
      />

      <div className="absolute bottom-2.5 right-2.5 flex gap-1.5 sm:bottom-4 sm:right-4 sm:gap-2">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? t.gallery.pause : t.gallery.play}
          className={buttonClass}
        >
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
        </button>
        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? t.gallery.soundOn : t.gallery.soundOff}
          aria-pressed={!muted}
          className={buttonClass}
        >
          {muted ? (
            <VolumeX className="size-4" />
          ) : (
            <Volume2 className="size-4" />
          )}
        </button>
      </div>
    </div>
  );
}
