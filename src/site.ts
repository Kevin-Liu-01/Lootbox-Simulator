/** Where the game lives, for metadata, the sitemap and structured data. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://lootboxsimulator.vercel.app"
).replace(/\/$/, "");

export const SITE_NAME = "Lootbox Simulator";
export const SITE_TITLE = "Lootbox Simulator: nine loot boxes with real odds";
export const SITE_DESCRIPTION =
  "A free browser game of nine loot boxes. Each box draws its real drop table as a ring of odds and opens its own way, from portals and a skin reel to rune chests and a star you tap up through the rarities. Your boxes and items save in the browser.";
export const SHORT_DESCRIPTION =
  "Nine free loot boxes with their real odds drawn as a ring. Every box opens its own way.";
