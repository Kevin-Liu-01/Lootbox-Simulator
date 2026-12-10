import { type BoxDef } from "./types";

/** Every box opens its own way. */
export type Opening =
  | "portal" // Aether Gate: three portals open around the ring, then collapse.
  | "forge" // Mega Crystal: the crystal heats in fire and shatters.
  | "glitch" // Quantum Cache: the cube glitches, then a beam deals the pull.
  | "hoard" // Treasure Horde: the chest rattles and bursts with coins.
  | "reel" // Chromatic Case: a reel of skins slows onto the best pull.
  | "abyss" // Abyss Chest: runes ignite and fall into a void.
  | "frost" // Christmas Case: frost runes, then the box cracks in snow.
  | "jungle" // Jungle Cache: runes and fireflies, then a burst of leaves.
  | "star"; // Star Drop: tap to climb rarity until it bursts.

const BY_ID: Record<string, Opening> = {
  "aether-gate": "portal",
  "mega-crystal": "forge",
  "quantum-cache": "glitch",
  "treasure-horde": "hoard",
  "chromatic-case": "reel",
  "abyss-chest": "abyss",
  "christmas-case": "frost",
  "jungle-cache": "jungle",
  "star-drop": "star",
};

export const openingOf = (box: BoxDef): Opening =>
  BY_ID[box.id] ??
  (box.kind === "summon"
    ? "portal"
    : box.kind === "starrdrop"
      ? "star"
      : box.kind === "skin"
        ? "reel"
        : box.kind === "runereveal"
          ? "abyss"
          : "hoard");

/** How long the ring or reel runs before it lands. */
export const SPIN_MS: Record<Opening, number> = {
  portal: 3400,
  forge: 3000,
  glitch: 2400,
  hoard: 2400,
  reel: 4600,
  abyss: 2900,
  frost: 2900,
  jungle: 2900,
  star: 0,
};

/** Rune boxes pull their items out of the rune ring. */
export const usesRunes = (o: Opening) =>
  o === "abyss" || o === "frost" || o === "jungle";
