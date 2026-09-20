import { bsDemo, bsSection, stateHint } from '../../lib/bootstrap-ui';
import { demoCard } from '../../lib/ui';

export function renderBsButtons(): string {
  return bsSection(
    'Buttons',
    'Uppercase, tracked, square. Primary is the khaki CTA; secondary a hairline outline; ghost a text filter with an underline when active.',
    `${renderVariants()}${renderIconButtons()}${renderButtonGroups()}`,
  );
}

function renderVariants(): string {
  return bsDemo(
    'Button variants',
    `<div class="d-flex flex-wrap gap-2 mb-4">
      <button type="button" class="btn btn-primary" data-ds-tokens="--ds-color-primary,--ds-color-text-on-primary">Primary</button>
      <button type="button" class="btn btn-secondary" data-ds-tokens="--ds-color-secondary">Secondary</button>
      <button type="button" class="btn btn-outline-primary">Outline primary</button>
      <button type="button" class="btn btn-outline-secondary">Outline</button>
      <button type="button" class="btn btn-ghost" data-ds-tokens="--ds-color-border-subtle">Ghost</button>
      <button type="button" class="btn btn-link">Link</button>
    </div>
    <div class="d-flex flex-wrap gap-2 mb-4">
      <button type="button" class="btn btn-primary active">Active</button>
      <button type="button" class="btn btn-primary" disabled>Disabled</button>
      <button type="button" class="btn btn-outline-secondary active">Outline active</button>
      <button type="button" class="btn btn-outline-secondary" disabled>Outline disabled</button>
    </div>
    <p class="small text-muted mb-0">Keyboard focus is the global <code>:focus-visible</code> outline in <code>--ds-color-border-focus</code>; there is no glow.</p>`,
    ['--ds-color-khaki', '--ds-color-border-focus'],
  );
}

function renderIconButtons(): string {
  return demoCard(
    'Icon & circle buttons',
    `${stateHint()}
    <div class="d-flex flex-wrap gap-3 align-items-center">
      <button type="button" class="btn btn-secondary btn-circle" aria-label="Open menu" data-ds-tokens="--ds-color-border-default"><span class="ps-burger" aria-hidden="true"><i></i><i></i><i></i></span></button>
      <button type="button" class="btn btn-secondary btn-circle" aria-label="Close">×</button>
      <button type="button" class="btn btn-primary btn-circle" aria-label="Play" data-ds-tokens="--ds-color-khaki">▶</button>
      <button type="button" class="btn btn-secondary btn-circle btn-sm" aria-label="Previous">‹</button>
      <button type="button" class="btn btn-secondary btn-circle btn-sm" aria-label="Next">›</button>
      <button type="button" class="btn btn-ghost btn-sm" aria-label="Settings">⚙</button>
    </div>
    <p class="small text-muted mt-3 mb-0"><code>.btn-circle</code> makes any variant a 56px circle; <code>.btn-sm</code> 40px, <code>.btn-lg</code> 72px.</p>`,
    ['--ds-color-border-default', '--ds-color-khaki'],
  );
}

function renderButtonGroups(): string {
  return demoCard(
    'Button groups',
    `<div class="btn-group mb-3" role="group" aria-label="Transport">
      <button type="button" class="btn btn-outline-secondary">Left</button>
      <button type="button" class="btn btn-outline-secondary active">Middle</button>
      <button type="button" class="btn btn-outline-secondary">Right</button>
    </div>
    <div class="btn-group btn-group-sm" role="group">
      <button type="button" class="btn btn-primary">A</button>
      <button type="button" class="btn btn-primary">B</button>
      <button type="button" class="btn btn-primary" disabled>C</button>
    </div>`,
  );
}
