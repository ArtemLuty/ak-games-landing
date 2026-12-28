import { contactDetails } from "@/data/site";

/** Plain reading page for support and privacy texts. */
export function Legal({
  about,
  title,
  lead,
  sections,
  contact,
}: {
  about: string;
  title: string;
  lead: React.ReactNode;
  sections: { title: string; body: React.ReactNode; lang?: string }[];
  contact?: boolean;
}) {
  return (
    <div className="legal">
      <h1>{title}</h1>
      <p className="legal-about">{about}</p>
      <div className="legal-lead">{lead}</div>
      {sections.map((s) => (
        <section key={s.title} lang={s.lang}>
          <h2>{s.title}</h2>
          {typeof s.body === "string" ? <p>{s.body}</p> : s.body}
        </section>
      ))}
      {contact && (
        <section>
          <h2>Contact</h2>
          <p>
            <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
          </p>
        </section>
      )}
    </div>
  );
}
