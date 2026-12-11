import { describe, expect, it } from 'vitest';
import { formatCountdown, formatDateRu, formatDuration, formatTime } from './format';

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
