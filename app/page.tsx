import Link from "next/link";
import { Lantern } from "@/components/lantern";
import { Tile } from "@/components/tile";
import { Chevron, Go, Icon, toneVars } from "@/components/ui";
import { Worlds } from "@/components/worlds";
import { bySlug, contactDetails, live } from "@/data/site";

const smaller = ["snake-reflex", "pupwhistle", "tap-dodge", "aether-lexicon"];
const services = [
  {
    title: "Mobile apps",
    text: "iPhone and Android, from the first sketch to the store page. Flutter, Swift, Firebase.",
  },
  {
    title: "Games",
    text: "2D and 3D, with controls that feel right on a phone. Unity, Godot, TypeScript.",
  },
  {
    title: "Tools for teams",
    text: "Working software for a real process, like the one clinics run on Kliniq.",
  },
];

export default function Home() {
  return (
    <>
      <Lantern>
        <h1>Games and apps with a world of their own.</h1>
        <p>
          AK Studio is the independent studio of Artem Kolesnikov. You are
          standing in the next one, HOLLOW II. Move the light around.
        </p>
        <div className="acts">
          <Link className="btn" href="/projects/hollow-2/">
            Meet HOLLOW II
          </Link>
          <a className="more" href="#work">
            See all the work
            <Chevron />
          </a>
        </div>
      </Lantern>

      <Worlds />

      <section className="shelf" id="work">
        <h2>Nine on the App Store.</h2>
        <ul>
          {live.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}/`}>
                <Icon p={p} size={120} />
                {p.short ?? p.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="tiles" aria-label="Projects">
        <Tile p={bySlug("freely")} size="full" screens={[1, 0, 2]} />
        <Tile p={bySlug("afterself")} size="half" live />
        <Tile p={bySlug("shadow-cat")} size="half" live />
        <Tile p={bySlug("hollow")} size="full" />
        <Tile p={bySlug("kliniq")} size="full" screens={[0, 1]} />
        <Tile p={bySlug("ashveil")} size="full" />
        {smaller.map((slug) => {
          const p = bySlug(slug);
          return (
            <Link
              key={slug}
              className="mini"
              href={`/projects/${slug}/`}
              style={toneVars(p)}
            >
              <Icon p={p} size={112} />
              <h3>{p.short ?? p.title}</h3>
              <p>{p.tagline}</p>
            </Link>
          );
        })}
      </section>

      <section className="studio" id="studio">
        <div className="studio-lead">
          <h2>One person, start to finish.</h2>
          <p>
            I’m Artem. I design, build and release what you see here, from a
            forest that answers to light to the schedule a clinic opens every
            morning. When you write to the studio, you write to me.
          </p>
          <div className="acts">
            <Link className="btn" href="/contact/">
              Start a project
            </Link>
            <Go className="more" href={contactDetails.linkedin}>
              LinkedIn
              <Chevron />
            </Go>
          </div>
        </div>
        <ul className="services">
          {services.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
