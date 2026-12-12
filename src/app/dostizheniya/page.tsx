import type { Metadata } from 'next';
import { MedalBadge } from '@/components/MedalBadge';
import { INTERNATIONAL, NATIONAL, QUOTES, REGION_NOTE, type Quote, type Source, TEACHERS } from '@/lib/achievements';
import { plural } from '@/lib/format';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Достижения — Қоңырау',
  description:
    'Медали учеников лицея «Білім-инновация» в Костанае на международных и республиканских олимпиадах и награды учителей',
};

const day = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

function Cite({ source }: { source: Source }) {
  return (
    <a className={s.cite} href={source.href}>
      {source.name}, <span className={s.date}>{day.format(new Date(source.date))}</span>
    </a>
  );
}

function Said({ quote, className }: { quote: Quote; className?: string }) {
  return (
    <figure className={className ? `${s.quote} ${className}` : s.quote}>
      <blockquote>
        <p>{quote.text}</p>
      </blockquote>
      <figcaption>
        <b>{quote.who}</b>, {quote.role}. <Cite source={quote.source} />
      </figcaption>
    </figure>
  );
}

export default function Achievements() {
  const [student, teacher] = QUOTES;

  return (
    <>
      <header className={s.intro}>
        <div className={s.wrap}>
          <h1 className={s.title}>Достижения</h1>
          <p className={s.lead}>
            Медали учеников на олимпиадах и награды учителей — по статьям газет и Министерства просвещения. У каждой
            строки есть ссылка на источник. Список неполный: здесь только то, о чём писали с именами.
          </p>
          <p className={s.note}>
            {REGION_NOTE.text} <Cite source={REGION_NOTE.source} />
          </p>
        </div>
      </header>

      <section className={s.section} aria-labelledby="world-title">
        <div className={s.wrap}>
          <h2 id="world-title" className={s.h2}>
            Международные олимпиады
          </h2>
          {INTERNATIONAL.map((st) => (
            <article key={st.name} className={s.student} aria-labelledby={`st-${st.name}`}>
              <div className={s.who}>
                <h3 id={`st-${st.name}`} className={s.name}>
                  {st.name}
                </h3>
                <p className={s.meta}>
                  {st.subject && `${st.subject}, `}
                  {plural(st.medals.length, 'медаль', 'медали', 'медалей')} в списке
                </p>
              </div>
              <ol className={s.medals}>
                {st.medals.map((m) => (
                  <li key={`${m.year}-${m.event}`}>
                    <span className={s.year}>{m.year}</span>
                    <MedalBadge result={m.result} />
                    <div className={s.what}>
                      <p className={s.event}>{m.event}</p>
                      <p className={s.meta}>
                        {[m.place, m.grade && `${m.grade} класс`, m.detail].filter(Boolean).join('. ')}
                        {(m.place || m.grade || m.detail) && '. '}
                        <Cite source={m.source} />
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>

      <section className={`${s.section} ${s.quoteSection}`} aria-label="Слова выпускника">
        <Said quote={student} />
      </section>

      <section className={`${s.section} ${s.grey}`} aria-labelledby="republic-title">
        <div className={s.wrap}>
          <h2 id="republic-title" className={s.h2}>
            Республиканская олимпиада
          </h2>
          <div className={s.rounds}>
            {NATIONAL.map((r) => (
              <article key={`${r.year}-${r.title}`} className={s.round}>
                <h3 className={s.roundTitle}>
                  <span className={s.roundYear}>{r.year}</span> {r.title}
                </h3>
                {r.note && <p className={s.roundNote}>{r.note}</p>}
                <ul className={s.places}>
                  {r.places.map((p) => (
                    <li key={p.name}>
                      <span className={s.placeName}>{p.name}</span>
                      <span className={s.meta}>
                        {p.subject}
                        {p.grade && `, ${p.grade} класс`}
                      </span>
                      <MedalBadge result={p.result} />
                    </li>
                  ))}
                </ul>
                <p className={s.meta}>
                  <Cite source={r.source} />
                </p>
              </article>
            ))}
          </div>
          <p className={s.legend}>
            На республиканской олимпиаде первое место — золото, второе — серебро, третье — бронза; грамота — от центра
            «Дарын».
          </p>
        </div>
      </section>

      <section className={s.section} aria-labelledby="teachers-title">
        <div className={s.wrap}>
          <h2 id="teachers-title" className={s.h2}>
            Учителя
          </h2>
          <div className={s.teachers}>
            {TEACHERS.map((t) => (
              <article key={t.name} className={s.teacher}>
                <h3 className={s.award}>{t.award}</h3>
                <p className={s.teacherName}>{t.name}</p>
                <p className={s.meta}>{t.subject}</p>
                <p className={s.detail}>{t.detail}</p>
                <p className={s.meta}>
                  <Cite source={t.source} />
                </p>
              </article>
            ))}
          </div>
          <Said quote={teacher} className={s.small} />
        </div>
      </section>
    </>
  );
}
