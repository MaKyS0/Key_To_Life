-- «Қоңырау»: bell schedule and special days. Read-only for site visitors;
-- edited in the Supabase dashboard.

create table public.schedules (
  id    text primary key,
  title text not null
);

create table public.periods (
  id          bigint generated always as identity primary key,
  schedule_id text not null references public.schedules(id) on update cascade,
  kind        text not null check (kind in ('registration', 'lesson', 'lunch', 'etude')),
  number      smallint,
  starts_at   time not null,
  ends_at     time not null check (ends_at > starts_at),
  lunch_shift smallint check (lunch_shift in (1, 2)),
  title       text,
  weekdays    smallint[] not null default '{1,2,3,4,5}'
);
create index periods_schedule_id_idx on public.periods (schedule_id);

create table public.special_days (
  id          bigint generated always as identity primary key,
  starts_on   date not null,
  ends_on     date not null check (ends_on >= starts_on),
  kind        text not null check (kind in ('holiday', 'vacation', 'schedule')),
  title       text not null,
  schedule_id text references public.schedules(id) on update cascade,
  check ((kind = 'schedule') = (schedule_id is not null))
);
create index special_days_schedule_id_idx on public.special_days (schedule_id);

comment on table public.periods is 'Отрезки дня: регистрация, уроки, обед, этюд. lunch_shift = null — для обеих смен. weekdays: 1 = пн … 7 = вс.';
comment on table public.special_days is 'Праздники и каникулы (holiday, vacation) или дни с другим расписанием (schedule + schedule_id).';

alter table public.schedules enable row level security;
alter table public.periods enable row level security;
alter table public.special_days enable row level security;

create policy "Anyone can read schedules" on public.schedules for select to anon, authenticated using (true);
create policy "Anyone can read periods" on public.periods for select to anon, authenticated using (true);
create policy "Anyone can read special days" on public.special_days for select to anon, authenticated using (true);

grant select on public.schedules, public.periods, public.special_days to anon, authenticated;

-- Seed: regular day (from edupage, class 10C) and the 2026–27 school calendar.
insert into public.schedules (id, title) values ('regular', 'Обычный день');

insert into public.periods (schedule_id, kind, number, starts_at, ends_at, lunch_shift, weekdays) values
  ('regular', 'registration', null, '08:20', '08:30', null, '{1,2,3,4,5}'),
  ('regular', 'lesson',       1,    '08:30', '09:15', null, '{1,2,3,4,5}'),
  ('regular', 'lesson',       2,    '09:20', '10:05', null, '{1,2,3,4,5}'),
  ('regular', 'lesson',       3,    '10:35', '11:20', null, '{1,2,3,4,5}'),
  ('regular', 'lesson',       4,    '11:25', '12:10', null, '{1,2,3,4,5}'),
  ('regular', 'lunch',        null, '12:15', '13:00', 1,    '{1,2,3,4,5}'),
  ('regular', 'lesson',       5,    '13:00', '13:45', 1,    '{1,2,3,4,5}'),
  ('regular', 'lesson',       5,    '12:15', '13:00', 2,    '{1,2,3,4,5}'),
  ('regular', 'lunch',        null, '13:00', '13:45', 2,    '{1,2,3,4,5}'),
  ('regular', 'lesson',       6,    '13:50', '14:35', null, '{1,2,3,4,5}'),
  ('regular', 'lesson',       7,    '14:40', '15:25', null, '{1,2,3,4,5}'),
  ('regular', 'lesson',       8,    '15:30', '16:15', null, '{1,2,3,4,5}'),
  ('regular', 'lesson',       9,    '16:20', '17:05', null, '{1,2,3,4,5}'),
  ('regular', 'etude',        1,    '19:00', '19:45', null, '{1,2,3,4}'),
  ('regular', 'etude',        2,    '20:00', '20:45', null, '{1,2,3,4}');

insert into public.special_days (starts_on, ends_on, kind, title) values
  ('2026-12-16', '2026-12-16', 'holiday',  'День Независимости'),
  ('2026-12-28', '2027-01-10', 'vacation', 'Зимние каникулы'),
  ('2027-03-08', '2027-03-08', 'holiday',  'Международный женский день'),
  ('2027-03-22', '2027-03-28', 'vacation', 'Весенние каникулы'),
  ('2027-05-03', '2027-05-03', 'holiday',  'Праздник единства народа Казахстана'),
  ('2027-05-07', '2027-05-07', 'holiday',  'День защитника Отечества'),
  ('2027-05-10', '2027-05-10', 'holiday',  'День Победы'),
  ('2027-05-26', '2027-08-31', 'vacation', 'Летние каникулы');
