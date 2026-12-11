"use client";

import { Trash2Icon, XIcon } from "lucide-react";
import { useEffect, useLayoutEffect, useRef } from "react";
import { formatOdds, oddsOf } from "~/game/draw";
import { RARITY_LABEL, rank } from "~/game/rarity";
import { type BoxDef, type DropDef } from "~/game/types";
import { itemArt } from "./art";

// Layout effects run before every child's passive effect, so the sheet opens
// before an undo toast mounting inside it shows, and the toast stacks above it
// in the top layer. Plain effect on the server, where neither runs.
const useOpenEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function ItemSheet({
  entry,
  owned,
  onClose,
  onDiscard,
  children,
}: {
  entry: { drop: DropDef; box: BoxDef } | null;
  owned: number;
  onClose: () => void;
  onDiscard?: () => void;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useOpenEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (entry && !d.open) d.showModal();
    if (!entry && d.open) d.close();
  }, [entry]);

  const tier = entry ? rank(entry.drop.rarity) : 0;

  return (
    <dialog
      ref={ref}
      className="sheet"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {entry && (
        <div
          data-tier={tier}
          data-shine={tier >= 4}
          className="card px-6 pb-6 pt-5"
          style={{ "--c": `var(--r-${tier})` }}
        >
          <button
            type="button"
            className="icon-btn absolute right-3 top-3 z-10"
            onClick={onClose}
            aria-label="Close"
          >
            <XIcon size={20} />
          </button>
          <img
            src={itemArt(entry.drop.id)}
            alt={entry.drop.name}
            className="mx-auto aspect-square w-[78%] rounded-[14px] object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.5)]"
          />
          <h2 className="mt-3 text-center text-[28px] font-extrabold leading-tight">
            {entry.drop.name}
          </h2>
          <p className="mt-1 flex items-baseline justify-center gap-3 text-base font-semibold">
            <span style={{ color: "var(--c)" }}>
              {RARITY_LABEL[entry.drop.rarity]}
            </span>
            <span className="tabular text-ink-2">
              {formatOdds(oddsOf(entry.box, entry.drop))}
            </span>
            <span className="text-ink-3">{entry.box.name}</span>
          </p>
          {entry.drop.description && (
            <p className="mx-auto mt-4 max-w-[34ch] text-center text-[15px] leading-relaxed text-ink-2">
              {entry.drop.description}
            </p>
          )}
          {onDiscard && owned > 0 && (
            <div className="mt-6 flex items-center justify-between gap-3">
              <span className="tabular text-lg text-ink-2">×{owned}</span>
              <button
                type="button"
                className="btn btn-quiet h-11 text-[15px]"
                onClick={onDiscard}
              >
                <Trash2Icon size={17} />
                Discard One
              </button>
            </div>
          )}
        </div>
      )}
      {children}
    </dialog>
  );
}
