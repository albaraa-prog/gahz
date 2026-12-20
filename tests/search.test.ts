import { describe, expect, it } from 'vitest';
import { LESSONS } from '../src/services/lessons';
import { ROADMAP_STEPS } from '../src/services/roadmap';
import { buildSearchIndex, foldText, searchIndex } from '../src/services/search';
import type { Question } from '../src/types';

const question = (id: number, category: string): Question => ({
  id,
  category,
  difficulty: 'easy',
  question: `Question ${id}?`,
  options: ['a', 'b', 'c', 'd'],
  correctAnswer: 0,
  explanation: 'Because.',
  bank: 'test',
});

// One question in every roadmap category, so every step and path is searchable.
const categories = [...new Set(Object.values(ROADMAP_STEPS).flat())];
const bank = categories.map((category, i) => question(i + 1, category));

describe('foldText', () => {
  it('ignores case, accents and Arabic spelling variants', () => {
    expect(foldText('  Café  SQL ')).toBe('cafe sql');
    expect(foldText('إختبار')).toBe(foldText('اختبار'));
    expect(foldText('أساسيّات البرمجة')).toBe(foldText('اساسيات البرمجه'));
    expect(foldText('مستوى')).toBe(foldText('مستوي'));
    expect(foldText('بـايثون')).toBe('بايثون');
  });
});

describe('searchIndex', () => {
  const en = buildSearchIndex(bank, 'en');
  const ar = buildSearchIndex(bank, 'ar');

  it('finds nothing for an empty query', () => {
    expect(searchIndex(en, '   ')).toEqual([]);
  });

  it('lists every lesson, every step with questions and every topic', () => {
    expect(en.filter((entry) => entry.target.kind === 'lesson')).toHaveLength(LESSONS.length);
    expect(en.filter((entry) => entry.target.kind === 'step')).toHaveLength(Object.keys(ROADMAP_STEPS).length);
    expect(en.filter((entry) => entry.target.kind === 'topic')).toHaveLength(categories.length);
  });

  it('leaves out steps and topics with no questions', () => {
    const small = buildSearchIndex([question(1, 'SQL & Databases')], 'en');
    expect(small.filter((entry) => entry.target.kind === 'topic')).toHaveLength(1);
    expect(small.some((entry) => entry.target.kind === 'step' && entry.target.step === 'docker')).toBe(false);
    expect(small.some((entry) => entry.target.kind === 'step' && entry.target.step === 'sql')).toBe(true);
  });

  it('puts a title match first', () => {
    const [first] = searchIndex(en, 'docker');
    expect(first?.title.toLowerCase()).toContain('docker');
  });

  it('needs every word of the query', () => {
    const results = searchIndex(en, 'sql databases');
    expect(results.length).toBeGreaterThan(0);
    expect(searchIndex(en, 'sql zzzqqq')).toEqual([]);
  });

  it('matches Arabic words from the English interface and English words from the Arabic one', () => {
    expect(searchIndex(en, 'قواعد البيانات').some((r) => r.target.kind === 'topic' && r.target.category === 'SQL & Databases')).toBe(true);
    const fromArabic = searchIndex(ar, 'flutter');
    expect(fromArabic.length).toBeGreaterThan(0);
    // Titles are shown in the interface language.
    expect(fromArabic.some((r) => /[\u0600-\u06FF]/.test(r.title))).toBe(true);
  });

  it('matches Arabic without the definite article or with other spellings', () => {
    expect(searchIndex(ar, 'برمجة').length).toBeGreaterThan(0);
    expect(searchIndex(ar, 'البرمجه').length).toBeGreaterThan(0);
  });

  it('finds technology names written in Arabic letters', () => {
    const [first] = searchIndex(ar, 'بايثون');
    expect(first?.title).toContain('Python');
    expect(searchIndex(en, 'فلاتر').some((r) => r.title.includes('Flutter'))).toBe(true);
    // "java" is a word of its own, not part of "javascript".
    const java = en.find((entry) => entry.target.kind === 'topic' && entry.target.category === 'JavaScript');
    expect(java?.text.includes(foldText('جافا سكربت'))).toBe(true);
    expect(java?.text.split(' | ').includes(foldText('جافا'))).toBe(false);
  });

  it('returns at most the limit', () => {
    expect(searchIndex(en, 'a', 5).length).toBeLessThanOrEqual(5);
  });
});
