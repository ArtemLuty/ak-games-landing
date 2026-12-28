import Link from "next/link";
import { asset, type Project } from "@/data/site";
import { LivePhone } from "./live-phone";
import { Chevron, Device, Go, stateLabel, toneVars } from "./ui";

/** One project as a full colour field with its own screens. */
export function Tile({
  p,
  size,
  screens = [0],
  heading: H = "h3",
  live,
}: {
  p: Project;
  size: "full" | "half";
  /** Which of the project's screenshots stand in the tile. */
  screens?: number[];
  heading?: "h2" | "h3";
  /** Run the gameplay video inside the phone instead of a still. */
  live?: boolean;
}) {
  return (
    <article
      className={`tile ${size} t-${p.slug}${p.hero ? " pictured" : ""}`}
      style={toneVars(p)}
    >
      {p.hero && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="tile-bg"
          src={asset(p.hero.src)}
          alt={p.hero.alt}
          loading="lazy"
          style={{ objectPosition: p.hero.position }}
        />
      )}
      <div className="tile-copy">
        <H>
          <Link href={`/projects/${p.slug}/`}>{p.short ?? p.title}</Link>
        </H>
        <p className="tile-line">{p.tagline}</p>
        <div className="acts">
          <Link
            className="btn"
            href={`/projects/${p.slug}/`}
            aria-label={`Learn more about ${p.title}`}
          >
            Learn more
          </Link>
          {p.appStore ? (
            <Go
              className="more"
              href={p.appStore}
              label={`${p.title} on the App Store`}
            >
              App Store
              <Chevron />
            </Go>
          ) : (
            <span className="more plain">{stateLabel(p)}</span>
          )}
        </div>
      </div>
      {!p.hero && (
        <div className={`tile-art n${live ? 1 : screens.length}`}>
          {live ? (
            <LivePhone p={p} />
          ) : (
            screens.map((i) => <Device key={i} shot={p.shots[i]} />)
          )}
        </div>
      )}
    </article>
  );
}
