import type { Metadata } from "next";
import { Legal } from "@/components/legal";
import { contactDetails } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/hollow2/support/" },
  title: "HOLLOW II: The Unlit Choir, support",
  description: "Help and contact for the game HOLLOW II: The Unlit Choir.",
};

const answers = [
  {
    title: "Controls on iPhone and iPad",
    body: "Slide your left thumb to walk. The buttons on the right jump, raise the lantern, use or hang it, and record an echo. Pause is in the top corner.",
  },
  {
    title: "Controls on Mac",
    body: "A and D walk, Space jumps, Shift raises the lantern, F hangs or takes it, E records an echo, R returns to the checkpoint, H shows a hint and Esc pauses.",
  },
  {
    title: "Game controllers",
    body: "Xbox and PlayStation controllers work on every device. Move with the stick, jump with A, raise the lantern with RT, hang it with X, record an echo with Y and pause with Start. On a PlayStation controller the buttons sit in the same places.",
  },
  {
    title: "Stuck on a puzzle?",
    body: "Hints stay hidden until you ask. If you cannot go on, return to the checkpoint and try the room again.",
  },
  {
    title: "Full Journey and restoring it",
    body: "The first 8 levels are free. Full Journey is one purchase that opens the rest on your iPhone, iPad and Mac. After a new install or on another device, open the purchase page in the game’s menu and choose Restore purchase, signed in with the same Apple Account. Refunds are handled by Apple at reportaproblem.apple.com.",
  },
  {
    title: "The game feels slow or warm",
    body: "Open Settings and pick a faster picture setting. There are four, from fastest to most detailed.",
  },
  {
    title: "Українською",
    lang: "uk",
    body: "Перші 8 рівнів безкоштовні, решту відкриває одна покупка. Щоб повернути її на іншому пристрої, відкрий сторінку покупки в меню гри й обери «Відновити покупку». Якщо щось не працює, напиши нам українською.",
  },
];

export default function HollowTwoSupportPage() {
  return (
    <Legal
      title="Support"
      about="HOLLOW II: The Unlit Choir"
      lead={
        <p>
          Questions, bugs or ideas? Write to{" "}
          <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>.
          Please include your device model and the level number.
        </p>
      }
      sections={answers}
    />
  );
}
