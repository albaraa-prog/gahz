/**
 * "Continue learning" card at the top of the home screen: one click back to
 * an unfinished quiz, an unfinished lesson, or the next step of the last
 * roadmap path. The logic is in services/recentActivity.ts.
 */

import { localized } from '../services/lessons';
import { openLesson } from '../services/lessonPlayer';
import { displayMode } from '../services/presets';
import { loadSavedSession, openRoadmap, resumeQuiz, startRoadmapStep } from '../services/quizEngine';
import { type ContinueTarget, continueTarget, loadRecentActivity } from '../services/recentActivity';
import { findPath, isStepId } from '../services/roadmap';
import type { SavedSession } from '../types';
import { byId, closestFrom } from '../utils/dom';
import { escapeHtml } from '../utils/helpers';
import { t } from '../utils/i18n';
import { state, store } from '../utils/state';
import { startSafely } from './homeScreen';

function bar(percent: number): string {
  return `<div class="perf-track roadmap-track"><div class="perf-fill" data-percent="${percent}"></div></div>`;
}

function card(eyebrow: string, title: string, desc: string, percent: number | null, actions: string): string {
  return `
    <p class="continue-eyebrow" id="continueCardTitle">${escapeHtml(t('continue.title'))}</p>
    <div class="continue-body">
      <div class="continue-copy">
        <p class="continue-kicker">${escapeHtml(eyebrow)}</p>
        <h3 class="continue-title">${escapeHtml(title)}</h3>
        <p class="mode-description">${escapeHtml(desc)}</p>
        ${percent === null ? '' : bar(percent)}
      </div>
      <div class="continue-actions">${actions}</div>
    </div>`;
}

function quizCard(session: SavedSession): string {
  const answered = session.questions.filter((question) => session.answers[question.id] !== undefined).length;
  const total = session.questions.length;
  return card(
    t('continue.quizTitle'),
    displayMode(session.activeMode),
    t('continue.quizDesc', { answered, total }),
    Math.floor((answered / total) * 100),
    `<button class="btn" type="button" data-continue="quiz">${escapeHtml(t('continue.resumeQuiz'))}</button>`,
  );
}

function targetCard(target: ContinueTarget): string {
  if (target.kind === 'lesson') {
    const pathAction = target.path
      ? `<button class="link-btn" type="button" data-continue="path" data-path="${target.path.id}">${escapeHtml(t('continue.viewPath'))}</button>`
      : '';
    return card(
      target.path ? t(`path.${target.path.id}.title`) : t('lesson.title'),
      localized(target.lesson.title, state.locale),
      t('continue.lessonDesc', { n: Math.min(target.reached + 1, target.total), total: target.total }),
      Math.floor((target.reached / target.total) * 100),
      `<button class="btn" type="button" data-continue="lesson" data-lesson="${escapeHtml(target.lesson.id)}">${escapeHtml(
        t('continue.resumeLesson'),
      )}</button>${pathAction}`,
    );
  }

  const { path, progress, next, nextLesson, quizFirst } = target;
  const pathButton = (primary: boolean): string =>
    `<button class="${primary ? 'btn' : 'link-btn'}" type="button" data-continue="path" data-path="${path.id}">${escapeHtml(
      t('continue.viewPath'),
    )}</button>`;
  if (next === null) {
    return card(t('roadmap.pathDone'), t(`path.${path.id}.title`), t('roadmap.steps', { done: progress.done, total: progress.steps.length }), 100, pathButton(true));
  }
  const index = progress.steps.findIndex((step) => step.id === next);
  const lessonButton = (primary: boolean): string =>
    nextLesson
      ? `<button class="${primary ? 'btn' : 'link-btn'}" type="button" data-continue="lesson" data-lesson="${escapeHtml(nextLesson.id)}" data-path="${path.id}">${escapeHtml(
          t('lesson.roadmapLink', { title: localized(nextLesson.title, state.locale) }),
        )}</button>`
      : '';
  const quizButton = (primary: boolean): string =>
    `<button class="${primary ? 'btn' : 'link-btn'}" type="button" data-continue="step" data-step="${next}" data-path="${path.id}">${escapeHtml(t('continue.stepQuiz'))}</button>`;
  // Learn first for a new step; someone already taking the step's quiz goes straight back to it.
  const lessonLeads = nextLesson !== undefined && !quizFirst;
  const actions = lessonLeads ? lessonButton(true) + quizButton(false) : quizButton(true) + lessonButton(false);
  return card(
    t(`path.${path.id}.title`),
    t('continue.nextUp', { n: index + 1, step: t(`step.${next}.title`) }),
    `${t('roadmap.steps', { done: progress.done, total: progress.steps.length })} · ${t('roadmap.percent', { n: progress.percent })}`,
    progress.percent,
    actions + pathButton(false),
  );
}

/** Re-reads storage, for changes the store does not see (a discarded quiz, say). */
export function renderContinueCard(): void {
  const container = byId('continueCard');
  if (state.screen !== 'home') return;
  const session = loadSavedSession();
  let html = '';
  if (session) {
    html = quizCard(session);
  } else if (state.bankStatus === 'ready') {
    const target = continueTarget(loadRecentActivity(), state.history, state.allQuestions, state.lessonProgress);
    if (target) html = targetCard(target);
  }
  container.hidden = html === '';
  container.innerHTML = html;
  // Widths are set from script: the content security policy does not allow inline style attributes.
  container.querySelectorAll<HTMLElement>('.perf-fill').forEach((fill) => {
    fill.style.width = `${fill.dataset.percent ?? '0'}%`;
  });
}

export function initContinueCard(): void {
  const container = byId('continueCard');
  container.addEventListener('click', (event) => {
    const button = closestFrom(event, '[data-continue]');
    if (!button) return;
    const path = findPath(button.dataset.path)?.id;
    switch (button.dataset.continue) {
      case 'quiz': {
        const session = loadSavedSession();
        if (session) resumeQuiz(session);
        else renderContinueCard();
        break;
      }
      case 'lesson':
        if (path) state.roadmapPath = path;
        if (button.dataset.lesson) openLesson(button.dataset.lesson, path ? 'roadmap' : 'home');
        break;
      case 'step': {
        const step = button.dataset.step;
        if (isStepId(step)) startSafely(() => startRoadmapStep(step, path));
        break;
      }
      case 'path':
        openRoadmap(path);
        break;
    }
  });

  renderContinueCard();
  store.subscribe(renderContinueCard, ['screen', 'bankStatus', 'allQuestions', 'history', 'lessonProgress', 'locale']);
}
