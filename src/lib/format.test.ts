import { describe, expect, it, test } from 'vitest';
import { formatCountdown, formatDateRu, formatDuration, formatTime, formatDayRange, offDayTitle, plural, weekdaysTag } from './format';

describe('formatCountdown', () => {
  it('shows minutes and seconds', () => expect(formatCountdown(1593)).toBe('26:33'));
  it('adds hours past one hour', () => expect(formatCountdown(4593)).toBe('1:16:33'));
  it('rounds up so it reaches 0:00 exactly at the bell', () => expect(formatCountdown(59.4)).toBe('1:00'));
  it('shows zero', () => expect(formatCountdown(0)).toBe('0:00'));
});

describe('formatDuration', () => {
  it('shows minutes', () => expect(formatDuration(300)).toBe('5 мин'));
  it('shows hours and minutes', () => expect(formatDuration(4593)).toBe('1 ч 16 мин'));
  it('shows days and hours', () => expect(formatDuration(2 * 86400 + 14 * 3600)).toBe('2 дн 14 ч'));
});

describe('dates and times', () => {
  it('formats a clock time', () => expect(formatTime(30000)).toBe('08:20'));
  it('formats a Russian date', () => expect(formatDateRu('2026-12-11')).toBe('пятница, 11 декабря'));
});

describe('weekdaysTag', () => {
  test('no tag for the whole school week', () => {
    expect(weekdaysTag([1, 2, 3, 4, 5])).toBeNull();
  });

  test('a run of days becomes a range, others a list', () => {
    expect(weekdaysTag([1, 2, 3, 4])).toBe('пн–чт');
    expect(weekdaysTag([1, 3])).toBe('пн, ср');
    expect(weekdaysTag([6])).toBe('сб');
  });
});

describe('formatDayRange', () => {
  test('one day', () => {
    expect(formatDayRange('2026-12-16', '2026-12-16')).toBe('16 декабря');
  });

  test('within a month', () => {
    expect(formatDayRange('2027-03-22', '2027-03-28')).toBe('22–28 марта');
  });

  test('across months and years', () => {
    expect(formatDayRange('2026-12-28', '2027-01-10')).toBe('28 декабря – 10 января');
  });
});

describe('offDayTitle', () => {
  test('weekend', () => {
    expect(offDayTitle({ type: 'off', reason: 'weekend', title: null })).toBe('Сегодня выходной');
  });

  test('a holiday is named', () => {
    expect(offDayTitle({ type: 'off', reason: 'holiday', title: 'День Независимости' })).toBe('Сегодня праздник: День Независимости');
  });

  test('a vacation reads as one phrase, without repeating the word', () => {
    expect(offDayTitle({ type: 'off', reason: 'vacation', title: 'Зимние каникулы' })).toBe('Сейчас зимние каникулы');
  });
});

describe('plural', () => {
  const lessons = (n: number) => plural(n, 'урок', 'урока', 'уроков');
  it('picks the Russian form for the number', () => {
    expect([1, 2, 4, 5, 9, 11, 12, 14, 21, 22, 25, 111].map(lessons)).toEqual([
      '1 урок', '2 урока', '4 урока', '5 уроков', '9 уроков', '11 уроков',
      '12 уроков', '14 уроков', '21 урок', '22 урока', '25 уроков', '111 уроков',
    ]);
  });
});
