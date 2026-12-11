"use client";

import { forwardRef, memo, useImperativeHandle, useMemo, useRef } from "react";
import { oddsOf, ringDrops } from "~/game/draw";
import { rank, rarityVar } from "~/game/rarity";
import { RARITIES, type BoxDef, type DropDef } from "~/game/types";

// The ring draws a box's real drop table. The middle ring has one segment per
// drop, sized by its odds; the outer band groups them by rarity; the inner ring
// carries the runes. A spin turns all three and stops the middle ring with the
// pulled drop under the needle.

export type RingHandle = {
  spin: (dropId: string, ms: number) => Promise<void>;
  skip: () => void;
  /** The rune elements, in ring order. */
  runes: () => HTMLElement[];
};

const RUNES = 16;

type Seg = { drop: DropDef; a0: number; a1: number; tier: number };

const R = 500;
const GAP = 0.7;

const pt = (r: number, a: number) => {
  const t = (a * Math.PI) / 180;
  return `${(r * Math.sin(t)).toFixed(2)} ${(-r * Math.cos(t)).toFixed(2)}`;
};

function arc(r0: number, r1: number, a0: number, a1: number) {
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${pt(r1, a0)}A${r1} ${r1} 0 ${large} 1 ${pt(r1, a1)}L${pt(r0, a1)}A${r0} ${r0} 0 ${large} 0 ${pt(r0, a0)}Z`;
}

function segmentsOf(box: BoxDef): Seg[] {
  let a = 0;
  return ringDrops(box).map((drop) => {
    const span = oddsOf(box, drop) * 360;
    const seg = { drop, a0: a, a1: a + span, tier: rank(drop.rarity) };
    a += span;
    return seg;
  });
}

// cubic-bezier(x1, y1, x2, y2) evaluated in JS, so ticks match what CSS draws.
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1,
    bx = 3 * (x2 - x1) - cx,
    ax = 1 - cx - bx;
  const cy = 3 * y1,
    by = 3 * (y2 - y1) - cy,
    ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    let t = x;
    for (let i = 0; i < 6; i++) {
      const e = sx(t) - x;
      const d = dx(t);
      if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break;
      t -= e / d;
    }
    return sy(Math.min(1, Math.max(0, t)));
  };
}

const SPIN = [0.1, 0.66, 0.06, 1] as const;
const spinEase = bezier(...SPIN);
const SPIN_CSS = `cubic-bezier(${SPIN.join(",")})`;

const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Props = {
  box: BoxDef;
  /** Drop ids drawn at full strength: the hovered drop or this pull's drops. */
  lit?: ReadonlySet<string>;
  onPoint?: (dropId: string | null) => void;
  onTick?: (tier: number) => void;
  /** Tint of the needle. */
  needleTier?: number;
  children?: React.ReactNode;
};

const OddsRing = forwardRef<RingHandle, Props>(function OddsRing(
  { box, lit, onPoint, onTick, needleTier, children },
  ref,
) {
  const segs = useMemo(() => segmentsOf(box), [box]);
  const bands = useMemo(() => {
    const out: { tier: number; a0: number; a1: number }[] = [];
    for (const s of segs) {
      const last = out[out.length - 1];
      if (last && last.tier === s.tier) last.a1 = s.a1;
      else out.push({ tier: s.tier, a0: s.a0, a1: s.a1 });
    }
    return out;
  }, [segs]);

  const aRef = useRef<HTMLDivElement>(null);
  const bRef = useRef<HTMLDivElement>(null);
  const cRef = useRef<HTMLDivElement>(null);
  const needleRef = useRef<HTMLDivElement>(null);
  const rot = useRef({ a: 0, b: 0, c: 0 });
  const live = useRef<Animation[]>([]);
  const tickRef = useRef(onTick);
  tickRef.current = onTick;

  useImperativeHandle(
    ref,
    () => ({
      skip: () => live.current.forEach((a) => a.finish()),
      runes: () =>
        Array.from(cRef.current?.querySelectorAll<HTMLElement>(".rune") ?? []),
      spin: (dropId, ms) =>
        new Promise<void>((resolve) => {
          const seg = segs.find((s) => s.drop.id === dropId);
          const a = aRef.current;
          const b = bRef.current;
          const c = cRef.current;
          if (!seg || !a || !b || !c) return resolve();

          // Stop somewhere inside the segment, never on its edge.
          const at = seg.a0 + (seg.a1 - seg.a0) * (0.2 + Math.random() * 0.6);
          const home = (360 - at) % 360;
          const ahead = (from: number, turns: number) =>
            from + turns * 360 + ((((home - from) % 360) + 360) % 360);
          const r = rot.current;
          const to = {
            a: ahead(r.a, 2),
            b: ahead(r.b, 5),
            c: r.c - 3 * 360 - 22.5,
          };

          const instant = reducedMotion() || ms <= 0;
          const run = (
            el: HTMLElement,
            from: number,
            end: number,
            dur: number,
            ease: string,
          ) => {
            const anim = el.animate(
              [
                { transform: `rotate(${from}deg)` },
                { transform: `rotate(${end}deg)` },
              ],
              { duration: instant ? 1 : dur, easing: ease, fill: "forwards" },
            );
            anim.onfinish = () => {
              el.style.transform = `rotate(${end % 360}deg)`;
              anim.cancel();
            };
            return anim;
          };

          live.current = [
            run(a, r.a, to.a, ms * 0.86, "cubic-bezier(0.2, 0.7, 0.1, 1)"),
            run(c, r.c, to.c, ms * 0.94, "cubic-bezier(0.3, 0.6, 0.2, 1)"),
            run(b, r.b, to.b, ms, SPIN_CSS),
          ];
          const main = live.current[2]!;
          rot.current = { a: to.a % 360, b: to.b % 360, c: to.c % 360 };

          // Click the needle each time a segment boundary passes under it.
          let last = -1;
          let raf = 0;
          let litRunes = 0;
          const runeEls = Array.from(c.querySelectorAll<HTMLElement>(".rune"));
          const light = (n: number) => {
            for (let k = litRunes; k < n; k++)
              runeEls[k]?.setAttribute("data-on", "true");
            litRunes = Math.max(litRunes, n);
          };
          const from = r.b;
          const loop = () => {
            const t = Number(main.currentTime ?? 0) / ms;
            const p = spinEase(Math.min(1, t));
            light(Math.floor(p * RUNES));
            const deg = from + (to.b - from) * p;
            const under = ((-deg % 360) + 360) % 360;
            const i = segs.findIndex((s) => under >= s.a0 && under < s.a1);
            if (i !== last && last !== -1) {
              tickRef.current?.(segs[i]?.tier ?? 0);
              needleRef.current?.animate(
                [
                  { transform: "rotate(-16deg)" },
                  { transform: "rotate(0deg)" },
                ],
                { duration: 120, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
              );
            }
            last = i;
            if (main.playState === "running") raf = requestAnimationFrame(loop);
          };
          if (!instant) raf = requestAnimationFrame(loop);

          const done = () => {
            cancelAnimationFrame(raf);
            light(RUNES);
            live.current = [];
            resolve();
          };
          main.finished.then(done, done);
        }),
    }),
    [segs],
  );

  const point = onPoint
    ? (id: string | null) => () => onPoint(id)
    : () => undefined;

  return (
    <div className="odds" style={{ "--hue": box.hue }}>
      <div className="odds-body">
        {/* Bezel: a stationary percent dial. */}
        <div className="odds-layer" aria-hidden>
          <svg viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`}>
            <circle
              r={496}
              fill="none"
              stroke="oklch(1 0 0 / 0.1)"
              strokeWidth={2}
            />
            {Array.from({ length: 100 }, (_, i) => (
              <line
                key={i}
                x1={0}
                x2={0}
                y1={-496}
                y2={i % 10 === 0 ? -478 : -488}
                stroke={
                  i % 10 === 0 ? "oklch(1 0 0 / 0.5)" : "oklch(1 0 0 / 0.2)"
                }
                strokeWidth={i % 10 === 0 ? 3 : 2}
                strokeLinecap="round"
                transform={`rotate(${i * 3.6})`}
              />
            ))}
          </svg>
        </div>

        {/* Ring one: rarity bands. */}
        <div ref={aRef} className="odds-layer odds-spin" aria-hidden>
          <svg viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`}>
            {bands.map((band) => (
              <path
                key={band.tier}
                d={arc(
                  452,
                  468,
                  band.a0 + GAP,
                  Math.max(band.a0 + GAP + 0.3, band.a1 - GAP),
                )}
                fill={`var(--r-${band.tier})`}
                stroke={`var(--r-${band.tier})`}
                strokeWidth={4}
                strokeLinejoin="round"
              />
            ))}
          </svg>
        </div>

        {/* Ring two: one segment per drop, sized by its odds. */}
        <div ref={bRef} className="odds-layer odds-spin">
          <svg
            viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`}
            onPointerLeave={point(null)}
          >
            <circle r={392} fill="oklch(0.12 0.03 285 / 0.55)" />
            {segs.map((s) => {
              const on = lit?.has(s.drop.id);
              return (
                <path
                  key={s.drop.id}
                  className="seg"
                  d={arc(
                    352,
                    436,
                    s.a0 + GAP / 2,
                    Math.max(s.a0 + GAP / 2 + 0.25, s.a1 - GAP / 2),
                  )}
                  fill={`var(--r-${s.tier})`}
                  fillOpacity={
                    lit && lit.size > 0 ? (on ? 1 : 0.22) : 0.3 + s.tier * 0.1
                  }
                  stroke={`var(--r-${s.tier})`}
                  strokeOpacity={on ? 1 : 0}
                  strokeWidth={5}
                  strokeLinejoin="round"
                  onPointerEnter={point(s.drop.id)}
                  onClick={point(s.drop.id)}
                >
                  <title>{`${s.drop.name} ${((s.a1 - s.a0) / 3.6).toFixed(2)}%`}</title>
                </path>
              );
            })}
          </svg>
        </div>

        {/* Ring three: sixteen runes. They breathe at rest, ignite one by one
            as a spin runs, and in rune boxes they carry the pull to the core. */}
        <div className="odds-layer odds-drift" aria-hidden>
          <div ref={cRef} className="odds-layer odds-spin">
            <svg viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`}>
              <circle
                r={318}
                fill="none"
                stroke="oklch(0.85 0.12 var(--hue) / 0.22)"
                strokeWidth={2}
                strokeDasharray="2 10"
                strokeLinecap="round"
              />
            </svg>
            {Array.from({ length: RUNES }, (_, i) => (
              <div
                key={i}
                className="rune"
                style={{
                  transform: `translate(-50%, -50%) rotate(${i * (360 / RUNES)}deg) translateY(${(-318 / 68) * 100}%)`,
                  "--i": i,
                }}
              >
                <img src={`/art/runes/rune-${i + 1}.webp`} alt="" draggable={false} />
              </div>
            ))}
          </div>
        </div>

        <div className="odds-core">
          <img className="odds-flare" src="/art/fx/flare.webp" alt="" aria-hidden />
          {children}
        </div>
      </div>

      <div ref={needleRef} className="odds-needle" aria-hidden>
        <svg viewBox="0 0 40 48">
          <path
            d="M8 4h24a4 4 0 0 1 3.3 6.3L23.3 42a4 4 0 0 1-6.6 0L4.7 10.3A4 4 0 0 1 8 4Z"
            fill={
              needleTier === undefined
                ? "var(--ink)"
                : rarityVar(RARITIES[needleTier]!)
            }
            stroke="oklch(0.15 0.03 285)"
            strokeWidth={3}
          />
        </svg>
      </div>
    </div>
  );
});

export default memo(OddsRing);
