import type { Metadata } from "next";
import { Catalog } from "@/components/catalog";

export const metadata: Metadata = {
  title: "All work",
  description:
    "Every game and app by AK Studio: nine on the App Store, HOLLOW II in testing and ASHVEIL in development.",
  alternates: { canonical: "/projects/" },
};
export default function ProjectsPage() {
  return (
    <div className="work">
      <h1>All the work.</h1>
      <Catalog />
    </div>
  );
}
