import type { Metadata } from 'next';
import { LINKS, LYCEUM } from '@/lib/lyceum';
import s from './page.module.css';

export const metadata: Metadata = {
  title: 'Контакты — Қоңырау',
  description: 'Адрес и телефон лицея-интерната «Білім-инновация» в Костанае и где ещё узнать о лицее',
};

const ELSEWHERE = [
  {
    href: LINKS.edupage,
    name: 'aybilim.edupage.org',
    what: 'расписание уроков, новости и объявления лицея',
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
          <span className={s.street}>{LYCEUM.address}</span>
          <a className={s.phone} href={LYCEUM.phoneHref}>
            {LYCEUM.phone}
          </a>
        </address>
        <a className={s.map} href={LINKS.map}>
          Открыть на карте 2ГИС
        </a>
        <p className={s.kk} lang="kk">
          {LYCEUM.nameKk}
        </p>
      </section>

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
