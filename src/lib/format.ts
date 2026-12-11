import type { DayInfo } from './schedule';
import { weekdayOf } from './time';

const pad = (n: number) => String(n).padStart(2, '0');

const WEEKDAYS = ['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье'];
const MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

/** Countdown to a bell. Rounds up so it shows 0:00 exactly when the bell rings. */
export function formatCountdown(sec: number): string {
  const s = Math.max(0, Math.ceil(sec - 1e-6));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rest = pad(s % 60);
  return h > 0 ? `${h}:${pad(m)}:${rest}` : `${m}:${rest}`;
}

/** Human duration: '5 мин', '1 ч 16 мин', '2 дн 14 ч'. */
export function formatDuration(sec: number): string {
  const total = Math.floor(Math.max(0, sec) / 60);
  const days = Math.floor(total / 1440);
  const hours = Math.floor((total % 1440) / 60);
  const mins = total % 60;
  if (days > 0) return hours > 0 ? `${days} дн ${hours} ч` : `${days} дн`;
  if (hours > 0) return mins > 0 ? `${hours} ч ${mins} мин` : `${hours} ч`;
  return mins > 0 ? `${mins} мин` : 'меньше минуты';
}

/** Seconds since midnight → '08:20'. */
export function formatTime(sec: number): string {
  return `${pad(Math.floor(sec / 3600))}:${pad(Math.floor((sec % 3600) / 60))}`;
}

/** '2026-12-11' → 'пятница, 11 декабря'. */
export function formatDateRu(date: string): string {
  const [, m, d] = date.split('-').map(Number);
  return `${WEEKDAYS[weekdayOf(date) - 1]}, ${d} ${MONTHS[m - 1]}`;
}


const SHORT_WEEKDAYS = ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'];

/** Days a period runs on, when that is not the usual Monday–Friday: 'пн–чт', 'пн, ср'. */
export function weekdaysTag(weekdays: number[]): string | null {
  const days = [...weekdays].sort((a, b) => a - b);
  if (days.join() === '1,2,3,4,5') return null;
  const run = days.every((d, i) => i === 0 || d === days[i - 1] + 1);
  if (run && days.length > 2) return `${SHORT_WEEKDAYS[days[0] - 1]}–${SHORT_WEEKDAYS[days[days.length - 1] - 1]}`;
  return days.map((d) => SHORT_WEEKDAYS[d - 1]).join(', ');
}

/** '16 декабря', '22–28 марта', '28 декабря – 10 января'. */
export function formatDayRange(startsOn: string, endsOn: string): string {
  const [, m1, d1] = startsOn.split('-').map(Number);
  const [, m2, d2] = endsOn.split('-').map(Number);
  if (startsOn === endsOn) return `${d1} ${MONTHS[m1 - 1]}`;
  if (startsOn.slice(0, 7) === endsOn.slice(0, 7)) return `${d1}–${d2} ${MONTHS[m1 - 1]}`;
  return `${d1} ${MONTHS[m1 - 1]} – ${d2} ${MONTHS[m2 - 1]}`;
}

/** Heading for a day without lessons: 'Сегодня выходной', 'Сегодня праздник: …', 'Сейчас зимние каникулы'. */
export function offDayTitle(day: Extract<DayInfo, { type: 'off' }>): string {
  if (day.reason === 'holiday' && day.title) return `Сегодня праздник: ${day.title}`;
  if (day.reason === 'vacation') return day.title ? `Сейчас ${day.title.charAt(0).toLowerCase()}${day.title.slice(1)}` : 'Сейчас каникулы';
  return 'Сегодня выходной';
}

/** '1 урок', '2 урока', '5 уроков'. */
export function plural(n: number, one: string, few: string, many: string): string {
  const tens = n % 100;
  const units = n % 10;
  const word = tens >= 11 && tens <= 14 ? many : units === 1 ? one : units >= 2 && units <= 4 ? few : many;
  return `${n} ${word}`;
}
