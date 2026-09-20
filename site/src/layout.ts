import 'bootstrap';
import { SPECIES, WORLDS, type World } from './data';
import { patternTile } from './patterns';

type Page = 'home' | 'gallery' | 'detail';

const THEME_KEY = 'plantasonic-site-theme';

export function initTheme(): void {
  const stored = localStorage.getItem(THEME_KEY);
  document.documentElement.setAttribute('data-theme', stored === 'dark' ? 'dark' : 'light');
}

export function logoBadge(size?: 'lg' | 'xl'): string {
  return `
    <a class="ps-logo-badge${size ? ` ps-logo-badge--${size}` : ''}" href="index.html" aria-label="Plantasonic home">
      <span>Planta</span><span class="ps-logo-badge__amp">&amp;</span><span>Sonic</span>
    </a>`;
}

export function circleBtn(label: string, inner: string, attrs = ''): string {
  return `<button type="button" class="btn btn-secondary btn-circle" aria-label="${label}" ${attrs}>${inner}</button>`;
}

function offcanvasMenu(): string {
  const bySpecies = SPECIES.map(
    (s) => `
      <div class="ps-menu__group">
        <div class="ps-menu__heading">${s}</div>
        ${WORLDS.filter((w) => w.species === s)
          .map((w) => `<a class="ps-menu__link" href="detail.html?id=${w.id}">${w.name}</a>`)
          .join('')}
      </div>`,
  ).join('');

  return `
    <div class="offcanvas offcanvas-start ps-menu" tabindex="-1" id="site-menu" aria-labelledby="site-menu-label">
      <div class="offcanvas-header">
        <span id="site-menu-label" class="visually-hidden">Menu</span>
        ${circleBtn('Close menu', '<span aria-hidden="true">×</span>', 'data-bs-dismiss="offcanvas"')}
      </div>
      <div class="offcanvas-body">
        <div class="ps-menu__group">
          <a class="ps-menu__link" href="index.html">Home</a>
          <a class="ps-menu__link" href="gallery.html">All sound worlds</a>
        </div>
        ${bySpecies}
        <hr class="ps-hairline my-4" />
        <div class="ps-menu__group ps-menu__group--small">
          <a class="ps-menu__link" href="#">Instrument</a>
          <a class="ps-menu__link" href="#">MIDI &amp; input</a>
          <a class="ps-menu__link" href="#">About</a>
        </div>
      </div>
    </div>`;
}

export function renderNav(active: Page): string {
  const theme = document.documentElement.getAttribute('data-theme') ?? 'light';
  return `
    <header class="ps-topbar">
      <div class="ps-topbar__inner">
        ${circleBtn('Open menu', '<span class="ps-burger" aria-hidden="true"><i></i><i></i><i></i></span>', 'data-bs-toggle="offcanvas" data-bs-target="#site-menu"')}
        ${logoBadge()}
        <div class="ps-topbar__right">
          <a class="ps-topbar__link${active === 'gallery' ? ' is-active' : ''}" href="gallery.html">Sound worlds</a>
          <select class="form-select form-select-sm ps-topbar__theme" id="theme-select" aria-label="Theme">
            <option value="light"${theme === 'light' ? ' selected' : ''}>Light</option>
            <option value="dark"${theme === 'dark' ? ' selected' : ''}>Dark</option>
          </select>
        </div>
      </div>
    </header>
    ${offcanvasMenu()}`;
}

export function band(items: string[]): string {
  const run = items.map((t, i) => `<span class="ps-band__item${i % 2 ? ' ps-band__item--strong' : ''}">${t}</span>`).join('<span class="ps-band__sep">|</span>');
  return `
    <div class="ps-band" aria-hidden="true">
      <div class="ps-band__track">${run}<span class="ps-band__sep">|</span>${run}<span class="ps-band__sep">|</span></div>
    </div>`;
}

export function renderFooter(): string {
  return `
    <footer class="ps-footer">
      <div class="container-xl">
        <form class="ps-footer__signup" onsubmit="return false">
          <input type="email" class="ps-footer__signup-input" placeholder="Email address" aria-label="Email address" />
          <button type="submit" class="ps-footer__signup-go" aria-label="Subscribe">→</button>
        </form>
        <div class="row g-4 mt-2">
          <div class="col-6 col-md-3">
            <div class="ps-footer__heading">Worlds</div>
            ${SPECIES.map((s) => `<a class="ps-footer__link" href="gallery.html">${s}</a>`).join('')}
          </div>
          <div class="col-6 col-md-3">
            <div class="ps-footer__heading">Instrument</div>
            <a class="ps-footer__link" href="#">Sound engine</a>
            <a class="ps-footer__link" href="#">Visual engine</a>
            <a class="ps-footer__link" href="#">MIDI &amp; input</a>
          </div>
          <div class="col-6 col-md-3">
            <div class="ps-footer__heading">About</div>
            <a class="ps-footer__link" href="#">Plantasia, 1976</a>
            <a class="ps-footer__link" href="#">Design system</a>
            <a class="ps-footer__link" href="#">Contact</a>
          </div>
          <div class="col-6 col-md-3 d-flex justify-content-md-end align-items-start">
            ${logoBadge('lg')}
          </div>
        </div>
      </div>
    </footer>`;
}

export function bindTheme(root: ParentNode): void {
  const select = root.querySelector<HTMLSelectElement>('#theme-select');
  if (!select) return;
  select.addEventListener('change', () => {
    document.documentElement.setAttribute('data-theme', select.value);
    localStorage.setItem(THEME_KEY, select.value);
  });
}

export function tile(world: World, key: string, opts: { round?: boolean } = {}): string {
  return `
    <a class="ps-tile${opts.round ? ' ps-tile--round' : ''}" href="detail.html?id=${world.id}">
      <div class="ps-tile__img">${patternTile(world, key, { square: !!opts.round })}</div>
      <div class="ps-tile__name">${world.name}</div>
      <div class="ps-tile__meta">${world.tempo} BPM · ${world.species}</div>
    </a>`;
}

export function mountPage(active: Page, body: string): HTMLElement {
  initTheme();
  const root = document.querySelector<HTMLElement>('#app')!;
  root.classList.add('ps-page');
  root.innerHTML = `${renderNav(active)}<main>${body}</main>${renderFooter()}`;
  bindTheme(root);
  return root;
}
