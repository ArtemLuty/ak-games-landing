import type { Metadata } from "next";
import Link from "next/link";
import { Legal } from "@/components/legal";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "General privacy policy for AK Studio mobile apps and products.",
  alternates: { canonical: "/privacy/" },
};

const sections = [
  {
    title: "Introduction",
    body: "AK Studio publishes mobile apps and games under a general privacy approach focused on clarity and restraint. This page acts as the general privacy policy for AK Studio products. Some apps may have small differences depending on their features, but this page covers the standard approach used across the portfolio.",
  },
  {
    title: "Information We Collect",
    body: "AK Studio apps may collect limited information that is needed to run, improve, and support a product. Depending on the app, this can include basic device information, app usage data, crash logs, in-app preferences, and information required by third-party services or external APIs.",
  },
  {
    title: "How We Use Information",
    body: "Information may be used to keep apps working correctly, improve performance, understand product usage, diagnose crashes, deliver core features, and maintain a safe and reliable experience. AK Studio does not collect more data than is reasonably necessary for the app to function or improve.",
  },
  {
    title: "Third-Party Services",
    body: "Some AK Studio apps may use third-party services such as Firebase, analytics tools, advertising networks, payment providers, or external APIs. These services may process data according to their own privacy policies. The exact services used can vary by app.",
  },
  {
    title: "Firebase, Analytics, and Crash Reporting",
    body: "If an app uses Firebase or similar tools, they may collect diagnostic information such as crash logs, device type, app version, and aggregated usage events. This helps identify bugs, improve stability, and understand how features are used. Not every AK Studio app uses the same analytics or reporting setup.",
  },
  {
    title: "Children’s Privacy",
    body: "AK Studio does not knowingly collect personal information from children in a way that violates applicable law. If a specific app is intended for a younger audience, additional care should be taken to limit data collection and use only age-appropriate third-party services where needed.",
  },
  {
    title: "Data Security",
    body: "Reasonable technical and organizational steps are taken to protect information used by AK Studio products. No system can guarantee absolute security, but care is taken to use trusted services, keep dependencies current, and avoid unnecessary data handling.",
  },
  {
    title: "Changes to This Policy",
    body: "This privacy policy may be updated from time to time as products evolve, services change, or legal requirements shift. Updates will be posted on this page with the latest applicable version reflected in the live site.",
  },
  {
    title: "Contact",
    body: "Questions about privacy, data handling, or a specific AK Studio app can be directed through the contact page on this website. If a product has app-specific privacy notes, those should be read together with this general policy.",
  },
];

export default function PrivacyPage() {
  return (
    <Legal
      title="Privacy Policy"
      about="AK Studio"
      sections={sections}
      lead={
        <>
          <p>
            This is the general privacy policy for AK Studio mobile apps and
            games. Individual apps may differ slightly depending on their
            features, but this page describes the standard approach used across
            AK Studio products.
          </p>
          <p>
            Some games have their own policy:{" "}
            <Link href="/hollow2/privacy/">HOLLOW II: The Unlit Choir</Link>{" "}
            and <Link href="/hollow/privacy/">HOLLOW: The Last Echo</Link>.
          </p>
        </>
      }
    />
  );
}
