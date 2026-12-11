'use client';

import { formatTime } from '@/lib/format';
import type { LunchShift } from '@/lib/schedule';
import { useLive } from './LiveProvider';
import s from './ShiftSwitch.module.css';

const SHIFTS: LunchShift[] = [1, 2];

/** Lunch is at 12:15 for some classes and at 13:00 for others; the choice is remembered on this device. */
export function ShiftSwitch() {
  const { data, shift, setShift } = useLive();
  const lunchStart = (k: LunchShift) =>
    data.periods.find((p) => p.scheduleId === 'regular' && p.kind === 'lunch' && p.lunchShift === k)?.start;

  return (
    <fieldset className={s.switch}>
      <legend className={s.legend}>Смена обеда</legend>
      <div className={s.options}>
        {SHIFTS.map((k) => {
          const start = lunchStart(k);
          return (
            <label key={k} className={s.option}>
              <input type="radio" name="lunch-shift" value={k} checked={shift === k} onChange={() => setShift(k)} />
              <span>{start === undefined ? `${k}-я` : formatTime(start)}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
