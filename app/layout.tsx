import type { Metadata, Viewport } from "next";
import { Geologica } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { asset, siteUrl } from "@/data/site";

const face = Geologica({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  adjustFontFallback: false,
  variable: "--face",
});
const title = "AK Studio: games and apps by Artem Kolesnikov";
const description =
  "The independent studio behind HOLLOW, Freely, AFTERSELF, Shadow Cat, Kliniq and more. Nine titles on the App Store.";

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: { default: title, template: "%s | AK Studio" },
  description,
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    title,
    description,
    siteName: "AK Studio",
    type: "website",
    url: siteUrl,
    images: [
      {
        url: `${siteUrl}/media/share.jpg`,
        width: 1200,
        height: 630,
        alt: "AK Studio, with a scene from HOLLOW II",
      },
    ],
  },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: asset("/favicon.svg") },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={face.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
