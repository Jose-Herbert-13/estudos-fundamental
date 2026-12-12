"use client";

import { useSyncExternalStore } from "react";

type Result = { rounds: number; best: number };
type Progress = { activities: Record<string, Result>; mistakes: number[] };

const storageKey = "clube-do-saber-v1";
const emptyProgress: Progress = { activities: {}, mistakes: [] };
const listeners = new Set<() => void>();
let snapshot = emptyProgress;
let lastStored: string | null | undefined;

function read(): Progress {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (raw !== lastStored) {
      let data = null;
      try {
        data = raw ? JSON.parse(raw) : null;
      } catch {
        // A malformed entry starts a fresh progress record.
      }
      lastStored = raw;
      snapshot = data?.activities && Array.isArray(data.mistakes) ? data : emptyProgress;
    }
  } catch {
    // Keep the in-memory progress when storage is unavailable.
  }
  return snapshot;
}

function publish(update: (current: Progress) => Progress) {
  snapshot = update(read());
  try {
    const raw = JSON.stringify(snapshot);
    window.localStorage.setItem(storageKey, raw);
    lastStored = raw;
  } catch {
    // Practice remains available even when storage is disabled.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) listener();
  }
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress() {
  return useSyncExternalStore(subscribe, read, () => emptyProgress);
}

export function recordAnswer(id: number, correct: boolean) {
  publish((current) => {
    const mistakes = new Set(current.mistakes);
    if (correct) mistakes.delete(id);
    else mistakes.add(id);
    return { ...current, mistakes: [...mistakes] };
  });
}

export function recordRound(path: string, score: number, total: number) {
  publish((current) => {
    const previous = current.activities[path] ?? { rounds: 0, best: 0 };
    return {
      ...current,
      activities: {
        ...current.activities,
        [path]: {
          rounds: previous.rounds + 1,
          best: Math.max(previous.best, Math.round((score / total) * 100)),
        },
      },
    };
  });
}
