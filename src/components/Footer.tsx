'use client';

import { useSelectedLayoutSegment } from 'next/navigation';
import { LYCEUM } from '@/lib/lyceum';
import { footerParts } from '@/lib/nav';
import { Ornament } from './Ornament';
import { ShiftSwitch } from './ShiftSwitch';
import s from './Footer.module.css';

const LEGEND = [
  { label: 'урок', color: 'var(--lesson)' },
  { label: 'обед', color: 'var(--lunch)' },
  { label: 'этюд', color: 'var(--etude)' },
  { label: 'прошло', color: 'var(--past)' },
];

export function Footer() {
  // The route tree, not the URL: Vercel regenerates "/" as "/index".
  const parts = footerParts(useSelectedLayoutSegment());
  return (
    <footer className={s.footer}>
      <Ornament />
      <div className={s.inner}>
        {parts.shift && (
          <div className={s.row}>
            {parts.legend && (
              <ul className={s.legend} aria-label="Цвета на часах">
                {LEGEND.map((l) => (
                  <li key={l.label}>
                    <i style={{ background: l.color }} />
                    {l.label}
                  </li>
                ))}
              </ul>
            )}
            <ShiftSwitch />
          </div>
        )}
        <div className={s.bottom}>
          <p className={s.place}>
            <b>Лицей «Білім-инновация»</b>
            {LYCEUM.city}, {LYCEUM.address}
            <a href={LYCEUM.phoneHref}>{LYCEUM.phone}</a>
          </p>
          <p className={s.credit}>Неофициальный проект учеников БИЛ</p>
        </div>
      </div>
    </footer>
  );
}
