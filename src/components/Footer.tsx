'use client';

import { usePathname } from 'next/navigation';
import { ShiftSwitch } from './ShiftSwitch';
import s from './Footer.module.css';

const LEGEND = [
  { label: 'урок', color: 'var(--lesson)' },
  { label: 'обед', color: 'var(--lunch)' },
  { label: 'этюд', color: 'var(--etude)' },
  { label: 'прошло', color: 'var(--past)' },
];

export function Footer() {
  const isHome = usePathname() === '/';
  return (
    <footer className={s.footer}>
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
      <p className={s.credit}>Неофициальный проект учеников БИЛ</p>
    </footer>
  );
}
