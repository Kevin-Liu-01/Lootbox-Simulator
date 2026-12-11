"use client";

import Link from "next/link";
import {
  GithubIcon,
  MinusIcon,
  PlusIcon,
  Trash2Icon,
  Volume2Icon,
  VolumeXIcon,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BOXES } from "~/game/catalog";
import { BOX_BY_ID, draw, formatOdds, oddsOf } from "~/game/draw";
import { rarityVar } from "~/game/rarity";
import { primeAudio, warmAudio } from "~/game/sound";
import {
  addBoxes,
  discardBoxes,
  discardItem,
  openBox,
  setSound,
  uid,
  useSave,
} from "~/game/store";
import { type BoxDef, type DropDef } from "~/game/types";
import { boxArt, worldArt } from "./art";
import BoxRail from "./BoxRail";
import Ceremony from "./Ceremony";
import Collection from "./Collection";
import DropTable from "./DropTable";
import { preloadFx } from "./fx";
import ItemSheet from "./ItemSheet";
import OddsRing from "./OddsRing";

type View = "boxes" | "collection";
type Pull = { key: string; box: BoxDef; drops: DropDef[] };
type Toast = { key: string; text: string; undo: () => void };

const MAX_ADD = 20;
const START = BOX_BY_ID.get("aether-gate") ?? BOXES[0]!;

export default function Game() {
  const save = useSave();
  const [view, setView] = useState<View>("boxes");
  const [boxId, setBoxId] = useState(START.id);
  const [qty, setQty] = useState(1);
  const [pointed, setPointed] = useState<string | null>(null);
  const [pull, setPull] = useState<Pull | null>(null);
  const [sheet, setSheet] = useState<{ drop: DropDef; box: BoxDef } | null>(
    null,
  );
  const [toast, setToast] = useState<Toast | null>(null);
  const [discardOpen, setDiscardOpen] = useState(false);
  const openRef = useRef<HTMLButtonElement>(null);

  const box = BOX_BY_ID.get(boxId) ?? START;

  const boxCounts = useMemo(() => {
    const m = new Map<string, number>();
    for (const b of save.boxes) m.set(b.name, (m.get(b.name) ?? 0) + 1);
    return m;
  }, [save.boxes]);
  const held = useMemo(() => {
    const m = new Map<string, number>();
    for (const i of save.items) m.set(i.name, (m.get(i.name) ?? 0) + 1);
    return m;
  }, [save.items]);
  const owned = boxCounts.get(box.name) ?? 0;

  useEffect(() => warmAudio(), [save.sound]);
  useEffect(() => {
    const idle =
      window.requestIdleCallback ??
      ((cb: () => void) => window.setTimeout(cb, 1500));
    idle(preloadFx);
  }, []);

  const notify = useCallback(
    (text: string, undo: () => void) => setToast({ key: uid(), text, undo }),
    [],
  );
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(t);
  }, [toast]);

  const select = useCallback((id: string) => {
    setBoxId(id);
    setPointed(null);
    setDiscardOpen(false);
  }, []);

  const open = useCallback((b: BoxDef) => {
    primeAudio();
    const drops = draw(b);
    openBox(b, drops);
    setPull({ key: uid(), box: b, drops });
  }, []);

  const addRandom = useCallback(() => {
    const b = BOXES[Math.floor(Math.random() * BOXES.length)]!;
    addBoxes(b, 1);
    select(b.id);
  }, [select]);

  const discardOne = () => {
    const r = discardBoxes((b) => b.name === box.name, 1);
    setDiscardOpen(false);
    if (r.count) notify(`Discarded ${box.name}`, r.undo);
  };
  const discardAll = () => {
    const r = discardBoxes(() => true);
    setDiscardOpen(false);
    if (r.count) notify(`Discarded ${r.count} boxes`, r.undo);
  };

  const showDrop = useCallback(
    (drop: DropDef, b: BoxDef) => setSheet({ drop, box: b }),
    [],
  );
  const showTableDrop = useCallback(
    (drop: DropDef) => setSheet({ drop, box }),
    [box],
  );
  const discardHeld = () => {
    if (!sheet) return;
    const item = save.items.findLast((i) => i.name === sheet.drop.name);
    if (!item) return;
    notify(`Discarded ${sheet.drop.name}`, discardItem(item.id));
  };

  const undoToast = toast && (
    <UndoToast
      key={toast.key}
      text={toast.text}
      onUndo={() => {
        toast.undo();
        setToast(null);
      }}
    />
  );

  const pointedDrop = pointed
    ? box.drops.find((d) => d.id === pointed)
    : undefined;
  const lit = useMemo(
    () => (pointed ? new Set([pointed]) : undefined),
    [pointed],
  );

  return (
    <div style={{ "--hue": view === "boxes" ? box.hue : 285 }}>
      <div className="world" aria-hidden>
        {BOXES.map((b) => (
          <img
            key={b.id}
            src={worldArt(b.id)}
            alt=""
            data-on={view === "boxes" && b.id === box.id}
          />
        ))}
      </div>

      <header
        className="fixed inset-x-0 top-0 z-30 flex h-16 items-center gap-3 px-3 sm:px-6"
        style={{
          background:
            "linear-gradient(oklch(0.155 0.03 285 / 0.92) 55%, transparent)",
        }}
      >
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label="Lootbox Simulator"
        >
          <Mark />
          <span className="hidden text-lg font-extrabold sm:inline">
            Lootbox Simulator
          </span>
        </Link>
        <Tabs view={view} onView={setView} pulls={save.items.length} />
        <div className="ml-auto flex items-center gap-1">
          <a
            href="https://www.kevinliu.studio"
            className="hidden px-2 text-sm font-semibold text-ink-3 transition-colors hover:text-ink md:inline"
          >
            Kevin Liu
          </a>
          <a
            href="https://github.com/Kevin-Liu-01/Lootbox-Simulator"
            className="icon-btn hidden md:inline-grid"
            aria-label="Source on GitHub"
          >
            <GithubIcon size={19} />
          </a>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setSound(!save.sound)}
            aria-label={save.sound ? "Mute" : "Unmute"}
            aria-pressed={!save.sound}
          >
            {save.sound ? <Volume2Icon size={20} /> : <VolumeXIcon size={20} />}
          </button>
        </div>
      </header>

      {view === "boxes" ? (
        <main className="relative z-10 grid min-h-[100dvh] grid-cols-1 content-start gap-y-5 px-4 pb-36 pt-20 lg:h-[100dvh] lg:grid-cols-[minmax(0,1fr)_var(--odds)_minmax(0,1fr)] lg:content-center lg:items-center lg:gap-x-10 lg:px-12 lg:pb-[104px] lg:pt-16">
          <section
            className="order-2 lg:order-1 lg:pb-10"
            aria-label={box.name}
          >
            <h1
              key={box.id}
              className="text-[40px] font-extrabold leading-[1.02] sm:text-5xl xl:text-6xl"
              style={{ animation: "rise 300ms var(--ease-out)" }}
            >
              {box.name}
            </h1>
            <p className="mt-2 text-base font-semibold text-ink-3">
              {box.game}
            </p>

            <div className="mt-6 flex max-w-[380px] flex-col gap-3">
              <button
                ref={openRef}
                type="button"
                className="btn btn-go h-[60px] w-full text-[19px]"
                onClick={() => open(box)}
              >
                Open
                <span className="tabular text-base opacity-70">
                  {Math.max(owned, 1)}
                </span>
              </button>
              <div className="flex gap-2">
                <div className="flex h-[52px] items-center rounded-m bg-white/[0.06] p-1 [box-shadow:inset_0_0_0_1px_var(--line)]">
                  <button
                    type="button"
                    className="icon-btn h-11 w-10 rounded-[12px]"
                    aria-label="Fewer"
                    onClick={() => setQty((q) => (q === 1 ? MAX_ADD : q - 1))}
                  >
                    <MinusIcon size={18} />
                  </button>
                  <span
                    className="tabular w-7 text-center text-lg font-semibold"
                    aria-live="polite"
                  >
                    {qty}
                  </span>
                  <button
                    type="button"
                    className="icon-btn h-11 w-10 rounded-[12px]"
                    aria-label="More"
                    onClick={() => setQty((q) => Math.min(q + 1, MAX_ADD))}
                  >
                    <PlusIcon size={18} />
                  </button>
                </div>
                <button
                  type="button"
                  className="btn btn-quiet flex-1"
                  onClick={() => addBoxes(box, qty)}
                >
                  Add
                </button>
                <div className="relative">
                  <button
                    type="button"
                    className="btn btn-quiet w-[52px] px-0"
                    aria-label="Discard boxes"
                    aria-expanded={discardOpen}
                    disabled={save.boxes.length === 0}
                    onClick={() => setDiscardOpen((o) => !o)}
                  >
                    <Trash2Icon size={18} />
                  </button>
                  {discardOpen && (
                    <Popover onClose={() => setDiscardOpen(false)}>
                      <button
                        type="button"
                        disabled={owned === 0}
                        onClick={discardOne}
                      >
                        Discard One
                      </button>
                      <button type="button" onClick={discardAll}>
                        Discard All
                        <span className="tabular text-ink-3">
                          {save.boxes.length}
                        </span>
                      </button>
                    </Popover>
                  )}
                </div>
              </div>
            </div>
          </section>

          <div className="ring-fit order-1 flex flex-col items-center lg:order-2">
            <OddsRing box={box} lit={lit} onPoint={setPointed}>
              <img
                key={box.id}
                src={boxArt(box.id)}
                alt=""
                draggable={false}
                className="h-[82%] w-[82%] object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]"
                style={{ animation: "rise 360ms var(--ease-out)" }}
              />
            </OddsRing>
            <p
              className="mt-3 flex h-6 items-baseline gap-3 text-[15px] font-semibold"
              aria-live="polite"
            >
              {pointedDrop && (
                <>
                  <span style={{ color: rarityVar(pointedDrop.rarity) }}>
                    {pointedDrop.name}
                  </span>
                  <span className="tabular text-ink-2">
                    {formatOdds(oddsOf(box, pointedDrop))}
                  </span>
                </>
              )}
            </p>
          </div>

          <aside
            className="order-3 lg:max-h-[calc(100dvh-200px)] lg:overflow-y-auto lg:py-6 lg:[mask-image:linear-gradient(transparent,black_24px,black_calc(100%-24px),transparent)]"
            aria-label="Drop table"
          >
            <DropTable
              box={box}
              pointed={pointed}
              onPoint={setPointed}
              onOpen={showTableDrop}
            />
            <Credit className="mt-10 lg:hidden" />
          </aside>
        </main>
      ) : (
        <>
          <Collection held={held} onOpen={showDrop} />
          <Credit className="relative z-10 px-4 pb-10 sm:px-8 lg:px-12" />
        </>
      )}

      {view === "boxes" && (
        <div
          className="fixed inset-x-0 bottom-0 z-20"
          style={{
            paddingBottom: "max(8px, env(safe-area-inset-bottom))",
            background: "linear-gradient(transparent, var(--ground) 28%)",
          }}
        >
          <BoxRail
            selected={box.id}
            counts={boxCounts}
            onSelect={select}
            onRandom={addRandom}
          />
        </div>
      )}

      {pull && (
        <Ceremony
          key={pull.key}
          box={pull.box}
          drops={pull.drops}
          left={boxCounts.get(pull.box.name) ?? 0}
          onAgain={() => open(pull.box)}
          onDone={() => {
            setPull(null);
            openRef.current?.focus();
          }}
          onItem={(d) => setSheet({ drop: d, box: pull.box })}
        />
      )}

      <ItemSheet
        entry={sheet}
        owned={sheet ? (held.get(sheet.drop.name) ?? 0) : 0}
        onClose={() => setSheet(null)}
        onDiscard={discardHeld}
      >
        {sheet && undoToast}
      </ItemSheet>
      {!sheet && undoToast}
    </div>
  );
}

/** Lives in the top layer. While an item sheet is open it renders inside the
 *  sheet's dialog, because a modal dialog makes everything outside it inert,
 *  top layer included; the sheet opens in a layout effect, before this one
 *  shows, so the toast stacks above it. */
function UndoToast({ text, onUndo }: { text: string; onUndo: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (el && "showPopover" in el) el.showPopover();
  }, []);
  return (
    <div
      ref={ref}
      popover="manual"
      role="status"
      className="toast fixed left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-m bg-raised py-2 pl-4 pr-2 text-[15px] font-semibold text-ink [box-shadow:inset_0_0_0_1px_var(--line),0_16px_40px_-12px_rgba(0,0,0,0.7)]"
      style={{
        bottom: "calc(max(8px, env(safe-area-inset-bottom)) + 96px)",
        animation: "rise 220ms var(--ease-out)",
      }}
    >
      {text}
      <button
        type="button"
        className="h-9 rounded-[8px] px-3 text-accent transition-colors hover:bg-white/10"
        onClick={onUndo}
      >
        Undo
      </button>
    </div>
  );
}

function Tabs({
  view,
  onView,
  pulls,
}: {
  view: View;
  onView: (v: View) => void;
  pulls: number;
}) {
  return (
    <div
      role="tablist"
      className="relative ml-1 grid grid-cols-2 rounded-m bg-white/[0.06] p-1 [box-shadow:inset_0_0_0_1px_var(--line)] sm:ml-4"
    >
      <span
        aria-hidden
        className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-[12px] bg-white/[0.12] transition-transform duration-[240ms] ease-out"
        style={{
          transform: view === "collection" ? "translateX(100%)" : undefined,
        }}
      />
      {(["boxes", "collection"] as const).map((v) => (
        <button
          key={v}
          type="button"
          role="tab"
          aria-selected={view === v}
          onClick={() => onView(v)}
          className={`relative flex h-9 items-center justify-center gap-2 rounded-[12px] px-3 text-[15px] font-bold transition-colors duration-150 sm:px-4 ${view === v ? "text-ink" : "text-ink-3 hover:text-ink-2"}`}
        >
          {v === "boxes" ? "Boxes" : "Collection"}
          {v === "collection" && pulls > 0 && (
            <span className="tabular text-xs font-medium text-ink-3">
              {pulls}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

function Popover({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const away = (e: PointerEvent) => {
      if (!ref.current?.parentElement?.contains(e.target as Node)) onClose();
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [onClose]);
  return (
    <div
      ref={ref}
      className="absolute bottom-[calc(100%+8px)] right-0 z-30 flex w-48 flex-col rounded-m bg-raised p-1.5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] [box-shadow:inset_0_0_0_1px_var(--line)] [&>button:disabled]:opacity-40 [&>button:hover:enabled]:bg-white/10 [&>button]:flex [&>button]:h-10 [&>button]:items-center [&>button]:justify-between [&>button]:rounded-s [&>button]:px-3 [&>button]:text-[15px] [&>button]:font-semibold"
      style={{ animation: "rise 180ms var(--ease-out)" }}
    >
      {children}
    </div>
  );
}

function Credit({ className = "" }: { className?: string }) {
  return (
    <p
      className={`flex items-center gap-4 text-sm font-semibold text-ink-3 ${className}`}
    >
      <a
        href="https://www.kevinliu.studio"
        className="transition-colors hover:text-ink"
      >
        Kevin Liu
      </a>
      <a
        href="https://github.com/Kevin-Liu-01/Lootbox-Simulator"
        className="flex items-center gap-1.5 transition-colors hover:text-ink"
      >
        <GithubIcon size={15} />
        Source
      </a>
    </p>
  );
}

/** The game's mark: the odds ring, one arc per rarity. */
function Mark() {
  const spans = [34, 22, 16, 12, 9, 7];
  let a = 0;
  return (
    <svg viewBox="-20 -20 40 40" width={30} height={30} aria-hidden>
      {spans.map((s, i) => {
        const a0 = a + 4;
        const a1 = a + (s / 100) * 360 - 4;
        a += (s / 100) * 360;
        const p = (deg: number) =>
          `${(16 * Math.sin((deg * Math.PI) / 180)).toFixed(2)} ${(-16 * Math.cos((deg * Math.PI) / 180)).toFixed(2)}`;
        return (
          <path
            key={i}
            d={`M${p(a0)}A16 16 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1)}`}
            fill="none"
            stroke={`var(--r-${i})`}
            strokeWidth={6}
            strokeLinecap="round"
          />
        );
      })}
      <circle r={5} fill="var(--ink)" />
    </svg>
  );
}
