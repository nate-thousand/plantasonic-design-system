import { EDITORIAL_CATEGORIES } from '../data/catalog';
import { patternSvg } from '../lib/pattern';
import { getComputedVar } from '../lib/tokens';
import { demoCard, docBlock, sectionHeader, type DocMeta } from '../lib/ui';

const ED_DOC: DocMeta = {
  purpose: 'The page language of the Plantasonic site: light, airy retail layout with hardware cues.',
  usage: 'Import scss/editorial.scss after bootstrap-components (and plantasonic-components for the transport). Compose with the Bootstrap grid.',
  bestPractices: [
    'Let products float: no card chrome around tiles',
    'Uppercase tracked labels; the headline figure (BPM, count, price) in sage',
    'Mint for fields (bands, menu, footer); khaki for eyebrows, labels and the primary CTA',
  ],
  dos: ['Use the tone tokens (--ds-color-sage, --ds-color-khaki, --ds-color-mint)', 'Keep edges square; only circles are round'],
  donts: ['Add drop shadows to page chrome', 'Fill buttons with green — green marks state, not action'],
};

function stage(inner: string, pad = true): string {
  return `<div class="card card-outline overflow-hidden${pad ? ' p-4' : ''}">${inner}</div>`;
}

function tile(name: string, meta: string, kind: 'dots' | 'rings' | 'lines' | 'grid', seed: number, round = false): string {
  return `
    <a class="ps-tile${round ? ' ps-tile--round' : ''}" href="#ed-tiles">
      <div class="ps-tile__img">${patternSvg(kind, seed, { square: round, className: 'ps-tile__svg' })}</div>
      <div class="ps-tile__name">${name}</div>
      <div class="ps-tile__meta">${meta}</div>
    </a>`;
}

function band(items: string[], animate = false): string {
  const run = items.map((t, i) => `<span class="ps-band__item${i % 2 ? ' ps-band__item--strong' : ''}">${t}</span>`).join('<span class="ps-band__sep">|</span>');
  return `<div class="ps-band${animate ? '' : ' ps-band--static'}" aria-hidden="true"><div class="ps-band__track">${run}<span class="ps-band__sep">|</span>${run}</div></div>`;
}

function logoBadge(size?: 'lg' | 'xl'): string {
  return `<a class="ps-logo-badge${size ? ` ps-logo-badge--${size}` : ''}" href="#ed-topbar" aria-label="Plantasonic home"><span>Planta</span><span class="ps-logo-badge__amp">&amp;</span><span>Sonic</span></a>`;
}

export function renderEdOverview(): string {
  return `
    ${sectionHeader('Editorial', 'The site language — light retail layout, hardware cues, generated pattern imagery.')}
    ${docBlock(ED_DOC)}
    <p class="ds-type-body mb-4" style="max-width:62ch">
      Everything on the demo site (<code>site/</code>) is built from this layer plus the themed Bootstrap components.
      There is no site-level CSS: what you see there is what any product gets from <code>scss/editorial.scss</code>.
    </p>
    <div class="row g-3 mb-4">
      ${EDITORIAL_CATEGORIES.filter((c) => c.id !== 'ed-overview').map((c) => `
        <div class="col-sm-6 col-lg-4">
          <a href="#${c.id}" class="card card-outline h-100" data-route="${c.id}">
            <div class="card-body"><div class="ps-eyebrow">${c.label}</div></div>
          </a>
        </div>`).join('')}
    </div>
    ${stage(`
      <div class="ps-topbar" style="position:static">
        <div class="ps-topbar__inner">
          <button type="button" class="btn btn-secondary btn-circle" aria-label="Open menu"><span class="ps-burger" aria-hidden="true"><i></i><i></i><i></i></span></button>
          ${logoBadge()}
          <div class="ps-topbar__right"><a class="ps-topbar__link is-active" href="#ed-overview">Sound worlds</a></div>
        </div>
      </div>
      <div class="text-center pt-5 pb-4"><h1 class="ps-title">Sound worlds | Species | Instrument</h1></div>
      <div class="row g-4 px-4 pb-4">
        <div class="col-3">${tile('Seed', '72 BPM · Sprout', 'dots', 3, true)}</div>
        <div class="col-3">${tile('Fern', '88 BPM · Leaf', 'lines', 7, true)}</div>
        <div class="col-3">${tile('Coral', '104 BPM · Bloom', 'rings', 11, true)}</div>
        <div class="col-3">${tile('Crystal', '120 BPM · Mutation', 'grid', 5, true)}</div>
      </div>
      ${band(['Warm earth music', 'Four species', 'Eight worlds', 'Grown in real time'])}
    `, false)}`;
}

export function renderEdType(): string {
  const tones = [
    ['--ds-color-mint', 'Bands, menu, footer'],
    ['--ds-color-mint-strong', 'Selected pills, active fills'],
    ['--ds-color-sage', 'Page titles, prices, logo badge'],
    ['--ds-color-olive', 'Midpoint; rarely used directly'],
    ['--ds-color-khaki', 'Eyebrows, accordion labels, primary CTA'],
    ['--ds-color-khaki-hover', 'CTA hover / pressed'],
  ];
  return `
    ${sectionHeader('Type & tones', 'Uppercase tracked labels, sage titles, khaki eyebrows, and the mint / khaki tone tokens.')}
    ${docBlock(ED_DOC)}
    ${demoCard(
      'Type',
      `<h1 class="ps-title mb-4" data-ds-tokens="--ds-color-sage,--ds-letter-spacing-caps">Sound worlds | Species | Instrument</h1>
       <h2 class="ps-eyebrow mb-3" data-ds-tokens="--ds-color-khaki">Featured worlds</h2>
       <p class="ps-intro mb-3">Browse every sound world in the instrument — eight worlds across four species, from a single waiting tone to a swarm of tiny voices.</p>
       <div class="mb-3"><span class="ps-eyebrow ps-eyebrow--inline">Species:</span> SPROUT</div>
       <div><span class="ps-price">72 BPM</span></div>`,
      ['--ds-color-sage', '--ds-color-khaki', '--ds-letter-spacing-caps'],
    )}
    ${demoCard(
      'Tone tokens',
      `<div class="row g-3">${tones.map(([v, use]) => `
        <div class="col-sm-6 col-lg-4">
          <div class="d-flex gap-3 align-items-center" data-ds-tokens="${v}">
            <div style="width:56px;height:56px;border-radius:50%;background:var(${v});border:1px solid var(--ds-color-border-subtle);flex:none"></div>
            <div><code class="small d-block">${v}</code><span class="small text-secondary">${use}</span><code class="small d-block text-muted">${getComputedVar(v)}</code></div>
          </div>
        </div>`).join('')}</div>
       <p class="small text-muted mt-3 mb-0">Derived from primary, secondary, surface and text tokens per theme (tokens/theme.*.tokens.json → <code>color.tint.*</code>, <code>color.tone.*</code>). Utilities: <code>.bg-mint</code>, <code>.bg-khaki</code>, <code>.text-sage</code>, <code>.text-khaki</code>, <code>.text-caps</code>.</p>`,
      tones.map(([v]) => v),
    )}`;
}

export function renderEdTopbar(): string {
  return `
    ${sectionHeader('Top bar & menu', 'Sticky bar with hamburger, centred logo badge and quiet links; the menu is a mint offcanvas.')}
    ${docBlock(ED_DOC)}
    ${demoCard(
      'Top bar',
      stage(`
        <div class="ps-topbar" style="position:static">
          <div class="ps-topbar__inner">
            <button type="button" class="btn btn-secondary btn-circle" aria-label="Open menu" data-bs-toggle="offcanvas" data-bs-target="#edMenu"><span class="ps-burger" aria-hidden="true"><i></i><i></i><i></i></span></button>
            ${logoBadge()}
            <div class="ps-topbar__right">
              <a class="ps-topbar__link is-active" href="#ed-topbar">Sound worlds</a>
              <select class="form-select form-select-sm ps-topbar__theme" aria-label="Theme"><option>Light</option><option>Dark</option></select>
            </div>
          </div>
        </div>`, false) +
      `<p class="small text-muted mt-3 mb-0">Click the hamburger to open the menu. <code>.ps-topbar</code> is <code>position: sticky</code> in use.</p>
       <div class="offcanvas offcanvas-start ps-menu" tabindex="-1" id="edMenu" aria-labelledby="edMenuLabel">
         <div class="offcanvas-header"><span id="edMenuLabel" class="visually-hidden">Menu</span>
           <button type="button" class="btn btn-secondary btn-circle" data-bs-dismiss="offcanvas" aria-label="Close menu"><span aria-hidden="true">×</span></button></div>
         <div class="offcanvas-body">
           <div class="ps-menu__group"><a class="ps-menu__link" href="#ed-overview">Home</a><a class="ps-menu__link" href="#ed-tiles">All sound worlds</a></div>
           <div class="ps-menu__group"><div class="ps-menu__heading">Sprout</div><a class="ps-menu__link" href="#ed-product">Seed</a><a class="ps-menu__link" href="#ed-product">Bloom</a></div>
           <div class="ps-menu__group"><div class="ps-menu__heading">Leaf</div><a class="ps-menu__link" href="#ed-product">Fern</a><a class="ps-menu__link" href="#ed-product">Vine</a></div>
           <hr class="ps-hairline my-4" />
           <div class="ps-menu__group ps-menu__group--small"><a class="ps-menu__link" href="#">Instrument</a><a class="ps-menu__link" href="#">About</a></div>
         </div>
       </div>`,
      ['--ds-color-surface-app', '--ds-color-border-subtle', '--ds-color-mint'],
    )}
    ${demoCard(
      'Logo badge',
      `<div class="d-flex flex-wrap gap-4 align-items-center">${logoBadge()}${logoBadge('lg')}${logoBadge('xl')}</div>
       <p class="small text-muted mt-3 mb-0"><code>.ps-logo-badge</code>, <code>--lg</code>, <code>--xl</code> (the hero size, frosted).</p>`,
      ['--ds-color-sage'],
    )}
    ${demoCard(
      'Circle buttons',
      `<div class="d-flex flex-wrap gap-3 align-items-center">
        <button type="button" class="btn btn-secondary btn-circle btn-sm" aria-label="Small">‹</button>
        <button type="button" class="btn btn-secondary btn-circle" aria-label="Menu"><span class="ps-burger" aria-hidden="true"><i></i><i></i><i></i></span></button>
        <button type="button" class="btn btn-secondary btn-circle" aria-label="Close">×</button>
        <button type="button" class="btn btn-primary btn-circle" aria-label="Play">▶</button>
        <button type="button" class="btn btn-secondary btn-circle btn-lg" aria-label="Large">›</button>
      </div>
      <p class="small text-muted mt-3 mb-0"><code>.btn-circle</code> on any button variant; <code>.btn-sm</code> / <code>.btn-lg</code> change the diameter.</p>`,
      ['--ds-color-border-default'],
    )}`;
}

export function renderEdTiles(): string {
  return `
    ${sectionHeader('Tiles, bands & hero', 'Products float on the page. Bands are mint marquees. The hero is a full-bleed pattern field with the badge on top.')}
    ${docBlock(ED_DOC)}
    ${demoCard(
      'Tile grid',
      `<div class="row g-4">
        <div class="col-6 col-lg-3">${tile('Seed', '72 BPM · Sprout', 'dots', 3)}</div>
        <div class="col-6 col-lg-3">${tile('Fern', '88 BPM · Leaf', 'lines', 7)}</div>
        <div class="col-6 col-lg-3">${tile('Coral', '104 BPM · Bloom', 'rings', 11)}</div>
        <div class="col-6 col-lg-3">${tile('Crystal', '120 BPM · Mutation', 'grid', 5)}</div>
      </div>
      <p class="small text-muted mt-3 mb-0"><code>.ps-tile</code> → <code>__img</code> (1:1; <code>--tall</code> 4:5, <code>--wide</code> 4:3), <code>__name</code>, <code>__meta</code>. Hover lifts the image 4px.</p>`,
      ['--ds-color-surface-raised', '--ds-color-sage'],
    )}
    ${demoCard(
      'Round tiles',
      `<div class="row g-4">
        <div class="col-6 col-lg-3">${tile('Sprout', '4 worlds', 'dots', 21, true)}</div>
        <div class="col-6 col-lg-3">${tile('Leaf', '2 worlds', 'lines', 22, true)}</div>
        <div class="col-6 col-lg-3">${tile('Bloom', '1 world', 'rings', 23, true)}</div>
        <div class="col-6 col-lg-3">${tile('Mutation', '1 world', 'grid', 24, true)}</div>
      </div>
      <p class="small text-muted mt-3 mb-0"><code>.ps-tile--round</code> — category entry points.</p>`,
    )}
    ${demoCard(
      'Bands',
      stage(`${band(['Warm earth music', 'Four species', 'Eight worlds', 'Grown in real time'])}<div class="py-2"></div>${band(['Open source', 'Web audio', 'MIDI ready', 'Runs in the browser'], true)}`, false) +
      `<p class="small text-muted mt-3 mb-0"><code>.ps-band</code> scrolls (40s loop); <code>.ps-band--static</code> holds still. Respects reduced motion.</p>`,
      ['--ds-color-mint', '--ds-color-khaki'],
    )}
    ${demoCard(
      'Hero',
      stage(`<div class="ps-hero" style="height:320px">${patternSvg('rings', 2, { className: 'ps-hero__svg' })}<div class="ps-hero__badge">${logoBadge('xl')}</div></div>`, false),
      ['--ds-color-surface-raised'],
    )}
    ${demoCard(
      'Split feature',
      stage(`<div class="ps-split">
        <div class="ps-split__text">
          <h2 class="ps-split__title">Play it, or let it grow</h2>
          <p>Every world is a small ecosystem: a synth voice, a generative player, and a handful of live controls.</p>
          <a class="btn btn-primary btn-lg mt-3" href="#ed-tiles">Browse the worlds</a>
        </div>
        <div class="ps-split__media"><div class="ps-tile__img ps-tile__img--tall">${patternSvg('dots', 9, { className: 'ps-tile__svg' })}</div></div>
      </div>`, false),
      ['--ds-color-khaki', '--ds-color-on-khaki'],
    )}`;
}

export function renderEdProduct(): string {
  const acc = [['World details', 'A single waiting tone that thickens as density rises.'], ['Ecology', 'Density and tempo are live controls.'], ['MIDI & input', 'Any class-compliant keyboard over Web MIDI.']];
  return `
    ${sectionHeader('Product page', 'Image with circle arrows and dots, TP-7 transport, sage price, ring status, swatch, khaki CTA, flush accordion.')}
    ${docBlock(ED_DOC)}
    ${demoCard(
      'Detail layout',
      `<div class="row g-5 align-items-start">
        <div class="col-lg-7">
          <div class="ps-product">
            <a class="btn btn-secondary btn-circle ps-product__arrow ps-product__arrow--prev" href="#ed-product" aria-label="Previous">‹</a>
            <div class="ps-product__img">${patternSvg('dots', 3)}</div>
            <a class="btn btn-secondary btn-circle ps-product__arrow ps-product__arrow--next" href="#ed-product" aria-label="Next">›</a>
          </div>
          <div class="ps-dots" aria-hidden="true"><span class="ps-dots__dot is-active"></span><span class="ps-dots__dot"></span><span class="ps-dots__dot"></span><span class="ps-dots__dot"></span></div>
          <div class="ps-transport mt-4" role="group" aria-label="Transport" data-ds-tokens="--ds-color-surface-stage,--ds-color-text-inverse">
            <button type="button" class="ps-transport-btn" aria-label="Record"><span class="ps-transport-btn__rec"></span></button>
            <button type="button" class="ps-transport-btn" aria-label="Play"><span class="ps-transport-btn__play"></span></button>
            <button type="button" class="ps-transport-btn" aria-label="Stop"><span class="ps-transport-btn__stop"></span></button>
            <div class="ps-transport__readout"><span>Seed</span><span>0.01.072</span></div>
          </div>
        </div>
        <div class="col-lg-5 ps-product-info">
          <h1 class="ps-product-info__title">Sprout sound world<br />Seed</h1>
          <div class="ps-product-info__price"><span class="ps-price">72 BPM</span><span class="ps-status"><span class="ps-status__dot"></span>In rotation</span></div>
          <div class="ps-product-info__variant"><span class="ps-eyebrow ps-eyebrow--inline">Species:</span> SPROUT
            <div class="ps-swatch mt-2" aria-hidden="true">${patternSvg('dots', 3, { square: true })}</div></div>
          <a class="btn btn-primary btn-lg ps-product-info__cta" href="#ed-product" role="button">▶ &nbsp;Play this world</a>
          <div class="accordion accordion-flush mt-4" id="edAcc">${acc.map(([t, b], i) => `
            <div class="accordion-item">
              <h2 class="accordion-header"><button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#edAcc${i}">${t}</button></h2>
              <div id="edAcc${i}" class="accordion-collapse collapse" data-bs-parent="#edAcc"><div class="accordion-body">${b}</div></div>
            </div>`).join('')}</div>
        </div>
      </div>`,
      ['--ds-color-khaki', '--ds-color-sage', '--ds-color-surface-stage'],
    )}
    ${demoCard(
      'Transport variants',
      `<div class="ps-transport mb-4" style="max-width:32rem">
        <button type="button" class="ps-transport-btn ps-transport-btn--record" aria-label="Record"><span class="ps-transport-btn__rec"></span></button>
        <button type="button" class="ps-transport-btn ps-transport-btn--active" aria-label="Play"><span class="ps-transport-btn__play"></span></button>
        <button type="button" class="ps-transport-btn" aria-label="Pause"><span class="ps-transport-btn__pause"></span></button>
        <button type="button" class="ps-transport-btn" aria-label="Stop"><span class="ps-transport-btn__stop"></span></button>
      </div>
      <div class="ps-transport ps-transport--bar" style="max-width:32rem">
        <button type="button" class="ps-transport-btn" aria-label="Record"><span class="ps-transport-btn__rec"></span></button>
        <button type="button" class="ps-transport-btn ps-transport-btn--active" aria-label="Play"><span class="ps-transport-btn__play"></span></button>
        <button type="button" class="ps-transport-btn" aria-label="Stop"><span class="ps-transport-btn__stop"></span></button>
        <div class="ps-transport__displays"><div class="ps-tempo-display">120 BPM</div><div class="ps-time-display">00:14.2</div></div>
      </div>
      <p class="small text-muted mt-3 mb-0">Glyphs: <code>__rec</code>, <code>__play</code>, <code>__pause</code>, <code>__stop</code>. States: <code>--record</code> (rust glyph), <code>--active</code> (green glyph). <code>.ps-transport--bar</code> is the compact instrument row used by <code>plantasonic-design-system/instrument</code>.</p>`,
      ['--ds-color-surface-stage', '--ds-color-primary'],
    )}
    ${demoCard(
      'Status & swatch',
      `<div class="d-flex flex-wrap gap-4 align-items-center">
        <span class="ps-status"><span class="ps-status__dot"></span>In rotation</span>
        <span class="ps-status ps-status--live"><span class="ps-status__dot"></span>Playing</span>
        <div class="ps-swatch">${patternSvg('rings', 4, { square: true })}</div>
        <div class="ps-swatch">${patternSvg('lines', 6, { square: true })}</div>
      </div>`,
    )}`;
}

export function renderEdFooter(): string {
  return `
    ${sectionHeader('Footer', 'Mint field with an email bar, link columns and the logo badge.')}
    ${docBlock(ED_DOC)}
    ${demoCard(
      'Footer',
      stage(`<footer class="ps-footer mt-0"><div class="container-xl">
        <form class="ps-footer__signup" onsubmit="return false">
          <input type="email" class="ps-footer__signup-input" placeholder="Email address" aria-label="Email address" />
          <button type="submit" class="ps-footer__signup-go" aria-label="Subscribe">→</button>
        </form>
        <div class="row g-4 mt-2">
          <div class="col-6 col-md-3"><div class="ps-footer__heading">Worlds</div><a class="ps-footer__link" href="#">Sprout</a><a class="ps-footer__link" href="#">Leaf</a><a class="ps-footer__link" href="#">Bloom</a></div>
          <div class="col-6 col-md-3"><div class="ps-footer__heading">Instrument</div><a class="ps-footer__link" href="#">Sound engine</a><a class="ps-footer__link" href="#">Visual engine</a></div>
          <div class="col-6 col-md-3"><div class="ps-footer__heading">About</div><a class="ps-footer__link" href="#">Plantasia, 1976</a><a class="ps-footer__link" href="#">Design system</a></div>
          <div class="col-6 col-md-3 d-flex justify-content-md-end align-items-start">${logoBadge('lg')}</div>
        </div>
      </div></footer>`, false),
      ['--ds-color-mint', '--ds-color-khaki'],
    )}`;
}
