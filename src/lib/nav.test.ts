import { describe, expect, it } from 'vitest';
import { TABS, footerParts, moreLinks } from './nav';

describe('tabs', () => {
  it('opens with the lyceum page and keeps the clock on its own tab', () => {
    expect(TABS.map((t) => [t.href, t.segment, t.label])).toEqual([
      ['/', null, 'О лицее'],
      ['/dostizheniya', 'dostizheniya', 'Достижения'],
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
    expect(footerParts('dostizheniya')).toEqual({ legend: false, shift: false });
  });
});

describe('moreLinks', () => {
  it('lists the other pages from the front page, each with what is on it', () => {
    expect(moreLinks(null).map((l) => [l.href, l.label, l.what])).toEqual([
      ['/dostizheniya', 'Достижения', 'Медали учеников на олимпиадах и награды учителей'],
      ['/chasy', 'Часы', 'Что идёт сейчас и сколько до звонка'],
      ['/zvonki', 'Звонки', 'Звонки, перемены, обед в две смены и ближайшие праздники'],
      ['/kontakty', 'Контакты', 'Адрес, телефон и где ещё узнать о лицее'],
    ]);
  });

  it('never links a page to itself', () => {
    for (const tab of TABS) {
      expect(moreLinks(tab.segment).map((l) => l.href)).not.toContain(tab.href);
    }
  });
});
