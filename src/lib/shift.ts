import type { LunchShift } from './schedule';

export const SHIFT_KEY = 'qonyrau.shift';
export const DEFAULT_SHIFT: LunchShift = 2;

/** Value stored in localStorage → lunch shift; anything unexpected means the default. */
export function parseShift(raw: string | null): LunchShift {
  return raw === '1' ? 1 : raw === '2' ? 2 : DEFAULT_SHIFT;
}
