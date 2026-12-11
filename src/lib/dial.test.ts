import { describe, expect, test } from 'vitest';
import { dialArcs, dialWindowStart, handAngles } from './dial';
import { FALLBACK_DATA as D } from './fallback';
import { dayPlan } from './schedule';

const t = (h: number, m: number, s = 0) => h * 3600 + m * 60 + s;
const FRIDAY = dayPlan('2026-12-11', D, 2);
const THURSDAY = dayPlan('2026-12-10', D, 2);

describe('dialWindowStart', () => {
  test('shows 06:00–18:00 during the school day and at night', () => {
    expect(dialWindowStart(t(11, 43, 27))).toBe(t(6, 0));
    expect(dialWindowStart(t(17, 59, 59))).toBe(t(6, 0));
    expect(dialWindowStart(t(2, 0))).toBe(t(6, 0));
  });

  test('switches to 12:00–24:00 at 18:00 for the evening etude', () => {
    expect(dialWindowStart(t(18, 0))).toBe(t(12, 0));
    expect(dialWindowStart(t(23, 59))).toBe(t(12, 0));
  });
});

describe('dialArcs', () => {
  test('Friday 11:43:27: past lessons grey, 4th lesson split at the moment, the rest ahead', () => {
    const arcs = dialArcs(FRIDAY, t(11, 43, 27));
    expect(arcs.filter((a) => a.state === 'past')).toHaveLength(4);
    expect(arcs.filter((a) => a.state === 'future')).toHaveLength(6);
    expect(arcs.filter((a) => a.state === 'elapsed')).toEqual([{ start: t(11, 25), end: t(11, 43, 27), kind: 'lesson', state: 'elapsed' }]);
    expect(arcs.filter((a) => a.state === 'left')).toEqual([{ start: t(11, 43, 27), end: t(12, 10), kind: 'lesson', state: 'left' }]);
  });

  test('breaks are not drawn, only periods', () => {
    const arcs = dialArcs(FRIDAY, t(11, 43, 27));
    expect(arcs.some((a) => a.start === t(10, 5))).toBe(false);
    expect(arcs.map((a) => a.kind)).toContain('lunch');
  });

  test('exactly at the bell the lesson is past, with no empty arc', () => {
    const arcs = dialArcs(FRIDAY, t(12, 10));
    expect(arcs.some((a) => a.state === 'left' || a.state === 'elapsed')).toBe(false);
    expect(arcs.find((a) => a.start === t(11, 25))?.state).toBe('past');
  });

  test('Thursday evening shows 12:00–24:00: etude drawn, the morning left out, lesson 4 clipped at noon', () => {
    const arcs = dialArcs(THURSDAY, t(19, 10));
    expect(arcs.filter((a) => a.kind === 'etude').map((a) => a.state)).toEqual(['elapsed', 'left', 'future']);
    expect(arcs.some((a) => a.start < t(12, 0))).toBe(false);
    expect(arcs[0]).toEqual({ start: t(12, 0), end: t(12, 10), kind: 'lesson', state: 'past' });
  });

  test('daytime window leaves the evening etude off the ring', () => {
    expect(dialArcs(THURSDAY, t(10, 0)).some((a) => a.kind === 'etude')).toBe(false);
  });
});

describe('handAngles', () => {
  test('11:43:27', () => {
    const a = handAngles(t(11, 43, 27));
    expect(a.hour).toBeCloseTo(351.725, 3);
    expect(a.minute).toBeCloseTo(260.7, 3);
    expect(a.second).toBe(162);
  });

  test('the second hand ticks whole seconds; 18:00 points straight down for the hour hand', () => {
    expect(handAngles(t(9, 0, 5) + 0.9).second).toBe(30);
    expect(handAngles(t(18, 0)).hour).toBe(180);
  });
});
