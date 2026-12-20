/**
 * Search bar at the top of the home screen. Type to find a lesson, a roadmap
 * path or step, a question topic or a practice set; Enter or a click opens it.
 * Press "/" anywhere outside a text field to jump to it. Matching is in
 * services/search.ts.
 *
 * Follows the ARIA combobox pattern: the input owns a listbox of results and
 * the arrow keys move the active option.
 */

import { openLesson } from '../services/lessonPlayer';
import { openRoadmap, startCustomQuiz, startPreset } from '../services/quizEngine';
import { pathWithStep } from '../services/roadmap';
import { type SearchEntry, type SearchResult, type SearchTarget, buildSearchIndex, searchIndex } from '../services/search';
import { byId, closestFrom } from '../utils/dom';
import { escapeHtml } from '../utils/helpers';
import { t } from '../utils/i18n';
import { state, store } from '../utils/state';
import { startSafely } from './homeScreen';

/** A quiz started from a topic result: short, so it fits a quick search. */
const TOPIC_QUIZ = { count: 10, minutes: 10 } as const;

let index: SearchEntry[] | null = null;
let results: SearchResult[] = [];
let active = -1;

function currentIndex(): SearchEntry[] {
  index ??= buildSearchIndex(state.allQuestions, state.locale);
  return index;
}

function input(): HTMLInputElement {
  return byId<HTMLInputElement>('siteSearchInput');
}

function optionId(i: number): string {
  return `siteSearchOption${i}`;
}

function setActive(i: number): void {
  const list = byId('siteSearchResults');
  active = results.length === 0 ? -1 : (i + results.length) % results.length;
  list.querySelectorAll<HTMLElement>('[role="option"]').forEach((option, n) => {
    option.setAttribute('aria-selected', String(n === active));
  });
  if (active >= 0) {
    input().setAttribute('aria-activedescendant', optionId(active));
    document.getElementById(optionId(active))?.scrollIntoView({ block: 'nearest' });
  } else {
    input().removeAttribute('aria-activedescendant');
  }
}

function close(): void {
  const list = byId('siteSearchResults');
  list.hidden = true;
  input().setAttribute('aria-expanded', 'false');
  input().removeAttribute('aria-activedescendant');
  active = -1;
}

function render(): void {
  const field = input();
  const query = field.value;
  const list = byId('siteSearchResults');
  const status = byId('siteSearchStatus');
  byId('siteSearch').classList.toggle('has-query', query.length > 0);

  if (query.trim() === '' || state.bankStatus !== 'ready') {
    results = [];
    list.innerHTML = '';
    status.textContent = '';
    close();
    return;
  }

  results = searchIndex(currentIndex(), query);
  list.innerHTML =
    results.length === 0
      ? `<li class="site-search-empty" role="presentation">${escapeHtml(t('search.empty', { query: query.trim() }))}</li>`
      : results
          .map(
            (result, i) => `
        <li class="site-search-option" role="option" id="${optionId(i)}" aria-selected="false" data-search-index="${i}">
          <span class="site-search-kind">${escapeHtml(t(`search.kind.${result.target.kind}`))}</span>
          <span class="site-search-title" dir="auto">${escapeHtml(result.title)}</span>
          ${result.detail ? `<span class="site-search-detail" dir="auto">${escapeHtml(result.detail)}</span>` : ''}
        </li>`,
          )
          .join('');
  status.textContent = results.length === 0 ? t('search.empty', { query: query.trim() }) : t('search.results', { n: results.length });
  list.hidden = false;
  field.setAttribute('aria-expanded', 'true');
  setActive(results.length > 0 ? 0 : -1);
}

/** Scrolls the roadmap to a step once it is on screen, and marks it for a moment. */
function revealStep(stepId: string): void {
  requestAnimationFrame(() => {
    const step = document.querySelector<HTMLElement>(`#roadmapPath [data-step-id="${stepId}"]`);
    if (!step) return;
    step.scrollIntoView({ block: 'center', behavior: 'smooth' });
    step.classList.remove('roadmap-step--found');
    void step.offsetWidth; // restart the animation when the same step is found twice
    step.classList.add('roadmap-step--found');
  });
}

function go(target: SearchTarget): void {
  switch (target.kind) {
    case 'path':
      openRoadmap(target.path);
      break;
    case 'step': {
      const path = pathWithStep(target.step, state.roadmapPath);
      if (!path) return;
      openRoadmap(path.id);
      revealStep(target.step);
      break;
    }
    case 'lesson':
      openLesson(target.lesson, 'home');
      break;
    case 'topic':
      startSafely(() => startCustomQuiz({ ...TOPIC_QUIZ, categories: [target.category] }));
      break;
    case 'practice':
      startSafely(() => startPreset(target.preset));
      break;
  }
}

function choose(i: number): void {
  const result = results[i];
  if (!result) return;
  const field = input();
  field.value = '';
  render();
  field.blur();
  go(result.target);
}

function isTyping(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement)
  );
}

function renderLabels(): void {
  input().placeholder = t('search.placeholder');
  byId('siteSearchKey').title = t('search.shortcut');
}

export function initSearchBar(): void {
  const field = input();
  const list = byId('siteSearchResults');

  field.addEventListener('input', render);
  field.addEventListener('focus', () => {
    if (field.value.trim() !== '') render();
  });
  field.addEventListener('keydown', (event) => {
    const open = !list.hidden;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (open) setActive(active + 1);
        else render();
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (open) setActive(active - 1);
        break;
      case 'Enter':
        if (open && active >= 0) {
          event.preventDefault();
          choose(active);
        }
        break;
      case 'Escape':
        // First Escape closes the list, the second clears the text (the browser does that for type=search).
        if (open) {
          event.preventDefault();
          close();
        }
        break;
    }
  });

  // Keep focus in the input while clicking a result, so the list does not close first.
  list.addEventListener('mousedown', (event) => event.preventDefault());
  list.addEventListener('click', (event) => {
    const option = closestFrom(event, '[data-search-index]');
    if (option) choose(Number(option.dataset.searchIndex));
  });
  list.addEventListener('mousemove', (event) => {
    const option = closestFrom(event, '[data-search-index]');
    const i = Number(option?.dataset.searchIndex ?? -1);
    if (option && i !== active) setActive(i);
  });
  byId('siteSearch').addEventListener('focusout', (event) => {
    if (!(event.relatedTarget instanceof Node && byId('siteSearch').contains(event.relatedTarget))) close();
  });

  // "/" jumps to the search bar from anywhere on the home screen.
  document.addEventListener('keydown', (event) => {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || isTyping(event.target)) return;
    if (state.screen !== 'home' || document.querySelector('.modal.active')) return;
    event.preventDefault();
    field.focus();
    field.select();
  });

  renderLabels();
  store.subscribe(
    () => {
      index = null;
      renderLabels();
      if (document.activeElement === field) render();
      else close();
    },
    ['allQuestions', 'bankStatus', 'locale'],
  );
}
