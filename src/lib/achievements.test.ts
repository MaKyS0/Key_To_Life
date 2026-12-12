import { describe, expect, it } from 'vitest';
import { highlights, INTERNATIONAL, NATIONAL, QUOTES, resultLabel, sources, TEACHERS } from './achievements';

describe('resultLabel', () => {
  it('names each result in words, so a medal never depends on its colour alone', () => {
    expect(['gold', 'silver', 'bronze', 'mention'].map((r) => resultLabel(r as never))).toEqual([
      'золото',
      'серебро',
      'бронза',
      'грамота',
    ]);
  });
});

describe('sources', () => {
  it('gives every fact on the page a public https source with a real date', () => {
    const all = sources();
    expect(all.length).toBeGreaterThan(0);
    for (const s of all) {
      expect(s.href).toMatch(/^https:\/\//);
      expect(s.name.length).toBeGreaterThan(0);
      expect(s.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(s.date))).toBe(false);
    }
  });

  it('never dates a medal later than the article that reports it', () => {
    for (const student of INTERNATIONAL) {
      for (const m of student.medals) expect(Number(m.source.date.slice(0, 4))).toBeGreaterThanOrEqual(m.year);
    }
    for (const round of NATIONAL) expect(Number(round.source.date.slice(0, 4))).toBeGreaterThanOrEqual(round.year);
  });

  it('covers the medals, the national rounds, the teachers and the quotes', () => {
    const hrefs = new Set(sources().map((s) => s.href));
    const used = [
      ...INTERNATIONAL.flatMap((st) => st.medals.map((m) => m.source)),
      ...NATIONAL.map((r) => r.source),
      ...TEACHERS.map((t) => t.source),
      ...QUOTES.map((q) => q.source),
    ];
    for (const s of used) expect(hrefs.has(s.href)).toBe(true);
  });
});

describe('INTERNATIONAL', () => {
  it('lists each student’s medals from the newest year to the oldest', () => {
    for (const student of INTERNATIONAL) {
      const years = student.medals.map((m) => m.year);
      expect(years).toEqual([...years].sort((a, b) => b - a));
    }
  });

  it('puts the students with the newest medals first', () => {
    const newest = INTERNATIONAL.map((st) => st.medals[0].year);
    expect(newest).toEqual([...newest].sort((a, b) => b - a));
  });
});

describe('highlights', () => {
  it('shows medals that are on the full list, with their student', () => {
    const picked = highlights();
    expect(picked.length).toBe(3);
    for (const { student, medal } of picked) {
      const found = INTERNATIONAL.find((st) => st.name === student.name);
      expect(found?.medals).toContain(medal);
    }
  });

  it('picks three different students', () => {
    expect(new Set(highlights().map((h) => h.student.name)).size).toBe(3);
  });
});
