import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getScheduleData, mapRows, type Rows } from './data';
import { FALLBACK_DATA } from './fallback';

const rows: Rows = {
  schedules: [{ id: 'regular', title: 'Обычный день' }],
  periods: [
    { schedule_id: 'regular', kind: 'registration', number: null, starts_at: '08:20:00', ends_at: '08:30:00', lunch_shift: null, title: null, weekdays: [1, 2, 3, 4, 5] },
    { schedule_id: 'regular', kind: 'lunch', number: null, starts_at: '13:00:00', ends_at: '13:45:00', lunch_shift: 2, title: null, weekdays: [1, 2, 3, 4, 5] },
  ],
  special_days: [{ starts_on: '2026-12-16', ends_on: '2026-12-16', kind: 'holiday', title: 'День Независимости', schedule_id: null }],
};

describe('mapRows', () => {
  it('converts database rows to schedule data', () => {
    expect(mapRows(rows)).toEqual({
      schedules: [{ id: 'regular', title: 'Обычный день' }],
      periods: [
        { scheduleId: 'regular', kind: 'registration', number: null, start: 30000, end: 30600, lunchShift: null, title: null, weekdays: [1, 2, 3, 4, 5] },
        { scheduleId: 'regular', kind: 'lunch', number: null, start: 46800, end: 49500, lunchShift: 2, title: null, weekdays: [1, 2, 3, 4, 5] },
      ],
      specialDays: [{ startsOn: '2026-12-16', endsOn: '2026-12-16', kind: 'holiday', title: 'День Независимости', scheduleId: null }],
    });
  });
});

describe('getScheduleData', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubEnv('SUPABASE_URL', '');
    vi.stubEnv('SUPABASE_PUBLISHABLE_KEY', '');
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it('uses the database rows when they load', async () => {
    expect(await getScheduleData(async () => rows)).toEqual(mapRows(rows));
  });

  it('falls back to the built-in copy when the database is down', async () => {
    expect(await getScheduleData(() => Promise.reject(new Error('down')))).toBe(FALLBACK_DATA);
  });

  it('falls back when the database has no periods', async () => {
    expect(await getScheduleData(async () => ({ ...rows, periods: [] }))).toBe(FALLBACK_DATA);
  });

  it('falls back when the database does not answer in time', async () => {
    expect(await getScheduleData(() => new Promise<Rows>(() => {}), 20)).toBe(FALLBACK_DATA);
  });

  it('falls back when Supabase is not configured', async () => {
    expect(await getScheduleData()).toBe(FALLBACK_DATA);
  });
});
