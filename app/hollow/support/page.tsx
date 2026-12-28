import type { Metadata } from "next";
import { Legal } from "@/components/legal";
import { contactDetails } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/hollow/support/" },
  title: "HOLLOW: The Last Echo, support",
  description: "Help and contact for the game HOLLOW: The Last Echo.",
};

const answers = [
  {
    title: "Controls",
    body: "On iPhone and iPad use the on-screen arrows to move, the large button to jump, the echo button to leave an echo and the hand to turn levers or lift crates. Xbox, PlayStation and MFi controllers are supported: A jumps, X leaves an echo, Y uses levers and crates, Menu pauses.",
  },
  {
    title: "Stuck on a puzzle?",
    body: "Every chapter's exit opens once all fireflies are found. Pause and choose “Return to checkpoint” to reset a room without losing collected fireflies. Assist mode in Settings makes the echo last twelve seconds and slows blades and hedgehogs.",
  },
  {
    title: "Progress",
    body: "Progress is saved automatically on your device after each chapter. “Start a new journey” in Settings clears it.",
  },
];

export default function HollowSupportPage() {
  return (
    <Legal
      title="Support"
      about="HOLLOW: The Last Echo"
      lead={
        <p>
          Questions, bugs or ideas? Write to{" "}
          <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>.
          Please include your device model and the chapter number.
        </p>
      }
      sections={answers}
    />
  );
}
