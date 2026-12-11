'use client';

import { formatTime } from '@/lib/format';
import { periodsFor } from '@/lib/schedule';
import { useLive } from './LiveProvider';
import s from './LunchNote.module.css';

/** Explains the two lunch shifts in terms of the shift chosen in the footer. */
export function LunchNote() {
  const { data, shift } = useLive();
  const lunch = periodsFor('regular', data, shift).find((p) => p.kind === 'lunch');
  return (
    <p className={s.note}>
      Обычный учебный день, пн–пт. Обед в две смены, здесь показана смена с обедом
      {lunch ? ` в ${formatTime(lunch.start)}` : ''}. Свою смену можно выбрать внизу страницы.
    </p>
  );
}
