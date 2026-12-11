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

