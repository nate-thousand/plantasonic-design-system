import { bindApplicationShell, SHOWCASE_SHELL } from '@ds/shell';
import { DS_VERSION, GIT_COMMIT, NAV, NAV_GROUPS } from './data/catalog';
import { search } from './lib/search';
import { getTheme, initTheme, setTheme } from './lib/theme';
import { renderSection } from './sections';

function menuGroups(): string {
  return NAV_GROUPS.map((group) => {
    const items = NAV.filter((n) => n.group === group);
    if (!items.length) return '';
    return `<div class="ps-menu__group"><div class="ps-menu__heading">${group}</div>
      ${items.map((i) => `<a href="#${i.id}" class="ps-menu__link" data-route="${i.id}">${i.label}</a>`).join('')}</div>`;
  }).join('');
}

export function mountApp(root: HTMLElement): void {
  initTheme();

  root.innerHTML = `
    <header class="ps-topbar ps-topbar--compact">
      <div class="ps-topbar__inner">
        <div class="d-flex align-items-center gap-3">
          <button type="button" class="btn btn-secondary btn-circle btn-sm d-lg-none" aria-label="Open navigation" data-bs-toggle="offcanvas" data-bs-target="#ds-menu">
            <span class="ps-burger" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
          <a class="ps-topbar__brand" href="#overview">Plantasonic DS <small>v${DS_VERSION}</small></a>
        </div>
        <a class="ps-logo-badge" href="#overview" aria-label="Plantasonic overview"><span>Planta</span><span class="ps-logo-badge__amp">&amp;</span><span>Sonic</span></a>
        <div class="ps-topbar__right">
          <div class="position-relative d-none d-md-block">
            <input type="search" class="form-control form-control-sm" id="ds-search" placeholder="Search…" autocomplete="off" aria-label="Search the design system" style="width:220px" />
            <div id="ds-search-results" class="dropdown-menu dropdown-menu-end scroll-thin" style="width:320px;max-height:18rem;overflow-y:auto"></div>
          </div>
          <select class="form-select form-select-sm ps-topbar__theme" id="theme-select" aria-label="Theme">
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
      </div>
    </header>

    <div class="offcanvas offcanvas-start ps-menu" tabindex="-1" id="ds-menu" aria-labelledby="ds-menu-label">
      <div class="offcanvas-header">
        <span id="ds-menu-label" class="visually-hidden">Navigation</span>
        <button type="button" class="btn btn-secondary btn-circle" data-bs-dismiss="offcanvas" aria-label="Close navigation"><span aria-hidden="true">×</span></button>
      </div>
      <div class="offcanvas-body">${menuGroups()}</div>
    </div>

    <div class="ds-layout">
      <aside class="ps-sidenav ds-sidebar" aria-label="Showcase navigation">
        <nav class="ds-sidebar__scroll scroll-thin" id="ds-nav">${menuGroups()}</nav>
        <div class="ds-sidebar__footer">
          <a href="https://github.com/nate-thousand/plantasonic-design-system" class="ps-eyebrow ps-eyebrow--inline text-decoration-none font-monospace">${GIT_COMMIT}</a>
        </div>
      </aside>

      <main class="ds-content" id="content"></main>
    </div>`;

  const content = root.querySelector('#content') as HTMLElement;
  const navLinks = root.querySelectorAll<HTMLAnchorElement>('.ps-menu__link[data-route]');
  const themeSelect = root.querySelector('#theme-select') as HTMLSelectElement;
  const searchInput = root.querySelector('#ds-search') as HTMLInputElement;
  const searchResults = root.querySelector('#ds-search-results') as HTMLElement;
  const menu = root.querySelector('#ds-menu') as HTMLElement;

  themeSelect.value = getTheme();

  const routeIds = NAV.map((n) => n.id);

  function syncThemeLabels(): void {
    const theme = getTheme();
    root.querySelectorAll<HTMLElement>('#theme-preview-label, #dev-page-theme').forEach((el) => {
      el.textContent = theme;
    });
  }

  async function closeMenu(): Promise<void> {
    if (!menu.classList.contains('show')) return;
    const { Offcanvas } = await import('bootstrap');
    Offcanvas.getInstance(menu)?.hide();
  }

  function navigate(id: string): void {
    const route = routeIds.includes(id) ? id : 'overview';
    location.hash = route;
    content.innerHTML = renderSection(route);
    syncThemeLabels();
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.route === route);
    });
    initBootstrapWidgets(content);
    bindMotionDemos(content);
    bindShellDemos(content);
    void closeMenu();
    window.scrollTo({ top: 0 });
  }

  function bindShellDemos(container: HTMLElement): void {
    if (!container.querySelector('[data-ps-app-shell-demo], [data-ps-demo-shell]')) return;
    bindApplicationShell(SHOWCASE_SHELL, { manageTheme: false, globalKeyboard: false });
  }

  window.addEventListener('hashchange', () => navigate(location.hash.replace('#', '') || 'overview'));
  navigate(location.hash.replace('#', '') || 'overview');

  themeSelect.addEventListener('change', () => {
    setTheme(themeSelect.value as 'dark' | 'light');
    syncThemeLabels();
  });

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    const results = search(searchInput.value);
    navLinks.forEach((link) => {
      const match = !q || link.textContent!.toLowerCase().includes(q) || link.dataset.route!.includes(q);
      link.classList.toggle('is-dim', !!q && !match);
      link.classList.toggle('is-match', !!q && match);
    });
    searchResults.innerHTML = results.length
      ? results
          .map(
            (r) =>
              `<a href="${r.href}" class="dropdown-item small" data-route="${r.href.replace('#', '')}"><span class="badge bg-secondary me-2">${r.type}</span>${r.label}</a>`,
          )
          .join('')
      : '';
    searchResults.classList.toggle('show', results.length > 0);
    searchResults.querySelectorAll('[data-route]').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        navigate((a as HTMLElement).dataset.route!);
        searchResults.innerHTML = '';
        searchResults.classList.remove('show');
        searchInput.value = '';
      });
    });
  });

  searchInput.addEventListener('blur', () => {
    setTimeout(() => searchResults.classList.remove('show'), 150);
  });
}

async function initBootstrapWidgets(container: HTMLElement): Promise<void> {
  const { Tooltip, Popover } = await import('bootstrap');
  container.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => new Tooltip(el));
  container.querySelectorAll('[data-bs-toggle="popover"]').forEach((el) => new Popover(el));
}

/** Motion demos: a click re-runs the token-driven animation named in data-ds-animate. */
function bindMotionDemos(container: HTMLElement): void {
  container.querySelectorAll<HTMLElement>('[data-ds-animate]').forEach((btn) => {
    const targetSel = btn.dataset.dsAnimateTarget;
    const target = targetSel ? (container.querySelector<HTMLElement>(targetSel) ?? btn) : btn;
    const cls = `ds-animate--${btn.dataset.dsAnimate}`;
    btn.onclick = () => {
      target.classList.remove('ds-animate', cls);
      void target.offsetWidth;
      target.classList.add('ds-animate', cls);
    };
  });
}
