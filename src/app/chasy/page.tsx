import type { Metadata } from 'next';
import { Dial } from '@/components/Dial';
import { NowPanel } from '@/components/NowPanel';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Часы — Қоңырау',
  description: 'Что идёт сейчас в лицее и сколько до звонка',
};

export default function Clock() {
  return (
    <div className={s.home}>
      <Dial />
      <NowPanel />
    </div>
  );
}
