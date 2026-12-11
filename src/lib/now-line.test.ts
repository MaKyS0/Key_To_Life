import { describe, expect, it } from 'vitest';
import { FALLBACK_DATA as D } from './fallback';
import { nowLine } from './now-line';
import { statusAt } from './status';
import { toEpochMs } from './time';

const lineAt = (date: string, h: number, m: number, s = 0) => nowLine(statusAt(toEpochMs(date, h * 3600 + m * 60 + s), D, 2));

describe('nowLine during the school day', () => {
  it('counts down the current lesson to its bell', () => {
    expect(lineAt('2026-12-11', 11, 43, 27)).toEqual({ title: 'Идёт 4-й урок', detail: 'звонок в 12:10', big: '26:33', live: true });
  });

  it('names the lesson that follows a break', () => {
    expect(lineAt('2026-12-11', 9, 15)).toEqual({ title: 'Сейчас перемена', detail: '2-й урок в 09:20', big: '5:00', live: true });
  });

  it('counts down lunch to its bell', () => {
    expect(lineAt('2026-12-11', 13, 10)).toEqual({ title: 'Сейчас обед', detail: 'звонок в 13:45', big: '35:00', live: true });
  });

  it('points from free time to the evening etude', () => {
    expect(lineAt('2026-12-10', 18, 0)).toEqual({ title: 'Сейчас свободное время', detail: 'этюд I в 19:00', big: '1:00:00', live: true });
  });

  it('counts down to registration before the day starts', () => {
    expect(lineAt('2026-12-11', 7, 0)).toEqual({ title: 'До начала дня', detail: 'регистрация в 08:20', big: '1:20:00', live: true });
  });
});

describe('nowLine without lessons', () => {
  it('points to Monday after the last Friday lesson', () => {
    expect(lineAt('2026-12-11', 17, 5)).toEqual({
      title: 'Учебный день окончен',
      detail: 'понедельник, 14 декабря, первый звонок в 08:20',
      big: 'через 2 дн 15 ч',
      live: false,
    });
  });

  it('names the holiday and the next school day', () => {
    expect(lineAt('2026-12-16', 10, 0)).toEqual({
      title: 'Сегодня праздник: День Независимости',
      detail: 'четверг, 17 декабря, первый звонок в 08:20',
      big: 'через 22 ч 20 мин',
      live: false,
    });
  });

  it('says so when no next school day is known', () => {
    const st = statusAt(toEpochMs('2026-12-16', 36000), D, 2);
    if (st.type !== 'off') throw new Error(`expected off, got ${st.type}`);
    expect(nowLine({ ...st, next: null })).toEqual({
      title: 'Сегодня праздник: День Независимости',
      detail: 'Следующий учебный день пока не известен',
      big: null,
      live: false,
    });
  });
});
