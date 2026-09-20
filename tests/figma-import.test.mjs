import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { FIGMA_OWNED, mergeFigmaTokens } from '../scripts/import-figma-tokens.mjs';
import { TOKEN_FILES } from '../scripts/lib/tokens.mjs';

const read = (p) => JSON.parse(readFileSync(p, 'utf8'));

describe('figma import merge', () => {
  it('takes Figma-owned leaves and keeps repo-owned ones', () => {
    const existing = read(TOKEN_FILES.foundation);
    // A hostile "import" that tries to reset everything to old values.
    const generated = {
      color: { green: { 500: { $type: 'color', $value: '#123456' } } },
      font: {
        weight: { headings: { $type: 'fontWeight', $value: 700 } },
        'letter-spacing': { label: { $type: 'dimension', $value: '0.08em' } },
      },
      radius: { default: { $type: 'dimension', $value: '0.5rem' } },
    };
    const merged = mergeFigmaTokens(existing, generated, FIGMA_OWNED.foundation);

    assert.equal(merged.color.green[500].$value, '#123456', 'palette primitive comes from Figma');
    assert.equal(merged.font.weight.headings.$value, 400, 'heading weight is repo-owned');
    assert.equal(merged.font['letter-spacing'].caps.$value, '0.14em', 'caps tracking survives');
    assert.equal(merged.radius.default.$value, '0', 'square radius survives');
    assert.equal(existing.color.green[500].$value !== '#123456', true, 'input is not mutated');
  });

  it('keeps tint and tone tokens through a theme import', () => {
    const existing = read(TOKEN_FILES.light);
    const generated = { color: { primary: { default: { $type: 'color', $value: '#000000' } } } };
    const merged = mergeFigmaTokens(existing, generated, FIGMA_OWNED.theme);
    assert.equal(merged.color.primary.default.$value, '#000000');
    assert.ok(merged.color.tint.mint.$value);
    assert.ok(merged.color.tone.khaki.$value);
    assert.deepEqual(merged.shadow, existing.shadow);
    assert.deepEqual(merged.product, existing.product);
  });
});
