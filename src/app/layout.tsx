import "~/styles/globals.css";

import { type Metadata, type Viewport } from "next";
import localFont from "next/font/local";
import {
  SHORT_DESCRIPTION,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "~/site";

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

const OG_ALT =
  "Lootbox Simulator: the Aether Gate on its ring of odds, with its drop table and the nine boxes";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "loot box simulator",
    "lootbox",
    "loot box",
    "gacha simulator",
    "gacha",
    "case opening",
    "crate opening",
    "star drop",
    "drop rates",
    "odds",
    "RNG",
    "item collection",
    "browser game",
    "free game",
  ],
  authors: [{ name: "Kevin Liu", url: "https://www.kevinliu.studio" }],
  creator: "Kevin Liu",
  publisher: "Kevin Liu",
  category: "games",
  alternates: { canonical: "/" },
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SHORT_DESCRIPTION,
    locale: "en_US",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: OG_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SHORT_DESCRIPTION,
    creator: "@kevskgs",
    images: [{ url: "/og.jpg", alt: OG_ALT }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  appleWebApp: { capable: true, title: "Lootbox", statusBarStyle: "black-translucent" },
};

// The game's author: the same Person (by @id) as on www.kevinliu.studio, so
// search engines read one author across Kevin's sites.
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
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SHORT_DESCRIPTION,
      inLanguage: "en",
      author: KEVIN,
      creator: KEVIN,
    },
    {
      "@type": ["VideoGame", "WebApplication"],
      "@id": `${SITE_URL}/#game`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      image: `${SITE_URL}/og.jpg`,
      genre: ["Simulation", "Collection", "Gacha"],
      gamePlatform: "Web browser",
      applicationCategory: "GameApplication",
      operatingSystem: "Any",
      playMode: "SinglePlayer",
      numberOfPlayers: { "@type": "QuantitativeValue", value: 1 },
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      license: "https://opensource.org/licenses/MIT",
      sameAs: ["https://github.com/Kevin-Liu-01/Lootbox-Simulator"],
      isPartOf: { "@id": `${SITE_URL}/#website` },
      author: KEVIN,
      creator: KEVIN,
    },
  ],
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
