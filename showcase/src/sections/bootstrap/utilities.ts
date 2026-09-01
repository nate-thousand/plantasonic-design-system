import { bsSection } from '../../lib/bootstrap-ui';
import { getComputedVar } from '../../lib/tokens';
import { demoCard } from '../../lib/ui';

export function renderBsUtilities(): string {
  return bsSection(
    'Bootstrap Utilities',
    'Spacing, flex, grid, visibility, display, and alignment — backed by Plantasonic tokens.',
    {
      purpose: 'Layout plumbing — the flex, grid, spacing, and display helpers used to compose every demo in this showcase.',
      usage: 'Bootstrap utility classes (getbootstrap.com/docs/5.0/utilities/spacing) with $spacer mapped to --ds-space-16, so p-3 lands on the 4px grid.',
      dos: [
        'Use utilities for layout (d-flex, gap-*, col-*) and tokens for appearance',
        'Prefer gap-* over per-child margins — one declaration, no last-child exceptions',
        'Remember the spacer mapping: p-1 = 4px, p-2 = 8px, p-3 = 16px, p-4 = 24px',
      ],
      donts: [
        'Use color utilities (text-white, bg-dark) for appearance — they bypass theme tokens and break light mode',
        'Chain five spacing utilities to fake a layout — write a small token-based class instead',
        'Use visually-hidden to hide interactive elements that should be removed from the tab order',
      ],
    },
    `${renderSpacing()}${renderFlexGrid()}${renderDisplay()}`,
  );
}

function renderSpacing(): string {
  return demoCard(
    'Spacing',
    `<div class="d-flex gap-3 flex-wrap mb-2">
      <div class="p-1 border rounded"><code>p-1</code></div>
      <div class="p-2 border rounded"><code>p-2</code></div>
      <div class="p-3 border rounded"><code>p-3</code></div>
      <div class="p-4 border rounded"><code>p-4</code></div>
    </div>
    <p class="small text-muted mb-0">Bootstrap spacer = <code>--ds-space-16</code> (${getComputedVar('--ds-space-16')})</p>`,
    ['--ds-space-16'],
  );
}

function renderFlexGrid(): string {
  return demoCard(
    'Flex · Grid',
    `<div class="d-flex justify-content-between align-items-center p-3 rounded mb-3" style="background:var(--ds-color-surface-raised)">
      <span class="small">justify-between</span><span class="small">align-center</span>
    </div>
    <div class="row g-2">
      <div class="col-md-4"><div class="p-2 border rounded small text-center">col-md-4</div></div>
      <div class="col-md-4"><div class="p-2 border rounded small text-center">col-md-4</div></div>
      <div class="col-md-4"><div class="p-2 border rounded small text-center">col-md-4</div></div>
    </div>`,
    ['--ds-color-surface-raised'],
  );
}

function renderDisplay(): string {
  return demoCard(
    'Display · Visibility · Alignment',
    `<div class="d-flex flex-wrap gap-2 mb-3">
      <span class="badge bg-secondary">d-flex</span>
      <span class="badge bg-secondary">text-muted</span>
      <span class="badge bg-secondary">text-center</span>
      <span class="visually-hidden">Screen reader only</span>
    </div>
    <p class="text-start text-md-center text-secondary small mb-0">Responsive text alignment · colors from theme tokens, not Bootstrap defaults.</p>`,
    ['--ds-color-text-muted'],
  );
}
