import { describe, expect, it } from 'vitest';
import { FALLBACK_DATA as D } from './fallback';
import { dayFacts, ribbonBlocks } from './day';
import type { Period, ScheduleData } from './schedule';
import { parseHHMM as t } from './time';

const period = (kind: Period['kind'], number: number | null, start: string, end: string, extra: Partial<Period> = {}): Period => ({
  scheduleId: 'regular',
  kind,
  number,
  start: t(start),
  end: t(end),
  lunchShift: null,
  title: null,
  weekdays: [1, 2, 3, 4, 5],
  ...extra,
});

describe('dayFacts', () => {
  it('sums up the regular day from the bell data', () => {
    expect(dayFacts(D)).toEqual({
      firstBell: t('08:20'),
      lessonsEnd: t('17:05'),
      lessonCount: 9,
      lessonMinutes: 45,
      lunches: [
        { shift: 1, start: t('12:15'), end: t('13:00') },
        { shift: 2, start: t('13:00'), end: t('13:45') },
      ],
      etude: { count: 2, start: t('19:00'), end: t('20:45'), weekdays: [1, 2, 3, 4] },
    });
  });

  it('has no etude when the schedule has none', () => {
    const data: ScheduleData = { ...D, periods: D.periods.filter((p) => p.kind !== 'etude') };
    expect(dayFacts(data).etude).toBeNull();
  });

  it('counts a lesson split across lunch shifts once', () => {
    const data: ScheduleData = {
      ...D,
      periods: [
        period('lesson', 1, '09:00', '09:45'),
        period('lesson', 2, '10:00', '10:45', { lunchShift: 1 }),
        period('lesson', 2, '11:00', '11:45', { lunchShift: 2 }),
      ],
    };
    expect(dayFacts(data)).toMatchObject({ lessonCount: 2, firstBell: t('09:00'), lessonsEnd: t('11:45') });
  });

  it('uses the most common lesson length', () => {
    const data: ScheduleData = {
      ...D,
      periods: [
        period('lesson', 1, '09:00', '09:40'),
        period('lesson', 2, '09:50', '10:30'),
        period('lesson', 3, '10:40', '11:25'),
      ],
    };
    expect(dayFacts(data).lessonMinutes).toBe(40);
  });
});

describe('ribbonBlocks', () => {
  const from = t('08:00');
  const to = t('21:00');
  const span = to - from;

  it('places each period as a share of the window', () => {
    const [block] = ribbonBlocks([period('lesson', 1, '08:30', '09:15')], from, to);
    expect(block).toMatchObject({ kind: 'lesson', number: 1 });
    expect(block.left).toBeCloseTo(((t('08:30') - from) / span) * 100);
    expect(block.width).toBeCloseTo(((45 * 60) / span) * 100);
  });

  it('sorts blocks by start time', () => {
    const blocks = ribbonBlocks([period('lesson', 2, '09:20', '10:05'), period('lesson', 1, '08:30', '09:15')], from, to);
    expect(blocks.map((b) => b.number)).toEqual([1, 2]);
  });

  it('clips a period that runs past the window and drops one outside it', () => {
    const blocks = ribbonBlocks([period('etude', 2, '20:30', '21:30'), period('etude', 3, '21:30', '22:00')], from, to);
    expect(blocks).toHaveLength(1);
    expect(blocks[0].left + blocks[0].width).toBeCloseTo(100);
  });
});
