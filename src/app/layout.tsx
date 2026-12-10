import "~/styles/globals.css";

import { type Metadata, type Viewport } from "next";
import localFont from "next/font/local";

// Katagami (OFL 1.1, https://github.com/Kevin-Liu-01/Katagami), subset to Latin.
const round = localFont({
  src: "../fonts/KatagamiRound-latin.woff2",
  weight: "100 900",
  variable: "--font-round",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b0a18",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://lootboxsimulator.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Lootbox Simulator – Open Crates, Collect Rare Items & Test Your Luck",
    template: "%s | Lootbox Simulator",
  },
  description:
    "A free browser game of nine loot boxes. Each box shows its real drop table as a ring of odds, a summon spins that ring to pull one item, and your boxes and items save in the browser.",
  keywords: [
    "lootbox",
    "loot box",
    "gacha",
    "simulator",
    "game",
    "crate opening",
    "item collection",
    "collector",
    "free",
    "browser game",
    "loot crate",
    "gacha game",
    "RNG",
  ],
  authors: [{ name: "Kevin Liu", url: "https://www.kevinliu.studio" }],
  creator: "Kevin Liu",
  publisher: "Lootbox Simulator",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title:
      "Lootbox Simulator – Open Crates, Collect Rare Items & Test Your Luck",
    description:
      "Nine free loot boxes. Each box shows its real drop table as a ring of odds, and a summon spins that ring to pull one item.",
    siteName: "Lootbox Simulator",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Lootbox Simulator – Opening lootboxes and collecting rare items",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Lootbox Simulator – Open Crates, Collect Rare Items & Test Your Luck",
    description:
      "Nine free loot boxes. Each box shows its real drop table as a ring of odds, and a summon spins that ring to pull one item.",
    images: ["/og.jpg"],
    creator: "@kevskgs",
  },
  robots: {
    index: true,
    follow: true,
  },
  applicationName: "Lootbox Simulator",
  category: "games",
};

// The game's author: the same Person (by @id) as on www.kevinliu.studio, so search engines read one author across
// Kevin's sites.
const KEVIN = {
  "@type": "Person",
  "@id": "https://www.kevinliu.studio/#kevin",
  name: "Kevin Liu",
  url: "https://www.kevinliu.studio",
  sameAs: [
    "https://github.com/Kevin-Liu-01",
    "https://x.com/kevskgs",
    "https://www.linkedin.com/in/kevin-liu-princeton",
  ],
};
const JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Lootbox Simulator",
  url: siteUrl,
  author: KEVIN,
  creator: KEVIN,
}).replace(/</g, "\\u003c");

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${round.variable}`}>
      <body className="bg-ground font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON_LD }}
        />
        {children}
      </body>
    </html>
  );
}
