import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Chevron, Go } from "@/components/ui";
import { contactDetails } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Write to Artem Kolesnikov at AK Studio about a mobile app, a game or a tool for your team.",
  alternates: { canonical: "/contact/" },
};
export default function ContactPage() {
  return (
    <section className="contact">
      <div>
        <h1>Tell me what you want to make.</h1>
        <p>
          A rough idea is enough to start. Say what it should do and who it is
          for, and we’ll work out the first step together.
        </p>
        <a className="mail" href={`mailto:${contactDetails.email}`}>
          {contactDetails.email}
        </a>
        <div className="acts">
          <Go className="more" href={contactDetails.linkedin}>
            LinkedIn
            <Chevron />
          </Go>
          <Go className="more" href={contactDetails.github}>
            GitHub
            <Chevron />
          </Go>
        </div>
      </div>
      <ContactForm />
    </section>
  );
}
