'use client';

import { useSelectedLayoutSegment } from 'next/navigation';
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
  const segment = useSelectedLayoutSegment();
  const isHome = segment === null;
  // The lunch shift changes only the clock and the bell table.
  const hasShift = isHome || segment === 'zvonki';
  // Pages whose last block does not sit on the panel get a lower panel.
  const plain = segment === 'o-litsee';
  return (
    <footer className={plain ? `${s.footer} ${s.plain}` : s.footer}>
      {hasShift && (
        <div className={s.row}>
          {isHome && (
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
