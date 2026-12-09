import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('../src/assets/styles/main.css', import.meta.url), 'utf8');

function rule(selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = new RegExp(`(^|\\n)${escaped}\\s*\\{([^}]*)\\}`).exec(css);
  if (!match) throw new Error(`No CSS rule for ${selector}`);
  return match[2] ?? '';
}

describe('toast region', () => {
  // Regression: the "Saved" toast shown after answering the consent banner sat on top of
  // the footer links, so clicking "Analytics choice" right after it did nothing.
  it('lets clicks pass through to the page underneath', () => {
    expect(rule('.toast-region')).toMatch(/pointer-events:\s*none/);
    expect(css).not.toMatch(/\.toast[^{,]*\{[^}]*pointer-events:\s*auto/);
  });
});
