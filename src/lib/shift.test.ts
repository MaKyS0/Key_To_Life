import { describe, expect, test } from 'vitest';
import { DEFAULT_SHIFT, SHIFT_KEY, parseShift } from './shift';

describe('parseShift', () => {
  test('reads the two stored shifts', () => {
    expect(parseShift('1')).toBe(1);
    expect(parseShift('2')).toBe(2);
  });

  test('falls back to shift 2 for missing or broken values', () => {
    expect(DEFAULT_SHIFT).toBe(2);
    expect(parseShift(null)).toBe(2);
    expect(parseShift('3')).toBe(2);
    expect(parseShift('first')).toBe(2);
  });

  test('uses the localStorage key from the spec', () => {
    expect(SHIFT_KEY).toBe('qonyrau.shift');
  });
});
