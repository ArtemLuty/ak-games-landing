"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import { asset } from "@/data/site";

export function Header() {
  const path = usePathname();
  const [ink, setInk] = useState(path === "/" ? "#fff" : "");

  // Coloured scenes carry data-dark; over one, the bar is clear glass in its ink.
  useEffect(() => {
    let frame = 0;
    const look = () => {
      frame = 0;
      const under = [...document.querySelectorAll("[data-dark]")].find((el) => {
        const box = el.getBoundingClientRect();
        return box.top <= 28 && box.bottom >= 28;
      });
      setInk(under ? getComputedStyle(under).color : "");
    };
    const ask = () => {
      frame ||= requestAnimationFrame(look);
    };
    look();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
    };
  }, [path]);

  return (
    <header
      className={`bar${ink ? " over" : ""}`}
      style={{ "--bar-ink": ink || undefined } as CSSProperties}
    >
      <Link href="/" className="brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/favicon.svg")} alt="" width={26} height={26} />
        AK Studio
      </Link>
      <nav aria-label="Main">
        <Link href="/projects/">Work</Link>
        <Link href="/#studio">Studio</Link>
        <Link href="/contact/">Contact</Link>
      </nav>
    </header>
  );
}
