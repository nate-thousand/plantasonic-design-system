import { bsSection } from '../../lib/bootstrap-ui';
import { demoCard } from '../../lib/ui';

export function renderBsFloating(): string {
  return bsSection(
    'Floating UI',
    'Tooltips, popovers, and dropdowns — positioning and accessibility.',
    {
      purpose: 'Small anchored surfaces — menus, hints, and rich hover detail that float above the page.',
      usage: 'Bootstrap dropdown, tooltip, and popover with Popper positioning (getbootstrap.com/docs/5.0/components/dropdowns). Floating surfaces sit on --ds-color-surface-raised / overlay with --ds-shadow-md.',
      dos: [
        'Reserve tooltips for supplemental hints — controls must be usable without ever seeing one',
        'Keep dropdown items on the raised surface with token hover states; destructive items use the error text token',
        'Check floating surfaces in light theme — the overlay surface flips from lighten to darken',
      ],
      donts: [
        'Put interactive controls inside tooltips — they cannot receive focus; use a popover',
        'Open floating UI on hover alone — every trigger must also work on focus and touch',
        'Stack a popover over a modal — one floating layer above one overlay, maximum',
      ],
    },
    `${renderDropdowns()}${renderTooltipsPopovers()}`,
  );
}

function renderDropdowns(): string {
  return demoCard(
    'Dropdowns',
    `<div class="dropdown">
      <button class="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">Actions</button>
      <ul class="dropdown-menu">
        <li><a class="dropdown-item" href="#">Export</a></li>
        <li><a class="dropdown-item active" href="#">Active item</a></li>
        <li><a class="dropdown-item disabled" href="#" tabindex="-1">Disabled</a></li>
        <li><hr class="dropdown-divider" /></li>
        <li><a class="dropdown-item" href="#">Settings</a></li>
      </ul>
    </div>
    <p class="small text-muted mt-3 mb-0">Keyboard: activate with Enter/Space, navigate with arrows.</p>`,
    ['--ds-color-surface-raised'],
  );
}

function renderTooltipsPopovers(): string {
  return demoCard(
    'Tooltips · Popovers',
    `<button type="button" class="btn btn-sm btn-outline-secondary me-2" data-bs-toggle="tooltip" data-bs-placement="top" title="Sync tempo" data-ds-tokens="--ds-color-surface-overlay">Tooltip</button>
     <button type="button" class="btn btn-sm btn-outline-secondary" data-bs-toggle="popover" data-bs-placement="right"
       data-bs-title="Performance" data-bs-content="Controls stage energy mapping.">Popover</button>`,
    ['--ds-color-surface-overlay'],
  );
}
