import { psComponent, psSection } from '../../lib/plantasonic-ui';

export function renderPsPresets(): string {
  return psSection(
    'Presets & Stage',
    'Preset browsing surfaces and the visualizer stage frame.',
    [presetCard(), presetGrid(), presetBrowser(), visualizerFrame()].join(''),
    'Components · Instrument',
  );
}

function presetCard(): string {
  return psComponent({
    name: 'Preset Card',
    purpose: 'One preset as a selectable card — thumbnail, name, and selection state.',
    description: 'Card surface with a stage-dark thumbnail area; selection uses the focus border plus accent glow.',
    usage: 'Use inside ps-preset-grid. Mark the loaded preset with ps-preset-card--selected or aria-selected="true".',
    states: ['default', 'hover', 'selected'],
    tokens: ['--ps-preset-card-border', '--ps-preset-card-active-border', '--ds-shadow-glow-accent', '--ds-color-surface-card'],
    a11y: ['role="option" inside a listbox (or button)', 'aria-selected on the loaded preset', 'preset name is the accessible name'],
    dos: [
      'Glow exactly one card — the loaded preset; favorites use the favorite icon, not the glow',
      'Keep thumbnails on the stage surface so preset art previews against the real backdrop',
      'Truncate long names with an ellipsis and put the full name in the title attribute',
    ],
    donts: [
      'Use the selected glow for hover — hover raises the border color only',
      'Put actions (delete, rename) directly on the card face — use a context menu or inspector',
    ],
  }, `<div class="ps-preset-grid" style="max-width:26rem">
      <div class="ps-preset-card" tabindex="0"><div class="ps-preset-card__thumb">◠◠</div><div class="ps-preset-card__body">Warm Dusk</div></div>
      <div class="ps-preset-card ps-preset-card--selected" tabindex="0" aria-selected="true"><div class="ps-preset-card__thumb">◠◠</div><div class="ps-preset-card__body">Night Bloom</div></div>
    </div>`);
}

function presetGrid(): string {
  return psComponent({
    name: 'Preset Grid',
    purpose: 'Responsive auto-fill grid that keeps preset cards scannable at every width.',
    description: 'CSS grid with auto-fill minmax(8rem, 1fr) columns and token gaps.',
    usage: 'Wrap preset cards in ps-preset-grid; the grid handles reflow, no breakpoint code needed.',
    tokens: ['--ds-space-8'],
    a11y: ['grid container takes role="listbox" when cards are options', 'arrow-key navigation in application logic'],
    dos: [
      'Let auto-fill decide the column count — never hardcode columns per breakpoint',
      'Keep the gap on the spacing scale (--ds-space-8) so grids match everywhere',
    ],
    donts: [
      'Mix card sizes in one grid — uniform cells are what makes scanning fast',
    ],
  }, `<div class="ps-preset-grid">
      ${['Warm Dusk', 'Night Bloom', 'First Light', 'Deep Roots', 'Canopy', 'Understory'].map((n, i) => `<div class="ps-preset-card${i === 1 ? ' ps-preset-card--selected' : ''}" tabindex="0"><div class="ps-preset-card__thumb">◠◠</div><div class="ps-preset-card__body">${n}</div></div>`).join('')}
    </div>`);
}

function presetBrowser(): string {
  return psComponent({
    name: 'Preset Browser',
    purpose: 'Two-pane browsing surface — categories on the left, preset grid on the right.',
    description: 'Sidebar + main grid using --ps-sidebar-width; collapses to a single column below the md breakpoint.',
    usage: 'Compose category items in the sidebar and a ps-preset-grid in the main area.',
    tokens: ['--ps-sidebar-width', '--ds-color-surface-nav', '--ds-color-surface-app'],
    a11y: ['sidebar categories as a labeled nav or listbox', 'selection state in both panes reflected in ARIA'],
    dos: [
      'Keep category names short — the sidebar is a filter, not a taxonomy lecture',
      'Show the active category with the same selected treatment as nav items',
    ],
    donts: [
      'Nest categories more than one level — flat categories plus search beats a tree',
      'Load presets on hover — selection is an explicit act',
    ],
  }, `<div class="ps-preset-browser">
      <div class="ps-preset-browser__sidebar">
        <div class="ps-nav-group__label" style="padding:0 0 var(--ds-space-4)">Categories</div>
        <button type="button" class="ps-nav-item ps-nav-item--active">All</button>
        <button type="button" class="ps-nav-item">Ambient</button>
        <button type="button" class="ps-nav-item">Rhythmic</button>
      </div>
      <div class="ps-preset-browser__main">
        <div class="ps-preset-grid">
          <div class="ps-preset-card ps-preset-card--selected" tabindex="0"><div class="ps-preset-card__thumb">◠◠</div><div class="ps-preset-card__body">Night Bloom</div></div>
          <div class="ps-preset-card" tabindex="0"><div class="ps-preset-card__thumb">◠◠</div><div class="ps-preset-card__body">First Light</div></div>
        </div>
      </div>
    </div>`);
}

function visualizerFrame(): string {
  return psComponent({
    name: 'Visualizer Frame',
    purpose: 'The stage — the darkest surface in the system, where the experience happens.',
    description: 'Stage-surface container with inset shadow and overlay slots (HUD, debug, performance).',
    usage: 'Applications render the visualizer canvas inside; the frame provides surface, border, and overlay positioning only.',
    tokens: ['--ds-color-surface-stage', '--ps-stage-border', '--ds-shadow-stage-inset', '--ps-performance-chrome-opacity'],
    a11y: ['overlays are pointer-events:none and aria-hidden unless informative', 'canvas gets an aria-label describing the scene'],
    dos: [
      'Keep the stage full-bleed in product layouts — chrome never crowds it',
      'Put diagnostics in the HUD/debug overlay slots so they inherit performance-mode opacity',
    ],
    donts: [
      'Animate the frame itself from the UI layer — motion inside the stage belongs to the render engine',
      'Place interactive controls over the stage — controls live in the dock and inspector',
    ],
  }, `<div class="ps-visualizer-frame" style="min-height:10rem">
      <span>Visualizer canvas slot</span>
      <div class="ps-hud-overlay">A4 · Dorian</div>
      <div class="ps-performance-overlay">60 fps</div>
    </div>`);
}
