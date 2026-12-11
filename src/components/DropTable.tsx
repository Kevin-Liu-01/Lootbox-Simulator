"use client";

import { memo, useMemo } from "react";
import { formatOdds, oddsOf } from "~/game/draw";
import { RARITY_LABEL, rank } from "~/game/rarity";
import { RARITIES, type BoxDef, type DropDef } from "~/game/types";
import { itemThumb } from "./art";

/** The box's drop table, rarest first, grouped by rarity. */
function DropTable({
  box,
  pointed,
  onPoint,
  onOpen,
}: {
  box: BoxDef;
  pointed: string | null;
  onPoint: (id: string | null) => void;
  onOpen: (drop: DropDef) => void;
}) {
  const groups = useMemo(
    () =>
      [...RARITIES]
        .reverse()
        .map((r) => {
          const drops = box.drops
            .filter((d) => d.rarity === r)
            .sort((a, b) => a.weight - b.weight);
          return {
            r,
            drops,
            odds: drops.reduce((a, d) => a + oddsOf(box, d), 0),
          };
        })
        .filter((g) => g.drops.length > 0),
    [box],
  );

  return (
    <div className="flex flex-col gap-4" onPointerLeave={() => onPoint(null)}>
      {groups.map((g) => (
        <section key={g.r} aria-label={RARITY_LABEL[g.r]}>
          <h3
            className="flex items-baseline justify-between px-2 pb-1 text-sm font-bold"
            style={{ color: `var(--r-${rank(g.r)})` }}
          >
            {RARITY_LABEL[g.r]}
            <span className="tabular text-[13px] font-medium">
              {formatOdds(g.odds)}
            </span>
          </h3>
          <ul>
            {g.drops.map((d) => (
              <li key={d.id}>
                <button
                  type="button"
                  onPointerEnter={(e) =>
                    e.pointerType === "mouse" && onPoint(d.id)
                  }
                  onFocus={() => onPoint(d.id)}
                  onClick={() => onOpen(d)}
                  className="flex w-full items-center gap-3 rounded-s px-2 py-1.5 text-left transition-colors duration-150 ease-out hover:bg-white/[0.07]"
                  style={
                    pointed === d.id
                      ? { background: "oklch(1 0 0 / 0.1)" }
                      : undefined
                  }
                >
                  <img
                    src={itemThumb(d.id)}
                    alt=""
                    width={36}
                    height={36}
                    loading="lazy"
                    className="h-9 w-9 shrink-0 rounded-[8px] object-contain"
                  />
                  <span className="min-w-0 flex-1 truncate text-[15px] font-semibold">
                    {d.name}
                  </span>
                  <span className="tabular text-[13px] text-ink-2">
                    {formatOdds(oddsOf(box, d))}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export default memo(DropTable);
