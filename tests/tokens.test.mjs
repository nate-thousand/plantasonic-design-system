import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { buildVariablesCss, validateTokens, loadResolvedThemes, CSS_VAR_NAME } from '../scripts/lib/tokens.mjs';

describe('token validation', () => {
  it('passes validateTokens()', () => {
    const result = validateTokens();
    assert.equal(result.ok, true, JSON.stringify(result, null, 2));
  });

  it('resolves dark and light themes', () => {
    const { dark, light } = loadResolvedThemes();
    assert.ok(dark.resolved.size > 0);
    assert.ok(light.resolved.size > 0);
    assert.equal(dark.unresolved.length, 0);
    assert.equal(light.unresolved.length, 0);
  });

  it('maps every CSS variable to a resolved token in both themes', () => {
    const { dark, light } = loadResolvedThemes();
    for (const path of Object.keys(CSS_VAR_NAME)) {
      assert.ok(dark.resolved.has(path), `missing dark token: ${path}`);
      assert.ok(light.resolved.has(path), `missing light token: ${path}`);
    }
  });

  it('variables.css defaults to the light theme on :root', () => {
    const css = buildVariablesCss();
    const { light, dark } = loadResolvedThemes();
    const root = css.match(/:root \{([^}]*)\}/s)?.[1] ?? '';
    assert.match(root, new RegExp(`--ds-color-surface-app: ${light.resolved.get('color.surface.app')};`));
    assert.match(root, new RegExp(`--ds-color-text-primary: ${light.resolved.get('color.text.primary')};`));
    const darkBlock = css.match(/\[data-theme="dark"\] \{([^}]*)\}/s)?.[1] ?? '';
    assert.match(darkBlock, new RegExp(`--ds-color-surface-app: ${dark.resolved.get('color.surface.app')};`));
  });

  it('exposes the editorial tone tokens and caps tracking', () => {
    const { light } = loadResolvedThemes();
    for (const path of ['color.tint.mint', 'color.tone.sage', 'color.tone.khaki', 'color.tone.on-khaki', 'font.letter-spacing.caps']) {
      assert.ok(light.resolved.has(path), `missing ${path}`);
      assert.ok(CSS_VAR_NAME[path], `no CSS var for ${path}`);
    }
  });

  it('radius scale is square except pill', () => {
    const { light } = loadResolvedThemes();
    for (const r of ['xs', 'sm', 'default', 'lg', 'xl']) assert.equal(light.resolved.get(`radius.${r}`), '0');
    assert.notEqual(light.resolved.get('radius.pill'), '0');
  });
});
