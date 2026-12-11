import type { Metadata } from 'next';
import { DayRibbon } from '@/components/DayRibbon';
import { loadScheduleData } from '@/lib/cached-data';
import { dayFacts } from '@/lib/day';
import { formatTime, plural, weekdaysTag } from '@/lib/format';
import { LINKS, LYCEUM, NETWORK } from '@/lib/lyceum';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Лицей «Білім-инновация» в Костанае — Қоңырау',
  description: 'Лицей-интернат «Білім-инновация» в Костанае: учебный день, языки обучения, поступление',
};

const number = new Intl.NumberFormat('ru-RU');

export default async function About() {
  const facts = dayFacts(await loadScheduleData());
  const lunchTimes = facts.lunches.map((l) => formatTime(l.start));
  const etudeDays = facts.etude && weekdaysTag(facts.etude.weekdays);
  const { graduates } = NETWORK;

  return (
    <div className={s.page}>
      <header className={s.intro}>
        <h1 className={s.title}>«Білім-инновация» в Костанае</h1>
        <p className={s.kk} lang="kk">
          {LYCEUM.nameKk}
        </p>
        <p className={s.lead}>
          Лицей-интернат для одарённых детей, один из {NETWORK.lyceums} лицеев «Білім-инновация» по всему Казахстану. В
          списке сети он значится как «{LYCEUM.listedAs}».
        </p>
      </header>

      <section className={s.sheet} aria-labelledby="day-title">
        <h2 id="day-title" className={s.sheetTitle}>
          Учебный день
        </h2>
        <p className={s.caption}>
          Регистрация в {formatTime(facts.firstBell)}, потом {plural(facts.lessonCount, 'урок', 'урока', 'уроков')} по{' '}
          {plural(facts.lessonMinutes, 'минуте', 'минуты', 'минут')} — до {formatTime(facts.lessonsEnd)}.{' '}
          {lunchTimes.length > 1 ? `Обед по сменам: в ${lunchTimes.join(' и в ')}.` : `Обед в ${lunchTimes[0]}.`}
          {facts.etude &&
            ` По вечерам${etudeDays ? ` (${etudeDays})` : ''} — ${plural(facts.etude.count, 'этюд', 'этюда', 'этюдов')}, с ${formatTime(facts.etude.start)} до ${formatTime(facts.etude.end)}.`}
        </p>
        <DayRibbon />
      </section>

      <div className={s.columns}>
        <section aria-labelledby="study-title">
          <h2 id="study-title">Чему учат</h2>
          <p>
            Уроки идут на {NETWORK.languages} языках. У лицеев сети давние традиции подготовки к предметным олимпиадам.
          </p>
        </section>
        <section aria-labelledby="admission-title">
          <h2 id="admission-title">Как поступить</h2>
          <p>
            Зачисляют по результатам вступительного экзамена. Регистрация — на <a href={LINKS.exam}>bilemtihan.kz</a>,
            первый этап — {NETWORK.examStageOne}. Сроки и правила на текущий год — на <a href={LINKS.bil}>bil.edu.kz</a>
            .
          </p>
        </section>
      </div>

      <p className={s.graduates}>
        Выпуск сети {graduates.year}: {number.format(graduates.grants)} выпускник получил государственный грант,{' '}
        {graduates.nazarbayev} поступили в Назарбаев Университет.
      </p>

      <p className={s.sources}>
        Факты о сети — с сайта <a href={LINKS.bil}>bil.edu.kz</a>, название и адрес — с{' '}
        <a href={LINKS.edupage}>aybilim.edupage.org</a>, учебный день — из расписания звонков на этом сайте. Проверено в
        декабре 2026 года.
      </p>
    </div>
  );
}
