import { describe, expect, it } from 'vitest';
import { FALLBACK_DATA as D } from './fallback';
import { dayPlan, resolveDay, upcomingSpecialDays, type ScheduleData, type Segment } from './schedule';

const t = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 3600 + m * 60;
};
const at = (plan: Segment[], hhmm: string) => plan.find((s) => s.start === t(hhmm));

describe('resolveDay', () => {
  it('treats an ordinary Friday as a regular school day', () => {
    expect(resolveDay('2026-12-11', D)).toEqual({
      type: 'school',
      scheduleId: 'regular',
      scheduleTitle: 'Обычный день',
      special: null,
    });
  });

  it('treats Saturday as a weekend', () => {
    expect(resolveDay('2026-12-12', D)).toEqual({ type: 'off', reason: 'weekend', title: null });
  });

  it('knows Independence Day', () => {
    expect(resolveDay('2026-12-16', D)).toEqual({ type: 'off', reason: 'holiday', title: 'День Независимости' });
  });

  it('knows winter vacation', () => {
    expect(resolveDay('2027-01-05', D)).toEqual({ type: 'off', reason: 'vacation', title: 'Зимние каникулы' });
  });
});

describe('dayPlan', () => {
  const fri = dayPlan('2026-12-11', D, 2);
  const thu = dayPlan('2026-12-10', D, 1);

  it('ends Friday with the 9th lesson and no etude', () => {
    const last = fri[fri.length - 1];
    expect(last).toMatchObject({ type: 'period', label: '9-й урок', end: t('17:05') });
    expect(fri.some((s) => s.type === 'period' && s.kind === 'etude')).toBe(false);
  });

  it('marks the 30-minute break as the big break', () => {
    expect(at(fri, '10:05')).toMatchObject({ type: 'gap', kind: 'big-break', label: 'Большая перемена', end: t('10:35') });
  });

  it('puts lesson 5 before lunch for the 2nd shift', () => {
    expect(at(fri, '12:15')?.label).toBe('5-й урок');
    expect(at(fri, '13:00')?.label).toBe('Обед');
  });

  it('puts lunch before lesson 5 for the 1st shift', () => {
    expect(at(thu, '12:15')?.label).toBe('Обед');
    expect(at(thu, '13:00')?.label).toBe('5-й урок');
  });

  it('has no gap between registration and the 1st lesson', () => {
    expect(at(fri, '08:20')?.label).toBe('Регистрация');
    expect(at(fri, '08:30')?.label).toBe('1-й урок');
  });

  it('names the short breaks, free time and the pause between etudes', () => {
    expect(at(thu, '09:15')).toMatchObject({ type: 'gap', kind: 'break', label: 'Перемена' });
    expect(at(thu, '17:05')).toMatchObject({ type: 'gap', kind: 'free', label: 'Свободное время', end: t('19:00') });
    expect(at(thu, '19:00')?.label).toBe('Этюд I');
    expect(at(thu, '19:45')).toMatchObject({ type: 'gap', kind: 'pause', label: 'Перерыв' });
    expect(at(thu, '20:00')?.label).toBe('Этюд II');
  });

  it('is empty on a day off', () => {
    expect(dayPlan('2026-12-12', D, 2)).toEqual([]);
  });

  it('uses the schedule a special day assigns', () => {
    const data: ScheduleData = {
      schedules: [...D.schedules, { id: 'short', title: 'Сокращённый день' }],
      periods: [
        ...D.periods,
        { scheduleId: 'short', kind: 'lesson', number: 1, start: t('09:00'), end: t('09:30'), lunchShift: null, title: null, weekdays: [1, 2, 3, 4, 5] },
      ],
      specialDays: [{ startsOn: '2026-12-11', endsOn: '2026-12-11', kind: 'schedule', title: 'Сокращённые уроки', scheduleId: 'short' }],
    };
    const day = resolveDay('2026-12-11', data);
    expect(day).toMatchObject({ type: 'school', scheduleId: 'short', scheduleTitle: 'Сокращённый день' });
    expect(day.type === 'school' && day.special?.title).toBe('Сокращённые уроки');
    expect(dayPlan('2026-12-11', data, 2)).toEqual([
      { type: 'period', kind: 'lesson', number: 1, label: '1-й урок', start: t('09:00'), end: t('09:30'), weekdays: [1, 2, 3, 4, 5] },
    ]);
  });
});

describe('upcomingSpecialDays', () => {
  it('lists the next special days in date order', () => {
    expect(upcomingSpecialDays('2026-12-11', D, 3).map((d) => d.title)).toEqual([
      'День Независимости',
      'Зимние каникулы',
      'Международный женский день',
    ]);
  });
});
