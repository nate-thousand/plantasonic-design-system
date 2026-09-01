/**
 * @param {string} title
 * @param {string} [subtitle]
 */
export function sectionHeader(title, subtitle) {
  return `
    <header class="mb-4">
      <h2 class="h2 mb-1">${title}</h2>
      ${subtitle ? `<p class="text-secondary mb-0">${subtitle}</p>` : ''}
    </header>`;
}

/**
 * @param {string} title
 * @param {string} body
 * @param {string[]} [tokens]
 */
export function demoCard(title, body, tokens = []) {
  const tokenAttr = tokens.length ? ` data-ds-tokens="${tokens.join(',')}"` : '';
  return `
    <div class="card ds-demo-card mb-4"${tokenAttr}>
      <div class="card-header py-2 d-flex flex-wrap align-items-center gap-2">
        <span class="small fw-semibold me-auto">${title}</span>
        ${tokens.length ? `<code class="small text-muted">${tokens.join(', ')}</code>` : ''}
        <button type="button" class="btn btn-outline-secondary btn-sm ds-demo-copy" data-demo-copy>Copy</button>
      </div>
      <div class="card-body">
        <div class="ds-demo-sample" data-demo-sample>${body}</div>
      </div>
    </div>`;
}

/**
 * Serialize sample HTML for clipboard — strips demo-only chrome classes.
 * @param {HTMLElement} sampleEl
 */
export function sampleMarkupForCopy(sampleEl) {
  const clone = /** @type {HTMLElement} */ (sampleEl.cloneNode(true));
  clone.querySelectorAll('.ds-demo-floating-static').forEach((node) => {
    node.classList.remove('ds-demo-floating-static');
    if (!node.className.trim()) node.removeAttribute('class');
  });
  return clone.innerHTML.trim();
}

/**
 * @param {ParentNode} root
 */
export function bindCopyButtons(root) {
  root.querySelectorAll('[data-demo-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const card = button.closest('.ds-demo-card');
      const sample = card?.querySelector('[data-demo-sample]');
      if (!sample) return;

      const markup = sampleMarkupForCopy(/** @type {HTMLElement} */ (sample));
      const label = button;

      try {
        await navigator.clipboard.writeText(markup);
        label.textContent = 'Copied';
        window.setTimeout(() => {
          label.textContent = 'Copy';
        }, 1500);
      } catch {
        label.textContent = 'Failed';
        window.setTimeout(() => {
          label.textContent = 'Copy';
        }, 1500);
      }
    });
  });
}

/**
 * @param {string} cssVar
 * @param {string} [label]
 */
export function colorSwatch(cssVar, label) {
  const name = label ?? cssVar.replace(/^--ds-color-/, '').replace(/^--/, '');
  return `
    <div class="col-sm-6 col-lg-4 col-xl-3">
      <div class="card h-100" style="--swatch-color: var(${cssVar})">
        <div class="ds-swatch__color"></div>
        <div class="card-body p-2">
          <div class="small fw-semibold">${name}</div>
          <code class="small d-block text-muted">${cssVar}</code>
        </div>
      </div>
    </div>`;
}

/**
 * @param {string} cssVar
 */
export function cssVarValue(cssVar) {
  return getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim() || '—';
}
