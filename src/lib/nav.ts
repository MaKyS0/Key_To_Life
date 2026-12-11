// segment: the route below the root layout; null is the front page.
// Pages read it from the route tree, not the URL: Vercel regenerates "/" as "/index".
export const TABS: { href: string; segment: string | null; label: string }[] = [
  { href: '/', segment: null, label: 'О лицее' },
  { href: '/chasy', segment: 'chasy', label: 'Часы' },
  { href: '/zvonki', segment: 'zvonki', label: 'Звонки' },
  { href: '/kontakty', segment: 'kontakty', label: 'Контакты' },
];

/** What the footer shows on a page: the clock's colour legend and the lunch shift switch. */
export function footerParts(segment: string | null): { legend: boolean; shift: boolean } {
  // The lunch shift changes only the clock and the bell table.
  return { legend: segment === 'chasy', shift: segment === 'chasy' || segment === 'zvonki' };
}
