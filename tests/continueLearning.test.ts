import { describe, expect, it } from 'vitest';
import { LESSONS, lessonsForStep } from '../src/services/lessons';
import { type RecentActivity, continueTarget, parseRecentActivity } from '../src/services/recentActivity';
import { ROADMAP_STEPS, findPath, nextStepInPath, pathWithStep, roadmapMode } from '../src/services/roadmap';
import type { Attempt, Question } from '../src/types';

const question = (id: number, category: string): Question => ({
  id,
  category,
  difficulty: 'easy',
  question: `Question number ${id}?`,
  options: ['a', 'b', 'c', 'd'],
  correctAnswer: 0,
  explanation: 'Because.',
  bank: 'test',
});

const categoryOf = (step: keyof typeof ROADMAP_STEPS): string => ROADMAP_STEPS[step][0];

/** Questions for three steps of the "game" path only: unity (1-10), tech_art_shaders (11-20), logic (21-25). */
const bank: Question[] = [
  ...Array.from({ length: 10 }, (_, i) => question(i + 1, categoryOf('unity'))),
  ...Array.from({ length: 10 }, (_, i) => question(i + 11, categoryOf('tech_art_shaders'))),
  ...Array.from({ length: 5 }, (_, i) => question(i + 21, categoryOf('logic'))),
];

const stepAttempt = (timestamp: number, step: keyof typeof ROADMAP_STEPS, correctIds: number[]): Attempt => ({
  id: `a${timestamp}`,
  timestamp,
  date: '',
  mode: roadmapMode(step),
  totalQuestions: correctIds.length,
  correct: correctIds.length,
  percent: 100,
  answers: correctIds.map((questionId) => ({ questionId, selected: 0, correct: true, flagged: false })),
});

const game = findPath('game')!;
const range = (from: number, to: number): number[] => Array.from({ length: to - from + 1 }, (_, i) => from + i);

describe('next step on a path', () => {
  it('skips steps that have no questions', () => {
    expect(nextStepInPath(game, 'unity', bank)).toBe('tech_art_shaders');
    // tech_art_pipeline and dsa have no questions in this bank.
    expect(nextStepInPath(game, 'tech_art_shaders', bank)).toBe('logic');
    expect(nextStepInPath(game, 'logic', bank)).toBeNull();
  });

  it('keeps the preferred path when it has the step', () => {
    expect(pathWithStep('logic', 'game')?.id).toBe('game');
    expect(pathWithStep('logic', 'foundations')?.id).toBe('foundations');
    expect(pathWithStep('unity', 'web')?.id).toBe('game');
    expect(pathWithStep('unity', 'nope')?.id).toBe('game');
  });
});

describe('recent activity record', () => {
  it('accepts valid records and drops unknown paths', () => {
    expect(parseRecentActivity({ kind: 'step', step: 'unity', path: 'game', at: 5 })).toEqual({
      kind: 'step',
      step: 'unity',
      path: 'game',
      at: 5,
    });
    expect(parseRecentActivity({ kind: 'step', step: 'unity', path: 'nope', at: 5 })?.path).toBeUndefined();
  });

  it('rejects broken records', () => {
    expect(parseRecentActivity(null)).toBeNull();
    expect(parseRecentActivity({ kind: 'step', step: 'nope', at: 1 })).toBeNull();
    expect(parseRecentActivity({ kind: 'lesson', lesson: 'no-such-lesson', at: 1 })).toBeNull();
    expect(parseRecentActivity({ kind: 'step', step: 'unity' })).toBeNull();
  });
});

describe('continue learning target', () => {
  it('is empty with no activity', () => {
    expect(continueTarget(null, [], bank, {})).toBeNull();
  });

  it('follows the newest roadmap attempt in the history (a signed-in user on a new device)', () => {
    const target = continueTarget(null, [stepAttempt(10, 'unity', range(1, 10))], bank, {});
    expect(target?.kind).toBe('path');
    if (target?.kind !== 'path') return;
    expect(target.path.id).toBe('game');
    // Unity is complete, so the next step is the first unfinished one.
    expect(target.next).toBe('tech_art_shaders');
    expect(target.nextLesson).toEqual(lessonsForStep('tech_art_shaders')[0]);
  });

  it('keeps the path recorded on this device for a step shared by several paths', () => {
    const recent: RecentActivity = { kind: 'step', step: 'logic', path: 'game', at: 10 };
    const target = continueTarget(recent, [stepAttempt(10, 'logic', [21])], bank, {});
    expect(target?.kind === 'path' && target.path.id).toBe('game');
  });

  it('prefers a newer attempt on the account over an older record', () => {
    const recent: RecentActivity = { kind: 'step', step: 'logic', path: 'foundations', at: 5 };
    const target = continueTarget(recent, [stepAttempt(10, 'unity', [1])], bank, {});
    expect(target?.kind === 'path' && target.path.id).toBe('game');
  });

  it('resumes an unfinished lesson, and moves on once it is finished', () => {
    const lesson = LESSONS.find((candidate) => candidate.roadmapSteps.length > 0)!;
    const recent: RecentActivity = { kind: 'lesson', lesson: lesson.id, at: 10 };
    const started = continueTarget(recent, [], bank, { [lesson.id]: { reached: 1, completedAt: null } });
    expect(started?.kind).toBe('lesson');
    if (started?.kind === 'lesson') expect(started.reached).toBe(1);

    const finished = continueTarget(recent, [], bank, { [lesson.id]: { reached: lesson.steps.length, completedAt: 1 } });
    expect(finished?.kind).not.toBe('lesson');
  });

  it('picks up the step worked on last, not the first unfinished one', () => {
    // Unity half done: stay on Unity even though earlier steps of the path are untouched.
    const half = continueTarget(null, [stepAttempt(10, 'unity', [1, 2, 3])], bank, {});
    expect(half?.kind === 'path' && half.next).toBe('unity');
    // Shaders done, Unity not: move on to logic, the next unfinished step after shaders.
    const target = continueTarget(null, [stepAttempt(10, 'tech_art_shaders', range(11, 20))], bank, {});
    expect(target?.kind === 'path' && target.next).toBe('logic');
  });

  it('reports a finished path', () => {
    const history = [stepAttempt(10, 'unity', range(1, 25))];
    const target = continueTarget(null, history, bank, {});
    expect(target?.kind === 'path' && target.next).toBeNull();
  });
});
