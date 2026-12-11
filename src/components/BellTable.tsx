'use client';

import { formatCountdown, formatDuration, formatTime, weekdaysTag } from '@/lib/format';
import { buildSegments, periodsFor, resolveDay, type Segment } from '@/lib/schedule';
import { useLive } from './LiveProvider';
import s from './BellTable.module.css';

const REGULAR = 'regular';

const BAR: Record<string, string> = {
  registration: 'var(--lesson)',
  lesson: 'var(--lesson)',
  lunch: 'var(--lunch)',
  etude: 'var(--etude)',
};

const lower = (label: string) => label.charAt(0).toLowerCase() + label.slice(1);

/** The regular day's bells for the chosen lunch shift; the current row is marked on a regular school day. */
export function BellTable() {
  const { data, shift, status } = useLive();
  const rows = buildSegments(periodsFor(REGULAR, data, shift));

  const day = status ? resolveDay(status.date, data) : null;
  const current = status?.type === 'segment' && day?.type === 'school' && day.scheduleId === REGULAR ? status : null;
  const isCurrent = (seg: Segment) => current !== null && current.segment.start === seg.start && current.segment.end === seg.end;

  return (
    <table className={s.table}>
      <thead>
        <tr>
          <th scope="col">
            <span className="visually-hidden">Что</span>
          </th>
          <th scope="col">Начало</th>
          <th scope="col">Конец</th>
          <th scope="col">Длится</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((seg) => {
          const now = isCurrent(seg);
          if (seg.type === 'gap') {
            return (
              <tr key={`gap-${seg.start}`} className={`${s.gap} ${seg.kind === 'big-break' ? s.big : ''} ${now ? s.now : ''}`}>
                <td colSpan={4}>
                  {lower(seg.label)}, {formatDuration(seg.end - seg.start)}
                  {now && current && <span className={s.left}>ещё {formatCountdown(current.secondsLeft)}</span>}
                </td>
              </tr>
            );
          }
          const tag = weekdaysTag(seg.weekdays);
          return (
            <tr key={`${seg.kind}-${seg.start}`} className={`${s.period} ${now ? s.now : ''}`} style={{ ['--bar' as string]: BAR[seg.kind] }}>
              <th scope="row">
                {seg.label}
                {tag && <small className={s.tag}>{tag}</small>}
                {now && current && <span className={s.left}>ещё {formatCountdown(current.secondsLeft)}</span>}
              </th>
              <td>{formatTime(seg.start)}</td>
              <td>{formatTime(seg.end)}</td>
              <td className={s.soft}>{formatDuration(seg.end - seg.start)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
