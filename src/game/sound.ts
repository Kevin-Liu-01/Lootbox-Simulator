"use client";

import { soundOn } from "./store";

// Every sound is synthesized, so the game ships no audio files.
let ctx: AudioContext | null = null;
let lastTick = 0;

function create() {
  if (ctx || typeof window === "undefined") return ctx;
  const AC =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (AC) ctx = new AC();
  return ctx;
}

/** Building an AudioContext takes about 130 ms, so do it while the page is idle.
 *  It starts suspended; a press resumes it, as iOS requires. */
export function warmAudio() {
  if (typeof window === "undefined" || !soundOn()) return () => undefined;
  const idle =
    window.requestIdleCallback ??
    ((cb: () => void) => window.setTimeout(cb, 1200));
  const cancel = window.cancelIdleCallback ?? window.clearTimeout;
  const id = idle(() => create(), { timeout: 3000 });
  return () => cancel(id);
}

function audio() {
  if (!soundOn()) return null;
  const a = create();
  if (a?.state === "suspended") void a.resume();
  return a;
}

function tone(
  freq: number,
  at: number,
  dur: number,
  gain: number,
  type: OscillatorType = "sine",
) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime + at;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

/** Wakes the audio context inside a press handler. */
export const primeAudio = () => void audio();

/** The needle clicking past a segment. */
export function tick(rank: number) {
  const now = performance.now();
  if (now - lastTick < 28) return;
  lastTick = now;
  tone(1400 + rank * 140, 0, 0.035, 0.05, "triangle");
}

/** A tap on the star drop. */
export const tap = (step: number) =>
  tone(330 * Math.pow(1.122, step * 2), 0, 0.16, 0.12, "triangle");

/** The needle locking onto a pull. */
export function land(rank: number) {
  tone(110, 0, 0.22, 0.22, "sine");
  tone(220, 0, 0.12, 0.08, "square");
  const scale = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568];
  for (let i = 0; i <= rank; i++)
    tone(scale[i]!, 0.08 + i * 0.07, 0.5 + i * 0.08, 0.07, "triangle");
}
