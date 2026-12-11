"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SPIN_MS, openingOf, usesRunes, type Opening } from "~/game/openings";
import { RARITY_LABEL, rank } from "~/game/rarity";
import {
  crash,
  flip,
  land,
  primeAudio,
  tap,
  tick,
  upgrade,
  whoosh,
} from "~/game/sound";
import { RARITIES, type BoxDef, type DropDef } from "~/game/types";
import { boxArt, itemArt, worldArt } from "./art";
import { Ambient, FX, burst, flare, reducedMotion } from "./fx";
import ItemCard from "./ItemCard";
import OddsRing, { type RingHandle } from "./OddsRing";
import Reel, { type ReelHandle } from "./Reel";

type Phase = "charge" | "intro" | "spin" | "impact" | "reveal";

const HITSTOP_MS = 110;
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

/** The full-screen open. Each box has its own build-up and burst; all of them
 *  end on the same hitstop, flash and reveal. */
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
  const opening = openingOf(box);
  const ring = useRef<RingHandle>(null);
  const reel = useRef<ReelHandle>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const shakeRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const fxRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  const [phase, setPhase] = useState<Phase>(
    opening === "star" ? "charge" : opening === "reel" ? "intro" : "spin",
  );
  const [climbed, setClimbed] = useState(0);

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

  // Decode the pulled art while the box is still opening, so the reveal never
  // waits on an image.
  useEffect(() => {
    for (const d of drops) {
      const img = new Image();
      img.src = itemArt(d.id);
      img.decode().catch(() => undefined);
    }
  }, [drops]);

  const shake = useCallback((k: number) => {
    if (reducedMotion() || k <= 0) return;
    shakeRef.current?.animate(
      [0, -k, k * 0.8, -k * 0.6, k * 0.4, 0].map((x, i) => ({
        transform: `translate(${x * 1.6}px, ${(i % 2 ? 1 : -1) * x}px)`,
      })),
      { duration: 340, easing: "linear" },
    );
  }, []);

  const tierColor = `var(--r-${bestTier})`;

  /** The burst that belongs to each box. */
  const blowOut = useCallback(
    (o: Opening) => {
      const host = fxRef.current;
      const hue = `oklch(0.82 0.16 ${box.hue})`;
      switch (o) {
        case "portal":
          burst(host, "spark", tierColor, 30, 1.2);
          burst(host, "spark", hue, 16, 0.8);
          break;
        case "forge":
          crash();
          burst(host, "shard", hue, 22, 1.1);
          burst(host, "ember", "oklch(0.78 0.19 50)", 18, 0.9);
          break;
        case "glitch":
          beamRef.current?.animate(
            [
              { transform: "translateX(-50%) scaleX(0)", opacity: 1 },
              { transform: "translateX(-50%) scaleX(1)", opacity: 1, offset: 0.3 },
              { transform: "translateX(-50%) scaleX(1.6)", opacity: 0 },
            ],
            { duration: 900, easing: EASE },
          );
          burst(host, "pixel", hue, 24, 1.1);
          burst(host, "pixel", tierColor, 14, 0.8);
          break;
        case "hoard":
          crash();
          burst(host, "coin", "", 28, 1);
          burst(host, "spark", tierColor, 14, 0.9);
          break;
        case "reel":
          burst(host, "spark", tierColor, 24, 0.9);
          break;
        case "abyss":
          burst(host, "spark", hue, 22, 1.1);
          burst(host, "spark", tierColor, 14, 0.8);
          break;
        case "frost":
          crash();
          burst(host, "shard", "oklch(0.92 0.06 220)", 18, 1);
          burst(host, "snow", "white", 26, 1.2);
          break;
        case "jungle":
          burst(host, "leaf", "", 24, 1.1);
          burst(host, "spark", "oklch(0.9 0.2 125)", 16, 0.9);
          break;
        case "star":
          burst(host, "star", tierColor, 26, 1.2);
          burst(host, "spark", tierColor, 14, 0.8);
          break;
      }
    },
    [box.hue, tierColor],
  );

  const impact = useCallback(() => {
    setPhase("impact");
    // Hitstop: hold the frame, then hit.
    window.setTimeout(() => {
      land(bestTier);
      flare(fxRef.current, 2 + bestTier * 0.25, 640 + bestTier * 60);
      flashRef.current?.animate(
        [{ opacity: 0 }, { opacity: 0.4 + bestTier * 0.1 }, { opacity: 0 }],
        { duration: 520, easing: EASE },
      );
      stageRef.current?.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.05)" },
          { transform: "scale(1)" },
        ],
        { duration: 280, easing: EASE },
      );
      const exit: Keyframe[] =
        opening === "portal"
          ? [{ transform: "scale(1)", opacity: 1 }, { transform: "scale(0) rotate(90deg)", opacity: 0 }]
          : opening === "glitch"
            ? [
                { transform: "scale(1)", opacity: 1 },
                { transform: "scale(1.5, 0.04)", opacity: 1, offset: 0.5 },
                { transform: "scale(0, 0.02)", opacity: 0 },
              ]
            : opening === "hoard"
              ? [
                  { transform: "translateY(0) scale(1)", opacity: 1 },
                  { transform: "translateY(-18%) scale(1.2)", opacity: 1, offset: 0.4 },
                  { transform: "translateY(-10%) scale(1.35)", opacity: 0 },
                ]
              : [
                  { transform: "scale(1)", opacity: 1 },
                  { transform: "scale(1.35)", opacity: 0 },
                ];
      coreRef.current?.animate(exit, {
        duration: 320,
        easing: EASE,
        fill: "forwards",
      });
      blowOut(opening);
      shake(bestTier >= 3 ? bestTier - 1 : opening === "hoard" || opening === "forge" ? 1.5 : 0);
      window.setTimeout(() => setPhase("reveal"), 320);
    }, HITSTOP_MS);
  }, [bestTier, blowOut, opening, shake]);

  /** Rune boxes: one rune per pulled item falls into the core. */
  const runesIn = useCallback(
    () =>
      new Promise<void>((resolve) => {
        const runes = ring.current?.runes() ?? [];
        const host = fxRef.current;
        const core = coreRef.current;
        if (!host || !core || runes.length === 0 || reducedMotion())
          return resolve();
        const hb = host.getBoundingClientRect();
        const cb = core.getBoundingClientRect();
        const cx = cb.left + cb.width / 2 - hb.left;
        const cy = cb.top + cb.height / 2 - hb.top;
        const n = drops.length;
        const pick = Array.from(
          { length: n },
          (_, i) => runes[Math.round((i * runes.length) / n) % runes.length]!,
        );
        let last: Animation | null = null;
        pick.forEach((r, i) => {
          const rb = r.getBoundingClientRect();
          const img = document.createElement("img");
          img.src = (r.firstElementChild as HTMLImageElement | null)?.src ?? "";
          img.alt = "";
          img.className = "bit-rune";
          img.style.width = `${rb.width * 1.2}px`;
          img.style.left = `${rb.left + rb.width / 2 - hb.left}px`;
          img.style.top = `${rb.top + rb.height / 2 - hb.top}px`;
          host.appendChild(img);
          r.style.opacity = "0";
          const dx = cx - (rb.left + rb.width / 2 - hb.left);
          const dy = cy - (rb.top + rb.height / 2 - hb.top);
          const a = img.animate(
            [
              { transform: "translate(-50%, -50%) scale(1)", opacity: 1 },
              {
                transform: "translate(-50%, -50%) scale(1.7)",
                opacity: 1,
                offset: 0.35,
              },
              {
                transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.4)`,
                opacity: 0.2,
              },
            ],
            { duration: 560, delay: i * 90, easing: "cubic-bezier(0.5, 0, 0.75, 0.2)", fill: "forwards" },
          );
          a.onfinish = () => {
            img.remove();
            tick(i);
          };
          last = a;
        });
        const end = last as Animation | null;
        if (!end) return resolve();
        end.finished.then(() => resolve(), () => resolve());
      }),
    [drops.length],
  );

  // Run the ring or the reel.
  useEffect(() => {
    if (phase !== "spin" || started.current) return;
    started.current = true;
    const ms = SPIN_MS[opening];
    whoosh(ms);
    if (opening === "reel") {
      void reel.current?.spin(ms).then(impact);
      return;
    }
    void ring.current
      ?.spin(best.id, ms)
      .then(() => (usesRunes(opening) ? runesIn() : undefined))
      .then(impact);
  }, [phase, best.id, opening, impact, runesIn]);

  // The reel opens with the case shaking for a beat.
  useEffect(() => {
    if (phase !== "intro") return;
    const t = window.setTimeout(
      () => {
        flare(fxRef.current, 1.4, 420);
        setPhase("spin");
      },
      reducedMotion() ? 0 : 640,
    );
    return () => window.clearTimeout(t);
  }, [phase]);

  // Flip a sound for each card as it turns.
  useEffect(() => {
    if (phase !== "reveal") return;
    const ts = shown.map((d, i) =>
      window.setTimeout(() => flip(rank(d.rarity)), 380 + i * 150),
    );
    return () => ts.forEach((t) => window.clearTimeout(t));
  }, [phase, shown]);

  const press = useCallback(() => {
    primeAudio();
    if (phase === "spin") {
      ring.current?.skip();
      reel.current?.skip();
      return;
    }
    if (phase !== "charge") return;
    const star = coreRef.current;
    if (climbed < bestTier) {
      // An upgrade: the star jumps a tier.
      const next = climbed + 1;
      tap(next);
      upgrade(next);
      star?.animate(
        [
          { transform: "scale(0.82, 0.9)" },
          { transform: "scale(1.22) rotate(-6deg)" },
          { transform: "scale(1)" },
        ],
        { duration: 420, easing: EASE },
      );
      burst(fxRef.current, "star", `var(--r-${next})`, 12 + next * 3, 0.7);
      flare(fxRef.current, 1 + next * 0.2, 420);
      shake(next >= 3 ? next - 1 : 0.8);
      setClimbed(next);
    } else {
      // No more upgrades left in it: it bursts.
      tap(climbed);
      star?.animate(
        [{ transform: "scale(1)" }, { transform: "scale(0.86, 0.94)" }],
        { duration: 90, fill: "forwards" },
      );
      impact();
    }
  }, [phase, climbed, bestTier, impact, shake]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // An item sheet over the reveal handles its own keys: Escape closes
      // only the sheet.
      if (e.defaultPrevented || document.querySelector("dialog[open]")) return;
      if (e.key === "Tab") {
        // aria-modal: Tab cycles through the opening's own buttons.
        const els = [...(rootRef.current?.querySelectorAll("button") ?? [])];
        const at = els.indexOf(document.activeElement as HTMLButtonElement);
        const n = els.length;
        e.preventDefault();
        els[e.shiftKey ? (at <= 0 ? n : at) - 1 : (at + 1) % n]?.focus();
        return;
      }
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

  const needleTier =
    phase === "impact" || phase === "reveal" ? bestTier : undefined;
  const coreClass =
    phase === "spin" || phase === "intro"
      ? opening === "hoard" || opening === "reel"
        ? "rattle"
        : opening === "glitch"
          ? "glitch"
          : opening === "forge"
            ? "quake"
            : opening === "portal"
              ? "levitate"
              : "breathe"
      : "";
  const starTier = phase === "charge" ? climbed : bestTier;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-40 select-none overflow-hidden"
      style={{
        "--hue": box.hue,
        "--c": tierColor,
        "--t": `var(--r-${starTier})`,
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
      {opening === "star" ? (
        <div className="star-wash" />
      ) : (
        <Ambient opening={opening} phase={phase} />
      )}

      <div ref={shakeRef} className="absolute inset-0 grid place-items-center">
        {opening !== "star" && (
          <div
            className="stage-glow"
            style={{ opacity: phase === "reveal" ? 0 : 1 }}
            aria-hidden
          />
        )}
        <div
          ref={stageRef}
          className="relative grid place-items-center transition-[opacity,transform] duration-500 ease-out"
          style={
            phase === "reveal"
              ? { opacity: 0.18, transform: "scale(0.92)" }
              : undefined
          }
        >
          {opening === "star" ? (
            <div className="star-stage" data-phase={phase}>
              <div className="star-rays" />
              <div className="star-glow" />
              <div ref={coreRef} className="star-core">
                <img
                  src={boxArt(box.id)}
                  alt=""
                  draggable={false}
                  className="star-art"
                />
                <div
                  className="star-tint"
                  style={{
                    maskImage: `url(${boxArt(box.id)})`,
                    WebkitMaskImage: `url(${boxArt(box.id)})`,
                  }}
                />
              </div>
              <p
                key={starTier}
                className="star-label"
                aria-live="polite"
              >
                {RARITY_LABEL[RARITIES[starTier]!]}
              </p>
            </div>
          ) : opening === "reel" ? (
            // The reel mounts under the case, so its art loads while the case shakes.
            <div className="relative grid w-screen place-items-center">
              <div
                className="transition-opacity duration-300 ease-out"
                style={{ opacity: phase === "intro" ? 0 : 1 }}
              >
                <Reel ref={reel} box={box} best={best} onTick={tick} />
              </div>
              {phase === "intro" && (
                <div ref={coreRef} className="reel-case absolute">
                  <img
                    src={boxArt(box.id)}
                    alt=""
                    draggable={false}
                    className="rattle h-full w-full object-contain drop-shadow-[0_16px_30px_rgba(0,0,0,0.55)]"
                  />
                </div>
              )}
            </div>
          ) : (
            <OddsRing
              ref={ring}
              box={box}
              lit={lit}
              onTick={tick}
              needleTier={needleTier}
            >
              <div
                ref={coreRef}
                className="relative grid h-full w-full place-items-center"
              >
                {opening === "forge" && phase !== "reveal" && (
                  <div className="forge-heat" aria-hidden />
                )}
                {opening === "glitch" && (phase === "spin" || phase === "impact") && (
                  <>
                    <img src={boxArt(box.id)} alt="" className="ghost ghost-r" />
                    <img src={boxArt(box.id)} alt="" className="ghost ghost-b" />
                  </>
                )}
                <img
                  src={boxArt(box.id)}
                  alt=""
                  draggable={false}
                  className={`relative h-[82%] w-[82%] object-contain drop-shadow-[0_16px_30px_rgba(0,0,0,0.55)] ${coreClass}`}
                />
              </div>
            </OddsRing>
          )}
        </div>
      </div>

      <div
        ref={beamRef}
        className="fx-beam"
        style={{ opacity: 0 }}
        aria-hidden
      />
      <div ref={fxRef} className="pointer-events-none absolute inset-0 z-30" />
      <div
        ref={flashRef}
        className="pointer-events-none absolute inset-0 z-30 opacity-0"
        style={{
          background: "radial-gradient(closest-side, var(--c), transparent)",
        }}
      />

      {phase === "reveal" && (
        <>
          <div className="absolute inset-0 z-10 flex items-center justify-center overflow-y-auto px-3 pb-28 pt-6">
            <div
              className="relative flex max-w-[1180px] flex-wrap items-center justify-center gap-3 sm:gap-4"
              style={{
                "--card-w": "clamp(104px, calc((100vw - 48px) / 3), 184px)",
              }}
            >
              <RevealLight tier={bestTier} />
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
              animation: "rise 300ms var(--ease-out) 260ms both",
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
              Open Another
              <span className="tabular text-[15px] opacity-70">
                {Math.max(left, 1)}
              </span>
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/** The light behind the pulled cards: a turning flare, rays and a bloom that
 *  grow with the rarest card. */
function RevealLight({ tier }: { tier: number }) {
  return (
    <div className="reveal-light" data-tier={tier} aria-hidden>
      <div className="rays" style={{ opacity: 0.4 + tier * 0.12 }} />
      <div className="reveal-bloom" />
      <img className="reveal-flare" src={FX.flare} alt="" />
      {tier >= 4 && (
        <>
          <img className="reveal-spark reveal-spark-1" src={FX.spark} alt="" />
          <img className="reveal-spark reveal-spark-2" src={FX.spark} alt="" />
        </>
      )}
    </div>
  );
}
