// Lyceum time: Kazakhstan has been a single UTC+5 zone with no DST since 2024.
// Everything here works on epoch milliseconds and UTC getters only, so the
// device's own timezone never leaks in.

export const LYCEUM_OFFSET_MS = 5 * 3600_000;
const DAY_MS = 86_400_000;

export type LyceumMoment = {
  /** YYYY-MM-DD in lyceum time */
  date: string;
  /** 1 = Monday … 7 = Sunday */
  weekday: number;
  /** seconds since lyceum midnight */
  seconds: number;
};

const pad = (n: number) => String(n).padStart(2, '0');

function isoDate(d: Date): string {
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

function dateStartUtc(date: string): number {
  const [y, m, d] = date.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

export function lyceumMoment(epochMs: number): LyceumMoment {
  const shifted = new Date(epochMs + LYCEUM_OFFSET_MS);
  const date = isoDate(shifted);
  return {
    date,
    weekday: weekdayOf(date),
    seconds: (epochMs + LYCEUM_OFFSET_MS - dateStartUtc(date)) / 1000,
  };
}

export function toEpochMs(date: string, seconds: number): number {
  return dateStartUtc(date) + seconds * 1000 - LYCEUM_OFFSET_MS;
}

export function addDays(date: string, n: number): string {
  return isoDate(new Date(dateStartUtc(date) + n * DAY_MS));
}

export function weekdayOf(date: string): number {
  return new Date(dateStartUtc(date)).getUTCDay() || 7;
}

export function parseHHMM(t: string): number {
  const [h, m, s = 0] = t.split(':').map(Number);
  return h * 3600 + m * 60 + s;
}
