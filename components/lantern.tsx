"use client";
import { useEffect, useRef } from "react";
import { asset, bySlug } from "@/data/site";

/** The opening scene: a dark forest, and a light that follows the visitor's hand. */
export function Lantern({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const art = bySlug("hollow-2").hero!;

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let shown = true;
    let held = 0;
    // Shares of the scene; the light starts on the keeper.
    const goal = { x: 0.66, y: 0.6 };
    const at = { x: 0.66, y: 0.6 };
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      goal.x = (e.clientX - box.left) / box.width;
      goal.y = (e.clientY - box.top) / box.height;
      held = performance.now();
    };
    const tick = (now: number) => {
      if (now - held > 2600) {
        goal.x = 0.68 + Math.sin(now / 2900) * 0.13;
        goal.y = 0.55 + Math.sin(now / 2100) * 0.13;
      }
      const ease = now - held > 2600 ? 0.02 : 0.11;
      at.x += (goal.x - at.x) * ease;
      at.y += (goal.y - at.y) * ease;
      el.style.setProperty("--x", `${(at.x * 100).toFixed(2)}%`);
      el.style.setProperty("--y", `${(at.y * 100).toFixed(2)}%`);
      if (shown) frame = requestAnimationFrame(tick);
    };
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      shown = entry.isIntersecting;
      if (shown) frame = requestAnimationFrame(tick);
    });
    watch.observe(el);
    el.addEventListener("pointermove", move);
    return () => {
      shown = false;
      cancelAnimationFrame(frame);
      watch.disconnect();
      el.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <section className="lantern" data-dark ref={root}>
      <picture>
        <source
          media="(max-aspect-ratio: 4/5)"
          srcSet={asset("/media/hollow-2/hero-m.webp")}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/media/hollow-2/home.webp")} alt={art.alt} fetchPriority="high" />
      </picture>
      <div className="dark" aria-hidden="true" />
      <div className="lantern-copy">{children}</div>
    </section>
  );
}
