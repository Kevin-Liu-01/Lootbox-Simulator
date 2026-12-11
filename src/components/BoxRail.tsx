"use client";

import { DicesIcon } from "lucide-react";
import { memo } from "react";
import { BOXES } from "~/game/catalog";
import { boxArt } from "./art";

/** The nine boxes, each with how many the player holds, plus a random pick. */
function BoxRail({
  selected,
  counts,
  onSelect,
  onRandom,
}: {
  selected: string;
  counts: ReadonlyMap<string, number>;
  onSelect: (id: string) => void;
  onRandom: () => void;
}) {
  return (
    <nav
      aria-label="Boxes"
      className="flex gap-2 overflow-x-auto px-3 py-2 [scroll-snap-type:x_proximity] lg:justify-center"
    >
      {BOXES.map((b) => {
        const on = b.id === selected;
        const n = counts.get(b.name) ?? 0;
        return (
          <button
            key={b.id}
            type="button"
            onClick={() => onSelect(b.id)}
            aria-label={`${b.name}, ${n} held`}
            aria-pressed={on}
            title={b.name}
            className="relative grid h-[68px] w-[68px] shrink-0 place-items-center rounded-[18px] transition-[transform,background,box-shadow] duration-200 ease-out [scroll-snap-align:center] hover:-translate-y-0.5 active:scale-95"
            style={{
              "--hue": b.hue,
              background: on
                ? "oklch(0.32 0.09 var(--hue))"
                : "oklch(0.2 0.03 285)",
              boxShadow: on
                ? "inset 0 0 0 2px oklch(0.82 0.14 var(--hue)), 0 8px 22px -10px oklch(0.6 0.18 var(--hue))"
                : "inset 0 0 0 1px var(--line)",
            }}
          >
            <img
              src={boxArt(b.id)}
              alt=""
              width={52}
              height={52}
              className="h-[52px] w-[52px] object-contain"
            />
            {n > 0 && (
              <span
                className="tabular absolute -right-1 -top-1 min-w-[22px] rounded-full px-1.5 text-center text-[12px] font-semibold leading-[22px]"
                style={{
                  background: "oklch(0.86 0.13 var(--hue))",
                  color: "oklch(0.2 0.05 var(--hue))",
                }}
              >
                {n}
              </span>
            )}
          </button>
        );
      })}
      <button
        type="button"
        onClick={onRandom}
        aria-label="Add a random box"
        title="Add a random box"
        className="grid h-[68px] w-[68px] shrink-0 place-items-center rounded-[18px] bg-[oklch(0.2_0.03_285)] text-ink-2 transition-[transform,color,background] duration-200 ease-out [box-shadow:inset_0_0_0_1px_var(--line)] hover:-translate-y-0.5 hover:text-ink active:scale-95"
      >
        <DicesIcon size={28} strokeWidth={1.75} />
      </button>
    </nav>
  );
}

export default memo(BoxRail);
