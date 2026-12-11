'use client';

import Link from 'next/link';
import { nowLine } from '@/lib/now-line';
import { useLive } from './LiveProvider';
import s from './NowStrip.module.css';

/** "Right now" at the lyceum in one strip, with a way to the full clock. */
export function NowStrip() {
  const { status } = useLive();

  // Before hydration the server knows no time: keep the place, show nothing.
  if (status === null) {
    return (
      <div className={s.wrap} aria-hidden="true">
        <div className={s.strip} />
      </div>
    );
  }

  const line = nowLine(status);
  return (
    <div className={s.wrap}>
      <section className={s.strip} aria-label="Сейчас в лицее">
        {line.live && <i className={s.dot} />}
        <div className={s.text}>
          <p className={s.title}>{line.title}</p>
          <p className={s.detail}>{line.detail}</p>
        </div>
        {line.big && (
          <p role="timer" className={line.live ? s.big : `${s.big} ${s.quiet}`}>
            {line.big}
          </p>
        )}
        <Link href="/chasy" className={s.go}>
          Часы
        </Link>
      </section>
    </div>
  );
}
