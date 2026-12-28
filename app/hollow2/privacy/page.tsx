import type { Metadata } from "next";
import { Legal } from "@/components/legal";

export const metadata: Metadata = {
  alternates: { canonical: "/hollow2/privacy/" },
  title: "HOLLOW II: The Unlit Choir, privacy policy",
  description: "Privacy policy for the game HOLLOW II: The Unlit Choir.",
};

const sections = [
  {
    title: "No data collected",
    body: "HOLLOW II: The Unlit Choir does not collect, store, share or sell any personal data. The game has no accounts, no advertising, no analytics and no tracking.",
  },
  {
    title: "What stays on your device",
    body: "Your progress and settings are saved only on your device. You can clear them with Reset Progress in the menu, or by deleting the app.",
  },
  {
    title: "Purchases",
    body: "The optional Full Journey purchase is handled by Apple through your Apple Account. The game asks Apple whether the purchase exists and what it costs. We never see your name, payment details or Apple Account. Apple’s own privacy policy covers how it processes purchases.",
  },
  {
    title: "Testing with TestFlight",
    body: "If you test an early version through TestFlight, Apple may send us crash reports and any feedback you choose to submit. They are used only to fix the game.",
  },
  {
    title: "Children",
    body: "The game does not knowingly collect any information from anyone, including children.",
  },
  {
    title: "Українською",
    lang: "uk",
    body: "HOLLOW II: The Unlit Choir не збирає, не зберігає, не передає і не продає жодних персональних даних. У грі немає акаунтів, реклами, аналітики чи стеження. Поступ і налаштування зберігаються лише на твоєму пристрої. Покупку проводить Apple: гра лише запитує, чи її зроблено і скільки вона коштує. Під час тестування через TestFlight Apple може надсилати нам звіти про збої та відгуки, які ти сам вирішиш надіслати.",
  },
];

export default function HollowTwoPrivacyPage() {
  return (
    <Legal
      title="Privacy Policy"
      about="HOLLOW II: The Unlit Choir"
      lead={<p>Effective December 27, 2026.</p>}
      sections={sections}
      contact
    />
  );
}
