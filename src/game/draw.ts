import { BOXES } from "./catalog";
import { rank } from "./rarity";
import { type BoxDef, type DropDef } from "./types";

export const BOX_BY_ID = new Map(BOXES.map((b) => [b.id, b]));
export const BOX_BY_NAME = new Map(BOXES.map((b) => [b.name, b]));
export const DROP_BY_NAME = new Map(
  BOXES.flatMap((b) =>
    b.drops.map((d) => [d.name, { drop: d, box: b }] as const),
  ),
);

const totals = new Map(
  BOXES.map((b) => [b.id, b.drops.reduce((a, d) => a + d.weight, 0)]),
);
export const totalWeight = (box: BoxDef) => totals.get(box.id) ?? 1;

/** A drop's chance as a fraction of 1. */
export const oddsOf = (box: BoxDef, drop: DropDef) =>
  drop.weight / totalWeight(box);

export function formatOdds(p: number) {
  const pct = p * 100;
  if (pct >= 10) return `${Math.round(pct * 10) / 10}%`;
  if (pct >= 1) return `${Math.round(pct * 100) / 100}%`;
  return `${Math.round(pct * 1000) / 1000}%`;
}

/** Drops ordered as the odds ring draws them: commonest first, rarest last. */
const ringOrder = new Map(
  BOXES.map((b) => [
    b.id,
    [...b.drops].sort(
      (x, y) => rank(x.rarity) - rank(y.rarity) || y.weight - x.weight,
    ),
  ]),
);
export const ringDrops = (box: BoxDef) => ringOrder.get(box.id) ?? [];

/** Pick one drop by weight. */
export function drawOne(box: BoxDef, rand = Math.random): DropDef {
  const roll = rand() * totalWeight(box);
  let acc = 0;
  for (const d of box.drops) {
    acc += d.weight;
    if (roll <= acc) return d;
  }
  return box.drops[box.drops.length - 1]!;
}

/** Summons and star drops pull one item; every other box pulls two to six. */
export const pullCount = (box: BoxDef, rand = Math.random) =>
  box.kind === "summon" || box.kind === "starrdrop"
    ? 1
    : Math.floor(rand() * 5) + 2;

export const draw = (box: BoxDef, rand = Math.random) =>
  Array.from({ length: pullCount(box, rand) }, () => drawOne(box, rand));
