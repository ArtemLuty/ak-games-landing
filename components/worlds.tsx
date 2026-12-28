"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { asset } from "@/data/site";
import { Chevron } from "./ui";

const scenes = [
  { src: "w-roots", line: "Raise the lantern, and the dark steps back." },
  { src: "w-snow", line: "Set it down, and its shadows become the path." },
  { src: "w-bell", line: "Ring an old bell, and something answers." },
  { src: "w-beam", line: "Bend one beam until it finds the door." },
  { src: "w-crystal", line: "Go deeper. The forest has more colours than you think." },
];

/** HOLLOW II in five full-screen places. The page's own scroll is the camera. */
export function Worlds() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const layers = [...el.querySelectorAll<HTMLElement>("[data-scene]")];
    const lines = [...el.querySelectorAll<HTMLElement>("[data-line]")];
    const dots = [...el.querySelectorAll<HTMLElement>("[data-dot]")];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const room = el.offsetHeight - innerHeight;
      const at =
        Math.min(1, Math.max(0, -el.getBoundingClientRect().top / room)) *
        (scenes.length - 1);
      layers.forEach((layer, i) => {
        // Each place opens like lantern light over the one before it.
        const open = Math.min(1, Math.max(0, (at - (i - 1) - 0.3) / 0.55));
        layer.style.clipPath =
          i === 0 || open === 1
            ? "none"
            : `circle(${(open * 82).toFixed(2)}% at 50% 58%)`;
        layer.style.visibility = open > 0 || i === 0 ? "visible" : "hidden";
        if (!still)
          layer.style.setProperty(
            "--zoom",
            (1.12 - Math.min(1, Math.max(0, at - i + 1)) * 0.1).toFixed(4),
          );
      });
      const now = Math.round(at - 0.08);
      lines.forEach((line, i) => line.classList.toggle("on", i === now));
      dots.forEach((dot, i) => dot.classList.toggle("on", i === now));
    };
    const ask = () => {
      frame ||= requestAnimationFrame(draw);
    };
    draw();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
    };
  }, []);

  return (
    <section className="worlds" data-dark ref={root} aria-label="HOLLOW II">
      <div className="worlds-stage">
        {scenes.map((s, i) => (
          <div className="world" key={s.src} data-scene>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(`/media/hollow-2/${s.src}.webp`)}
              alt=""
              loading={i ? "lazy" : "eager"}
            />
          </div>
        ))}
        <div className="worlds-copy">
          <h2>HOLLOW II</h2>
          <div className="worlds-lines">
            {scenes.map((s, i) => (
              <p key={s.src} data-line className={i ? "" : "on"}>
                {s.line}
              </p>
            ))}
          </div>
        </div>
        <div className="worlds-foot">
          <span className="dots" aria-hidden="true">
            {scenes.map((s, i) => (
              <i key={s.src} data-dot className={i ? "" : "on"} />
            ))}
          </span>
          <Link className="more" href="/projects/hollow-2/">
            Coming to iPhone, iPad and Mac
            <Chevron />
          </Link>
        </div>
      </div>
    </section>
  );
}
