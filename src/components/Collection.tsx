"use client";

import { memo, useMemo, useState } from "react";
import { BOXES } from "~/game/catalog";
import { RARITY_LABEL, rank } from "~/game/rarity";
import { RARITIES, type BoxDef, type DropDef, type Rarity } from "~/game/types";
import { itemThumb } from "./art";

const TOTAL = BOXES.reduce((a, b) => a + b.drops.length, 0);

/** Every drop in the game, found ones in colour with how many are held. */
function Collection({
  held,
  onOpen,
}: {
  held: ReadonlyMap<string, number>;
  onOpen: (drop: DropDef, box: BoxDef) => void;
}) {
  const [filter, setFilter] = useState<Rarity | "all">("all");

  const perRarity = useMemo(() => {
    const m = new Map<Rarity, number>();
    for (const b of BOXES)
      for (const d of b.drops)
        m.set(d.rarity, (m.get(d.rarity) ?? 0) + (held.get(d.name) ?? 0));
    return m;
  }, [held]);
  const pulls = [...held.values()].reduce((a, n) => a + n, 0);
  const found = BOXES.reduce(
    (a, b) => a + b.drops.filter((d) => held.has(d.name)).length,
    0,
  );

  const chips: { key: Rarity | "all"; label: string; n: number }[] = [
    { key: "all", label: "All", n: pulls },
    ...RARITIES.map((r) => ({
      key: r,
      label: RARITY_LABEL[r],
      n: perRarity.get(r) ?? 0,
    })),
  ];

  return (
    <div className="relative z-10 px-4 pb-24 pt-20 sm:px-8 lg:px-12">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h1 className="text-4xl font-extrabold leading-none sm:text-5xl">
          Collection
          <span className="tabular ml-3 align-middle text-lg font-medium text-ink-3">
            {found}/{TOTAL}
          </span>
        </h1>
        <div
          role="tablist"
          aria-label="Rarity"
          className="-mx-1 flex gap-1.5 overflow-x-auto px-1 py-1"
        >
          {chips.map((c) => {
            const on = filter === c.key;
            const color =
              c.key === "all" ? "var(--ink)" : `var(--r-${rank(c.key)})`;
            return (
              <button
                key={c.key}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(c.key)}
                className="flex h-9 shrink-0 items-center gap-2 rounded-[12px] px-3 text-sm font-bold transition-[background,box-shadow,color] duration-150 ease-out"
                style={{
                  color: on ? color : "var(--ink-2)",
                  background: on ? "oklch(1 0 0 / 0.1)" : "oklch(1 0 0 / 0.04)",
                  boxShadow: on
                    ? `inset 0 0 0 1.5px ${color}`
                    : "inset 0 0 0 1px var(--line)",
                }}
              >
                {c.label}
                <span className="tabular text-xs font-medium opacity-80">
                  {c.n}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {BOXES.map((box) => {
        const drops = box.drops
          .filter((d) => filter === "all" || d.rarity === filter)
          .sort(
            (a, b) => rank(b.rarity) - rank(a.rarity) || a.weight - b.weight,
          );
        if (drops.length === 0) return null;
        const got = box.drops.filter((d) => held.has(d.name)).length;
        return (
          <section key={box.id} className="mt-10" aria-label={box.name}>
            <h2 className="flex items-baseline gap-3 text-xl font-extrabold">
              {box.name}
              <span className="tabular text-sm font-medium text-ink-3">
                {got}/{box.drops.length}
              </span>
            </h2>
            <ul className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-2 sm:grid-cols-[repeat(auto-fill,minmax(112px,1fr))] sm:gap-3">
              {drops.map((d) => {
                const n = held.get(d.name) ?? 0;
                const tier = rank(d.rarity);
                return (
                  <li key={d.id}>
                    <button
                      type="button"
                      disabled={n === 0}
                      onClick={() => onOpen(d, box)}
                      aria-label={
                        n
                          ? `${d.name}, ${n} held`
                          : `${RARITY_LABEL[d.rarity]} not found`
                      }
                      title={n ? d.name : undefined}
                      data-tier={tier}
                      className="card relative grid aspect-square w-full place-items-center p-2 transition-transform duration-200 ease-out enabled:hover:-translate-y-1 enabled:active:scale-[0.97] disabled:cursor-default"
                      style={
                        n
                          ? { "--c": `var(--r-${tier})` }
                          : {
                              "--c": "oklch(1 0 0 / 0.08)",
                              background: "oklch(1 0 0 / 0.03)",
                              boxShadow: "inset 0 0 0 1px var(--line)",
                            }
                      }
                    >
                      <img
                        src={itemThumb(d.id)}
                        alt=""
                        loading="lazy"
                        width={88}
                        height={88}
                        className="h-[78%] w-[78%] rounded-[10px] object-contain"
                        style={
                          n
                            ? undefined
                            : { filter: "brightness(0)", opacity: 0.4 }
                        }
                      />
                      {n > 1 && (
                        <span className="tabular absolute bottom-1.5 right-2 text-xs font-semibold text-ink">
                          ×{n}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export default memo(Collection);
