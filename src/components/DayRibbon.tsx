'use client';

import { useEffect, useRef } from 'react';
import { ribbonBlocks } from '@/lib/day';
import { formatTime } from '@/lib/format';
import { periodsFor, type LunchShift, type PeriodKind } from '@/lib/schedule';
import { lyceumMoment, parseHHMM } from '@/lib/time';
import { useLive } from './LiveProvider';
import s from './DayRibbon.module.css';

const FROM = parseHHMM('08:00');
const TO = parseHHMM('21:00');
const HOURS = Array.from({ length: (TO - FROM) / 3600 + 1 }, (_, i) => FROM / 3600 + i);
const SHIFTS: LunchShift[] = [1, 2];
const SHORT: Record<PeriodKind, (n: number | null) => string> = {
  registration: () => '',
  lesson: (n) => String(n ?? ''),
  lunch: () => 'обед',
  etude: () => 'этюд',
};

const at = (seconds: number) => `${((seconds - FROM) / (TO - FROM)) * 100}%`;

/** The wall clock unrolled into a line: one school day, one lane per lunch shift. */
export function DayRibbon() {
  const { data, now, status } = useLive();
  const seconds = now === null ? null : lyceumMoment(now).seconds;
  const showNow = seconds !== null && status !== null && status.type !== 'off' && seconds >= FROM && seconds <= TO;
  const scroll = useRef<HTMLDivElement>(null);
  const centred = useRef(false);

  // Narrow screens see part of the day: open it at the current moment, once, then leave it to the reader.
  useEffect(() => {
    const box = scroll.current;
    const line = box?.querySelector<HTMLElement>('[data-now]');
    if (centred.current || !box || !line || box.scrollWidth <= box.clientWidth) return;
    centred.current = true;
    box.scrollLeft += line.getBoundingClientRect().left - box.getBoundingClientRect().left - box.clientWidth * 0.6;
  }, [showNow]);

  const lanes = SHIFTS.map((shift) => {
    const periods = periodsFor('regular', data, shift);
    const lunch = periods.find((p) => p.kind === 'lunch');
    return { shift, lunch, blocks: ribbonBlocks(periods, FROM, TO) };
  });

  return (
    <div ref={scroll} className={s.scroll}>
      <div className={s.body}>
        <div className={s.labels}>
          {lanes.map(({ shift, lunch }) => (
            <p key={shift} className={s.label}>
              {shift}-я смена
              {lunch && <small>обед в {formatTime(lunch.start)}</small>}
            </p>
          ))}
        </div>
        <div className={s.lanes}>
          {lanes.map(({ shift, blocks }) => (
            <ol key={shift} className={s.track} aria-label={`${shift}-я смена обеда`}>
              {blocks.map((b) => (
                <li
                  key={`${b.kind}-${b.start}`}
                  className={`${s.block} ${s[b.kind]}`}
                  style={{ left: `${b.left}%`, width: `${b.width}%` }}
                  title={`${b.label}, ${formatTime(b.start)}–${formatTime(b.end)}`}
                >
                  <span aria-hidden="true">{SHORT[b.kind](b.number)}</span>
                  <span className="visually-hidden">
                    {b.label}, {formatTime(b.start)}–{formatTime(b.end)}
                  </span>
                </li>
              ))}
            </ol>
          ))}
          <div className={s.axis} aria-hidden="true">
            {HOURS.map((h) => (
              <span key={h} style={{ left: at(h * 3600) }}>
                {h}
              </span>
            ))}
          </div>
          {showNow && (
            <div className={s.now} style={{ left: at(seconds) }} data-now>
              <span>сейчас {formatTime(seconds)}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
