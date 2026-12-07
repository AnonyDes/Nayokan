"use client";

import { useEffect, useRef } from "react";

// A silent, looping clip that loads and plays only while it is on screen, and
// pauses when it scrolls away, so a page of clips costs one or two downloads at
// a time. With prefers-reduced-motion it never autoplays: it shows the poster
// and player controls instead. Clips with sound always use controls.

export interface LoopVideoProps {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
  sound?: boolean;
  className?: string;
}

export function LoopVideo({ src, poster, width, height, label, sound = false, className = "" }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || sound) return;
    // Fall back to player controls: reduced motion, or autoplay blocked.
    const showControls = () => {
      video.controls = true;
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showControls();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(showControls);
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [sound]);

  return (
    <video
      ref={ref}
      className={`loop-video ${className}`.trim()}
      src={src}
      poster={poster}
      width={width}
      height={height}
      aria-label={label}
      muted={!sound}
      loop={!sound}
      playsInline
      preload="none"
      controls={sound}
    />
  );
}
