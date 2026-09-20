import '@ds/css/variables.css';
import './main.scss';
import { SPECIES, WORLDS, type Species } from './data';
import { mountPage, tile } from './layout';

const root = mountPage(
  'gallery',
  `
  <section class="container-xl text-center pt-5">
    <h1 class="ps-title">All</h1>
  </section>
  <section class="container-xl pt-5">
    <p class="ps-intro">Browse every sound world in the instrument — ${WORLDS.length} worlds across ${SPECIES.length} species, from a single waiting tone to a swarm of tiny voices. Open one to hear how it grows.</p>
  </section>
  <section class="container-xl pt-4 pb-3">
    <div class="ps-listbar">
      <div class="ps-listbar__filters" role="group" aria-label="Filter by species">
        <button type="button" class="btn btn-ghost btn-sm active" data-species="all">All</button>
        ${SPECIES.map((s) => `<button type="button" class="btn btn-ghost btn-sm" data-species="${s}">${s}</button>`).join('')}
      </div>
      <div class="ps-listbar__meta"><span id="count">${WORLDS.length} items</span><span>Sort ⌄</span></div>
    </div>
  </section>
  <section class="container-xl pb-5">
    <div class="row g-4 g-lg-5" id="grid"></div>
  </section>`,
);

const grid = root.querySelector<HTMLElement>('#grid')!;
const count = root.querySelector<HTMLElement>('#count')!;
const buttons = root.querySelectorAll<HTMLButtonElement>('[data-species]');

function render(filter: Species | 'all'): void {
  const list = filter === 'all' ? WORLDS : WORLDS.filter((w) => w.species === filter);
  grid.innerHTML = list.map((w, i) => `<div class="col-6 col-lg-4">${tile(w, `grid-${i}`)}</div>`).join('');
  count.textContent = `${list.length} item${list.length === 1 ? '' : 's'}`;
  buttons.forEach((b) => b.classList.toggle('active', b.dataset.species === filter));
}

buttons.forEach((b) => b.addEventListener('click', () => render(b.dataset.species as Species | 'all')));
render('all');
