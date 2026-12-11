'use client';

import { useSelectedLayoutSegment } from 'next/navigation';
import { footerParts } from '@/lib/nav';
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
  // Pages whose last block does not sit on the panel get a lower panel.
  const plain = !parts.shift;
  return (
    <footer className={plain ? `${s.footer} ${s.plain}` : s.footer}>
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
      <p className={s.credit}>Неофициальный проект учеников БИЛ</p>
    </footer>
  );
}
