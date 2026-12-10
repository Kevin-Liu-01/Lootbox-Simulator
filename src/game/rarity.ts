import { RARITIES, type Rarity } from "./types";

export const rank = (r: Rarity) => RARITIES.indexOf(r);

export const RARITY_LABEL: Record<Rarity, string> = {
  common: "Common",
  rare: "Rare",
  "super rare": "Super Rare",
  epic: "Epic",
  mythical: "Mythical",
  legendary: "Legendary",
};

/** CSS custom property that holds the rarity's colour (see globals.css). */
export const rarityVar = (r: Rarity) => `var(--r-${rank(r)})`;
