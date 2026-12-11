import type { Metadata } from 'next';
import { BellTable } from '@/components/BellTable';
import { LunchNote } from '@/components/LunchNote';
import { UpcomingDays } from '@/components/UpcomingDays';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Звонки — Қоңырау',
  description: 'Расписание звонков лицея БИЛ, перемены, обед в две смены и ближайшие праздники',
};

export default function Bells() {
  return (
    <div className={s.page}>
      <section className={s.sheet} aria-labelledby="bells-title">
        <h1 id="bells-title" className={s.title}>
          Расписание звонков
        </h1>
        <LunchNote />
        <BellTable />
      </section>
      <section className={s.days} aria-labelledby="days-title">
        <h2 id="days-title" className={s.subtitle}>
          Ближайшие праздники и каникулы
        </h2>
        <UpcomingDays />
      </section>
    </div>
  );
}
