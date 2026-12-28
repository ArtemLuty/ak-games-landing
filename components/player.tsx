"use client";
import { useEffect, useId, useRef, useState } from "react";
import { asset, type Project } from "@/data/site";

/** Silent gameplay. Plays only while on screen, and never against the visitor's motion or data settings. */
export function Player({ project }: { project: Project }) {
  const video = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const note = useId();

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const data = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    const update = () => {
      if (!visible.current || document.hidden || motion.matches) player.pause();
      else if (!data?.saveData && !stopped.current)
        player.play().catch(() => {
          /* The button stays available when autoplay is refused. */
        });
    };
    const watch = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.intersectionRatio >= 0.35;
        update();
      },
      { threshold: [0, 0.35] },
    );
    watch.observe(player);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      visible.current = false;
      watch.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      player.pause();
    };
  }, []);

  const clip = project.video;
  if (!clip) return null;
  return (
    <figure className={`player${clip.portrait ? " tall" : ""}`}>
      <div className="screen">
        <video
          ref={video}
          src={asset(clip.src)}
          poster={asset(clip.poster)}
          preload="none"
          muted
          loop
          playsInline
          aria-label={`${project.title} gameplay`}
          aria-describedby={note}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        />
        {!failed && (
          <button
            type="button"
            aria-label={`${playing ? "Pause" : "Play"} ${project.title} gameplay`}
            onClick={() => {
              const player = video.current;
              if (!player) return;
              stopped.current = !player.paused;
              if (player.paused) player.play().catch(() => setFailed(true));
              else player.pause();
            }}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d={playing ? "M6 4h3v12H6zM11 4h3v12h-3z" : "M6 3.5v13l11-6.5z"} />
            </svg>
          </button>
        )}
      </div>
      <figcaption>
        {failed ? (
          <a href={asset(clip.src)}>Open the video file</a>
        ) : (
          clip.caption
        )}
        <span id={note} className="sr">
          {clip.description}
        </span>
      </figcaption>
    </figure>
  );
}
