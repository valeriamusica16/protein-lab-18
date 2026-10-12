"use client";

import { useSyncExternalStore } from "react";

const MINUTE = 60_000;
const listeners = new Set<() => void>();
let snapshot = 0;
let timer: ReturnType<typeof setInterval> | undefined;

function currentMinute() {
  return Math.floor(Date.now() / MINUTE) * MINUTE;
}

function getSnapshot() {
  const next = currentMinute();
  if (next !== snapshot) snapshot = next;
  return snapshot;
}

function tick() {
  const previous = snapshot;
  if (getSnapshot() !== previous) listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  timer ??= setInterval(tick, 15_000);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && timer) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

function getServerSnapshot() {
  return 0;
}

export function useNow() {
  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return value === 0 ? null : new Date(value);
}
