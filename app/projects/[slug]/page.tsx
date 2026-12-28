import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Player } from "@/components/player";
import { Chevron, Device, Go, Icon, stateLabel, toneVars } from "@/components/ui";
import { asset, projects, siteUrl } from "@/data/site";

/** Addresses from the previous site that may be linked elsewhere. */
const moved: Record<string, string> = {
  clinicflow: "kliniq",
  "freedom-player": "freely",
};

export function generateStaticParams() {
  return [...projects.map((p) => p.slug), ...Object.keys(moved)].map(
    (slug) => ({ slug }),
  );
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const slug = moved[params.slug] ?? params.slug;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const image = `${siteUrl}${p.hero?.src ?? p.icon}`;
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/projects/${slug}/` },
    openGraph: {
      title: p.title,
      description: p.description,
      url: `/projects/${slug}/`,
      images: [image],
    },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  if (moved[params.slug]) redirect(`/projects/${moved[params.slug]}/`);
  const at = projects.findIndex((p) => p.slug === params.slug);
  if (at < 0) notFound();
  const p = projects[at];
  const others = [1, 2, 3, 4, 5]
    .map((n) => projects[(at + n) % projects.length])
    .filter((o) => o.icon)
    .slice(0, 4);
  const front = p.shots.slice(0, 3);

  return (
    <article style={toneVars(p)} className={`page p-${p.slug}`}>
      <header className={`top${p.hero ? " pictured" : ""}`} data-dark>
        {p.hero && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="tile-bg"
            src={asset(p.hero.src)}
            alt={p.hero.alt}
            fetchPriority="high"
            style={{ objectPosition: p.hero.position }}
          />
        )}
        <div className="top-copy">
          <Icon p={p} size={88} />
          <h1>{p.title}</h1>
          <p>{p.tagline}</p>
          <div className="acts">
            {p.appStore ? (
              <Go className="btn" href={p.appStore}>
                Get it on the App Store
              </Go>
            ) : (
              <span className="state">{stateLabel(p)}</span>
            )}
            {p.site && (
              <Go className="more" href={p.site.href}>
                {p.site.label}
                <Chevron />
              </Go>
            )}
            {p.video && (
              <a className="more" href="#gameplay">
                Watch gameplay
                <Chevron />
              </a>
            )}
          </div>
        </div>
        {!p.hero && (
          <div className={`top-art c${front.length} of-${front[0].kind}`}>
            {front.map((s) => (
              <Device key={s.src} shot={s} eager />
            ))}
          </div>
        )}
      </header>

      <section className="about">
        <div className="about-text">
          {p.overview.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <dl>
          {p.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {(p.hero || p.shots.length > 3) && (
        <section className="reel" aria-label={`${p.title} screenshots`}>
          <div className={`reel-track of-${p.shots[0].kind}`} tabIndex={0}>
            {p.shots.map((s) => (
              <Device key={s.src} shot={s} />
            ))}
          </div>
        </section>
      )}

      <section className="points" aria-label="Highlights">
        {p.features.map((f) => (
          <div key={f.title}>
            <h2>{f.title}</h2>
            <p>{f.text}</p>
          </div>
        ))}
      </section>

      {p.video && (
        <section className="motion" id="gameplay" data-dark>
          <Player project={p} />
        </section>
      )}

      {(p.support || p.privacy) && (
        <p className="help">
          {p.support && (
            <Go className="more" href={p.support}>
              Support
              <Chevron />
            </Go>
          )}
          {p.privacy && (
            <Go className="more" href={p.privacy}>
              Privacy policy
              <Chevron />
            </Go>
          )}
        </p>
      )}

      <nav className="shelf small" aria-label="More from the studio">
        <h2>More from the studio</h2>
        <ul>
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/projects/${o.slug}/`}>
                <Icon p={o} size={120} />
                {o.short ?? o.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
