import type { Metadata } from "next";
import { Legal } from "@/components/legal";

export const metadata: Metadata = {
  alternates: { canonical: "/hollow/privacy/" },
  title: "HOLLOW: The Last Echo, privacy policy",
  description: "Privacy policy for the game HOLLOW: The Last Echo.",
};

const sections = [
  {
    title: "No data collected",
    body: "HOLLOW: The Last Echo does not collect, store, share or sell any personal data. The game has no accounts, no advertising, no analytics, no tracking and makes no network connections during play.",
  },
  {
    title: "What stays on your device",
    body: "Your progress, settings, achievements and an optional playtest journal are saved only on your device. You can delete them at any time with “Start a new journey” and “Clear journal” in Settings, or by deleting the app. A playtest report is only shared if you export it and send it yourself.",
  },
  {
    title: "Children",
    body: "The game does not knowingly collect any information from anyone, including children.",
  },
  {
    title: "Українською",
    lang: "uk",
    body: "HOLLOW: The Last Echo не збирає, не зберігає, не передає і не продає жодних персональних даних. У грі немає акаунтів, реклами, аналітики, і під час гри вона не підключається до мережі. Поступ, налаштування та необов'язковий журнал тестування зберігаються лише на твоєму пристрої.",
  },
];

export default function HollowPrivacyPage() {
  return (
    <Legal
      title="Privacy Policy"
      about="HOLLOW: The Last Echo"
      lead={<p>Effective October 10, 2026.</p>}
      sections={sections}
      contact
    />
  );
}
