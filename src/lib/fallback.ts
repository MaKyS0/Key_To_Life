// Built-in copy of the data stored in Supabase. Used when the database is
// unreachable, so the site never goes blank. Keep in sync with the seed in
// supabase/migrations.
import type { LunchShift, Period, PeriodKind, ScheduleData } from './schedule';
import { parseHHMM } from './time';

const MON_FRI = [1, 2, 3, 4, 5];
const MON_THU = [1, 2, 3, 4];

const p = (
  kind: PeriodKind,
  number: number | null,
  start: string,
  end: string,
  lunchShift: LunchShift | null = null,
  weekdays = MON_FRI,
): Period => ({
  scheduleId: 'regular',
  kind,
  number,
  start: parseHHMM(start),
  end: parseHHMM(end),
  lunchShift,
  title: null,
  weekdays,
});

export const FALLBACK_DATA: ScheduleData = {
  schedules: [{ id: 'regular', title: 'Обычный день' }],
  periods: [
    p('registration', null, '08:20', '08:30'),
    p('lesson', 1, '08:30', '09:15'),
    p('lesson', 2, '09:20', '10:05'),
    p('lesson', 3, '10:35', '11:20'),
    p('lesson', 4, '11:25', '12:10'),
    p('lunch', null, '12:15', '13:00', 1),
    p('lesson', 5, '13:00', '13:45', 1),
    p('lesson', 5, '12:15', '13:00', 2),
    p('lunch', null, '13:00', '13:45', 2),
    p('lesson', 6, '13:50', '14:35'),
    p('lesson', 7, '14:40', '15:25'),
    p('lesson', 8, '15:30', '16:15'),
    p('lesson', 9, '16:20', '17:05'),
    p('etude', 1, '19:00', '19:45', null, MON_THU),
    p('etude', 2, '20:00', '20:45', null, MON_THU),
  ],
  specialDays: [
    { startsOn: '2026-12-16', endsOn: '2026-12-16', kind: 'holiday', title: 'День Независимости', scheduleId: null },
    { startsOn: '2026-12-28', endsOn: '2027-01-10', kind: 'vacation', title: 'Зимние каникулы', scheduleId: null },
    { startsOn: '2027-03-08', endsOn: '2027-03-08', kind: 'holiday', title: 'Международный женский день', scheduleId: null },
    { startsOn: '2027-03-22', endsOn: '2027-03-28', kind: 'vacation', title: 'Весенние каникулы', scheduleId: null },
    { startsOn: '2027-05-03', endsOn: '2027-05-03', kind: 'holiday', title: 'Праздник единства народа Казахстана', scheduleId: null },
    { startsOn: '2027-05-07', endsOn: '2027-05-07', kind: 'holiday', title: 'День защитника Отечества', scheduleId: null },
    { startsOn: '2027-05-10', endsOn: '2027-05-10', kind: 'holiday', title: 'День Победы', scheduleId: null },
    { startsOn: '2027-05-26', endsOn: '2027-08-31', kind: 'vacation', title: 'Летние каникулы', scheduleId: null },
  ],
};
