/**
 * Quiz engine: every action that changes the active quiz goes through here.
 * It only talks to the store and to storage; components render from the store.
 */

import type { Attempt, CustomQuizConfig, Question, SavedSession } from '../types';
import { clamp, createId, formatAttemptDate, isRecord, randomSample } from '../utils/helpers';
import { t } from '../utils/i18n';
import { state, store } from '../utils/state';
import { track } from './analytics';
import { addAttempt } from './history';
import { MISTAKES_MAX_QUESTIONS, MISTAKES_MODE, mistakeQuestions } from './mistakes';
import { customModeLabel, findPreset } from './presets';
import { parseQuestion } from './questionLoader';
import { recordStepActivity } from './recentActivity';
import { type PathId, type StepId, masteredQuestionIds, pathWithStep, pickStepQuestions, roadmapMode } from './roadmap';
import { buildAttemptAnswers, gradeQuiz, shuffleOptions } from './scoring';
import { STORAGE_KEYS, readJson, remove, writeJson } from './storage';

export class QuizStartError extends Error {}

let timerId: ReturnType<typeof setInterval> | undefined;
/** Wall-clock time at which the quiz ends. Immune to throttled background tabs. */
let deadline = 0;
let timeUpHandler: () => void = () => {};

/** The UI registers a handler so it can tell the user the exam was auto-submitted. */
export function onTimeUp(handler: () => void): void {
  timeUpHandler = handler;
}

// ---------------------------------------------------------------- persistence

function saveProgress(): void {
  if (state.screen !== 'quiz') return;
  const session: SavedSession = {
    questions: state.questions,
    answers: state.answers,
    checked: state.checked,
    flags: state.flags,
    currentIdx: state.currentIdx,
    secondsRemaining: state.secondsRemaining,
    totalSeconds: state.totalSeconds,
    activeMode: state.activeMode,
    studyMode: state.studyMode,
  };
  writeJson(STORAGE_KEYS.activeSession, session);
}

function parseNumberMap(value: unknown): Record<number, number> {
  const out: Record<number, number> = {};
  if (!isRecord(value)) return out;
  for (const [key, v] of Object.entries(value)) {
    if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 3) out[Number(key)] = v;
  }
  return out;
}

function parseFlagMap(value: unknown): Record<number, boolean> {
  const out: Record<number, boolean> = {};
  if (!isRecord(value)) return out;
  for (const [key, v] of Object.entries(value)) {
    if (v === true) out[Number(key)] = true;
  }
  return out;
}

/** Validates a saved session. Anything unusable returns null and is discarded. */
export function parseSavedSession(value: unknown): SavedSession | null {
  if (!isRecord(value) || !Array.isArray(value.questions) || value.questions.length === 0) return null;

  const questions: Question[] = [];
  for (const item of value.questions) {
    const question = parseQuestion(item, 'saved');
    if (!question) return null; // a partly corrupted quiz cannot be graded fairly
    questions.push(question);
  }

  const { secondsRemaining, totalSeconds } = value;
  if (typeof secondsRemaining !== 'number' || !Number.isFinite(secondsRemaining) || secondsRemaining <= 0) return null;

  const ids = new Set(questions.map((q) => q.id));
  const answers = parseNumberMap(value.answers);
  const flags = parseFlagMap(value.flags);
  for (const key of Object.keys(answers)) if (!ids.has(Number(key))) delete answers[Number(key)];
  for (const key of Object.keys(flags)) if (!ids.has(Number(key))) delete flags[Number(key)];

  const studyMode = typeof value.studyMode === 'boolean' ? value.studyMode : true;
  let checked: Record<number, boolean> = {};
  if (isRecord(value.checked)) {
    checked = parseFlagMap(value.checked);
    for (const key of Object.keys(checked)) if (answers[Number(key)] === undefined) delete checked[Number(key)];
  } else if (studyMode) {
    // Saved before answers were checked on Next: study mode had already revealed every answer.
    for (const key of Object.keys(answers)) checked[Number(key)] = true;
  }

  return {
    questions,
    answers,
    checked,
    flags,
    currentIdx: typeof value.currentIdx === 'number' ? clamp(Math.floor(value.currentIdx), 0, questions.length - 1) : 0,
    secondsRemaining: Math.floor(secondsRemaining),
    totalSeconds:
      typeof totalSeconds === 'number' && totalSeconds >= secondsRemaining ? Math.floor(totalSeconds) : Math.floor(secondsRemaining),
    activeMode: typeof value.activeMode === 'string' ? value.activeMode : 'Resumed Quiz',
    studyMode,
  };
}

/** Returns the unfinished quiz from a previous visit, if there is a usable one. */
export function loadSavedSession(): SavedSession | null {
  return readJson<SavedSession | null>(STORAGE_KEYS.activeSession, parseSavedSession, null);
}

export function discardSavedSession(): void {
  remove(STORAGE_KEYS.activeSession);
}

// ---------------------------------------------------------------------- timer

function stopTimer(): void {
  if (timerId !== undefined) clearInterval(timerId);
  timerId = undefined;
}

function tick(): void {
  const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  if (remaining !== state.secondsRemaining) {
    state.secondsRemaining = remaining;
    saveProgress();
  }
  if (remaining <= 0) {
    submitQuiz();
    timeUpHandler();
  }
}

function startTimer(): void {
  stopTimer();
  deadline = Date.now() + state.secondsRemaining * 1000;
  timerId = setInterval(tick, 500);
}

// -------------------------------------------------------------------- actions

function begin(picked: Question[], minutes: number, modeLabel: string): void {
  if (picked.length === 0) throw new QuizStartError(t('start.noQuestions'));
  const questions = picked.map((question) => shuffleOptions(question));
  const totalSeconds = Math.round(minutes * 60);
  store.set({
    questions,
    answers: {},
    checked: {},
    flags: {},
    currentIdx: 0,
    totalSeconds,
    secondsRemaining: totalSeconds,
    activeMode: modeLabel,
    lastReport: null,
    reviewFilter: 'all',
    screen: 'quiz',
  });
  startTimer();
  saveProgress();
  track('quiz_start', { mode: modeLabel, questions: questions.length });
}

function requireBank(): Question[] {
  if (state.bankStatus !== 'ready' || state.allQuestions.length === 0) {
    throw new QuizStartError(t('start.loading'));
  }
  return state.allQuestions;
}

export function startPreset(presetId: string): void {
  const preset = findPreset(presetId);
  if (!preset) throw new QuizStartError(`Unknown preset "${presetId}".`);
  const pool = preset.pick(requireBank());
  if (pool.length === 0) throw new QuizStartError(t('start.presetEmpty'));
  begin(randomSample(pool, Math.min(preset.count, pool.length)), preset.minutes, preset.modeLabel);
}

export function startCustomQuiz(config: CustomQuizConfig): void {
  const all = requireBank();
  const selected = config.categories ?? state.categories;
  if (selected.length === 0) throw new QuizStartError(t('start.noCategory'));
  const pool = all.filter((q) => selected.includes(q.category));
  if (pool.length === 0) throw new QuizStartError(t('start.noQuestions'));
  const count = Math.min(clamp(config.count, 1, 100), pool.length);
  begin(randomSample(pool, count), clamp(config.minutes, 1, 120), customModeLabel(count));
}

/** A quiz made only of questions the user most recently answered wrong, newest mistakes first. */
export function startMistakesQuiz(): void {
  const pool = mistakeQuestions(state.history, requireBank());
  if (pool.length === 0) throw new QuizStartError(t('start.noMistakes'));
  const questions = pool.slice(0, MISTAKES_MAX_QUESTIONS);
  // One minute per question, never less than five so a short list is not rushed.
  begin(randomSample(questions, questions.length), Math.max(5, questions.length), MISTAKES_MODE);
}

/** A short quiz on one roadmap step. Questions not answered correctly yet are picked first. */
export function startRoadmapStep(stepId: StepId, pathId: PathId = state.roadmapPath): void {
  const picked = pickStepQuestions(stepId, requireBank(), masteredQuestionIds(state.history));
  if (picked.length === 0) throw new QuizStartError(t('start.presetEmpty'));
  // Remember the path too, so results and "Continue learning" stay on it when a step is shared by several paths.
  const path = pathWithStep(stepId, pathId)?.id;
  if (path) state.roadmapPath = path;
  recordStepActivity(stepId, path);
  begin(randomSample(picked, picked.length), Math.max(5, picked.length), roadmapMode(stepId));
}

export function resumeQuiz(session: SavedSession): void {
  store.set({
    questions: session.questions,
    answers: session.answers,
    checked: session.checked,
    flags: session.flags,
    currentIdx: session.currentIdx,
    secondsRemaining: session.secondsRemaining,
    totalSeconds: session.totalSeconds,
    activeMode: session.activeMode,
    studyMode: session.studyMode,
    lastReport: null,
    reviewFilter: 'all',
    screen: 'quiz',
  });
  startTimer();
}

export function selectOption(questionId: number, optionIndex: number): void {
  if (state.screen !== 'quiz') return;
  // A choice stays open until it is checked; a checked answer has been revealed, so it is locked.
  if (state.checked[questionId]) return;
  state.answers = { ...state.answers, [questionId]: optionIndex };
  saveProgress();
}

/** True when the current question has a chosen answer that study mode has not revealed yet. */
export function needsCheck(): boolean {
  const question = state.questions[state.currentIdx];
  if (!question || !state.studyMode) return false;
  return state.answers[question.id] !== undefined && !state.checked[question.id];
}

/** Locks in the current answer and reveals whether it was right. Study mode only. */
export function checkAnswer(): void {
  const question = state.questions[state.currentIdx];
  if (state.screen !== 'quiz' || !question || !needsCheck()) return;
  state.checked = { ...state.checked, [question.id]: true };
  saveProgress();
}

export function toggleFlag(): void {
  const question = state.questions[state.currentIdx];
  if (!question) return;
  const flags = { ...state.flags };
  if (flags[question.id]) delete flags[question.id];
  else flags[question.id] = true;
  state.flags = flags;
  saveProgress();
}

export function goToQuestion(index: number): void {
  if (index < 0 || index >= state.questions.length) return;
  state.currentIdx = index;
  saveProgress();
}

/** Moves by one question. Returns false when asked to go past the last question. */
export function navigate(direction: 1 | -1): boolean {
  const next = state.currentIdx + direction;
  if (next >= state.questions.length) return false;
  goToQuestion(next);
  return true;
}

export function setStudyMode(enabled: boolean): void {
  state.studyMode = enabled;
  saveProgress();
}

export function unansweredCount(): number {
  return state.questions.filter((q) => state.answers[q.id] === undefined).length;
}

/** Grades the quiz, records the attempt and shows the results screen. */
export function submitQuiz(): void {
  if (state.screen !== 'quiz') return;
  stopTimer();
  discardSavedSession();

  const report = gradeQuiz(state.questions, state.answers);
  const now = Date.now();
  const attempt: Attempt = {
    id: createId(),
    timestamp: now,
    date: formatAttemptDate(now),
    mode: state.activeMode,
    totalQuestions: report.total,
    correct: report.correct,
    percent: report.percent,
    durationSeconds: Math.max(0, state.totalSeconds - state.secondsRemaining),
    studyMode: state.studyMode,
    categoryStats: report.categoryStats,
    answers: buildAttemptAnswers(state.questions, state.answers, state.flags),
  };
  addAttempt(attempt);

  store.set({ lastReport: report, reviewFilter: 'all', screen: 'results' });
  track('quiz_complete', { mode: attempt.mode, percent: attempt.percent, questions: attempt.totalQuestions });
}

export function returnToHome(): void {
  stopTimer();
  state.screen = 'home';
}

export function openRoadmap(path: PathId = state.roadmapPath): void {
  stopTimer();
  store.set({ roadmapPath: path, screen: 'roadmap' });
}
