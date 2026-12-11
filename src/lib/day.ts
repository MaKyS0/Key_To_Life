// The lyceum day as a whole: facts for the «О лицее» text and the layout of
// the day ribbon. Both come from the bell data, so they stay true when the
// bells are changed in Supabase.
import { periodLabel, type LunchShift, type Period, type PeriodKind, type ScheduleData } from './schedule';

export type DayFacts = {
  /** seconds since midnight */
  firstBell: number;
  lessonsEnd: number;
  lessonCount: number;
  lessonMinutes: number;
  lunches: { shift: LunchShift; start: number; end: number }[];
  etude: { count: number; start: number; end: number; weekdays: number[] } | null;
};

function mostCommon(values: number[]): number {
  const counts = new Map<number, number>();
  values.forEach((v) => counts.set(v, (counts.get(v) ?? 0) + 1));
  return [...counts].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0] ?? 0;
}

export function dayFacts(data: ScheduleData, scheduleId = 'regular'): DayFacts {
  const periods = data.periods.filter((p) => p.scheduleId === scheduleId);
  const lessons = periods.filter((p) => p.kind === 'lesson');
  const etudes = periods.filter((p) => p.kind === 'etude');
  const daytime = periods.filter((p) => p.kind !== 'etude');

  return {
    firstBell: Math.min(...daytime.map((p) => p.start)),
    lessonsEnd: Math.max(...lessons.map((p) => p.end)),
    lessonCount: new Set(lessons.map((p) => p.number)).size,
    lessonMinutes: mostCommon(lessons.map((p) => (p.end - p.start) / 60)),
    lunches: periods
      .filter((p) => p.kind === 'lunch')
      .map((p) => ({ shift: p.lunchShift ?? 1, start: p.start, end: p.end }))
      .sort((a, b) => a.shift - b.shift),
    etude:
      etudes.length === 0
        ? null
        : {
            count: etudes.length,
            start: Math.min(...etudes.map((p) => p.start)),
            end: Math.max(...etudes.map((p) => p.end)),
            weekdays: etudes[0].weekdays,
          },
  };
}

export type RibbonBlock = {
  kind: PeriodKind;
  number: number | null;
  label: string;
  start: number;
  end: number;
  /** percent of the window */
  left: number;
  width: number;
};

/** Periods placed on a from–to window, in percent; clipped to the window. */
export function ribbonBlocks(periods: Period[], from: number, to: number): RibbonBlock[] {
  const span = to - from;
  return periods
    .filter((p) => p.end > from && p.start < to)
    .sort((a, b) => a.start - b.start)
    .map((p) => {
      const start = Math.max(p.start, from);
      const end = Math.min(p.end, to);
      return {
        kind: p.kind,
        number: p.number,
        label: periodLabel(p),
        start: p.start,
        end: p.end,
        left: ((start - from) / span) * 100,
        width: ((end - start) / span) * 100,
      };
    });
}
