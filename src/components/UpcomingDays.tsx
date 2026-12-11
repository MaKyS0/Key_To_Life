'use client';

import { formatDayRange } from '@/lib/format';
import { upcomingSpecialDays } from '@/lib/schedule';
import { toEpochMs } from '@/lib/time';
import { useLive } from './LiveProvider';
import s from './UpcomingDays.module.css';

const DAY_MS = 86_400_000;
const KIND = { holiday: 'праздник', vacation: 'каникулы', schedule: 'другое расписание' } as const;

/** Next holidays and vacations from the school calendar. */
export function UpcomingDays() {
  const { status, data } = useLive();
  if (status === null) return <div className={s.placeholder} />;

  const days = upcomingSpecialDays(status.date, data, 5);
  if (days.length === 0) return <p className={s.empty}>Праздников и каникул в календаре больше нет.</p>;

  return (
    <ul className={s.list}>
      {days.map((d) => {
        const ongoing = d.startsOn <= status.date;
        const days = Math.round((toEpochMs(d.startsOn, 0) - toEpochMs(status.date, 0)) / DAY_MS);
        const when = ongoing ? 'сейчас' : days === 1 ? 'завтра' : `через ${days} дн`;
        return (
          <li key={`${d.startsOn}-${d.title}`} className={ongoing ? s.ongoing : undefined}>
            <span className={s.date}>{formatDayRange(d.startsOn, d.endsOn)}</span>
            <span className={s.title}>{d.title}</span>
            <span className={s.meta}>
              {KIND[d.kind]}, {when}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
