import '@ds/css/variables.css';
import './main.scss';
import { SPECIES, WORLDS } from './data';
import { band, logoBadge, mountPage, tile } from './layout';
import { heroField } from './patterns';

const featured = WORLDS.filter((w) => w.featured).concat(WORLDS.find((w) => w.id === 'crystal')!);
const speciesLead = SPECIES.map((s) => WORLDS.find((w) => w.species === s)!);

mountPage(
  'home',
  `
  <section class="ps-hero">
    ${heroField()}
    <div class="ps-hero__badge">${logoBadge('xl')}</div>
  </section>

  <section class="container-xl text-center pt-5 pb-4">
    <h1 class="ps-title">Sound worlds | Species | Instrument</h1>
  </section>

  <section class="container-xl pb-5">
    <div class="row g-4 g-lg-5">
      ${speciesLead.map((w, i) => `<div class="col-6 col-lg-3">${tile(w, `species-${i}`, { round: true })}</div>`).join('')}
    </div>
  </section>

  ${band(['Warm earth music', 'Four species', 'Eight worlds', 'Grown in real time'])}

  <section class="container-xl py-5">
    <h2 class="ps-eyebrow text-center mb-5">Featured worlds</h2>
    <div class="row g-4 g-lg-5">
      ${featured.map((w, i) => `<div class="col-6 col-lg-3">${tile(w, `featured-${i}`)}</div>`).join('')}
    </div>
  </section>

  <section class="ps-split">
    <div class="ps-split__text">
      <h2 class="ps-split__title">Play it, or let it grow</h2>
      <p>Every world is a small ecosystem: a synth voice, a generative player, and a handful of live controls.</p>
      <p>Send notes from a keyboard or MIDI, or start the generator and listen. Density, tempo, and mutation are controls you turn while it plays — not settings you save.</p>
      <p>The visual engine draws what it hears. Each world has its own pattern language, and the pattern moves with the sound.</p>
      <a class="btn btn-primary btn-lg mt-3" href="gallery.html">Browse the worlds</a>
    </div>
    <div class="ps-split__media">
      <div class="ps-tile__img ps-tile__img--tall">${heroField()}</div>
    </div>
  </section>

  ${band(['Open source', 'Web audio', 'MIDI ready', 'Runs in the browser'])}

  <section class="container-xl py-5">
    <h2 class="ps-eyebrow text-center mb-5">New in rotation</h2>
    <div class="row g-4 g-lg-5">
      ${WORLDS.slice(4).map((w, i) => `<div class="col-6 col-lg-3">${tile(w, `new-${i}`)}</div>`).join('')}
    </div>
  </section>`,
);
