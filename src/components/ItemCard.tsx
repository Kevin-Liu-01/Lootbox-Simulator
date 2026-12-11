"use client";

import { formatOdds, oddsOf } from "~/game/draw";
import { RARITY_LABEL, rank } from "~/game/rarity";
import { type BoxDef, type DropDef } from "~/game/types";
import { boxArt, itemArt } from "./art";

/** A pulled card. It lands face down in its rarity's colour, then turns over. */
export default function ItemCard({
  drop,
  box,
  big,
  index = 0,
  onOpen,
}: {
  drop: DropDef;
  box: BoxDef;
  big?: boolean;
  index?: number;
  onOpen?: () => void;
}) {
  const tier = rank(drop.rarity);
  return (
    <button
      type="button"
      onClick={onOpen}
      data-tier={tier}
      className="pull group relative transition-transform duration-200 ease-out hover:-translate-y-1 active:scale-[0.98]"
      style={{
        "--c": `var(--r-${tier})`,
        "--flip-delay": `${380 + index * 150}ms`,
        width: big ? "min(300px, 68vw)" : "var(--card-w)",
        animation: `rise 420ms var(--ease-out) ${index * 90}ms both`,
      }}
    >
      <span className="pull-aura" aria-hidden />
      <span className="pull-flip">
        <span
          className="card pull-front flex flex-col items-center text-center"
          data-shine={tier >= 4}
          style={{ padding: big ? "18px 18px 20px" : "10px 10px 12px" }}
        >
          <img
            src={itemArt(drop.id)}
            alt=""
            draggable={false}
            className="aspect-square w-full rounded-[12px] object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out group-hover:scale-105"
          />
          <span
            className={`mt-2 line-clamp-3 font-bold leading-tight text-ink ${big ? "text-2xl" : "text-[13px] sm:text-base"}`}
          >
            {drop.name}
          </span>
          <span
            className={`mt-1 flex items-baseline gap-2 font-semibold ${big ? "text-base" : "text-[11px] sm:text-sm"}`}
          >
            <span style={{ color: "var(--c)" }}>
              {RARITY_LABEL[drop.rarity]}
            </span>
            <span className="tabular text-ink-3">
              {formatOdds(oddsOf(box, drop))}
            </span>
          </span>
        </span>
        <span className="card pull-back" aria-hidden>
          <img src={boxArt(box.id)} alt="" draggable={false} />
        </span>
      </span>
    </button>
  );
}
