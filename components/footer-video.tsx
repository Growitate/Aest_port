"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/**
 * Defers fetching the 1.9 MB ambient footer video until the user approaches the
 * footer, keeping initial page load free of video bandwidth contention and
 * pausing playback whenever the footer leaves the viewport.
 */
export function FooterAmbientVideo() {
  const hostRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setActivated(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: "500px 0px" }
    );
    loadObserver.observe(el);

    const playObserver = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!video) return;
        if (entry?.isIntersecting && !reduced.matches) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "150px 0px" }
    );
    playObserver.observe(el);

    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, []);

  return (
    <div ref={hostRef} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <Image
        src="/footer-grass-poster.webp"
        alt=""
        fill
        loading="lazy"
        decoding="async"
        sizes="100vw"
        className="object-cover object-center"
      />
      {activated && (
        <video
          ref={videoRef}
          className="relative h-full w-full object-cover object-center motion-reduce:hidden"
          src="/grass-video-1280x720.mp4"
          poster="/footer-grass-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          disablePictureInPicture
          disableRemotePlayback
        />
      )}
      {/* Tonal charcoal ink scrim preserving video warmth while keeping every text line crisp */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#171412]/80 via-[#171412]/50 to-[#171412]/88" />
    </div>
  );
}
