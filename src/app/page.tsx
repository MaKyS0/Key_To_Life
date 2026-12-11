import { Dial } from '@/components/Dial';
import { NowPanel } from '@/components/NowPanel';
import s from './page.module.css';

export default function Home() {
  return (
    <div className={s.home}>
      <Dial />
      <NowPanel />
    </div>
  );
}
