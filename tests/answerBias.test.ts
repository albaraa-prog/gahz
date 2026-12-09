import { describe, expect, it } from 'vitest';

/**
 * Guards against two ways a quiz can give its answer away:
 *  1. The correct option is noticeably longer than every wrong one, so
 *     "pick the longest" works without knowing the topic.
 *  2. The correct option sits in the same slot most of the time.
 * The app shuffles options at runtime, but the banks are also used as-is
 * (contributors, exports, future features), so the files stay balanced too.
 */

interface RawQuestion {
  id: number;
  options: string[];
  correctAnswer: number;
}
interface RawTranslation {
  options?: string[];
}

const banks = import.meta.glob<RawQuestion[]>('../src/data/*.json', { eager: true, import: 'default' });
const arabic = import.meta.glob<Record<string, RawTranslation>>('../src/data/ar/*.json', {
  eager: true,
  import: 'default',
});

const bankName = (path: string) => path.split('/').pop()!.replace('.json', '');
const arabicFor = (name: string) => arabic[`../src/data/ar/${name}.json`] ?? {};

/** Every option set in the banks, English and Arabic, with its correct index. */
function optionSets() {
  const sets: { label: string; options: string[]; correct: number }[] = [];
  for (const [path, questions] of Object.entries(banks)) {
    const name = bankName(path);
    const ar = arabicFor(name);
    for (const q of questions) {
      sets.push({ label: `${name} #${q.id} (en)`, options: q.options, correct: q.correctAnswer });
      const translated = ar[String(q.id)]?.options;
      if (translated) sets.push({ label: `${name} #${q.id} (ar)`, options: translated, correct: q.correctAnswer });
    }
  }
  return sets;
}

/** Length of the correct option and of the longest wrong option. */
function lengths(options: string[], correct: number) {
  const right = options[correct]!.length;
  const longestWrong = Math.max(...options.filter((_, i) => i !== correct).map((o) => o.length));
  return { right, longestWrong };
}

describe('answer length bias', () => {
  it('never makes the correct option clearly longer than every wrong option', () => {
    // A correct answer may be at most 10% (or 8 characters) longer than the
    // longest wrong one. If this fails, make a wrong option as detailed and
    // plausible as the correct one rather than cutting meaning from the answer.
    const offenders = optionSets()
      .map((set) => ({ ...set, ...lengths(set.options, set.correct) }))
      .filter(({ right, longestWrong }) => right > longestWrong * 1.1 && right - longestWrong > 8)
      .map(({ label, right, longestWrong }) => `${label}: correct ${right} chars, longest wrong ${longestWrong}`);
    expect(offenders).toEqual([]);
  });

  it('keeps "pick the longest option" from beating the questions', () => {
    for (const language of ['en', 'ar'] as const) {
      const sets = optionSets().filter((set) => set.label.endsWith(`(${language})`));
      const longest = sets.filter((set) => {
        const { right, longestWrong } = lengths(set.options, set.correct);
        return right > longestWrong;
      }).length;
      // 25% would be pure chance. Correct answers naturally run a little long,
      // so allow some slack, but not the two-in-three rate the banks once had.
      expect(longest / sets.length, language).toBeLessThan(0.55);
    }
  });
});

describe('correct answer position', () => {
  it('spreads correct answers evenly over the four slots', () => {
    const counts = [0, 0, 0, 0];
    let total = 0;
    for (const questions of Object.values(banks)) {
      for (const q of questions) {
        counts[q.correctAnswer]! += 1;
        total += 1;
      }
    }
    for (const [slot, count] of counts.entries()) {
      expect(count / total, `slot ${'ABCD'[slot]}`).toBeGreaterThan(0.2);
      expect(count / total, `slot ${'ABCD'[slot]}`).toBeLessThan(0.3);
    }
  });

  it('does not favour one slot inside any bank', () => {
    const skewed: string[] = [];
    for (const [path, questions] of Object.entries(banks)) {
      const counts = [0, 0, 0, 0];
      for (const q of questions) counts[q.correctAnswer]! += 1;
      // Allow a little noise for small banks: at most a quarter plus two.
      const limit = Math.ceil(questions.length / 4) + 2;
      if (Math.max(...counts) > limit) skewed.push(`${bankName(path)}: ${counts.join('/')}`);
    }
    expect(skewed).toEqual([]);
  });
});
