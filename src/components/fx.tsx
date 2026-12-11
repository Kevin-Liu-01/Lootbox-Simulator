"use client";

import { memo } from "react";
import { type Opening } from "~/game/openings";

// Light and particle layers for the openings. Everything here moves with
// transform and opacity only, so it stays on the compositor.

export const FX = {
  flare: "/art/fx/flare.webp",
  portalA: "/art/fx/portal-a.webp",
  portalB: "/art/fx/portal-b.webp",
  boltA: "/art/fx/bolt-a.webp",
  boltB: "/art/fx/bolt-b.webp",
  spark: "/art/fx/spark.webp",
} as const;

/** Fetch the effect art before the first open, so nothing pops in. */
export function preloadFx() {
  for (const src of Object.values(FX)) {
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    img.decode().catch(() => undefined);
  }
}

export const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// A fixed scatter, so server and client agree and nothing reshuffles.
const scatter = (n: number, seed: number) =>
  Array.from({ length: n }, (_, i) => {
    const r = (k: number) => {
      const x = Math.sin((i + 1) * 12.9898 * (k + 1) + seed * 78.233) * 43758.5453;
      return x - Math.floor(x);
    };
    return { i, a: r(0), b: r(1), c: r(2), d: r(3) };
  });

/** Ambient layers behind the stage while a box opens. */
export const Ambient = memo(function Ambient({
  opening,
  phase,
}: {
  opening: Opening;
  phase: string;
}) {
  return (
    <div
      className="fx-ambient"
      data-opening={opening}
      data-phase={phase}
      aria-hidden
    >
      {opening === "portal" && (
        <>
          <div className="fx-streaks" />
          <img className="fx-portal fx-portal-b" src={FX.portalB} alt="" />
          <img className="fx-portal fx-portal-a" src={FX.portalA} alt="" />
          <img className="fx-bolt fx-bolt-l" src={FX.boltA} alt="" />
          <img className="fx-bolt fx-bolt-r" src={FX.boltA} alt="" />
        </>
      )}
      {opening === "forge" && (
        <>
          <div className="fx-heat" />
          {scatter(16, 1).map((p) => (
            <span
              key={p.i}
              className="fx-ember"
              style={{
                left: `${8 + p.a * 84}%`,
                animationDelay: `${-p.b * 3}s`,
                animationDuration: `${2.2 + p.c * 2}s`,
                "--s": 0.6 + p.d * 0.9,
              }}
            />
          ))}
        </>
      )}
      {opening === "glitch" && (
        <>
          <div className="fx-scan" />
          {scatter(5, 2).map((p) => (
            <span
              key={p.i}
              className="fx-glitchbar"
              style={{
                top: `${10 + p.a * 80}%`,
                height: `${2 + p.b * 7}%`,
                animationDelay: `${-p.c * 2}s`,
                animationDuration: `${1.4 + p.d * 1.6}s`,
              }}
            />
          ))}
        </>
      )}
      {opening === "hoard" && (
        <>
          <div className="fx-godrays" />
          <img className="fx-spark fx-spark-1" src={FX.spark} alt="" />
          <img className="fx-spark fx-spark-2" src={FX.spark} alt="" />
          {scatter(14, 3).map((p) => (
            <span
              key={p.i}
              className="fx-mote"
              style={{
                left: `${p.a * 100}%`,
                top: `${p.b * 100}%`,
                animationDelay: `${-p.c * 6}s`,
                "--s": 0.5 + p.d,
              }}
            />
          ))}
        </>
      )}
      {opening === "reel" && <div className="fx-spot" />}
      {(opening === "abyss" || opening === "frost" || opening === "jungle") && (
        <div className="fx-vortex" />
      )}
      {opening === "abyss" && (
        <>
          <img className="fx-bolt fx-bolt-l" src={FX.boltB} alt="" />
          <img className="fx-bolt fx-bolt-r" src={FX.boltB} alt="" />
        </>
      )}
      {opening === "frost" &&
        scatter(36, 4).map((p) => (
          <span
            key={p.i}
            className="fx-snow"
            style={{
              left: `${p.a * 100}%`,
              animationDelay: `${-p.b * 6}s`,
              animationDuration: `${4 + p.c * 4}s`,
              "--s": 0.4 + p.d * 0.9,
            }}
          />
        ))}
      {opening === "jungle" &&
        scatter(20, 5).map((p) => (
          <span
            key={p.i}
            className="fx-firefly"
            style={{
              left: `${5 + p.a * 90}%`,
              top: `${10 + p.b * 80}%`,
              animationDelay: `${-p.c * 5}s, ${-p.d * 2}s`,
              "--dx": `${(p.c - 0.5) * 120}px`,
              "--dy": `${(p.d - 0.5) * 120}px`,
            }}
          />
        ))}
    </div>
  );
});

type BurstKind =
  | "spark"
  | "coin"
  | "shard"
  | "snow"
  | "leaf"
  | "pixel"
  | "star"
  | "ember";

/** Throw a handful of particles out from the centre of `host`. */
export function burst(
  host: HTMLElement | null,
  kind: BurstKind,
  color: string,
  count: number,
  reach = 1,
) {
  if (!host || reducedMotion()) return;
  const size = Math.min(host.clientWidth, host.clientHeight);
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = `bit bit-${kind}`;
    el.style.setProperty("--c", color);
    host.appendChild(el);
    const ang = (i / count) * Math.PI * 2 + Math.random() * 0.6;
    const dist = size * reach * (0.28 + Math.random() * 0.42);
    const dx = Math.cos(ang) * dist;
    const dy = Math.sin(ang) * dist;
    const spin = (Math.random() - 0.5) * 720;
    const s = 0.6 + Math.random() * 0.9;
    const dur = 700 + Math.random() * 600;
    const frames: Keyframe[] =
      kind === "coin"
        ? [
            { transform: `translate(0,0) scale(${s * 0.4})`, opacity: 1 },
            {
              transform: `translate(${dx * 0.6}px, ${-Math.abs(dy) - size * 0.32}px) rotate(${spin / 2}deg) scale(${s})`,
              opacity: 1,
              offset: 0.45,
            },
            {
              transform: `translate(${dx}px, ${size * 0.55}px) rotate(${spin}deg) scale(${s})`,
              opacity: 0,
            },
          ]
        : kind === "snow" || kind === "ember"
          ? [
              { transform: `translate(0,0) scale(${s})`, opacity: 1 },
              {
                transform: `translate(${dx}px, ${dy + size * 0.18}px) scale(${s * 0.5})`,
                opacity: 0,
              },
            ]
          : [
              { transform: `translate(0,0) rotate(0deg) scale(${s})`, opacity: 1 },
              {
                transform: `translate(${dx}px, ${dy}px) rotate(${spin}deg) scale(${s * 0.4})`,
                opacity: 0,
              },
            ];
    const anim = el.animate(frames, {
      duration: kind === "coin" ? dur + 400 : dur,
      easing:
        kind === "coin" ? "cubic-bezier(0.3, 0.6, 0.5, 1)" : "cubic-bezier(0.1, 0.8, 0.3, 1)",
      fill: "forwards",
    });
    anim.onfinish = () => el.remove();
  }
}

/** A white-hot flare that blooms and fades over `host`. */
export function flare(host: HTMLElement | null, scale = 2.4, ms = 700) {
  if (!host) return;
  const img = document.createElement("img");
  img.src = FX.flare;
  img.alt = "";
  img.className = "bit-flare";
  host.appendChild(img);
  const anim = img.animate(
    [
      { transform: "scale(0.2) rotate(0deg)", opacity: 0 },
      { transform: `scale(${scale * 0.7}) rotate(20deg)`, opacity: 1, offset: 0.18 },
      { transform: `scale(${scale}) rotate(45deg)`, opacity: 0 },
    ],
    { duration: reducedMotion() ? 1 : ms, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
  );
  anim.onfinish = () => img.remove();
}
