import { describe, expect, it } from 'vitest';
import { TABS, footerParts } from './nav';

describe('tabs', () => {
  it('opens with the lyceum page and keeps the clock on its own tab', () => {
    expect(TABS.map((t) => [t.href, t.segment, t.label])).toEqual([
      ['/', null, 'О лицее'],
      ['/chasy', 'chasy', 'Часы'],
      ['/zvonki', 'zvonki', 'Звонки'],
      ['/kontakty', 'kontakty', 'Контакты'],
    ]);
  });
});

describe('footerParts', () => {
  it('shows the colour legend and the lunch shift under the clock', () => {
    expect(footerParts('chasy')).toEqual({ legend: true, shift: true });
  });

  it('shows only the lunch shift under the bell table', () => {
    expect(footerParts('zvonki')).toEqual({ legend: false, shift: true });
  });

  it('shows neither where the shift changes nothing', () => {
    expect(footerParts(null)).toEqual({ legend: false, shift: false });
    expect(footerParts('kontakty')).toEqual({ legend: false, shift: false });
  });
});
