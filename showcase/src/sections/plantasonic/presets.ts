import { psComponent, psSection } from '../../lib/plantasonic-ui';

export function renderPsPresets(): string {
  return psSection(
    'Presets',
    'Cards, grids and a browser for patches: engine snapshots with a name, a look and a category.',
    [presetCard(), presetGrid(), presetBrowser(), categoryBadge(), favorite(), recentDot()].join(''),
  );
}

const card = (name: string, meta: string, selected = false, recent = false): string => `
  <div class="ps-preset-card${selected ? ' ps-preset-card--selected' : ''}" tabindex="0" role="button" aria-pressed="${selected}">
    <div class="ps-preset-card__thumb">${name.slice(0, 2).toUpperCase()}</div>
    <div class="ps-preset-card__body d-flex justify-content-between align-items-center gap-2"><span>${recent ? '<span class="ps-recent-dot me-1"></span>' : ''}${name}</span><span class="ps-category-badge">${meta}</span></div>
  </div>`;

function presetCard(): string {
  return psComponent({
    name: 'Preset Card',
    purpose: 'One patch: a thumbnail (the visual look), a name, a category.',
    description: 'A card on the card surface; --selected gets the focus border and glow.',
    usage: 'ps-preset-card > __thumb + __body. Add --selected for the loaded patch.',
    states: ['default', 'hover', 'selected', 'focus'],
    tokens: ['--ps-preset-card-border', '--ps-preset-card-active-border', '--ds-shadow-glow-accent'],
    a11y: ['role="button" + aria-pressed, or a real button', 'thumbnail is decorative; the name is the label'],
  }, `<div class="d-flex flex-wrap gap-3">${card('Seed 01', 'seed', true, true)}${card('Flowers 02', 'flowers')}</div>`);
}

function presetGrid(): string {
  return psComponent({
    name: 'Preset Grid',
    purpose: 'Every patch at a glance.',
    description: 'Auto-fill grid of cards, 8rem minimum.',
    usage: 'ps-preset-grid wrapping ps-preset-card.',
    tokens: ['--ds-space-2'],
    a11y: ['role="list" / "listitem" or a group with aria-label'],
  }, `<div class="ps-preset-grid" role="group" aria-label="Patches">${card('Seed 01', 'seed', true)}${card('Flowers 02', 'flowers')}${card('Mold 01', 'mold', false, true)}${card('Bacteria 03', 'bacteria')}</div>`);
}

function presetBrowser(): string {
  return psComponent({
    name: 'Preset Browser',
    purpose: 'Categories beside a grid, for more patches than fit a menu.',
    description: 'A sidebar-width column plus a main area; collapses to one column under 768px.',
    usage: 'ps-preset-browser > __sidebar + __main. Category links are ps-menu__link.',
    tokens: ['--ps-sidebar-width', '--ds-color-surface-nav'],
    a11y: ['Sidebar is a nav with aria-label', 'selected category aria-current'],
  }, `<div class="ps-preset-browser">
      <nav class="ps-preset-browser__sidebar" aria-label="Categories">
        <div class="ps-menu__heading">Species</div>
        <a class="ps-menu__link is-active" href="#ps-presets" aria-current="true">All</a>
        <a class="ps-menu__link" href="#ps-presets">Seed</a>
        <a class="ps-menu__link" href="#ps-presets">Flowers</a>
        <a class="ps-menu__link" href="#ps-presets">Mold</a>
        <a class="ps-menu__link" href="#ps-presets">Bacteria</a>
      </nav>
      <div class="ps-preset-browser__main"><div class="ps-preset-grid">${card('Seed 01', 'seed', true)}${card('Flowers 02', 'flowers')}${card('Mold 01', 'mold')}</div></div>
    </div>`);
}

function categoryBadge(): string {
  return psComponent({ name: 'Category Badge', purpose: 'Which species or family a patch belongs to.', description: 'Overline-sized uppercase chip.', usage: 'ps-category-badge', tokens: ['--ds-font-size-overline', '--ds-letter-spacing-overline'], a11y: ['Text, not colour'] },
    `<span class="ps-category-badge">seed</span> <span class="ps-category-badge">flowers</span> <span class="ps-category-badge">signature</span>`);
}

function favorite(): string {
  return psComponent({ name: 'Favorite', purpose: 'Star a patch.', description: 'A borderless touch-target button; --off greys it.', usage: 'ps-favorite-btn (+ --off)', tokens: ['--ds-color-favorite', '--ps-touch-target'], a11y: ['aria-pressed', 'aria-label "Favorite"'] },
    `<button type="button" class="ps-favorite-btn" aria-label="Favorite" aria-pressed="true">★</button><button type="button" class="ps-favorite-btn ps-favorite-btn--off" aria-label="Favorite" aria-pressed="false">☆</button>`);
}

function recentDot(): string {
  return psComponent({ name: 'Recent Dot', purpose: 'Mark a patch saved this session.', description: 'A 6px green dot inline with the name.', usage: 'ps-recent-dot before the name', tokens: ['--ds-color-primary'], a11y: ['Add visually-hidden "recent" text'] },
    `<span class="d-inline-flex align-items-center gap-2"><span class="ps-recent-dot"></span> Flowers 02 <span class="visually-hidden">recent</span></span>`);
}
