import { weekdayOf } from './time';

export type PeriodKind = 'registration' | 'lesson' | 'lunch' | 'etude';
export type LunchShift = 1 | 2;

export type Period = {
  scheduleId: string;
  kind: PeriodKind;
  number: number | null;
  /** seconds since midnight */
  start: number;
  end: number;
  /** null = the same for both lunch shifts */
  lunchShift: LunchShift | null;
  title: string | null;
  /** 1 = Monday … 7 = Sunday */
  weekdays: number[];
};

export type SpecialDay = {
  startsOn: string;
  endsOn: string;
  kind: 'holiday' | 'vacation' | 'schedule';
  title: string;
  scheduleId: string | null;
};

export type ScheduleData = {
  schedules: { id: string; title: string }[];
  periods: Period[];
  specialDays: SpecialDay[];
};

export type GapKind = 'break' | 'big-break' | 'pause' | 'free';

export type Segment =
  | { type: 'period'; kind: PeriodKind; number: number | null; label: string; start: number; end: number; weekdays: number[] }
  | { type: 'gap'; kind: GapKind; label: string; start: number; end: number };

export type DayInfo =
  | { type: 'school'; scheduleId: string; scheduleTitle: string; special: SpecialDay | null }
  | { type: 'off'; reason: 'weekend' | 'holiday' | 'vacation'; title: string | null };

const SCHOOL_WEEKDAYS = [1, 2, 3, 4, 5];
const DEFAULT_SCHEDULE = 'regular';
const ROMAN = ['I', 'II', 'III', 'IV'];

export function periodLabel(p: Pick<Period, 'kind' | 'number' | 'title'>): string {
  if (p.title) return p.title;
  switch (p.kind) {
    case 'registration':
      return 'Регистрация';
    case 'lunch':
      return 'Обед';
    case 'lesson':
      return `${p.number}-й урок`;
    case 'etude':
      return p.number ? `Этюд ${ROMAN[p.number - 1] ?? p.number}` : 'Этюд';
  }
}

function gapBetween(prev: Period, next: Period): Segment {
  const minutes = (next.start - prev.end) / 60;
  const base = { type: 'gap' as const, start: prev.end, end: next.start };
  if (minutes > 60) return { ...base, kind: 'free', label: 'Свободное время' };
  if (prev.kind === 'etude' && next.kind === 'etude') return { ...base, kind: 'pause', label: 'Перерыв' };
  if (minutes >= 20) return { ...base, kind: 'big-break', label: 'Большая перемена' };
  return { ...base, kind: 'break', label: 'Перемена' };
}

/** Sorts periods and inserts the gaps between them. */
export function buildSegments(periods: Period[]): Segment[] {
  const sorted = [...periods].sort((a, b) => a.start - b.start);
  const out: Segment[] = [];
  sorted.forEach((p, i) => {
    const prev = sorted[i - 1];
    if (prev && p.start > prev.end) out.push(gapBetween(prev, p));
    out.push({ type: 'period', kind: p.kind, number: p.number, label: periodLabel(p), start: p.start, end: p.end, weekdays: p.weekdays });
  });
  return out;
}

function specialOn(date: string, data: ScheduleData): SpecialDay | null {
  return data.specialDays.find((d) => d.startsOn <= date && date <= d.endsOn) ?? null;
}

export function resolveDay(date: string, data: ScheduleData): DayInfo {
  const special = specialOn(date, data);
  if (special?.kind === 'holiday' || special?.kind === 'vacation') {
    return { type: 'off', reason: special.kind, title: special.title };
  }
  if (!SCHOOL_WEEKDAYS.includes(weekdayOf(date))) return { type: 'off', reason: 'weekend', title: null };

  const scheduleId = special?.scheduleId ?? DEFAULT_SCHEDULE;
  const scheduleTitle = data.schedules.find((s) => s.id === scheduleId)?.title ?? '';
  return { type: 'school', scheduleId, scheduleTitle, special };
}

export function periodsFor(scheduleId: string, data: ScheduleData, shift: LunchShift): Period[] {
  return data.periods.filter((p) => p.scheduleId === scheduleId && (p.lunchShift === null || p.lunchShift === shift));
}

export function dayPlan(date: string, data: ScheduleData, shift: LunchShift): Segment[] {
  const day = resolveDay(date, data);
  if (day.type === 'off') return [];
  const weekday = weekdayOf(date);
  return buildSegments(periodsFor(day.scheduleId, data, shift).filter((p) => p.weekdays.includes(weekday)));
}

export function upcomingSpecialDays(date: string, data: ScheduleData, limit: number): SpecialDay[] {
  return data.specialDays
    .filter((d) => d.endsOn >= date)
    .sort((a, b) => a.startsOn.localeCompare(b.startsOn))
    .slice(0, limit);
}
