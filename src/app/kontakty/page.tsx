import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowLink } from '@/components/ArrowLink';
import { LINKS, LYCEUM } from '@/lib/lyceum';
import { PHOTO_CREDIT, PHOTOS } from '@/lib/photos';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Контакты — Қоңырау',
  description: 'Адрес и телефон лицея-интерната «Білім-инновация» в Костанае и где ещё узнать о лицее',
};

const ELSEWHERE = [
  {
    href: LINKS.edupage,
    name: 'kostanaybilim.edupage.org',
    what: 'EduPage лицея: вход для учеников и родителей, расписание и домашние задания',
  },
  {
    href: LINKS.bil,
    name: 'bil.edu.kz',
    what: 'сеть лицеев «Білім-инновация» и правила поступления',
  },
  {
    href: LINKS.exam,
    name: 'bilemtihan.kz',
    what: 'регистрация на вступительный экзамен',
  },
];

export default function Contacts() {
  return (
    <div className={s.page}>
      <section className={s.sheet} aria-labelledby="contacts-title">
        <h1 id="contacts-title" className={s.title}>
          Контакты
        </h1>
        <address className={s.address}>
          <span className={s.city}>{LYCEUM.city}</span>
          <span className={s.street}>
            {/* Keep the house number with the street name. */}
            {LYCEUM.address.replace(', ', ',\u00a0')}
          </span>
          <a className={s.phone} href={LYCEUM.phoneHref}>
            {LYCEUM.phone}
          </a>
        </address>
        <div className={s.map}>
          <ArrowLink href={LINKS.map}>Открыть на карте 2ГИС</ArrowLink>
        </div>
        <p className={s.kk} lang="kk">
          {LYCEUM.nameKk}
        </p>
      </section>

      <figure className={s.photo}>
        <Image
          src={PHOTOS.building.src}
          alt={PHOTOS.building.alt}
          fill
          sizes="(max-width: 900px) 100vw, 45vw"
          placeholder="blur"
        />
        <figcaption>
          {PHOTOS.building.caption}. <a href={PHOTO_CREDIT.href}>{PHOTO_CREDIT.text}</a>
        </figcaption>
      </figure>

      <section className={s.elsewhere} aria-labelledby="elsewhere-title">
        <h2 id="elsewhere-title" className={s.subtitle}>
          Где ещё узнать о лицее
        </h2>
        <ul className={s.links}>
          {ELSEWHERE.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.name}</a>
              <span>{l.what}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
