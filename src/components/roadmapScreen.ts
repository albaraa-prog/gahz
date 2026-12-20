/**
 * Learning roadmap: path cards on the home screen and the roadmap screen,
 * which shows one path as an ordered list of steps with the user's progress.
 */

import { openLesson } from '../services/lessonPlayer';
import { lessonStatus, lessonsForStep, localized } from '../services/lessons';
import { resourcesForStep } from '../services/resources';
import { guideForStep, videoUrl } from '../services/stepGuides';
import { openRoadmap, returnToHome, startRoadmapStep } from '../services/quizEngine';
import {
  ROADMAP_PATHS,
  STEP_DONE_PERCENT,
  STEP_QUIZ_QUESTIONS,
  findPath,
  isStepId,
  masteredQuestionIds,
  pathProgress,
  type PathProgress,
  type RoadmapPath,
  type StepId,
} from '../services/roadmap';
import { byId, closestFrom } from '../utils/dom';
import { escapeHtml, formatRichText } from '../utils/helpers';
import { t } from '../utils/i18n';
import { state, store } from '../utils/state';
import { startSafely } from './homeScreen';
import { resourceListHtml } from './resourceList';

interface PathView {
  path: RoadmapPath;
  progress: PathProgress;
}

/** Paths that have at least one step with questions. Before the bank loads, every path is listed. */
function visiblePaths(): PathView[] {
  const ready = state.bankStatus === 'ready';
  const mastered = masteredQuestionIds(state.history);
  return ROADMAP_PATHS.map((path) => ({ path, progress: pathProgress(path, state.allQuestions, mastered) })).filter(
    ({ progress }) => !ready || progress.steps.length > 0,
  );
}

function bar(percent: number): string {
  return `<div class="perf-track roadmap-track"><div class="perf-fill" data-percent="${percent}"></div></div>`;
}

/** Widths are set from script: the site's content security policy does not allow inline style attributes. */
function fillBars(root: HTMLElement): void {
  root.querySelectorAll<HTMLElement>('.perf-fill').forEach((fill) => {
    fill.style.width = `${fill.dataset.percent ?? '0'}%`;
  });
}

function renderHomeCards(): void {
  const ready = state.bankStatus === 'ready';
  byId('roadmapCards').innerHTML = visiblePaths()
    .map(({ path, progress }) => {
      const total = ready ? progress.steps.length : path.steps.length;
      const chips = [t('roadmap.steps', { done: progress.done, total }), t('roadmap.percent', { n: progress.percent })];
      return `
        <div class="mode-card roadmap-card" role="button" tabindex="0" data-roadmap-path="${path.id}"
             aria-disabled="${String(!ready)}">
          <div>
            <div class="mode-title">${escapeHtml(t(`path.${path.id}.title`))}</div>
            <p class="mode-description">${escapeHtml(t(`path.${path.id}.desc`))}</p>
          </div>
          <div>
            <div class="mode-meta">${chips.map((chip) => `<span>${escapeHtml(chip)}</span>`).join('<span aria-hidden="true">·</span>')}</div>
            ${bar(progress.percent)}
          </div>
        </div>`;
    })
    .join('');
  fillBars(byId('roadmapCards'));
}

/** Interactive lessons that teach this step, offered before its quiz. */
function lessonLinks(stepId: StepId): string {
  const links = lessonsForStep(stepId).map((lesson) => {
    const done = lessonStatus(lesson, state.lessonProgress).completed;
    const title = localized(lesson.title, state.locale);
    return `<button class="link-btn lesson-link${done ? ' lesson-link--done' : ''}" type="button" data-lesson="${escapeHtml(lesson.id)}">${escapeHtml(
      t('lesson.roadmapLink', { title }),
    )}${done ? ' ✓' : ''}</button>`;
  });
  return links.length > 0
    ? `<p class="stage-intro">${escapeHtml(t('plan.practiceIntro'))}</p><div class="lesson-links">${links.join('')}</div>`
    : '';
}

/** Videos in the reader's language first. */
function videoList(stepId: StepId): string {
  const videos = [...guideForStep(stepId).videos].sort(
    (a, b) => Number(b.lang === state.locale) - Number(a.lang === state.locale),
  );
  const items = videos.map(
    (video) => `
      <li class="video">
        <a class="video-link" href="${escapeHtml(videoUrl(video))}" target="_blank" rel="noopener noreferrer">
          <span class="video-play" aria-hidden="true">▶</span>
          <span class="video-text">
            <span class="video-title">${escapeHtml(video.title)}</span>
            <span class="video-meta">
              <span class="video-lang">${escapeHtml(t(`plan.videoLang.${video.lang}`))}</span>
              <span>${escapeHtml(video.channel)}</span>
              ${video.length ? `<span dir="ltr">${escapeHtml(video.length)}</span>` : ''}
            </span>
          </span>
        </a>
      </li>`,
  );
  return `
    <p class="stage-sub">${escapeHtml(t('plan.watch'))}</p>
    <ul class="video-list">${items.join('')}</ul>
    <p class="resources-note">${escapeHtml(t('plan.videoNote'))}</p>`;
}

function stage(n: number, title: string, body: string): string {
  return `
    <section class="step-stage">
      <h5 class="step-stage-title"><span class="step-stage-num" aria-hidden="true">${n}</span>${escapeHtml(title)}</h5>
      ${body}
    </section>`;
}

/**
 * How to work through a step: learn from the guide and videos, practise with
 * lessons and a task, then take the quiz. The next step starts open.
 */
function stepPlan(stepId: StepId, open: boolean): string {
  const guide = guideForStep(stepId);
  const learn = `
    <p class="stage-intro">${escapeHtml(t('plan.learnIntro'))}</p>
    <ol class="step-guide">${guide.learn.map((item) => `<li>${formatRichText(localized(item, state.locale))}</li>`).join('')}</ol>
    ${videoList(stepId)}`;
  const practice = `
    ${lessonLinks(stepId)}
    <p class="step-task"><strong>${escapeHtml(t('plan.task'))}</strong> ${formatRichText(localized(guide.practice, state.locale))}</p>`;
  const quiz = `<p class="stage-intro">${escapeHtml(t('plan.quizText', { n: STEP_QUIZ_QUESTIONS, percent: STEP_DONE_PERCENT }))}</p>`;
  return `
    <details class="step-plan"${open ? ' open' : ''}>
      <summary>${escapeHtml(t('plan.summary'))}</summary>
      ${stage(1, t('plan.learn'), learn)}
      ${stage(2, t('plan.practice'), practice)}
      ${stage(3, t('plan.quiz'), quiz)}
    </details>`;
}

/** Free courses and certificates on other websites for this step. Closed until the learner opens it. */
function resourceLinks(stepId: StepId): string {
  const resources = resourcesForStep(stepId);
  if (resources.length === 0) return '';
  return `
    <details class="resources">
      <summary>${escapeHtml(t('resources.title'))} <span class="resources-count" dir="ltr">${resources.length}</span></summary>
      ${resourceListHtml(resources)}
    </details>`;
}

function renderRoadmap(): void {
  const paths = visiblePaths();
  const current = paths.find(({ path }) => path.id === state.roadmapPath) ?? paths[0];

  byId('roadmapTabs').innerHTML = paths
    .map(({ path }) => {
      const selected = path === current?.path;
      return `<button class="filter-btn${selected ? ' active' : ''}" type="button" role="tab" aria-selected="${String(selected)}"
        data-roadmap-path="${path.id}">${escapeHtml(t(`path.${path.id}.title`))}</button>`;
    })
    .join('');

  const container = byId('roadmapPath');
  if (!current) {
    container.innerHTML = `<p class="section-intro">${escapeHtml(t('home.loading'))}</p>`;
    return;
  }
  const { path, progress } = current;

  const steps = progress.steps
    .map((step, index) => {
      const isNext = step.id === progress.next;
      const status = step.done ? 'done' : isNext ? 'next' : 'todo';
      const label = step.done ? t('roadmap.again') : step.mastered > 0 ? t('roadmap.continue') : t('roadmap.start');
      const badge = step.done ? t('roadmap.done') : isNext ? t('roadmap.next') : '';
      return `
        <li class="roadmap-step roadmap-step--${status}" data-step-id="${step.id}">
          <div class="roadmap-node" aria-hidden="true">${step.done ? '✓' : index + 1}</div>
          <div class="roadmap-step-body">
            <p class="roadmap-step-label">
              <span>${escapeHtml(t('roadmap.stepLabel', { n: index + 1 }))}</span>
              ${badge ? `<span class="roadmap-badge">${escapeHtml(badge)}</span>` : ''}
            </p>
            <h4 class="roadmap-step-title">${escapeHtml(t(`step.${step.id}.title`))}</h4>
            <p class="mode-description">${formatRichText(t(`step.${step.id}.desc`))}</p>
            ${stepPlan(step.id, isNext)}
            ${resourceLinks(step.id)}
            <div class="roadmap-step-progress">
              ${bar(step.percent)}
              <span>${escapeHtml(t('roadmap.mastered', { n: step.mastered, total: step.total }))}</span>
            </div>
          </div>
          <button class="btn ${isNext ? '' : 'btn-outline '}btn-sm" type="button" data-roadmap-step="${step.id}">${escapeHtml(label)}</button>
        </li>`;
    })
    .join('');

  const summary =
    progress.next === null ? t('roadmap.pathDone') : t('roadmap.steps', { done: progress.done, total: progress.steps.length });
  container.innerHTML = `
    <div class="roadmap-head">
      <h2 class="section-title">${escapeHtml(t(`path.${path.id}.title`))}</h2>
      <p class="section-intro">${escapeHtml(t(`path.${path.id}.desc`))}</p>
      <div class="roadmap-summary">
        <span class="roadmap-summary-text${progress.next === null ? ' roadmap-summary-text--done' : ''}">${escapeHtml(summary)}</span>
        <span dir="ltr">${progress.percent}%</span>
        ${bar(progress.percent)}
      </div>
    </div>
    <ol class="roadmap-steps">${steps}</ol>
    <p class="roadmap-rule">${escapeHtml(t('roadmap.rule', { percent: STEP_DONE_PERCENT }))}</p>`;
  fillBars(container);
}

export function initRoadmapScreen(): void {
  const home = byId('roadmapCards');
  const openFromCard = (event: Event): void => {
    const card = closestFrom(event, '[data-roadmap-path]');
    const path = findPath(card?.dataset.roadmapPath);
    if (!card || !path || card.getAttribute('aria-disabled') === 'true') return;
    // The home screen's own handler ignores these cards: they carry no preset.
    openRoadmap(path.id);
  };
  home.addEventListener('click', openFromCard);
  home.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      event.stopPropagation();
      openFromCard(event);
    }
  });

  const screen = byId('roadmapScreen');
  screen.addEventListener('click', (event) => {
    const tab = findPath(closestFrom(event, '[data-roadmap-path]')?.dataset.roadmapPath);
    if (tab) {
      state.roadmapPath = tab.id;
      return;
    }
    const lessonId = closestFrom(event, '[data-lesson]')?.dataset.lesson;
    if (lessonId) {
      openLesson(lessonId, 'roadmap');
      return;
    }
    const stepId = closestFrom(event, '[data-roadmap-step]')?.dataset.roadmapStep;
    if (isStepId(stepId)) startSafely(() => startRoadmapStep(stepId));
  });
  byId('roadmapBackBtn').addEventListener('click', returnToHome);

  renderHomeCards();
  store.subscribe(renderHomeCards, ['bankStatus', 'allQuestions', 'locale', 'history']);
  store.subscribe(() => {
    if (state.screen === 'roadmap') renderRoadmap();
  }, ['screen', 'roadmapPath', 'bankStatus', 'allQuestions', 'locale', 'history', 'lessonProgress']);
}
