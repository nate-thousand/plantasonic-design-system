import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');

const PLANTASONIC = read('scss/plantasonic-components.scss');
const NAVIGATION = read('scss/navigation-framework.scss');
const SHELL = read('scss/application-shell.scss');

/**
 * The interactive-states floor: every interactive component must show
 * keyboard focus, ARIA state attributes must produce the same visuals as
 * the modifier classes, and motion must degrade under reduced-motion.
 * A regression here is a spec violation, not a style preference.
 */

/** Assert `snippet` regex matches within `windowChars` after the component selector. */
function assertNear(source, file, component, snippet, windowChars = 3000) {
  const start = source.indexOf(component);
  assert.ok(start !== -1, `${file}: missing component ${component}`);
  const window = source.slice(start, start + windowChars);
  assert.ok(
    snippet.test(window),
    `${file}: ${component} block lacks required ${snippet}`
  );
}

describe('component states — focus visibility', () => {
  it('ps-interactive mixin provides focus-visible + active states', () => {
    assertNear(PLANTASONIC, 'plantasonic-components.scss', '@mixin ps-interactive', /:focus-visible/);
    assertNear(PLANTASONIC, 'plantasonic-components.scss', '@mixin ps-interactive', /:active/);
  });

  it('slider has its own hover, focus-visible, and active states', () => {
    assertNear(PLANTASONIC, 'plantasonic-components.scss', '.ps-slider', /:focus-visible/);
    assertNear(PLANTASONIC, 'plantasonic-components.scss', '.ps-slider', /:hover/);
    assertNear(PLANTASONIC, 'plantasonic-components.scss', '.ps-slider', /:active/);
  });

  it('notification dismiss and dock action are focusable affordances', () => {
    assertNear(PLANTASONIC, 'plantasonic-components.scss', '&__dismiss', /:focus-visible/);
    assertNear(PLANTASONIC, 'plantasonic-components.scss', '.ps-dock', /__action[\s\S]*?:focus-visible/, 6000);
  });
});

describe('component states — ARIA coupling', () => {
  const cases = [
    [PLANTASONIC, 'plantasonic-components.scss', /\[aria-pressed=['"]true['"]\]/g, 4],
    [PLANTASONIC, 'plantasonic-components.scss', /\[aria-selected=['"]true['"]\]/g, 2],
    [NAVIGATION, 'navigation-framework.scss', /\[aria-current=['"]page['"]\]/g, 2],
    [NAVIGATION, 'navigation-framework.scss', /\[aria-selected=['"]true['"]\]/g, 2],
    [NAVIGATION, 'navigation-framework.scss', /\[aria-expanded=/g, 2],
    [SHELL, 'application-shell.scss', /\[aria-pressed=['"]true['"]\]/g, 1],
    [SHELL, 'application-shell.scss', /\[aria-expanded=/g, 2],
  ];

  for (const [source, file, pattern, min] of cases) {
    it(`${file} styles ${pattern.source} (≥${min})`, () => {
      const count = (source.match(pattern) ?? []).length;
      assert.ok(count >= min, `${file}: expected ≥${min} ${pattern.source} selectors, found ${count}`);
    });
  }
});

describe('component states — reduced motion', () => {
  for (const [source, file] of [
    [PLANTASONIC, 'plantasonic-components.scss'],
    [NAVIGATION, 'navigation-framework.scss'],
    [SHELL, 'application-shell.scss'],
  ]) {
    it(`${file} handles prefers-reduced-motion`, () => {
      assert.ok(
        /prefers-reduced-motion:\s*reduce/.test(source),
        `${file}: no prefers-reduced-motion block`
      );
    });
  }
});

describe('breakpoints — no hardcoded media-query literals', () => {
  const files = [
    'scss/plantasonic-components.scss',
    'scss/navigation-framework.scss',
    'scss/application-shell.scss',
    'scss/bootstrap-components.scss',
    'scss/bootstrap-theme.scss',
    'scss/bootstrap-utilities.scss',
  ];

  for (const file of files) {
    it(`${file} uses $ds-breakpoint-* tokens in @media`, () => {
      const source = read(file);
      const offenders = (source.match(/@media[^{]*\b\d{3,4}px/g) ?? []);
      assert.deepEqual(offenders, [], `${file}: hardcoded breakpoints: ${offenders.join(' | ')}`);
    });
  }
});

describe('iconography', () => {
  it('ps-icon component exists with token-driven sizes', () => {
    assertNear(PLANTASONIC, 'plantasonic-components.scss', '.ps-icon', /--ds-icon-size-md/);
  });

  it('vendored icon set is present with license', () => {
    for (const file of ['play.svg', 'stop.svg', 'record.svg', 'LICENSE']) {
      assert.ok(readFileSync(join(ROOT, 'assets/icons', file)), `missing assets/icons/${file}`);
    }
  });
});
