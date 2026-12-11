import type { Metadata } from 'next';
import Image from 'next/image';
import { DayRibbon } from '@/components/DayRibbon';
import { NowStrip } from '@/components/NowStrip';
import { Ornament } from '@/components/Ornament';
import { loadScheduleData } from '@/lib/cached-data';
import { dayFacts } from '@/lib/day';
import { formatTime, plural, weekdaysTag } from '@/lib/format';
import { LINKS, LYCEUM, NETWORK } from '@/lib/lyceum';
import { PHOTO_CREDIT, PHOTOS, type Photo } from '@/lib/photos';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Лицей «Білім-инновация» в Костанае — Қоңырау',
  description: 'Лицей-интернат «Білім-инновация» в Костанае: фото, учебный день, звонки и что идёт прямо сейчас',
};

const number = new Intl.NumberFormat('ru-RU');

function Figure({ photo, sizes, className }: { photo: Photo; sizes: string; className?: string }) {
  return (
    <figure className={className ? `${s.figure} ${className}` : s.figure}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} placeholder="blur" />
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}

export default async function About() {
  const facts = dayFacts(await loadScheduleData());
  const lunchTimes = facts.lunches.map((l) => formatTime(l.start));
  const etudeDays = facts.etude && weekdaysTag(facts.etude.weekdays);
  const { graduates } = NETWORK;

  return (
    <>
      <section className={s.hero} aria-labelledby="lyceum-title">
        <div className={s.copy}>
          <h1 id="lyceum-title" className={s.title}>
            <span className={s.nowrap}>«Білім-инновация»</span> в&nbsp;Костанае
          </h1>
          <p className={s.motto}>
            <span lang="kk">Сапалы білім, саналы тәрбие</span>
            <small>«Качественное образование, осознанное воспитание» — надпись на баннере у входа</small>
          </p>
          <p className={s.lead}>
            Лицей-интернат для одарённых мальчиков, один из {NETWORK.lyceums} лицеев сети «Білім-инновация» в
            Казахстане. Уроки на {NETWORK.languages}.
          </p>
          <NowStrip />
        </div>
        <figure className={s.heroPhoto}>
          <Image
            src={PHOTOS.entrance.src}
            alt={PHOTOS.entrance.alt}
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 900px) 100vw, 60vw"
            placeholder="blur"
          />
          <figcaption>{PHOTOS.entrance.caption}</figcaption>
        </figure>
      </section>
      <div className={s.band}>
        <Ornament />
      </div>

      <div className={s.page}>
        <section aria-labelledby="near-title">
          <div className={s.head}>
            <h2 id="near-title" className={s.h2}>
              Лицей вблизи
            </h2>
            <a className={s.credit} href={PHOTO_CREDIT.href}>
              {PHOTO_CREDIT.text}
            </a>
          </div>
          <div className={s.grid}>
            <Figure photo={PHOTOS.sign} sizes="(max-width: 900px) 100vw, 40vw" className={s.tall} />
            <Figure photo={PHOTOS.plaques} sizes="(max-width: 900px) 50vw, 30vw" />
            <Figure photo={PHOTOS.hall} sizes="(max-width: 900px) 50vw, 30vw" />
            <dl className={s.facts}>
              <div>
                <dt>{NETWORK.lyceums}</dt>
                <dd>лицея «Білім-инновация» по всему Казахстану, костанайский — один из них</dd>
              </div>
              <div>
                <dt>{NETWORK.languageNames.length}</dt>
                <dd>языка обучения: {NETWORK.languageNames.join(', ')}</dd>
              </div>
              <div>
                <dt>{number.format(graduates.grants)}</dt>
                <dd>
                  выпускник сети в {graduates.year} получил грант, {graduates.nazarbayev} поступили в Назарбаев
                  Университет
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className={s.sheet} aria-labelledby="day-title">
          <h2 id="day-title" className={s.h2}>
            Учебный день
          </h2>
          <p className={s.caption}>
            Регистрация в {formatTime(facts.firstBell)}, потом {plural(facts.lessonCount, 'урок', 'урока', 'уроков')} по{' '}
            {plural(facts.lessonMinutes, 'минуте', 'минуты', 'минут')} — до {formatTime(facts.lessonsEnd)}.{' '}
            {lunchTimes.length > 1 ? `Обед по сменам: в ${lunchTimes.join(' и в ')}.` : `Обед в ${lunchTimes[0]}.`}
            {facts.etude &&
              ` По вечерам${etudeDays ? ` (${etudeDays})` : ''} — ${plural(facts.etude.count, 'этюд', 'этюда', 'этюдов')}, с ${formatTime(facts.etude.start)} до ${formatTime(facts.etude.end)}.`}
          </p>
          <DayRibbon />
        </section>

        <div className={s.columns}>
          <section aria-labelledby="study-title">
            <h2 id="study-title">Чему учат</h2>
            <p>
              Уроки идут на {NETWORK.languages} языках. У лицеев сети давние традиции подготовки к предметным
              олимпиадам.
            </p>
          </section>
          <section aria-labelledby="admission-title">
            <h2 id="admission-title">Как поступить</h2>
            <p>
              Зачисляют по результатам вступительного экзамена. Регистрация — на <a href={LINKS.exam}>bilemtihan.kz</a>,
              первый этап — {NETWORK.examStageOne}. Сроки и правила на текущий год — на{' '}
              <a href={LINKS.bil}>bil.edu.kz</a>.
            </p>
          </section>
        </div>

        <p className={s.sources}>
          Факты о сети — с сайта <a href={LINKS.bil}>bil.edu.kz</a>, название и адрес — с{' '}
          <a href={LINKS.edupage}>aybilim.edupage.org</a>, учебный день — из расписания звонков на этом сайте, фото — из{' '}
          <a href={PHOTO_CREDIT.href}>галереи лицея на Яндекс Картах</a>, их загрузили посетители. Полное название:{' '}
          <span lang="kk">{LYCEUM.nameKk}</span>. Проверено в декабре 2026 года.
        </p>
      </div>
    </>
  );
}
