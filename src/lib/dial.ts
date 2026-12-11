import type { PeriodKind, Segment } from './schedule';

const HOUR = 3600;

export type ArcState = 'past' | 'elapsed' | 'left' | 'future';
export type DialArc = { start: number; end: number; kind: PeriodKind; state: ArcState };

/** Start of the 12 hours the ring shows: the school day until 18:00, the evening (etude) after. */
export function dialWindowStart(seconds: number): number {
  return seconds < 18 * HOUR ? 6 * HOUR : 12 * HOUR;
}

/** The day's periods as ring arcs, clipped to the 12-hour window; the current one is split at `seconds`. */
export function dialArcs(plan: Segment[], seconds: number): DialArc[] {
  const from = dialWindowStart(seconds);
  const to = from + 12 * HOUR;
  const arcs: DialArc[] = [];
  for (const seg of plan) {
    if (seg.type !== 'period') continue;
    const start = Math.max(seg.start, from);
    const end = Math.min(seg.end, to);
    if (start >= end) continue;
    const kind = seg.kind;
    if (end <= seconds) arcs.push({ start, end, kind, state: 'past' });
    else if (start > seconds) arcs.push({ start, end, kind, state: 'future' });
    else {
      if (seconds > start) arcs.push({ start, end: seconds, kind, state: 'elapsed' });
      arcs.push({ start: seconds, end, kind, state: 'left' });
    }
  }
  return arcs;
}

/** Degrees clockwise from 12 o'clock on a 12-hour face. */
export function hourAngle(seconds: number): number {
  return ((seconds / HOUR) % 12) * 30;
}

export function handAngles(seconds: number): { hour: number; minute: number; second: number } {
  return {
    hour: hourAngle(seconds),
    minute: ((seconds % HOUR) / HOUR) * 360,
    second: Math.floor(seconds % 60) * 6,
  };
}
