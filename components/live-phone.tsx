"use client";
import { useEffect, useRef } from "react";
import { asset, type Project } from "@/data/site";

/** A phone with the game running in it. Falls back to the poster frame. */
export function LivePhone({ p }: { p: Project }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const data = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || data?.saveData)
      return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.2 },
    );
    watch.observe(v);
    return () => watch.disconnect();
  }, []);
  return (
    <span className="device phone">
      <video
        ref={video}
        src={asset(p.video!.src)}
        poster={asset(p.video!.poster)}
        preload="none"
        muted
        loop
        playsInline
        aria-label={p.video!.description}
      />
    </span>
  );
}
