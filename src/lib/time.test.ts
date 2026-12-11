import { describe, expect, it } from 'vitest';
import { addDays, lyceumMoment, parseHHMM, toEpochMs, weekdayOf } from './time';

describe('lyceumMoment', () => {
  it('shifts UTC by +5 hours', () => {
    expect(lyceumMoment(Date.UTC(2026, 11, 11, 6, 43, 27))).toEqual({
      date: '2026-12-11',
      weekday: 5,
      seconds: 11 * 3600 + 43 * 60 + 27,
    });
  });

  it('rolls over to the next day at lyceum midnight', () => {
    expect(lyceumMoment(Date.UTC(2026, 11, 10, 19, 0, 0))).toEqual({
      date: '2026-12-11',
      weekday: 5,
      seconds: 0,
    });
  });
});

describe('toEpochMs', () => {
  it('is the inverse of lyceumMoment', () => {
    expect(toEpochMs('2026-12-11', 8 * 3600 + 20 * 60)).toBe(Date.UTC(2026, 11, 11, 3, 20));
  });
});

describe('calendar helpers', () => {
  it('adds days across a year boundary', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
  });

  it('numbers Sunday as 7', () => {
    expect(weekdayOf('2026-12-13')).toBe(7);
  });

  it('parses HH:MM and HH:MM:SS into seconds', () => {
    expect(parseHHMM('08:20')).toBe(30000);
    expect(parseHHMM('08:20:00')).toBe(30000);
  });
});
