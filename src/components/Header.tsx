'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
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
  const nav = useRef<HTMLElement>(null);

  // On a phone the tabs are one line that scrolls sideways: bring the current one into view.
  useEffect(() => {
    const strip = nav.current;
    const current = strip?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!strip || !current || strip.scrollWidth <= strip.clientWidth) return;
    const a = strip.getBoundingClientRect();
    const b = current.getBoundingClientRect();
    strip.scrollLeft += b.left - a.left - (a.width - b.width) / 2;
  }, [segment]);

  return (
    <header className={s.header}>
      <Link href="/" className={s.mark}>
        <span className={s.name}>Қоңырау</span>
        <span className={s.sub}>лицей «Білім-инновация», Костанай</span>
      </Link>
      <nav
        ref={nav}
        className={s.nav}
        aria-label="Разделы"
        // Keyboard users: keep the focused tab clear of the strip's faded edge.
        onFocus={(e) => e.target.scrollIntoView({ block: 'nearest', inline: 'nearest' })}
      >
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
            <span className={s.date}>{formatDateRu(moment.date)}</span>
            <time className={s.clock}>{formatTime(moment.seconds)}</time>
          </>
        )}
      </p>
    </header>
  );
}
