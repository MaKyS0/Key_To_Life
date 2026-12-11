'use client';

import type { ReactNode } from 'react';
import { formatCountdown, formatDateRu, formatDuration, formatTime } from '@/lib/format';
import { dayPlan, type Segment } from '@/lib/schedule';
import type { NextSchoolDay, Status } from '@/lib/status';
import { lyceumMoment } from '@/lib/time';
import { useLive } from './LiveProvider';
import s from './NowPanel.module.css';

type Fact = { key: string; marker: string; text: string; time?: string };

const isEtude = (x: Segment | null) => x?.type === 'period' && x.kind === 'etude';

const lower = (label: string) => label.charAt(0).toLowerCase() + label.slice(1);

function markerFor(seg: Segment): string {
  if (seg.type === 'gap') return s.markGap;
  return { registration: s.markLesson, lesson: s.markLesson, lunch: s.markLunch, etude: s.markEtude }[seg.kind];
}

function heading(seg: Segment): string {
  if (seg.type === 'period' && (seg.kind === 'lesson' || seg.kind === 'etude')) return `Идёт ${lower(seg.label)}`;
  return `Сейчас ${lower(seg.label)}`;
}

function nextFact(next: Segment | null, end: number): Fact {
  if (!next) return { key: 'next', marker: s.markGap, text: 'На сегодня это последнее', time: `до ${formatTime(end)}` };
  const text = next.type === 'gap' ? `Дальше ${lower(next.label)}, ${formatDuration(next.end - next.start)}` : `Дальше ${lower(next.label)}`;
  return { key: 'next', marker: markerFor(next), text, time: formatTime(next.start) };
}

function etudeFact(plan: Segment[], seconds: number): Fact | null {
  const etude = plan.find((x) => x.type === 'period' && x.kind === 'etude');
  if (!etude) return { key: 'etude', marker: s.markEtude, text: 'Сегодня этюда нет' };
  if (etude.start > seconds) return { key: 'etude', marker: s.markEtude, text: 'Этюд вечером', time: formatTime(etude.start) };
  return null;
}

function firstBell(next: NextSchoolDay | null): ReactNode {
  if (!next) return 'Следующий учебный день пока не известен';
  return (
    <>
      до первого звонка в <b>{formatTime(lyceumMoment(next.startsAtMs).seconds)}</b>
      <br />
      {formatDateRu(next.date)}
    </>
  );
}

type View = { title: string; big: string; long: boolean; under: ReactNode; facts: Fact[] };

function viewOf(status: Status, seconds: number, todayPlan: Segment[]): View {
  switch (status.type) {
    case 'segment': {
      const { segment, next, lunch, untilLunch, plan } = status;
      const facts: Fact[] = [nextFact(next, segment.end)];
      if (lunch && untilLunch !== null && next !== lunch) {
        facts.push({ key: 'lunch', marker: s.markLunch, text: `Обед через ${formatDuration(untilLunch)}`, time: formatTime(lunch.start) });
      }
      const etude = etudeFact(plan, seconds);
      if (etude && !isEtude(segment) && !isEtude(next)) facts.push(etude);
      return {
        title: heading(segment),
        big: formatCountdown(status.secondsLeft),
        long: false,
        under: (
          <>
            до звонка в <b>{formatTime(segment.end)}</b>
          </>
        ),
        facts,
      };
    }
    case 'before': {
      const lunch = todayPlan.find((x) => x.type === 'period' && x.kind === 'lunch');
      const facts: Fact[] = [{ key: 'first', marker: markerFor(status.first), text: `Сначала ${lower(status.first.label)}`, time: formatTime(status.first.start) }];
      if (lunch) facts.push({ key: 'lunch', marker: s.markLunch, text: 'Обед', time: formatTime(lunch.start) });
      const etude = etudeFact(todayPlan, seconds);
      if (etude) facts.push(etude);
      return {
        title: 'До начала дня',
        big: formatCountdown(status.secondsLeft),
        long: false,
        under: (
          <>
            первый звонок в <b>{formatTime(status.first.start)}</b>
          </>
        ),
        facts,
      };
    }
    case 'after':
      return {
        title: 'Учебный день окончен',
        big: status.next ? formatDuration(status.next.secondsLeft) : 'Отдыхаем',
        long: true,
        under: status.next ? firstBell(status.next) : null,
        facts: [],
      };
    case 'off': {
      const title = status.day.reason === 'weekend' ? 'Сегодня выходной' : `Сегодня ${status.day.reason === 'holiday' ? 'праздник' : 'каникулы'}: ${status.day.title}`;
      return {
        title,
        big: status.next ? formatDuration(status.next.secondsLeft) : 'Отдыхаем',
        long: true,
        under: firstBell(status.next),
        facts: [],
      };
    }
  }
}

/** What is going on right now and how long until the bell. */
export function NowPanel() {
  const { now, status, data, shift } = useLive();

  if (now === null || status === null) {
    return (
      <section className={s.panel} aria-hidden="true">
        <h1 className={s.title}>&nbsp;</h1>
        <p className={s.big} style={{ ['--chars' as string]: 5 }}>
          &nbsp;
        </p>
        <p className={s.under}>&nbsp;</p>
      </section>
    );
  }

  const { seconds } = lyceumMoment(now);
  const todayPlan = status.type === 'before' ? dayPlan(status.date, data, shift) : [];
  const v = viewOf(status, seconds, todayPlan);

  return (
    <section className={s.panel}>
      <h1 className={s.title}>{v.title}</h1>
      <p role="timer" className={v.long ? `${s.big} ${s.long}` : s.big} style={{ ['--chars' as string]: v.big.length }}>
        {v.big}
      </p>
      {v.under && <p className={s.under}>{v.under}</p>}
      {v.facts.length > 0 && (
        <ul className={s.facts}>
          {v.facts.map((f) => (
            <li key={f.key}>
              <i className={f.marker} />
              {f.text}
              {f.time && <span>{f.time}</span>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
