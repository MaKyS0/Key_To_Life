// segment: the route below the root layout; null is the front page.
// Pages read it from the route tree, not the URL: Vercel regenerates "/" as "/index".
export type Tab = { href: string; segment: string | null; label: string; what: string };

export const TABS: Tab[] = [
  { href: '/', segment: null, label: 'О лицее', what: 'Фото лицея, учебный день и как поступить' },
  {
    href: '/dostizheniya',
    segment: 'dostizheniya',
    label: 'Достижения',
    what: 'Медали учеников на олимпиадах и награды учителей',
  },
  { href: '/chasy', segment: 'chasy', label: 'Часы', what: 'Что идёт сейчас и сколько до звонка' },
  {
    href: '/zvonki',
    segment: 'zvonki',
    label: 'Звонки',
    what: 'Звонки, перемены, обед в две смены и ближайшие праздники',
  },
  { href: '/kontakty', segment: 'kontakty', label: 'Контакты', what: 'Адрес, телефон и где ещё узнать о лицее' },
];

/** The other pages of the site, for the "more on the site" links at the bottom of a page. */
export function moreLinks(segment: string | null): Tab[] {
  return TABS.filter((t) => t.segment !== segment);
}

/** What the footer shows on a page: the clock's colour legend and the lunch shift switch. */
export function footerParts(segment: string | null): { legend: boolean; shift: boolean } {
  // The lunch shift changes only the clock and the bell table.
  return { legend: segment === 'chasy', shift: segment === 'chasy' || segment === 'zvonki' };
}
