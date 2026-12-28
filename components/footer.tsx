import { contactDetails, projects } from "@/data/site";
import { Go } from "./ui";

const columns = [
  {
    title: "Games",
    links: projects
      .filter((p) => p.kind === "Game")
      .map((p) => [p.short ?? p.title, `/projects/${p.slug}/`]),
  },
  {
    title: "Apps",
    links: [
      ...projects
        .filter((p) => p.kind === "App")
        .map((p) => [p.short ?? p.title, `/projects/${p.slug}/`]),
      ["All on the App Store", contactDetails.appStoreDeveloper],
    ],
  },
  {
    title: "Help",
    links: [
      ["HOLLOW II support", "/hollow2/support/"],
      ["HOLLOW support", "/hollow/support/"],
      ["Privacy policy", "/privacy/"],
    ],
  },
  {
    title: "Studio",
    links: [
      ["Contact", "/contact/"],
      ["LinkedIn", contactDetails.linkedin],
      ["GitHub", contactDetails.github],
    ],
  },
];

export function Footer() {
  return (
    <footer className="foot">
      <div className="foot-cols">
        {columns.map((c) => (
          <div key={c.title}>
            <h2>{c.title}</h2>
            <ul>
              {c.links.map(([name, href]) => (
                <li key={name}>
                  <Go href={href}>{name}</Go>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p>
        © 2026 AK Studio. App Store, iPhone, iPad and Mac are trademarks of
        Apple Inc.
      </p>
    </footer>
  );
}
