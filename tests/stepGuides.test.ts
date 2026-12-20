import { describe, expect, it } from 'vitest';
import { ROADMAP_STEPS } from '../src/services/roadmap';
import { STEP_GUIDES, videoUrl } from '../src/services/stepGuides';
import { LOCALES } from '../src/utils/i18n';

const ARABIC = /[؀-ۿ]/;

describe('roadmap step guides', () => {
  it('has a guide for every roadmap step', () => {
    expect(Object.keys(STEP_GUIDES).sort()).toEqual(Object.keys(ROADMAP_STEPS).sort());
  });

  it('gives each step learning points and a task in both languages', () => {
    for (const [stepId, guide] of Object.entries(STEP_GUIDES)) {
      expect(guide.learn.length, stepId).toBeGreaterThanOrEqual(3);
      for (const text of [...guide.learn, guide.practice]) {
        for (const locale of LOCALES) expect(text[locale].trim().length, `${stepId} (${locale})`).toBeGreaterThan(10);
        expect(text.ar, `${stepId}: Arabic text`).toMatch(ARABIC);
      }
    }
  });

  it('lists valid, unique YouTube videos with an English one on every step', () => {
    const seen = new Map<string, string>();
    for (const [stepId, guide] of Object.entries(STEP_GUIDES)) {
      expect(guide.videos.some((video) => video.lang === 'en'), `${stepId} has no English video`).toBe(true);
      for (const video of guide.videos) {
        expect(video.id, stepId).toMatch(/^[A-Za-z0-9_-]{11}$/);
        expect(seen.get(video.id), `${video.id} is used by ${seen.get(video.id)} and ${stepId}`).toBeUndefined();
        seen.set(video.id, stepId);
        expect(video.title.trim().length, video.id).toBeGreaterThan(2);
        expect(video.channel.trim().length, video.id).toBeGreaterThan(1);
        if (video.length !== undefined) expect(video.length, video.id).toMatch(/^(\d+:)?\d{1,2}:\d{2}$/);
        expect(new URL(videoUrl(video)).hostname).toBe('www.youtube.com');
      }
    }
  });

  it('has an Arabic video on most steps', () => {
    const withArabic = Object.values(STEP_GUIDES).filter((guide) => guide.videos.some((video) => video.lang === 'ar'));
    expect(withArabic.length).toBeGreaterThanOrEqual(Object.keys(STEP_GUIDES).length - 2);
  });
});
