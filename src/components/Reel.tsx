"use client";

import { forwardRef, useImperativeHandle, useMemo, useRef } from "react";
import { drawOne } from "~/game/draw";
import { rank } from "~/game/rarity";
import { type BoxDef, type DropDef } from "~/game/types";
import { itemThumb } from "./art";
import { reducedMotion } from "./fx";

// Chromatic Case opens on a reel: a strip of skins drawn from the case's own
// odds runs under a centre line and slows onto the pull.

export type ReelHandle = { spin: (ms: number) => Promise<void>; skip: () => void };

const LEN = 52;
const WIN = 44;
const EASE = [0.12, 0.6, 0.08, 1] as const;

function bezierY(x: number) {
  // Same curve as EASE, solved for the tick loop.
  const [x1, y1, x2, y2] = EASE;
  const cx = 3 * x1,
    bx = 3 * (x2 - x1) - cx,
    ax = 1 - cx - bx;
  const cy = 3 * y1,
    by = 3 * (y2 - y1) - cy,
    ay = 1 - cy - by;
  let t = x;
  for (let i = 0; i < 6; i++) {
    const e = ((ax * t + bx) * t + cx) * t - x;
    const d = (3 * ax * t + 2 * bx) * t + cx;
    if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break;
    t -= e / d;
  }
  t = Math.min(1, Math.max(0, t));
  return ((ay * t + by) * t + cy) * t;
}

const Reel = forwardRef<
  ReelHandle,
  { box: BoxDef; best: DropDef; onTick?: (tier: number) => void }
>(function Reel({ box, best, onTick }, ref) {
  const strip = useMemo(() => {
    const s = Array.from({ length: LEN }, () => drawOne(box));
    s[WIN] = best;
    return s;
  }, [box, best]);

  const viewRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const anim = useRef<Animation | null>(null);
  const tickRef = useRef(onTick);
  tickRef.current = onTick;

  useImperativeHandle(
    ref,
    () => ({
      skip: () => anim.current?.finish(),
      spin: (ms) =>
        new Promise<void>((resolve) => {
          const view = viewRef.current;
          const el = stripRef.current;
          const first = el?.firstElementChild as HTMLElement | null;
          if (!view || !el || !first) return resolve();
          const step =
            first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
          const mid = view.clientWidth / 2;
          const start = mid - step * 2.5;
          const end =
            mid - (WIN * step + first.offsetWidth / 2) +
            (Math.random() - 0.5) * first.offsetWidth * 0.6;
          const instant = reducedMotion();
          const a = el.animate(
            [
              { transform: `translateX(${start}px)` },
              { transform: `translateX(${end}px)` },
            ],
            {
              duration: instant ? 1 : ms,
              easing: `cubic-bezier(${EASE.join(",")})`,
              fill: "forwards",
            },
          );
          anim.current = a;
          let last = -1;
          let raf = 0;
          const loop = () => {
            const t = Number(a.currentTime ?? 0) / ms;
            const x = start + (end - start) * bezierY(Math.min(1, t));
            const i = Math.floor((mid - x) / step);
            if (i !== last && last !== -1) {
              tickRef.current?.(rank(strip[i]?.rarity ?? "common"));
              lineRef.current?.animate(
                [{ transform: "scaleY(1.12)" }, { transform: "scaleY(1)" }],
                { duration: 110 },
              );
            }
            last = i;
            if (a.playState === "running") raf = requestAnimationFrame(loop);
          };
          if (!instant) raf = requestAnimationFrame(loop);
          const done = () => {
            cancelAnimationFrame(raf);
            el.children[WIN]?.setAttribute("data-win", "true");
            resolve();
          };
          a.finished.then(done, done);
        }),
    }),
    [strip],
  );

  return (
    <div ref={viewRef} className="reel" aria-hidden>
      <div ref={stripRef} className="reel-strip">
        {strip.map((d, i) => (
          <div
            key={i}
            className="reel-tile"
            style={{ "--c": `var(--r-${rank(d.rarity)})` }}
          >
            <img
              src={itemThumb(d.id)}
              alt=""
              draggable={false}
              decoding="async"
            />
          </div>
        ))}
      </div>
      <div ref={lineRef} className="reel-line" />
    </div>
  );
});

export default Reel;
