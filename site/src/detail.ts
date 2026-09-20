import '@ds/css/variables.css';
import './main.scss';
import { WORLDS, findWorld, related } from './data';
import { band, mountPage, tile } from './layout';
import { patternTile } from './patterns';

const world = findWorld(new URLSearchParams(location.search).get('id')) ?? findWorld('seed')!;
document.title = `${world.name} · Plantasonic`;

const index = WORLDS.findIndex((w) => w.id === world.id);
const prev = WORLDS[(index - 1 + WORLDS.length) % WORLDS.length];
const next = WORLDS[(index + 1) % WORLDS.length];

const ACCORDION: Array<[string, string]> = [
  ['World details', world.description],
  [
    'Ecology',
    `Density is ${world.density} by default and tempo sits at ${world.tempo} bpm. Both are live controls: turn them while the generator runs and the world reshapes itself without restarting.`,
  ],
  [
    'MIDI & input',
    'Any class-compliant MIDI keyboard works over Web MIDI. Velocity maps to expression, aftertouch to filter. A computer keyboard (A–K) plays the same notes for quick sketching.',
  ],
  ['FAQ', 'Worlds run entirely in the browser with the Web Audio API. Nothing is uploaded; nothing needs installing.'],
];

mountPage(
  'detail',
  `
  <section class="container-xl pt-4 pb-5">
    <div class="row g-5 align-items-start">
      <div class="col-lg-7">
        <div class="ps-product">
          <a class="btn btn-secondary btn-circle ps-product__arrow ps-product__arrow--prev" href="detail.html?id=${prev.id}" aria-label="Previous: ${prev.name}">‹</a>
          <div class="ps-product__img">${patternTile(world, 'main', { accent: true })}</div>
          <a class="btn btn-secondary btn-circle ps-product__arrow ps-product__arrow--next" href="detail.html?id=${next.id}" aria-label="Next: ${next.name}">›</a>
        </div>
        <div class="ps-dots" aria-hidden="true">
          ${WORLDS.map((w) => `<a class="ps-dots__dot${w.id === world.id ? ' is-active' : ''}" href="detail.html?id=${w.id}"></a>`).join('')}
        </div>
        <div class="ps-transport mt-4" role="group" aria-label="Transport">
          <button type="button" class="ps-transport-btn" aria-label="Record"><span class="ps-transport-btn__rec"></span></button>
          <button type="button" class="ps-transport-btn" aria-label="Play"><span class="ps-transport-btn__play"></span></button>
          <button type="button" class="ps-transport-btn" aria-label="Stop"><span class="ps-transport-btn__stop"></span></button>
          <div class="ps-transport__readout"><span>${world.name}</span><span>0.0${index + 1}.${String(world.tempo).padStart(3, '0')}</span></div>
        </div>
      </div>

      <div class="col-lg-5 ps-product-info">
        <h1 class="ps-product-info__title">${world.species} sound world<br />${world.name}</h1>
        <div class="ps-product-info__price">
          <span class="ps-price">${world.tempo} BPM</span>
          <span class="ps-status"><span class="ps-status__dot"></span>In rotation — see ecology below</span>
        </div>
        <div class="ps-product-info__variant">
          <span class="ps-eyebrow ps-eyebrow--inline">Species:</span> ${world.species.toUpperCase()}
          <div class="ps-swatch mt-2" aria-hidden="true">${patternTile(world, 'swatch', { accent: false, square: true })}</div>
        </div>
        <a class="btn btn-primary btn-lg ps-product-info__cta" href="#" role="button">▶ &nbsp;Play this world</a>

        <div class="accordion accordion-flush mt-4" id="acc">
          ${ACCORDION.map(
            ([title, body], i) => `
            <div class="accordion-item">
              <h2 class="accordion-header" id="h${i}">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#c${i}" aria-expanded="false" aria-controls="c${i}">${title}</button>
              </h2>
              <div id="c${i}" class="accordion-collapse collapse" aria-labelledby="h${i}" data-bs-parent="#acc">
                <div class="accordion-body">${body}</div>
              </div>
            </div>`,
          ).join('')}
        </div>
      </div>
    </div>
  </section>

  ${band(['Related worlds', world.species, `${world.mood.join(' · ')}`, 'Related worlds'])}

  <section class="container-xl py-5">
    <div class="row g-4 g-lg-5">
      ${related(world, 4).map((w, i) => `<div class="col-6 col-lg-3">${tile(w, `rel-${i}`)}</div>`).join('')}
    </div>
  </section>`,
);
