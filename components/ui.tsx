import Link from "next/link";
import { asset, isExternal, type Project, type Shot } from "@/data/site";

export function Go({
  href,
  className,
  children,
  label,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  label?: string;
}) {
  if (isExternal(href) || href.startsWith("mailto:"))
    return (
      <a
        className={className}
        href={href}
        aria-label={label}
        {...(isExternal(href)
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </a>
    );
  return (
    <Link className={className} href={href} aria-label={label}>
      {children}
    </Link>
  );
}

export const Chevron = () => (
  <svg className="chev" viewBox="0 0 8 14" aria-hidden="true">
    <path d="M1 1l6 6-6 6" />
  </svg>
);

export const toneVars = (p: Project) =>
  ({
    "--ground": p.tone.ground,
    "--ink": p.tone.ink,
    "--btn": p.tone.button,
    "--btn-ink": p.tone.buttonInk,
  }) as React.CSSProperties;

export const stateLabel = (p: Project) =>
  p.state === "live"
    ? "On the App Store"
    : p.state === "next"
      ? "Coming next"
      : "In development";

/** Real screenshots inside a drawn device, or framed as a window or a game picture. */
export function Device({
  shot,
  eager,
  className = "",
}: {
  shot: Shot;
  eager?: boolean;
  className?: string;
}) {
  const size = {
    phone: [780, 1695],
    wide: [1800, 1000],
    window: [2000, 1250],
    pad: [1200, 1600],
  }[shot.kind];
  return (
    <span className={`device ${shot.kind} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(shot.src)}
        alt={shot.alt}
        width={size[0]}
        height={size[1]}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </span>
  );
}

export function Icon({ p, size = 96 }: { p: Project; size?: number }) {
  return p.icon ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="icon"
      src={asset(p.icon)}
      alt=""
      width={size}
      height={size}
      style={{ width: size }}
    />
  ) : null;
}
