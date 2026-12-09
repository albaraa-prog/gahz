/**
 * "Continue learning": where the learner left off, for the card at the top of
 * the home screen.
 *
 * Two sources are combined, newest wins:
 * - a small record in this browser of the last roadmap step quiz or lesson
 *   opened (works for guests, and remembers which path a shared step was on);
 * - the newest roadmap attempt in the history, which follows a signed-in
 *   account to a new device through the normal history sync.
 * Lesson progress comes from the (also synced) lesson progress map.
 */

import type { Lesson } from '../lessons/types';
import type { Attempt, LessonProgressMap, Question } from '../types';
import { isRecord } from '../utils/helpers';
import { findLesson, lessonStatus, lessonsForStep } from './lessons';
import {
  type PathId,
  type PathProgress,
  type RoadmapPath,
  type StepId,
  findPath,
  isStepId,
  masteredQuestionIds,
  parseRoadmapMode,
  pathProgress,
  pathWithStep,
} from './roadmap';
import { STORAGE_KEYS, readJson, remove, writeJson } from './storage';

export interface RecentActivity {
  kind: 'step' | 'lesson';
  /** The step quiz taken, for kind "step". */
  step?: StepId;
  /** The lesson opened, for kind "lesson". */
  lesson?: string;
  /** The path it was opened from, when known. */
  path?: PathId;
  at: number;
}

export function parseRecentActivity(value: unknown): RecentActivity | null {
  if (!isRecord(value) || typeof value.at !== 'number' || !Number.isFinite(value.at)) return null;
  const path = findPath(value.path)?.id;
  if (value.kind === 'step' && isStepId(value.step)) return { kind: 'step', step: value.step, path, at: value.at };
  if (value.kind === 'lesson' && typeof value.lesson === 'string' && findLesson(value.lesson)) {
    return { kind: 'lesson', lesson: value.lesson, path, at: value.at };
  }
  return null;
}

export function loadRecentActivity(): RecentActivity | null {
  return readJson(STORAGE_KEYS.recent, parseRecentActivity, null);
}

export function recordStepActivity(step: StepId, path: PathId | undefined, now: number = Date.now()): void {
  writeJson(STORAGE_KEYS.recent, { kind: 'step', step, path, at: now } satisfies RecentActivity);
}

export function recordLessonActivity(lesson: string, path: PathId | undefined, now: number = Date.now()): void {
  writeJson(STORAGE_KEYS.recent, { kind: 'lesson', lesson, path, at: now } satisfies RecentActivity);
}

/** Removes this browser's record, for example after signing out or clearing history. */
export function clearRecentActivity(): void {
  remove(STORAGE_KEYS.recent);
}

/** The newest roadmap step quiz in the history, as an activity. */
function latestStepAttempt(history: readonly Attempt[]): RecentActivity | null {
  let best: RecentActivity | null = null;
  for (const attempt of history) {
    const step = parseRoadmapMode(attempt.mode);
    if (step && (!best || attempt.timestamp > best.at)) best = { kind: 'step', step, at: attempt.timestamp };
  }
  return best;
}

export type ContinueTarget =
  /** A lesson that was started and not finished. */
  | { kind: 'lesson'; lesson: Lesson; path: RoadmapPath | undefined; reached: number; total: number }
  /** A roadmap path, with the step to do next (null when the path is complete). */
  | {
      kind: 'path';
      path: RoadmapPath;
      progress: PathProgress;
      next: StepId | null;
      /** An unfinished lesson that teaches the next step. */
      nextLesson: Lesson | undefined;
      /** True when the learner was already taking this step's quiz, so the quiz comes before the lesson. */
      quizFirst: boolean;
    };

function lessonStep(id: string | undefined): StepId | undefined {
  return findLesson(id)?.roadmapSteps[0];
}

/**
 * The step to pick up: the last one worked on while it is unfinished, then the
 * next unfinished step after it, then any unfinished step. Null when the path is complete.
 */
function resumeStep(progress: PathProgress, last: StepId | undefined): StepId | null {
  const index = progress.steps.findIndex((step) => step.id === last);
  if (index === -1) return progress.next;
  const after = progress.steps.slice(index).find((step) => !step.done);
  return after?.id ?? progress.next;
}

/** What the "Continue learning" card offers, or null when there is nothing to pick up. */
export function continueTarget(
  recent: RecentActivity | null,
  history: readonly Attempt[],
  all: readonly Question[],
  lessonProgress: LessonProgressMap,
): ContinueTarget | null {
  const fromHistory = latestStepAttempt(history);
  // A record older than the newest attempt on the account (another device, say) loses.
  let latest = recent;
  if (fromHistory && (!latest || fromHistory.at > latest.at)) {
    // Same step as the record: keep the record's path.
    latest = latest?.kind === 'step' && latest.step === fromHistory.step ? { ...fromHistory, path: latest.path } : fromHistory;
  }
  if (!latest) return null;

  let path: RoadmapPath | undefined;
  if (latest.kind === 'lesson') {
    const lesson = findLesson(latest.lesson);
    if (!lesson) return null;
    const firstStep = lesson.roadmapSteps[0];
    path = findPath(latest.path) ?? (firstStep ? pathWithStep(firstStep) : undefined);
    const status = lessonStatus(lesson, lessonProgress);
    if (!status.completed) return { kind: 'lesson', lesson, path, reached: status.reached, total: status.total };
  } else if (latest.step) {
    path = pathWithStep(latest.step, latest.path);
  }
  if (!path) return null;

  const progress = pathProgress(path, all, masteredQuestionIds(history));
  if (progress.steps.length === 0) return null;
  const next = resumeStep(progress, latest.kind === 'step' ? latest.step : lessonStep(latest.lesson));
  const nextLesson = next ? lessonsForStep(next).find((lesson) => !lessonStatus(lesson, lessonProgress).completed) : undefined;
  const quizFirst = latest.kind === 'step' && latest.step === next;
  return { kind: 'path', path, progress, next, nextLesson, quizFirst };
}
