import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLink } from '@/components/ArrowLink';
import { DayRibbon } from '@/components/DayRibbon';
import { MedalBadge } from '@/components/MedalBadge';
import { NowStrip } from '@/components/NowStrip';
import { Ornament } from '@/components/Ornament';
import { highlights, TEACHERS } from '@/lib/achievements';
import { loadScheduleData } from '@/lib/cached-data';
import { dayFacts } from '@/lib/day';
import { formatTime, plural, weekdaysTag } from '@/lib/format';
import { LINKS, LYCEUM, NETWORK } from '@/lib/lyceum';
import { moreLinks } from '@/lib/nav';
import { PHOTO_CREDIT, PHOTOS, type Photo } from '@/lib/photos';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Лицей «Білім-инновация» в Костанае — Қоңырау',
  description: 'Лицей-интернат «Білім-инновация» в Костанае: фото, учебный день, звонки и что идёт прямо сейчас',
};

const number = new Intl.NumberFormat('ru-RU');

function Figure({ photo, sizes, className }: { photo: Photo; sizes: string; className: string }) {
  return (
    <figure className={`${s.figure} ${className}`}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} placeholder="blur" />
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}

// Section order and patterns follow the reference: docs/superpowers/specs/2026-12-12-reference-design.md.
export default async function About() {
  const facts = dayFacts(await loadScheduleData());
  const lunchTimes = facts.lunches.map((l) => formatTime(l.start));
  const etudeDays = facts.etude && weekdaysTag(facts.etude.weekdays);
  const { graduates } = NETWORK;

  return (
    <>
      <section className={s.hero} aria-labelledby="lyceum-title">
        <figure className={s.heroPhoto}>
          <Image
            src={PHOTOS.entrance.src}
            alt={PHOTOS.entrance.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            placeholder="blur"
          />
          <figcaption>{PHOTOS.entrance.caption}</figcaption>
        </figure>
        <div className={s.panel}>
          <h1 id="lyceum-title" className={s.title}>
            <span className={s.nowrap}>«Білім-инновация»</span> в&nbsp;Костанае
          </h1>
          <div className={s.panelRow}>
            <NowStrip />
            <div className={s.panelText}>
              <p className={s.lead}>
                Лицей-интернат для одарённых мальчиков, один из {NETWORK.lyceums} лицеев сети «Білім-инновация» в
                Казахстане.
              </p>
              <ArrowLink href="/zvonki">Расписание звонков</ArrowLink>
            </div>
          </div>
        </div>
      </section>
      <div className={s.band}>
        <Ornament />
      </div>

      <section className={s.section} aria-labelledby="near-title">
        {/* Three parts on a grid: on a desktop the photos fill the height of the text beside them,
            on a phone they come right after the paragraph about the sign and the plaques. */}
        <div className={`${s.wrap} ${s.near}`}>
          <div className={s.intro}>
            <h2 id="near-title" className={s.h2}>
              Лицей вблизи
            </h2>
            <p className={s.body}>
              Здание на улице {LYCEUM.address.replace(', ', ', ')} в Костанае. На табличках у входа — полное название:
              лицей-интернат «Білім-инновация» для одарённых детей.
            </p>
          </div>
          <div className={s.photos}>
            <Figure photo={PHOTOS.sign} sizes="(max-width: 600px) 100vw, 50vw" className={s.sign} />
            <Figure photo={PHOTOS.plaques} sizes="(max-width: 600px) 100vw, 50vw" className={s.plaques} />
          </div>
          <div className={s.outro}>
            <dl className={s.facts}>
              <div>
                <dt>{NETWORK.lyceums}</dt>
                <dd>лицея в сети «Білім-инновация» по всему Казахстану</dd>
              </div>
              <div>
                <dt>{number.format(graduates.grants)}</dt>
                <dd>
                  выпускник сети получил грант в <span className={s.nowrap}>{graduates.year}</span> году
                </dd>
              </div>
              <div>
                <dt>{graduates.nazarbayev}</dt>
                <dd>из них поступили в Назарбаев Университет</dd>
              </div>
            </dl>
            <ArrowLink href="/kontakty">Адрес и телефон</ArrowLink>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.quoteSection}`} aria-label="Надпись у входа">
        <figure className={s.quote}>
          <blockquote lang="kk">
            <p>Сапалы білім, саналы тәрбие</p>
          </blockquote>
          <figcaption>
            «Качественное образование, осознанное воспитание» — надпись на баннере у входа в лицей
          </figcaption>
        </figure>
      </section>

      <section className={`${s.section} ${s.grey}`} aria-labelledby="study-title">
        <div className={`${s.wrap} ${s.study}`}>
          <h2 id="study-title" className={`${s.h2} ${s.studyTitle}`}>
            Чему учат и как поступить
          </h2>
          <Figure photo={PHOTOS.hall} sizes="(max-width: 900px) 100vw, 45vw" className={s.hall} />
          <div className={s.studyText}>
            <h3 className={s.h3}>На четырёх языках</h3>
            <p className={s.body}>Уроки идут на {NETWORK.languages} языках.</p>
            <h3 className={s.h3}>С подготовкой к олимпиадам</h3>
            <p className={s.body}>У лицеев сети давние традиции подготовки к предметным олимпиадам.</p>
            <h3 className={s.h3}>По вступительному экзамену</h3>
            <p className={s.body}>
              Регистрация — на <a href={LINKS.exam}>bilemtihan.kz</a>, первый этап — {NETWORK.examStageOne}. Сроки и
              правила на текущий год — на <a href={LINKS.bil}>bil.edu.kz</a>.
            </p>
          </div>
        </div>
      </section>

      <section className={s.section} aria-labelledby="day-title">
        <div className={s.wrap}>
          <h2 id="day-title" className={s.h2}>
            Учебный день
          </h2>
          <p className={s.dayText}>
            Регистрация в {formatTime(facts.firstBell)}, потом {plural(facts.lessonCount, 'урок', 'урока', 'уроков')} по{' '}
            {plural(facts.lessonMinutes, 'минуте', 'минуты', 'минут')} — до {formatTime(facts.lessonsEnd)}.{' '}
            {lunchTimes.length > 1 ? `Обед по сменам: в ${lunchTimes.join(' и в ')}.` : `Обед в ${lunchTimes[0]}.`}
            {facts.etude &&
              ` По вечерам${etudeDays ? ` (${etudeDays})` : ''} — ${plural(facts.etude.count, 'этюд', 'этюда', 'этюдов')}, с ${formatTime(facts.etude.start)} до ${formatTime(facts.etude.end)}.`}
          </p>
          <DayRibbon />
          <ArrowLink href="/chasy">Что идёт сейчас</ArrowLink>
        </div>
      </section>

      <section className={`${s.section} ${s.grey}`} aria-labelledby="medals-title">
        <div className={s.wrap}>
          <h2 id="medals-title" className={s.h2}>
            Медали учеников
          </h2>
          <ul className={s.medals}>
            {highlights().map(({ student, medal }) => (
              <li key={student.name}>
                <p className={s.medalTop}>
                  <MedalBadge result={medal.result} />
                  <span>{medal.year}</span>
                </p>
                <p className={s.medalName}>{student.name}</p>
                <p className={s.medalEvent}>
                  {medal.event}
                  {medal.detail && `. ${medal.detail}`}
                </p>
              </li>
            ))}
          </ul>
          <p className={s.teacherLine}>
            {TEACHERS[0].name}, {TEACHERS[0].subject}, — победитель конкурса {TEACHERS[0].award}.
          </p>
          <ArrowLink href="/dostizheniya">Все медали и награды</ArrowLink>
        </div>
      </section>

      <section className={s.section} aria-labelledby="more-title">
        <div className={s.wrap}>
          <h2 id="more-title" className={s.h2}>
            Ещё на сайте
          </h2>
          <ul className={s.more}>
            {moreLinks(null).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={s.tile}>
                  <span className={s.tileName}>{l.label}</span>
                  <span className={s.tileWhat}>{l.what}</span>
                  <svg viewBox="0 0 20 14" width="20" height="14" aria-hidden="true">
                    <path d="M0 7h18M12 1l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
          <p className={s.sources}>
            Факты о сети — с сайта <a href={LINKS.bil}>bil.edu.kz</a>, название и адрес — с{' '}
            <a href={LINKS.edupage}>kostanaybilim.edupage.org</a>, учебный день — из расписания звонков на этом сайте,
            фото — из <a href={PHOTO_CREDIT.href}>галереи лицея на Яндекс Картах</a>, их загрузили посетители. Медали и
            награды — по статьям, ссылки на странице «Достижения». Полное название:{' '}
            <span lang="kk">{LYCEUM.nameKk}</span>. Проверено в декабре 2026 года.
          </p>
        </div>
      </section>

      <section className={s.visit} aria-labelledby="visit-title">
        <h2 id="visit-title" className={s.visitTitle}>
          Приехать в лицей
        </h2>
        <p className={s.visitText}>
          {LYCEUM.city}, {LYCEUM.address.replace(', ', ', ')}
        </p>
        <ul className={s.visitLinks}>
          <li>
            <a href={LYCEUM.phoneHref}>Позвонить: {LYCEUM.phone}</a>
          </li>
          <li>
            <a href={LINKS.map}>Маршрут в 2ГИС</a>
          </li>
          <li>
            <Link href="/kontakty">Все контакты</Link>
          </li>
        </ul>
      </section>
    </>
  );
}
