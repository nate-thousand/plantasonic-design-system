import { bsSection } from '../../lib/bootstrap-ui';
import { demoCard } from '../../lib/ui';

export function renderBsCards(): string {
  return bsSection(
    'Cards',
    'A card is a tile: lifted surface, no border, square. Add .card-outline for a hairline edge.',
    `${renderDefault()}${renderInteractive()}${renderElevation()}`,
  );
}

function renderDefault(): string {
  return demoCard(
    'Default card · outline card',
    `<div class="d-flex flex-wrap gap-4">
      <div class="card" style="max-width:18rem" data-ds-tokens="--ds-color-surface-raised">
        <div class="card-header">Header</div>
        <div class="card-body">
          <h5 class="card-title h6">Card title</h5>
          <p class="card-text small text-secondary">Lifted surface, no border.</p>
          <button type="button" class="btn btn-primary btn-sm">Action</button>
        </div>
        <div class="card-footer small text-muted">Footer</div>
      </div>
      <div class="card card-outline" style="max-width:18rem" data-ds-tokens="--ds-color-border-subtle">
        <div class="card-header">Header</div>
        <div class="card-body">
          <h5 class="card-title h6">Outline card</h5>
          <p class="card-text small text-secondary">Transparent with a hairline — for forms and settings groups.</p>
          <button type="button" class="btn btn-secondary btn-sm">Action</button>
        </div>
      </div>
    </div>`,
    ['--ds-color-surface-raised', '--ds-color-border-subtle'],
  );
}

function renderInteractive(): string {
  return demoCard(
    'Interactive · Selected · Disabled',
    `<div class="row g-3">
      <div class="col-md-4"><div class="card card-interactive"><div class="card-body small"><strong>Interactive</strong><p class="text-muted mb-0"><code>.card-interactive</code> — lifts on hover</p></div></div></div>
      <div class="col-md-4"><div class="card card-selected"><div class="card-body small"><strong>Selected</strong><p class="text-muted mb-0"><code>.card-selected</code> — ink edge, mint fill</p></div></div></div>
      <div class="col-md-4"><div class="card opacity-50 pe-none"><div class="card-body small"><strong>Disabled</strong><p class="text-muted mb-0">Reduced opacity</p></div></div></div>
    </div>`,
    ['--ds-color-surface-raised-hover', '--ds-color-mint'],
  );
}

function renderElevation(): string {
  return demoCard(
    'Link cards',
    `<div class="row g-3">
      <div class="col-md-4"><a href="#bs-cards" class="card card-outline"><div class="card-body small"><div class="ps-eyebrow mb-1">Outline link</div><span class="text-secondary">Edge darkens to ink on hover</span></div></a></div>
      <div class="col-md-4"><a href="#bs-cards" class="card card-interactive"><div class="card-body small"><div class="ps-eyebrow mb-1">Tile link</div><span class="text-secondary">Lifts on hover</span></div></a></div>
    </div>`,
    ['--ds-color-text-primary', '--ds-color-border-subtle'],
  );
}
