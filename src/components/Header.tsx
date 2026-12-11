'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';
import { formatDateRu, formatTime } from '@/lib/format';
import { lyceumMoment } from '@/lib/time';
import { useLive } from './LiveProvider';
import s from './Header.module.css';

// segment: the route below the root layout; null is the home page.
// Read from the route tree, not the URL: Vercel regenerates "/" as "/index".
const TABS = [
  { href: '/', segment: null, label: 'Главная' },
  { href: '/zvonki', segment: 'zvonki', label: 'Звонки' },
  { href: '/o-litsee', segment: 'o-litsee', label: 'О лицее' },
  { href: '/kontakty', segment: 'kontakty', label: 'Контакты' },
];

export function Header() {
  const segment = useSelectedLayoutSegment();
  const { now } = useLive();
  const moment = now === null ? null : lyceumMoment(now);

  return (
    <header className={s.header}>
      <Link href="/" className={s.mark}>
        Қоңырау
      </Link>
      <nav className={s.nav} aria-label="Разделы">
        {TABS.map((t) => (
          <Link key={t.href} href={t.href} className={s.tab} aria-current={segment === t.segment ? 'page' : undefined}>
            {t.label}
          </Link>
        ))}
        <span className={s.soon} aria-disabled="true">
          Куиз<small>скоро</small>
        </span>
      </nav>
      <p className={s.when}>
        {moment && (
          <>
            {formatDateRu(moment.date)}
            <time className={s.clock}>{formatTime(moment.seconds)}</time>
          </>
        )}
      </p>
    </header>
  );
}
