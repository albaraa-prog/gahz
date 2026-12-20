/**
 * Site search: finds lessons, roadmap paths, roadmap steps, question topics
 * and practice presets by name and description.
 *
 * Every entry is matched in both interface languages, so "بايثون" and
 * "python" both work whichever language is shown. Arabic text is folded
 * (no diacritics or tatweel, one form of alef, ه for ة and ي for ى) so that
 * spelling variants still match.
 */

import type { Locale, Question } from '../types';
import { LOCALES, hasKey, translateIn, type TranslationKey } from '../utils/i18n';
import { LESSONS } from './lessons';
import { PRESETS } from './presets';
import { categoryLabelIn } from './questionText';
import { ROADMAP_PATHS, ROADMAP_STEPS, type PathId, type StepId } from './roadmap';

export type SearchKind = 'path' | 'step' | 'lesson' | 'topic' | 'practice';

export type SearchTarget =
  | { kind: 'path'; path: PathId }
  | { kind: 'step'; step: StepId }
  | { kind: 'lesson'; lesson: string }
  | { kind: 'topic'; category: string }
  | { kind: 'practice'; preset: string };

export interface SearchEntry {
  target: SearchTarget;
  /** Title and one line of detail, in the language the index was built for. */
  title: string;
  detail: string;
  /** Folded titles in every language, matched first. */
  titles: string[];
  /** Folded title, detail and keywords in every language. */
  text: string;
}

export interface SearchResult extends SearchEntry {
  score: number;
}

/** Order of kinds when scores tie: the broadest places to go first. */
const KIND_ORDER: readonly SearchKind[] = ['path', 'step', 'lesson', 'topic', 'practice'];

export const SEARCH_LIMIT = 8;

/** Lower case, no accents or Arabic diacritics, Arabic letter variants folded, single spaces. */
export function foldText(text: string): string {
  return (
    text
      .normalize('NFKD')
      .toLowerCase()
      // Combining marks: Latin accents, Arabic harakat, and the hamza and madda that NFKD splits off أ إ آ ؤ ئ.
      .replace(/\p{M}/gu, '')
      .replace(/\u0640/g, '') // tatweel
      .replace(/[\u0671\u0672\u0673]/g, '\u0627') // other alef forms -> ا
      .replace(/\u0629/g, '\u0647') // ة -> ه
      .replace(/\u0649/g, '\u064A') // ى -> ي
      .replace(/[*`«»“”"'()[\]{}:;،,!?؟]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

const both = (key: string): string[] => (hasKey(key) ? LOCALES.map((locale) => translateIn(locale, key)) : []);
const inLocale = (locale: Locale, key: TranslationKey): string => translateIn(locale, key);
const firstSentence = (text: string): string => {
  const plain = text.replace(/\*\*|`/g, '');
  const match = /^.+?[.!?؟](?=\s|$)/u.exec(plain);
  return (match ? match[0] : plain).trim();
};

/**
 * Arabic spellings of technology names, which the content writes in Latin
 * letters. An entry that mentions the name can also be found by these.
 */
const ARABIC_SPELLINGS: Readonly<Record<string, readonly string[]>> = {
  python: ['بايثون', 'بايثن'],
  javascript: ['جافاسكربت', 'جافا سكربت', 'جافاسكريبت', 'جافا سكريبت'],
  java: ['جافا'],
  'c#': ['سي شارب'],
  '.net': ['دوت نت'],
  php: ['بي اتش بي'],
  laravel: ['لارافيل'],
  spring: ['سبرنغ', 'سبرينغ'],
  flutter: ['فلاتر'],
  dart: ['دارت'],
  unity: ['يونتي', 'يونيتي'],
  blender: ['بلندر'],
  sql: ['اس كيو ال', 'سيكوال'],
  docker: ['دوكر'],
  git: ['جت', 'قت'],
  github: ['جيت هب', 'جت هب'],
  react: ['رياكت'],
  firebase: ['فايربيس'],
  supabase: ['سوبابيس'],
  netlify: ['نتلفاي'],
  claude: ['كلود'],
};

function arabicSpellings(text: string): string[] {
  return Object.entries(ARABIC_SPELLINGS)
    .filter(([name]) => new RegExp(`(^|[^a-z])${name.replace(/[.#+]/g, '\\$&')}($|[^a-z])`).test(text))
    .flatMap(([, spellings]) => spellings.map(foldText));
}

function entry(target: SearchTarget, title: string, detail: string, titles: string[], extra: string[]): SearchEntry {
  const foldedTitles = [...new Set(titles.map(foldText))];
  const text = [...foldedTitles, ...extra.map(foldText)].join(' | ');
  // Titles get the Arabic spellings too, so "بايثون" ranks a Python title like "python" does.
  const spelledTitles = foldedTitles.flatMap((title) => arabicSpellings(title).map((spelling) => `${spelling} ${title}`));
  return {
    target,
    title,
    detail,
    titles: [...foldedTitles, ...spelledTitles],
    text: [text, ...arabicSpellings(text)].join(' | '),
  };
}

/**
 * Everything that can be found, for one interface language. Steps and topics
 * with no questions in `questions` are left out, like on the roadmap; paths
 * are left out when none of their steps has questions.
 */
export function buildSearchIndex(questions: readonly Question[], locale: Locale): SearchEntry[] {
  const perCategory = new Map<string, number>();
  for (const question of questions) perCategory.set(question.category, (perCategory.get(question.category) ?? 0) + 1);
  const stepHasQuestions = (step: StepId): boolean =>
    (ROADMAP_STEPS[step] as readonly string[]).some((category) => (perCategory.get(category) ?? 0) > 0);
  const categoryNames = (category: string): string[] => LOCALES.map((l) => categoryLabelIn(category, l));

  const entries: SearchEntry[] = [];

  for (const path of ROADMAP_PATHS) {
    const steps = (path.steps as readonly StepId[]).filter(stepHasQuestions);
    if (steps.length === 0) continue;
    entries.push(
      entry(
        { kind: 'path', path: path.id },
        inLocale(locale, `path.${path.id}.title`),
        firstSentence(inLocale(locale, `path.${path.id}.desc`)),
        both(`path.${path.id}.title`),
        [...both(`path.${path.id}.desc`), ...steps.flatMap((step) => both(`step.${step}.title`))],
      ),
    );
  }

  for (const step of Object.keys(ROADMAP_STEPS) as StepId[]) {
    if (!stepHasQuestions(step)) continue;
    entries.push(
      entry(
        { kind: 'step', step },
        inLocale(locale, `step.${step}.title`),
        firstSentence(inLocale(locale, `step.${step}.desc`)),
        both(`step.${step}.title`),
        [...both(`step.${step}.desc`), ...ROADMAP_STEPS[step].flatMap(categoryNames)],
      ),
    );
  }

  for (const lesson of LESSONS) {
    entries.push(
      entry(
        { kind: 'lesson', lesson: lesson.id },
        lesson.title[locale],
        firstSentence(lesson.summary[locale]),
        LOCALES.map((l) => lesson.title[l]),
        [lesson.tag, ...LOCALES.map((l) => lesson.summary[l]), ...lesson.roadmapSteps.flatMap((step) => both(`step.${step}.title`))],
      ),
    );
  }

  for (const [category, count] of [...perCategory].sort(([a], [b]) => a.localeCompare(b))) {
    entries.push(
      entry(
        { kind: 'topic', category },
        categoryLabelIn(category, locale),
        translateIn(locale, 'search.topicMeta', { n: count }),
        categoryNames(category),
        [],
      ),
    );
  }

  for (const preset of PRESETS) {
    if (!preset.card || preset.pick(questions).length === 0) continue;
    const titleKey = `preset.${preset.id}.title`;
    const descKey = `preset.${preset.id}.desc`;
    entries.push(
      entry(
        { kind: 'practice', preset: preset.id },
        hasKey(titleKey) ? translateIn(locale, titleKey) : preset.modeLabel,
        hasKey(descKey) ? firstSentence(translateIn(locale, descKey)) : '',
        [preset.modeLabel, ...both(titleKey)],
        both(descKey),
      ),
    );
  }

  return entries;
}

const startsWord = (haystack: string, token: string): boolean =>
  haystack.startsWith(token) || haystack.includes(` ${token}`) || haystack.includes(`ال${token}`);

/** How well an entry matches, or 0 when some word of the query is missing from it. */
export function scoreEntry(entry: SearchEntry, query: string): number {
  const tokens = query.split(' ').filter(Boolean);
  if (tokens.length === 0 || !tokens.every((token) => entry.text.includes(token))) return 0;
  let score = 1;
  for (const title of entry.titles) {
    let titleScore = 0;
    if (title === query) titleScore += 100;
    else if (title.startsWith(query)) titleScore += 60;
    else if (title.includes(query)) titleScore += 30;
    for (const token of tokens) {
      if (startsWord(title, token)) titleScore += 10;
      else if (title.includes(token)) titleScore += 4;
    }
    score = Math.max(score, 1 + titleScore);
  }
  // Words found only in the description count a little, at the start of a word a little more.
  for (const token of tokens) if (startsWord(entry.text, token)) score += 1;
  return score;
}

/** The best matches for a query, best first. An empty query finds nothing. */
export function searchIndex(index: readonly SearchEntry[], rawQuery: string, limit = SEARCH_LIMIT): SearchResult[] {
  const query = foldText(rawQuery);
  if (query.length === 0) return [];
  return index
    .map((candidate) => ({ ...candidate, score: scoreEntry(candidate, query) }))
    .filter((result) => result.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        KIND_ORDER.indexOf(a.target.kind) - KIND_ORDER.indexOf(b.target.kind) ||
        a.title.localeCompare(b.title),
    )
    .slice(0, limit);
}
