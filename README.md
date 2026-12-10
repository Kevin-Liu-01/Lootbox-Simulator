# Lootbox Simulator

A free browser game of nine loot boxes. Each box draws its real drop table as a ring of odds, and each box opens its own way.

Play it at [lootboxsimulator.vercel.app](https://lootboxsimulator.vercel.app). It needs no account, and your boxes and items save in the browser.

![The Aether Gate on its ring of odds, with its drop table and the nine boxes](docs/hero.jpg)

## How it plays

- Pick a box from the rail and press Open. The Open button always holds at least one box, so there is always something to open.
- The ring around the box is its drop table. Each segment is one item, sized by its chance and coloured by its rarity. The outer band groups the items by rarity, and the table beside the ring lists every chance.
- An opening spins the ring and stops the needle on your best pull. The pulled cards land face down in their rarity's colour, then turn over from the most common to the rarest.
- Add stocks up to 20 boxes at a time, and the dice adds one random box. A discard can be undone for a few seconds.
- The Collection lists all 189 items. Items you have found show in colour with how many you hold, and the rest show as silhouettes. Filter it by rarity.

## The boxes

Every box opens its own way.

| Box | From | Items | Pulls | How it opens |
| --- | --- | --- | --- | --- |
| Aether Gate | Gacha Adventures | 16 | 1 | Three portals open around the ring with lightning and speed lines, then collapse into a flare. |
| Mega Crystal | Transformers | 28 | 1 | The crystal heats from below as embers rise, then shatters into shards. |
| Star Drop | Galaxy Adventures | 13 | 1 | Each tap climbs one rarity and turns the star and the screen that colour. The tap after its last upgrade bursts it open. |
| Quantum Cache | Chrono Nexus | 17 | 2 to 6 | The cube glitches into red and blue copies under scanlines, collapses like an old screen and fires a beam. |
| Treasure Horde | Adventure Saga | 19 | 2 to 6 | The chest rattles under turning gold rays and bursts with coins. |
| Chromatic Case | Battle Royale Legends | 31 | 2 to 6 | The case shakes, then a reel of skins drawn from the case's own odds slows onto your best pull. |
| Abyss Chest | Shadow Depths | 30 | 2 to 6 | A purple vortex turns and lightning strikes. The runes light up, and one rune falls into the chest for each item. |
| Christmas Case | Arctic Wars | 18 | 2 to 6 | Snow falls while the runes light up, then the case cracks into ice and snow. |
| Jungle Cache | Emerald Wilds | 17 | 2 to 6 | Fireflies drift while the runes light up, then the cache bursts into leaves. |

![Eight openings: Aether Gate, Mega Crystal, Quantum Cache, Chromatic Case, Christmas Case, Jungle Cache, Abyss Chest and Star Drop](docs/openings.jpg)

## Odds

Each item has a weight. Its chance is its weight divided by the total weight of its box, and every pull is drawn on its own with those chances. The ring, the drop table, the cards and the Collection all show the same numbers.

The ring's sixteen runes are its charge. They glow in a slow wave at rest, light one by one as a spin runs, and are all lit when the needle lands. In the three rune boxes they also carry the pull into the chest.

The rarer the best pull, the bigger the landing. Every landing holds for a moment before the flash, Epic and above shake the screen, and Mythical and Legendary add sparks to the reveal.

![A Treasure Horde reveal led by a Mythical crown](docs/reveal.jpg)

## Develop

```bash
pnpm install
pnpm dev
```

`pnpm check` runs lint and the type check, and `pnpm build` makes the static production build.

| Path | What it holds |
| --- | --- |
| `src/game/catalog.ts` | The nine boxes and their 189 drops. |
| `src/game/draw.ts` | Odds and the draw rules. |
| `src/game/openings.ts` | Which opening each box uses and how long it spins. |
| `src/game/store.ts` | The save in localStorage. |
| `src/game/sound.ts` | Every sound, synthesized with Web Audio. |
| `src/components/OddsRing.tsx` | The ring of odds and its runes. |
| `src/components/Ceremony.tsx` | The full-screen opening, impact and reveal. |
| `src/components/Reel.tsx` | The Chromatic Case reel. |
| `src/components/fx.tsx` | Ambient light and particle bursts. |
| `src/site.ts` | The site's URL, title and descriptions for metadata. |
| `public/art` | Box, item, world, rune and effect art, pre-sized as WebP. |

The page is one static route. Every animation moves only transform and opacity, so an opening holds 60 frames a second on a phone. The sounds are synthesized, so the game ships no audio files.

## Credits

Made by [Kevin Liu](https://www.kevinliu.studio). The code is MIT licensed; see `LICENSE`.

- Type is [Katagami Round](https://github.com/Kevin-Liu-01/Katagami), under the SIL Open Font License 1.1 (`src/fonts/OFL.txt`).
- Icons are from [Lucide](https://lucide.dev), under the ISC License.
