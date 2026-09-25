import { INSTRUMENT_CATEGORIES, PLANTASONIC_M3_COMPONENTS } from '../data/catalog';
import { PS_M3_DOC } from '../lib/plantasonic-ui';
import { demoCard, docBlock, sectionHeader } from '../lib/ui';

function keys(): string {
  const names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  return Array.from({ length: 17 }, (_, i) => {
    const n = names[(48 + i) % 12];
    const black = n.includes('#');
    return `<button type="button" class="ps-piano__key${black ? ' ps-piano__key--black' : ''}${i === 4 ? ' ps-piano__key--active' : ''}" aria-label="${n}${Math.floor((48 + i) / 12) - 1}">${black ? '' : n}</button>`;
  }).join('');
}

function fader(label: string, value: number): string {
  return `<div class="d-flex flex-column align-items-center gap-2" style="height:8rem">
    <div class="ps-slider ps-slider--vertical" style="--ps-slider-value:${value};flex:1;height:auto;width:var(--ps-touch-target)" role="slider" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}" tabindex="0"><div class="ps-slider__track"><div class="ps-slider__fill"></div><div class="ps-slider__thumb"></div></div></div>
    <span class="ps-eyebrow ps-eyebrow--inline" style="font-size:var(--ds-font-size-overline);letter-spacing:var(--ds-letter-spacing-label)">${label}</span>
  </div>`;
}

export function renderPsOverview(): string {
  return `
    ${sectionHeader('Instrument', 'The tactile layer: keys, faders, knobs, transport, meters, presets, panels and the stage.')}
    ${docBlock(PS_M3_DOC)}
    <p class="ds-type-body mb-4" style="max-width:62ch">
      <code>scss/plantasonic-components.scss</code> holds ${PLANTASONIC_M3_COMPONENTS.length} components. They are pure CSS: values live in custom
      properties, behaviour lives in the app. <strong>Plantasonic 2.0</strong> is the first instrument built from them; the composed example below is its
      phone layout, unchanged.
    </p>
    <div class="row g-3 mb-5">
      ${INSTRUMENT_CATEGORIES.filter((c) => c.id !== 'ps-overview').map((c) => `
        <div class="col-sm-6 col-lg-4">
          <a href="#${c.id}" class="card card-outline h-100" data-route="${c.id}">
            <div class="card-body"><div class="ps-eyebrow">${c.label}</div></div>
          </a>
        </div>`).join('')}
    </div>
    ${demoCard(
      'A played instrument, composed',
      `<div class="card card-outline overflow-hidden mx-auto" style="max-width:24rem">
        <div class="ps-listbar px-3 pt-3 pb-2">
          <div class="ps-listbar__filters" role="group" aria-label="Species">
            <button type="button" class="btn btn-ghost btn-sm active">Seed</button>
            <button type="button" class="btn btn-ghost btn-sm">Flowers</button>
            <button type="button" class="btn btn-ghost btn-sm">Mold</button>
            <button type="button" class="btn btn-ghost btn-sm">Bacteria</button>
          </div>
          <div class="ps-transport ps-transport--bar" role="group" aria-label="Transport">
            <button type="button" class="ps-transport-btn" aria-label="Save patch"><span class="ps-transport-btn__rec"></span></button>
            <button type="button" class="ps-transport-btn" aria-label="Let it grow"><span class="ps-transport-btn__play"></span></button>
            <button type="button" class="ps-transport-btn ps-transport-btn--active" aria-label="Played only"><span class="ps-transport-btn__stop"></span></button>
            <div class="ps-transport__readout" style="display:flex;min-width:6rem;padding:0 .75rem"><span>seed</span><span>played</span></div>
          </div>
        </div>
        <div class="d-grid px-3 pb-2" style="grid-template-columns:repeat(5,1fr);gap:.5rem">
          ${fader('growth', 50)}${fader('bloom', 48)}${fader('roots', 50)}${fader('mold', 45)}${fader('bacteria', 50)}
        </div>
        <div class="d-grid px-2 pb-2" style="grid-template-columns:3.5rem 1fr;gap:.5rem;height:9rem">
          <div class="d-flex flex-column align-items-center gap-2">
            <div class="ps-slider ps-slider--vertical" style="--ps-slider-value:0;flex:1;height:auto;width:var(--ps-touch-target)" role="slider" aria-label="Wheel" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0"><div class="ps-slider__track"><div class="ps-slider__fill"></div><div class="ps-slider__thumb"></div></div></div>
            <span class="ps-eyebrow ps-eyebrow--inline" style="font-size:var(--ds-font-size-overline)">wheel</span>
          </div>
          <div class="ps-piano" role="group" aria-label="Keys" style="height:100%">${keys()}</div>
        </div>
      </div>
      <p class="small text-muted mt-3 mb-0">Species filters are <code>.btn-ghost</code>; the transport is <code>.ps-transport--bar</code> with a readout; faders are <code>.ps-slider--vertical</code>; keys are <code>.ps-piano</code> with hardware-black sharps. Everything the app adds is a grid.</p>`,
      ['--ps-touch-target', '--ps-slider-thumb', '--ds-color-surface-stage'],
    )}`;
}
