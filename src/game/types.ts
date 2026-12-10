export const RARITIES = [
  "common",
  "rare",
  "super rare",
  "epic",
  "mythical",
  "legendary",
] as const;

export type Rarity = (typeof RARITIES)[number];

export type BoxKind = "crate" | "skin" | "summon" | "runereveal" | "starrdrop";

export type DropDef = {
  id: string;
  name: string;
  rarity: Rarity;
  /** Relative weight inside its box. */
  weight: number;
  description: string;
};

export type BoxDef = {
  id: string;
  name: string;
  game: string;
  kind: BoxKind;
  /** OKLCH hue of the box's accent. */
  hue: number;
  drops: readonly DropDef[];
};

/** One box the player owns. */
export type OwnedBox = { id: string; name: string };

/** One item the player pulled. */
export type OwnedItem = { id: string; name: string };
