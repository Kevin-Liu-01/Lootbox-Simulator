# Lootbox Simulator

A free browser game of nine loot boxes. Each box draws its real drop table as a ring of odds: one segment per item, sized by its chance and coloured by its rarity. Opening a box spins that ring, and the needle stops on what you pulled.

Play it at [lootboxsimulator.vercel.app](https://lootboxsimulator.vercel.app).

## How it plays

- Nine boxes hold 13 to 31 items each, ranked in six rarities from Common to Legendary. The ring and the table beside it show every item's odds.
- A summon (Aether Gate, Mega Crystal) pulls one item, and so does the Star Drop. Every other box pulls two to six items.
- Every box opens its own way. Aether Gate opens three portals around the ring. Mega Crystal heats and shatters. Quantum Cache glitches and fires a beam. Treasure Horde bursts with coins. Chromatic Case runs a reel of skins that slows onto your pull. Abyss Chest, Christmas Case and Jungle Cache light their sixteen runes, and one rune falls into the chest for each item. The Star Drop climbs one rarity per tap until it bursts.
- The Open button always holds at least one box, so there is always something to open.
- Your boxes and items save in the browser. The Collection shows every item in the game, with the ones you have found in colour.

## Develop

```bash
pnpm install
pnpm dev
```

`pnpm check` runs lint and the type check, and `pnpm build` makes the static production build.

The drop tables live in `src/game/catalog.ts`, and the draw rules in `src/game/draw.ts`. The odds ring is `src/components/OddsRing.tsx`, each box's opening is set in `src/game/openings.ts` and played by `src/components/Ceremony.tsx`, and the light and particle layers are in `src/components/fx.tsx`. Art ships pre-sized as WebP under `public/art`.

## Credits

Made by [Kevin Liu](https://www.kevinliu.studio). The code is MIT licensed; see `LICENSE`.

- Type is [Katagami Round](https://github.com/Kevin-Liu-01/Katagami), under the SIL Open Font License 1.1 (`src/fonts/OFL.txt`).
- Icons are from [Lucide](https://lucide.dev), under the ISC License.
