'use client';

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import type { LunchShift, ScheduleData } from '@/lib/schedule';
import { DEFAULT_SHIFT, SHIFT_KEY, parseShift } from '@/lib/shift';
import { pageTitle, statusAt, type Status } from '@/lib/status';

type Live = {
  /** Epoch ms, ticking every second; null on the server and during hydration. */
  now: number | null;
  status: Status | null;
  data: ScheduleData;
  shift: LunchShift;
  setShift: (shift: LunchShift) => void;
};

const LiveContext = createContext<Live | null>(null);

// One ticking clock for the whole page, aligned to the start of each second.
let clockNow: number | null = null;
let clockTimer: ReturnType<typeof setTimeout> | undefined;
const clockListeners = new Set<() => void>();

function tick() {
  clockNow = Date.now();
  clockListeners.forEach((l) => l());
  clockTimer = setTimeout(tick, 1000 - (clockNow % 1000) + 5);
}

function subscribeClock(listener: () => void) {
  clockListeners.add(listener);
  if (clockListeners.size === 1) tick();
  return () => {
    clockListeners.delete(listener);
    if (clockListeners.size === 0) clearTimeout(clockTimer);
  };
}

// Lunch shift: localStorage when available, memory otherwise (private mode, blocked storage).
let memoryShift: LunchShift | null = null;
const shiftListeners = new Set<() => void>();

function readShift(): LunchShift {
  if (memoryShift !== null) return memoryShift;
  try {
    return parseShift(window.localStorage.getItem(SHIFT_KEY));
  } catch {
    return DEFAULT_SHIFT;
  }
}

function writeShift(shift: LunchShift) {
  memoryShift = shift;
  try {
    window.localStorage.setItem(SHIFT_KEY, String(shift));
  } catch {
    // Storage is unavailable: the choice lasts until the tab closes.
  }
  shiftListeners.forEach((l) => l());
}

function subscribeShift(listener: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== SHIFT_KEY) return;
    memoryShift = null;
    listener();
  };
  shiftListeners.add(listener);
  window.addEventListener('storage', onStorage);
  return () => {
    shiftListeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

const REFRESH_MS = 15 * 60_000;

export function LiveProvider({ data, children }: { data: ScheduleData; children: ReactNode }) {
  const now = useSyncExternalStore(subscribeClock, () => clockNow, () => null);
  const shift = useSyncExternalStore(subscribeShift, readShift, () => DEFAULT_SHIFT);
  const router = useRouter();

  const status = useMemo(() => (now === null ? null : statusAt(now, data, shift)), [now, data, shift]);

  useEffect(() => {
    if (status) document.title = pageTitle(status);
  }, [status]);

  // Pick up schedule edits from Supabase in a tab that stays open for hours.
  useEffect(() => {
    const id = setInterval(() => router.refresh(), REFRESH_MS);
    return () => clearInterval(id);
  }, [router]);

  const value = useMemo(() => ({ now, status, data, shift, setShift: writeShift }), [now, status, data, shift]);
  return <LiveContext.Provider value={value}>{children}</LiveContext.Provider>;
}

export function useLive(): Live {
  const live = useContext(LiveContext);
  if (!live) throw new Error('useLive must be used inside <LiveProvider>');
  return live;
}
