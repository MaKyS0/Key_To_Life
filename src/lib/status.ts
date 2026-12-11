import { formatCountdown } from './format';
import { dayPlan, resolveDay, type DayInfo, type LunchShift, type ScheduleData, type Segment } from './schedule';
import { addDays, lyceumMoment, toEpochMs } from './time';

export type NextSchoolDay = { date: string; startsAtMs: number; secondsLeft: number };

export type Status =
  | { type: 'before'; date: string; first: Segment; secondsLeft: number }
  | {
      type: 'segment';
      date: string;
      segment: Segment;
      secondsLeft: number;
      progress: number;
      next: Segment | null;
      lunch: Segment | null;
      untilLunch: number | null;
      plan: Segment[];
    }
  | { type: 'after'; date: string; next: NextSchoolDay | null }
  | { type: 'off'; date: string; day: Extract<DayInfo, { type: 'off' }>; next: NextSchoolDay | null };

const SEARCH_DAYS = 400;

export function findNextSchoolDay(afterDate: string, data: ScheduleData, shift: LunchShift, nowMs: number): NextSchoolDay | null {
  for (let i = 1; i <= SEARCH_DAYS; i++) {
    const date = addDays(afterDate, i);
    const plan = dayPlan(date, data, shift);
    if (plan.length > 0) {
      const startsAtMs = toEpochMs(date, plan[0].start);
      return { date, startsAtMs, secondsLeft: (startsAtMs - nowMs) / 1000 };
    }
  }
  return null;
}

export function statusAt(epochMs: number, data: ScheduleData, shift: LunchShift): Status {
  const { date, seconds } = lyceumMoment(epochMs);
  const day = resolveDay(date, data);
  if (day.type === 'off') return { type: 'off', date, day, next: findNextSchoolDay(date, data, shift, epochMs) };

  const plan = dayPlan(date, data, shift);
  if (plan.length > 0 && seconds < plan[0].start) {
    return { type: 'before', date, first: plan[0], secondsLeft: plan[0].start - seconds };
  }

  // A segment is current while start <= t < end, so at the bell the next one takes over.
  const i = plan.findIndex((s) => s.start <= seconds && seconds < s.end);
  if (i === -1) return { type: 'after', date, next: findNextSchoolDay(date, data, shift, epochMs) };

  const segment = plan[i];
  const lunch = plan.find((s) => s.type === 'period' && s.kind === 'lunch') ?? null;
  return {
    type: 'segment',
    date,
    segment,
    secondsLeft: segment.end - seconds,
    progress: (seconds - segment.start) / (segment.end - segment.start),
    next: plan[i + 1] ?? null,
    lunch,
    untilLunch: lunch && seconds < lunch.start ? lunch.start - seconds : null,
    plan,
  };
}

const NAME = 'Қоңырау';

export function pageTitle(status: Status): string {
  if (status.type === 'segment') return `${formatCountdown(status.secondsLeft)} · ${status.segment.label} — ${NAME}`;
  if (status.type === 'before') return `${formatCountdown(status.secondsLeft)} · до начала дня — ${NAME}`;
  return NAME;
}
