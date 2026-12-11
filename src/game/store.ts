"use client";

import { useSyncExternalStore } from "react";
import { BOX_BY_NAME, DROP_BY_NAME } from "./draw";
import {
  type BoxDef,
  type DropDef,
  type OwnedBox,
  type OwnedItem,
} from "./types";

// Saves live in the same localStorage keys the first version used, so a
// returning player keeps every box and item. Old entries carried whole objects;
// only `id` and `name` are read, and new writes store just those two fields.
const BOXES_KEY = "lootboxInventory";
const ITEMS_KEY = "collectedItems";
const SOUND_KEY = "lootbox:sound";

export type Save = {
  boxes: readonly OwnedBox[];
  items: readonly OwnedItem[];
  sound: boolean;
};

const EMPTY: Save = { boxes: [], items: [], sound: true };
let save: Save = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function readList(key: string, known: (name: string) => boolean) {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (!Array.isArray(raw)) return [];
    return raw.flatMap((e: unknown) => {
      if (typeof e !== "object" || e === null) return [];
      const { id, name } = e as { id?: unknown; name?: unknown };
      if (typeof name !== "string" || !known(name)) return [];
      return [{ id: typeof id === "string" ? id : uid(), name }];
    });
  } catch {
    return [];
  }
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  save = {
    boxes: readList(BOXES_KEY, (n) => BOX_BY_NAME.has(n)),
    items: readList(ITEMS_KEY, (n) => DROP_BY_NAME.has(n)),
    sound: localStorage.getItem(SOUND_KEY) !== "off",
  };
}

function commit(next: Save) {
  const prev = save;
  save = next;
  try {
    if (next.boxes !== prev.boxes)
      localStorage.setItem(BOXES_KEY, JSON.stringify(next.boxes));
    if (next.items !== prev.items)
      localStorage.setItem(ITEMS_KEY, JSON.stringify(next.items));
    if (next.sound !== prev.sound)
      localStorage.setItem(SOUND_KEY, next.sound ? "on" : "off");
  } catch {
    // Storage is full or blocked; the session still plays from memory.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== BOXES_KEY && e.key !== ITEMS_KEY && e.key !== SOUND_KEY)
      return;
    loaded = false;
    load();
    listeners.forEach((l) => l());
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

const getSnapshot = () => {
  load();
  return save;
};
const getServerSnapshot = () => EMPTY;

/** The saved game. Renders the empty save on the server and during hydration. */
export const useSave = () =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

export const uid = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

export function addBoxes(box: BoxDef, count: number) {
  const added = Array.from({ length: count }, () => ({
    id: uid(),
    name: box.name,
  }));
  commit({ ...save, boxes: [...save.boxes, ...added] });
}

/** Removes boxes and returns an undo. */
export function discardBoxes(
  predicate: (b: OwnedBox) => boolean,
  limit = Infinity,
) {
  const removed: OwnedBox[] = [];
  const kept: OwnedBox[] = [];
  for (let i = save.boxes.length - 1; i >= 0; i--) {
    const b = save.boxes[i]!;
    if (removed.length < limit && predicate(b)) removed.push(b);
    else kept.push(b);
  }
  kept.reverse();
  commit({ ...save, boxes: kept });
  return {
    count: removed.length,
    undo: () =>
      commit({ ...save, boxes: [...save.boxes, ...removed.reverse()] }),
  };
}

/** Spends one box and saves what it held. With none held the box is free, so
 *  there is always one to open. Returns the pulled items. */
export function openBox(box: BoxDef, drops: readonly DropDef[]) {
  const idx = save.boxes.findLastIndex((b) => b.name === box.name);
  const pulled = drops.map((d) => ({ id: uid(), name: d.name }));
  commit({
    ...save,
    boxes: idx < 0 ? save.boxes : save.boxes.filter((_, i) => i !== idx),
    items: [...save.items, ...pulled],
  });
  return pulled;
}

/** Removes one saved item and returns an undo. */
export function discardItem(id: string) {
  const item = save.items.find((i) => i.id === id);
  commit({ ...save, items: save.items.filter((i) => i.id !== id) });
  return () => {
    if (item) commit({ ...save, items: [...save.items, item] });
  };
}

export const setSound = (on: boolean) => commit({ ...save, sound: on });
export const soundOn = () => save.sound;
