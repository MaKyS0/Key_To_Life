import { createClient } from '@supabase/supabase-js';
import { FALLBACK_DATA } from './fallback';
import type { LunchShift, PeriodKind, ScheduleData, SpecialDay } from './schedule';
import { parseHHMM } from './time';

export type PeriodRow = {
  schedule_id: string;
  kind: PeriodKind;
  number: number | null;
  starts_at: string;
  ends_at: string;
  lunch_shift: LunchShift | null;
  title: string | null;
  weekdays: number[];
};

export type SpecialDayRow = {
  starts_on: string;
  ends_on: string;
  kind: SpecialDay['kind'];
  title: string;
  schedule_id: string | null;
};

export type Rows = {
  schedules: { id: string; title: string }[];
  periods: PeriodRow[];
  special_days: SpecialDayRow[];
};

export function mapRows(rows: Rows): ScheduleData {
  return {
    schedules: rows.schedules.map(({ id, title }) => ({ id, title })),
    periods: rows.periods.map((r) => ({
      scheduleId: r.schedule_id,
      kind: r.kind,
      number: r.number,
      start: parseHHMM(r.starts_at),
      end: parseHHMM(r.ends_at),
      lunchShift: r.lunch_shift,
      title: r.title,
      weekdays: r.weekdays,
    })),
    specialDays: rows.special_days.map((r) => ({
      startsOn: r.starts_on,
      endsOn: r.ends_on,
      kind: r.kind,
      title: r.title,
      scheduleId: r.schedule_id,
    })),
  };
}

async function fetchFromSupabase(): Promise<Rows> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw new Error('Supabase is not configured (SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY)');

  const db = createClient(url, key, { auth: { persistSession: false } });
  const [schedules, periods, specialDays] = await Promise.all([
    db.from('schedules').select('id, title'),
    db.from('periods').select('schedule_id, kind, number, starts_at, ends_at, lunch_shift, title, weekdays'),
    db.from('special_days').select('starts_on, ends_on, kind, title, schedule_id'),
  ]);
  const error = schedules.error ?? periods.error ?? specialDays.error;
  if (error) throw new Error(error.message);
  return {
    schedules: schedules.data ?? [],
    periods: (periods.data ?? []) as PeriodRow[],
    special_days: (specialDays.data ?? []) as SpecialDayRow[],
  };
}

const TIMEOUT_MS = 8000;

async function withTimeout<T>(work: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Supabase did not answer in ${ms} ms`)), ms);
  });
  try {
    return await Promise.race([work, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

/** Reads the schedule from Supabase; any failure or a hung request returns the built-in copy. */
export async function getScheduleData(
  fetchRows: () => Promise<Rows> = fetchFromSupabase,
  timeoutMs = TIMEOUT_MS,
): Promise<ScheduleData> {
  try {
    const rows = await withTimeout(fetchRows(), timeoutMs);
    if (rows.periods.length === 0) throw new Error('No periods in the database');
    return mapRows(rows);
  } catch (e) {
    console.error('[qonyrau] using built-in schedule:', e instanceof Error ? e.message : e);
    return FALLBACK_DATA;
  }
}
