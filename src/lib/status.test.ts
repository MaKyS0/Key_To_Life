import { describe, expect, it } from 'vitest';
import { FALLBACK_DATA as D } from './fallback';
import { pageTitle, statusAt, type Status } from './status';
import { toEpochMs } from './time';

const at = (date: string, h: number, m: number, s = 0) => toEpochMs(date, h * 3600 + m * 60 + s);

function segment(st: Status) {
  if (st.type !== 'segment') throw new Error(`expected segment, got ${st.type}`);
  return st;
}

describe('statusAt during the school day', () => {
  it('counts down the current lesson', () => {
    const st = segment(statusAt(at('2026-12-11', 11, 43, 27), D, 2));
    expect(st.segment.label).toBe('4-й урок');
    expect(st.secondsLeft).toBe(1593);
    expect(st.progress).toBeCloseTo(1107 / 2700, 5);
    expect(st.next).toMatchObject({ label: 'Перемена', start: 12 * 3600 + 10 * 60 });
    expect(st.untilLunch).toBe(4593);
  });

  it('switches to the break exactly at the bell', () => {
    const st = segment(statusAt(at('2026-12-11', 9, 15, 0), D, 2));
    expect(st.segment).toMatchObject({ type: 'gap', label: 'Перемена' });
    expect(st.secondsLeft).toBe(300);
    expect(st.next?.label).toBe('2-й урок');
  });

  it('starts registration exactly at 08:20', () => {
    const st = segment(statusAt(at('2026-12-11', 8, 20, 0), D, 2));
    expect(st.segment.label).toBe('Регистрация');
    expect(st.secondsLeft).toBe(600);
  });

  it('counts down to registration before the day starts', () => {
    const st = statusAt(at('2026-12-11', 7, 0, 0), D, 2);
    expect(st).toMatchObject({ type: 'before', secondsLeft: 4800, first: { label: 'Регистрация' } });
  });

  it('shows free time between lessons and etude', () => {
    const st = segment(statusAt(at('2026-12-10', 18, 0, 0), D, 2));
    expect(st.segment).toMatchObject({ type: 'gap', kind: 'free' });
  });

  it('drops the lunch countdown once lunch has started', () => {
    const st = segment(statusAt(at('2026-12-11', 13, 10, 0), D, 2));
    expect(st.segment.label).toBe('Обед');
    expect(st.untilLunch).toBeNull();
  });

  it('follows the 1st lunch shift', () => {
    expect(segment(statusAt(at('2026-12-11', 12, 30, 0), D, 1)).segment.label).toBe('Обед');
  });
});

describe('statusAt after the day and on days off', () => {
  it('ends Friday after the 9th lesson and points to Monday', () => {
    const st = statusAt(at('2026-12-11', 17, 5, 0), D, 2);
    expect(st).toMatchObject({ type: 'after', next: { date: '2026-12-14' } });
  });

  it('ends Thursday after the last etude and points to Friday', () => {
    expect(statusAt(at('2026-12-10', 20, 45, 0), D, 2)).toMatchObject({ type: 'after', next: { date: '2026-12-11' } });
  });

  it('skips the Independence Day holiday', () => {
    expect(statusAt(at('2026-12-15', 21, 0, 0), D, 2)).toMatchObject({ type: 'after', next: { date: '2026-12-17' } });
  });

  it('counts down through the weekend and winter vacation', () => {
    const now = at('2026-12-26', 10, 0, 0);
    const st = statusAt(now, D, 2);
    expect(st).toMatchObject({ type: 'off', day: { reason: 'weekend' }, next: { date: '2027-01-11' } });
    if (st.type !== 'off' || !st.next) throw new Error('expected next school day');
    expect(st.next.startsAtMs).toBe(toEpochMs('2027-01-11', 8 * 3600 + 20 * 60));
    expect(st.next.secondsLeft).toBe((st.next.startsAtMs - now) / 1000);
  });

  it('names the vacation', () => {
    expect(statusAt(at('2026-12-28', 9, 0, 0), D, 2)).toMatchObject({
      type: 'off',
      day: { reason: 'vacation', title: 'Зимние каникулы' },
    });
  });
});

describe('pageTitle', () => {
  it('puts the countdown in the browser tab', () => {
    expect(pageTitle(statusAt(at('2026-12-11', 11, 43, 27), D, 2))).toBe('26:33 · 4-й урок — Қоңырау');
  });

  it('counts down to the start of the day', () => {
    expect(pageTitle(statusAt(at('2026-12-11', 7, 0, 0), D, 2))).toBe('1:20:00 · до начала дня — Қоңырау');
  });

  it('is just the name on a day off', () => {
    expect(pageTitle(statusAt(at('2026-12-26', 10, 0, 0), D, 2))).toBe('Қоңырау');
  });
});
