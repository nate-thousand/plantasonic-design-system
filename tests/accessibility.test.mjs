import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { loadResolvedThemes } from '../scripts/lib/tokens.mjs';
import { contrastRatio } from '../scripts/lib/contrast.mjs';

/**
 * WCAG 2.1 AA contrast matrix — every text/surface pairing the system
 * sanctions must hold in BOTH themes. min 4.5 = normal text (1.4.3),
 * min 3 = UI component boundaries and state indicators (1.4.11).
 *
 * A pairing missing from this matrix is a pairing the system does not
 * guarantee; components must not invent their own combinations.
 */
const TEXT_SURFACES = [
  'color.surface.default',
  'color.surface.app',
  'color.surface.nav',
  'color.surface.dock',
  'color.surface.card',
  'color.surface.raised',
  'color.surface.raised-hover',
];

const MATRIX = [
  // Body text hierarchy on every general-content surface.
  ...TEXT_SURFACES.flatMap((bg) => [
    { fg: 'color.text.primary', bg, min: 4.5 },
    { fg: 'color.text.secondary', bg, min: 4.5 },
  ]),
  // Muted text is sanctioned on app-level surfaces only.
  { fg: 'color.text.muted', bg: 'color.surface.app', min: 4.5 },
  { fg: 'color.text.muted', bg: 'color.surface.card', min: 4.5 },
  // Accent and link text on app-level surfaces.
  { fg: 'color.text.accent', bg: 'color.surface.app', min: 4.5 },
  { fg: 'color.text.accent', bg: 'color.surface.card', min: 4.5 },
  { fg: 'color.text.link', bg: 'color.surface.app', min: 4.5 },
  // Inverse text on the dark pockets (inputs, sunken wells).
  { fg: 'color.text.inverse', bg: 'color.surface.input', min: 4.5 },
  { fg: 'color.text.inverse', bg: 'color.surface.sunken', min: 4.5 },
  // On-color text across interactive states.
  { fg: 'color.text.on-primary', bg: 'color.primary.default', min: 4.5 },
  { fg: 'color.text.on-primary', bg: 'color.primary.hover', min: 4.5 },
  { fg: 'color.text.on-primary', bg: 'color.primary.pressed', min: 4.5 },
  { fg: 'color.text.on-secondary', bg: 'color.secondary', min: 4.5 },
  { fg: 'color.text.on-accent', bg: 'color.accent', min: 4.5 },
  // Status text on app surface.
  { fg: 'color.status.success', bg: 'color.surface.app', min: 4.5 },
  { fg: 'color.status.warning', bg: 'color.surface.app', min: 4.5 },
  { fg: 'color.status.error', bg: 'color.surface.app', min: 4.5 },
  { fg: 'color.status.info', bg: 'color.surface.app', min: 4.5 },
  // State-bearing borders (non-text UI, 3:1 per 1.4.11).
  { fg: 'color.border.interactive', bg: 'color.surface.app', min: 3 },
  { fg: 'color.border.focus', bg: 'color.surface.app', min: 3 },
  { fg: 'color.overlay.focus-outline', bg: 'color.surface.app', min: 3 },
];

/**
 * Documented exemptions. Disabled controls are exempt from 1.4.3/1.4.11
 * (WCAG "incidental" clause) but still tracked here with a floor so they
 * never become fully invisible.
 */
const VISIBILITY_FLOOR = [
  { fg: 'color.primary.disabled', bg: 'color.surface.app', min: 1.5 },
  // Hover feedback: raised-hover must be distinguishable from raised.
  { fg: 'color.surface.raised-hover', bg: 'color.surface.raised', min: 1.05 },
];

function checkMatrix(themeName, resolved, matrix) {
  for (const { fg, bg, min } of matrix) {
    const fgValue = resolved.get(fg);
    const bgValue = resolved.get(bg);
    assert.ok(fgValue, `${themeName}: missing token ${fg}`);
    assert.ok(bgValue, `${themeName}: missing token ${bg}`);
    const ratio = contrastRatio(fgValue, bgValue);
    assert.ok(
      ratio !== null,
      `${themeName}: could not compute contrast for ${fg} (${fgValue}) on ${bg} (${bgValue})`
    );
    assert.ok(
      ratio >= min,
      `${themeName}: ${fg} (${fgValue}) on ${bg} (${bgValue}) is ${ratio.toFixed(2)}:1, needs ${min}:1`
    );
  }
}

describe('accessibility — WCAG AA contrast matrix', () => {
  const { dark, light } = loadResolvedThemes();

  it('dark theme meets AA across the full sanctioned matrix', () => {
    checkMatrix('dark', dark.resolved, MATRIX);
  });

  it('light theme meets AA across the full sanctioned matrix', () => {
    checkMatrix('light', light.resolved, MATRIX);
  });

  it('dark theme exempt states stay above the visibility floor', () => {
    checkMatrix('dark', dark.resolved, VISIBILITY_FLOOR);
  });

  it('light theme exempt states stay above the visibility floor', () => {
    checkMatrix('light', light.resolved, VISIBILITY_FLOOR);
  });
});
