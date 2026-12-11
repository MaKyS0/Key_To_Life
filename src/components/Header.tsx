'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';
import { formatDateRu, formatTime } from '@/lib/format';
import { TABS } from '@/lib/nav';
import { lyceumMoment } from '@/lib/time';
import { useLive } from './LiveProvider';
import s from './Header.module.css';


export function Header() {
  const segment = useSelectedLayoutSegment();
  const { now } = useLive();
  const moment = now === null ? null : lyceumMoment(now);

  return (
    <header className={s.header}>
      <Link href="/" className={s.mark}>
        <span className={s.name}>Қоңырау</span>
        <span className={s.sub}>лицей «Білім-инновация», Костанай</span>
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
