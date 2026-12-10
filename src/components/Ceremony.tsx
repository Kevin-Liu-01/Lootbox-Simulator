"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { land, primeAudio, tap, tick } from "~/game/sound";
import { rank } from "~/game/rarity";
import { type BoxDef, type DropDef } from "~/game/types";
import { boxArt, worldArt } from "./art";
import ItemCard from "./ItemCard";
import OddsRing, { type RingHandle } from "./OddsRing";

type Phase = "charge" | "spin" | "impact" | "reveal";

const STAR_TAPS = 5;
const HITSTOP_MS = 110;

const spinMs = (box: BoxDef) =>
  box.kind === "summon" ? 3400 : box.kind === "starrdrop" ? 1700 : 2600;

/** The full-screen open: charge, spin, hitstop, flash, reveal. */
export default function Ceremony({
  box,
  drops,
  left,
  onAgain,
  onDone,
  onItem,
}: {
  box: BoxDef;
  drops: readonly DropDef[];
  left: number;
  onAgain: () => void;
  onDone: () => void;
  onItem: (drop: DropDef) => void;
}) {
  const ring = useRef<RingHandle>(null);
  const shakeRef = useRef<HTMLDivElement>(null);
  const ringWrap = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLImageElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const [phase, setPhase] = useState<Phase>(
    box.kind === "starrdrop" ? "charge" : "spin",
  );
  const [taps, setTaps] = useState(0);

  // Best last: the reveal builds to the rarest card.
  const shown = useMemo(
    () =>
      [...drops].sort(
        (a, b) => rank(a.rarity) - rank(b.rarity) || b.weight - a.weight,
      ),
    [drops],
  );
  const best = shown[shown.length - 1]!;
  const bestTier = rank(best.rarity);
  const lit = useMemo(
    () =>
      phase === "impact" || phase === "reveal"
        ? new Set(drops.map((d) => d.id))
        : undefined,
    [phase, drops],
  );

  useEffect(() => {
    document.body.classList.add("is-locked");
    return () => document.body.classList.remove("is-locked");
  }, []);

  const impact = useCallback(() => {
    setPhase("impact");
    // Hitstop: hold the frame, then hit.
    window.setTimeout(() => {
      land(bestTier);
      flashRef.current?.animate(
        [{ opacity: 0 }, { opacity: 0.35 + bestTier * 0.07 }, { opacity: 0 }],
        {
          duration: 460,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        },
      );
      ringWrap.current?.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.045)" },
          { transform: "scale(1)" },
        ],
        { duration: 260, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
      );
      coreRef.current?.animate(
        [
          { transform: "scale(1)", opacity: 1 },
          { transform: "scale(1.3)", opacity: 0 },
        ],
        {
          duration: 300,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "forwards",
        },
      );
      if (
        bestTier >= 3 &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        const k = bestTier - 1;
        shakeRef.current?.animate(
          [0, -k, k * 0.8, -k * 0.6, k * 0.4, 0].map((x, i) => ({
            transform: `translate(${x * 1.6}px, ${(i % 2 ? 1 : -1) * x}px)`,
          })),
          { duration: 320, easing: "linear" },
        );
      }
      window.setTimeout(() => setPhase("reveal"), 300);
    }, HITSTOP_MS);
  }, [bestTier]);

  useEffect(() => {
    if (phase !== "spin" || started.current) return;
    started.current = true;
    void ring.current?.spin(best.id, spinMs(box)).then(impact);
  }, [phase, best.id, box, impact]);

  const press = useCallback(() => {
    primeAudio();
    if (phase === "spin") ring.current?.skip();
    if (phase !== "charge") return;
    const next = taps + 1;
    tap(Math.min(next, bestTier));
    coreRef.current?.animate(
      [
        { transform: "scale(0.86, 0.92)" },
        { transform: "scale(1.1)" },
        { transform: "scale(1)" },
      ],
      { duration: 280, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    );
    setTaps(next);
    if (next >= STAR_TAPS) setPhase("spin");
  }, [phase, taps, bestTier]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      if (phase === "reveal") {
        if (e.key === "Escape") onDone();
        return;
      }
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        press();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, press, onDone]);

  // The star climbs toward the tier it holds, one tier per tap and never past it.
  const climbed = Math.min(taps, bestTier);
  const needleTier =
    phase === "charge"
      ? climbed
      : phase === "impact" || phase === "reveal"
        ? bestTier
        : undefined;
  const coreClass =
    phase === "spin"
      ? box.kind === "crate" || box.kind === "skin"
        ? "rattle"
        : "breathe"
      : "";

  return (
    <div
      className="fixed inset-0 z-40 select-none overflow-hidden"
      style={{
        "--hue": box.hue,
        "--c": `var(--r-${bestTier})`,
        animation: "fade 220ms var(--ease-out)",
      }}
      onPointerDown={phase === "reveal" ? undefined : press}
      role="dialog"
      aria-modal
      aria-label={`Opening ${box.name}`}
    >
      <div className="absolute inset-0 bg-ground" />
      <div className="world" style={{ position: "absolute" }}>
        <img src={worldArt(box.id)} alt="" data-on="true" />
      </div>
      <div
        ref={flashRef}
        className="pointer-events-none absolute inset-0 z-30 opacity-0"
        style={{
          background: "radial-gradient(closest-side, var(--c), transparent)",
        }}
      />

      <div ref={shakeRef} className="absolute inset-0 grid place-items-center">
        <div
          ref={ringWrap}
          className="transition-[opacity,transform] duration-500 ease-out"
          style={
            phase === "reveal"
              ? { opacity: 0.22, transform: "scale(0.94)" }
              : undefined
          }
        >
          <OddsRing
            ref={ring}
            box={box}
            lit={lit}
            onTick={tick}
            needleTier={needleTier}
          >
            <div className="relative grid h-full w-full place-items-center">
              {phase === "charge" && (
                <div
                  className="absolute inset-[-6%] rounded-full transition-[background] duration-300 ease-out"
                  style={{
                    background: `radial-gradient(closest-side, var(--r-${climbed}), transparent)`,
                  }}
                />
              )}
              <img
                ref={coreRef}
                src={boxArt(box.id)}
                alt=""
                draggable={false}
                className={`relative h-[82%] w-[82%] object-contain drop-shadow-[0_16px_30px_rgba(0,0,0,0.55)] ${coreClass}`}
              />
            </div>
          </OddsRing>
          {phase === "charge" && (
            <div
              className="mt-6 flex justify-center gap-2.5"
              aria-label={`${taps} of ${STAR_TAPS}`}
            >
              {Array.from({ length: STAR_TAPS }, (_, i) => (
                <span
                  key={i}
                  className="h-3 w-3 rounded-full transition-[background,transform] duration-200 ease-out"
                  style={{
                    background:
                      i < taps
                        ? `var(--r-${Math.min(i + 1, bestTier)})`
                        : "oklch(1 0 0 / 0.16)",
                    transform: i < taps ? "scale(1.15)" : undefined,
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {phase === "reveal" && (
        <>
          <div className="absolute inset-0 z-10 flex items-center justify-center overflow-y-auto px-3 pb-28 pt-6">
            <div
              className="relative flex max-w-[1180px] flex-wrap items-center justify-center gap-3 sm:gap-4"
              style={{
                "--card-w": "clamp(104px, calc((100vw - 48px) / 3), 184px)",
              }}
            >
              <div
                className="rays"
                aria-hidden
                style={{ opacity: 0.35 + bestTier * 0.13 }}
              />
              {bestTier >= 4 && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-[-30%]"
                  style={{
                    background:
                      "radial-gradient(closest-side, color-mix(in oklch, var(--c) 45%, transparent), transparent)",
                    animation: "fade 600ms var(--ease-out) both",
                  }}
                />
              )}
              {shown.map((d, i) => (
                <ItemCard
                  key={i}
                  drop={d}
                  box={box}
                  index={i}
                  big={shown.length === 1}
                  onOpen={() => onItem(d)}
                />
              ))}
            </div>
          </div>
          <div
            className="fixed inset-x-0 bottom-0 z-20 flex justify-center gap-3 px-4 pt-4"
            style={{
              paddingBottom: "max(20px, env(safe-area-inset-bottom))",
              animation: "rise 300ms var(--ease-out) 200ms both",
            }}
          >
            <button
              type="button"
              className="btn btn-quiet flex-1 sm:flex-none"
              onClick={onDone}
            >
              Done
            </button>
            <button
              type="button"
              className="btn btn-go flex-[2] sm:min-w-[220px] sm:flex-none"
              onClick={onAgain}
              autoFocus
            >
              {left > 0 ? (
                <>
                  Open Another
                  <span className="tabular text-[15px] opacity-70">{left}</span>
                </>
              ) : (
                "Add & Open"
              )}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
