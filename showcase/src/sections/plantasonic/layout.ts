import { psComponent, psSection } from '../../lib/plantasonic-ui';

export function renderPsLayout(): string {
  return psSection(
    'Layout',
    'The regions an instrument is arranged in: dock, toolbar, sidebar, inspector, floating panel, and the groupings inside them.',
    [dock(), toolbar(), sidebar(), inspector(), floatingPanel(), sectionHeader(), paramGroup(), controlCluster(), splitView()].join(''),
  );
}

const fader = (label: string, v: number): string => `<div class="d-flex flex-column align-items-center gap-1" style="height:6rem"><div class="ps-slider ps-slider--vertical" style="--ps-slider-value:${v};flex:1;height:auto;width:var(--ps-touch-target)"><div class="ps-slider__track"><div class="ps-slider__fill"></div><div class="ps-slider__thumb"></div></div></div><span class="ps-eyebrow ps-eyebrow--inline" style="font-size:var(--ds-font-size-overline)">${label}</span></div>`;

function dock(): string {
  return psComponent({ name: 'Dock', purpose: 'The bottom strip that holds the transport.', description: 'Dock-height, centred, hairline top.', usage: 'ps-dock wrapping a ps-transport--bar', tokens: ['--ps-dock-height', '--ds-color-surface-dock'], a11y: ['role="toolbar"'] },
    `<div class="ps-dock" role="toolbar" aria-label="Dock"><div class="ps-transport ps-transport--bar"><button type="button" class="ps-transport-btn" aria-label="Record"><span class="ps-transport-btn__rec"></span></button><button type="button" class="ps-transport-btn ps-transport-btn--active" aria-label="Play"><span class="ps-transport-btn__play"></span></button><button type="button" class="ps-transport-btn" aria-label="Stop"><span class="ps-transport-btn__stop"></span></button><div class="ps-transport__displays"><div class="ps-tempo-display">72 BPM</div></div></div></div>`);
}

function toolbar(): string {
  return psComponent({ name: 'Toolbar', purpose: 'The top strip: mode, view, quick actions.', description: 'Nav-height row with a hairline underneath.', usage: 'ps-toolbar with buttons and a ps-segmented', tokens: ['--ps-nav-height', '--ds-color-surface-nav'], a11y: ['role="toolbar"', 'aria-label'] },
    `<div class="ps-toolbar" role="toolbar" aria-label="View"><span class="ps-eyebrow ps-eyebrow--inline me-2">Seed</span><div class="ps-segmented" role="radiogroup" aria-label="Mode"><button type="button" class="ps-segmented__item ps-segmented__item--selected">Play</button><button type="button" class="ps-segmented__item">Grow</button></div><button type="button" class="btn btn-secondary btn-sm ms-auto">Save</button></div>`);
}

function sidebar(): string {
  return psComponent({ name: 'Sidebar', purpose: 'A left column of navigation or a patch list.', description: 'Sidebar-width, card surface, hairline right edge.', usage: 'ps-sidebar with ps-menu__group inside', tokens: ['--ps-sidebar-width', '--ds-color-surface-card'], a11y: ['nav with aria-label'] },
    `<nav class="ps-sidebar" aria-label="Species" style="min-height:0"><div class="ps-menu__group mb-0"><div class="ps-menu__heading">Species</div><a class="ps-menu__link is-active" href="#ps-layout">Seed</a><a class="ps-menu__link" href="#ps-layout">Flowers</a><a class="ps-menu__link" href="#ps-layout">Mold</a></div></nav>`);
}

function inspector(): string {
  return psComponent({ name: 'Inspector', purpose: 'A right column of parameters for what is selected.', description: 'Raised surface, hairline left edge. In the creative workspace it floats (see Stage & overlays).', usage: 'ps-inspector holding ps-param-group blocks', tokens: ['--ds-color-surface-raised', '--ps-shadow-sidebar'], a11y: ['aside with aria-label', 'headings per group'] },
    `<aside class="ps-inspector" aria-label="Sound parameters" style="max-width:20rem"><div class="ps-section-header">Sound parameters</div><div class="ps-control-cluster">${fader('growth', 62)}${fader('bloom', 40)}${fader('roots', 55)}</div></aside>`);
}

function floatingPanel(): string {
  return psComponent({ name: 'Floating Panel', purpose: 'A panel that sits over the stage.', description: 'Raised surface with a hairline; square. The instrument layer adds drag, snap and collapse behaviour.', usage: 'ps-floating-panel > __handle + __body', tokens: ['--ps-overlay-radius', '--ps-shadow-overlay'], a11y: ['role="dialog" non-modal or region with a heading', 'handle is a button'] },
    `<div class="ps-floating-panel" style="position:relative;max-width:18rem"><div class="ps-floating-panel__handle"><span class="ps-eyebrow ps-eyebrow--inline">Wheel</span><button type="button" class="btn btn-ghost btn-sm" aria-label="Collapse">−</button></div><div class="ps-floating-panel__body"><div class="ps-slider" style="--ps-slider-value:30"><div class="ps-slider__track"><div class="ps-slider__fill"></div><div class="ps-slider__thumb"></div></div><span class="ps-slider__label">30</span></div></div></div>`);
}

function sectionHeader(): string {
  return psComponent({ name: 'Section Header', purpose: 'Label a group of controls.', description: 'Uppercase label with a hairline underneath.', usage: 'ps-section-header above a ps-param-group or cluster', tokens: ['--ds-font-size-label', '--ds-letter-spacing-label'], a11y: ['Use a heading element'] },
    `<h3 class="ps-section-header">Ecology</h3>`);
}

function paramGroup(): string {
  return psComponent({ name: 'Parameter Group', purpose: 'A bordered box of related parameters.', description: 'Hairline box on the card surface.', usage: 'ps-param-group with a ps-section-header first', tokens: ['--ds-color-border-subtle', '--ds-color-surface-card'], a11y: ['fieldset + legend, or a group with a heading'] },
    `<div class="ps-param-group" style="max-width:22rem"><h3 class="ps-section-header">Wheel route</h3><div class="d-flex gap-2 flex-wrap"><span class="ps-param-chip"><span>CC1</span><span class="ps-param-chip__value">filter cutoff</span></span><span class="ps-param-chip"><span>Depth</span><span class="ps-param-chip__value">1.0</span></span></div></div>`);
}

function controlCluster(): string {
  return psComponent({ name: 'Control Cluster', purpose: 'A row of controls that wraps.', description: 'Flex row, bottom-aligned, gap 1rem.', usage: 'ps-control-cluster around knobs, faders, toggles', tokens: ['--ds-space-3'], a11y: ['group with aria-label'] },
    `<div class="ps-control-cluster" role="group" aria-label="Ecology">${fader('growth', 62)}${fader('bloom', 40)}${fader('roots', 55)}${fader('mold', 20)}${fader('bacteria', 35)}</div>`);
}

function splitView(): string {
  return psComponent({ name: 'Split View', purpose: 'Two panes side by side.', description: 'Grid with a hairline between panes; stacks under 768px.', usage: 'ps-split-view with two children', tokens: ['--ds-color-border-subtle'], a11y: ['Each pane is a region with a heading'] },
    `<div class="ps-split-view"><div><h3 class="ps-section-header">Sound</h3><p class="small text-secondary mb-0">Species and ecology.</p></div><div><h3 class="ps-section-header">Look</h3><p class="small text-secondary mb-0">Pattern and glyph set.</p></div></div>`);
}
