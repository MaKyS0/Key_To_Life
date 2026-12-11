import { formatCountdown, formatDateRu, formatDuration, formatTime, offDayTitle } from './format';
import type { Segment } from './schedule';
import type { NextSchoolDay, Status } from './status';
import { lyceumMoment } from './time';

/** The lyceum's "right now" in one line: what is on, when it changes, how long is left. */
export type NowLine = {
  title: string;
  detail: string;
  /** Countdown or time until the next school day; null when nothing is known. */
  big: string | null;
  /** True while the school day is running (or about to start). */
  live: boolean;
};

const lower = (label: string) => label.charAt(0).toLowerCase() + label.slice(1);

function title(seg: Segment): string {
  if (seg.type === 'period' && (seg.kind === 'lesson' || seg.kind === 'etude')) return `Идёт ${lower(seg.label)}`;
  return `Сейчас ${lower(seg.label)}`;
}

function detail(seg: Segment, next: Segment | null): string {
  if (seg.type === 'period') return `звонок в ${formatTime(seg.end)}`;
  return next ? `${lower(next.label)} в ${formatTime(seg.end)}` : `до ${formatTime(seg.end)}`;
}

function nextDay(next: NextSchoolDay | null): Pick<NowLine, 'detail' | 'big'> {
  if (!next) return { detail: 'Следующий учебный день пока не известен', big: null };
  const bell = formatTime(lyceumMoment(next.startsAtMs).seconds);
  return {
    detail: `${formatDateRu(next.date)}, первый звонок в ${bell}`,
    big: `через ${formatDuration(next.secondsLeft)}`,
  };
}

export function nowLine(status: Status): NowLine {
  switch (status.type) {
    case 'segment':
      return {
        title: title(status.segment),
        detail: detail(status.segment, status.next),
        big: formatCountdown(status.secondsLeft),
        live: true,
      };
    case 'before':
      return {
        title: 'До начала дня',
        detail: `${lower(status.first.label)} в ${formatTime(status.first.start)}`,
        big: formatCountdown(status.secondsLeft),
        live: true,
      };
    case 'after':
      return { title: 'Учебный день окончен', ...nextDay(status.next), live: false };
    case 'off':
      return { title: offDayTitle(status.day), ...nextDay(status.next), live: false };
  }
}
