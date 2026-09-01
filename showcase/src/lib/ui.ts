export type DocMeta = {
  purpose: string;
  usage: string;
  bestPractices?: string[];
  dos: string[];
  donts: string[];
  implementationNotes?: string[];
};

export function docBlock(meta: DocMeta): string {
  const best = meta.bestPractices?.length
    ? `<div class="col-md-6">
          <h3 class="h6 text-uppercase ds-overline mb-2">Best Practices</h3>
          <ul class="small text-secondary mb-0">${meta.bestPractices.map((d) => `<li>${d}</li>`).join('')}</ul>
        </div>`
    : '';
  const notes = meta.implementationNotes?.length
    ? `<div class="col-12">
          <h3 class="h6 text-uppercase ds-overline mb-2">Implementation Notes</h3>
          <ul class="small text-secondary mb-0">${meta.implementationNotes.map((d) => `<li>${d}</li>`).join('')}</ul>
        </div>`
    : '';

  return `
    <div class="ds-doc-block mb-4">
      <div class="row g-3">
        <div class="col-md-6">
          <h3 class="h6 text-uppercase ds-overline mb-2">Purpose</h3>
          <p class="small text-secondary mb-0">${meta.purpose}</p>
        </div>
        <div class="col-md-6">
          <h3 class="h6 text-uppercase ds-overline mb-2">Usage</h3>
          <p class="small text-secondary mb-0">${meta.usage}</p>
        </div>
        ${best}
        <div class="col-md-6">
          <h3 class="h6 text-uppercase ds-overline mb-2">Do</h3>
          <ul class="small text-secondary mb-0 ds-do-list">${meta.dos.map((d) => `<li>${d}</li>`).join('')}</ul>
        </div>
        <div class="col-md-6">
          <h3 class="h6 text-uppercase ds-overline mb-2">Don't</h3>
          <ul class="small text-secondary mb-0 ds-dont-list">${meta.donts.map((d) => `<li>${d}</li>`).join('')}</ul>
        </div>
        ${notes}
      </div>
    </div>`;
}

/**
 * Spec-page hero header. `overline` is the mono group label rendered above
 * the title (e.g. "Components · Inputs").
 */
export function sectionHeader(title: string, subtitle?: string, overline?: string): string {
  return `
    <header class="ds-section-header ds-section-hero mb-4">
      ${overline ? `<div class="ds-type-overline ds-section-hero__overline">${overline}</div>` : ''}
      <h1 class="ds-section-hero__title mb-1">${title}</h1>
      ${subtitle ? `<p class="ds-section-hero__subtitle text-secondary mb-0">${subtitle}</p>` : ''}
    </header>`;
}

export function demoCard(title: string, body: string, tokens: string[] = []): string {
  const tokenAttr = tokens.length ? ` data-ds-tokens="${tokens.join(',')}"` : '';
  return `
    <div class="card ds-demo-card mb-4"${tokenAttr}>
      <div class="card-header py-2">
        <span class="small fw-semibold">${title}</span>
        ${tokens.length ? `<code class="small ms-2 text-muted">${tokens.join(', ')}</code>` : ''}
      </div>
      <div class="card-body">${body}</div>
    </div>`;
}

/** Interactive state reference row for Bootstrap components */
export function stateDemoRow(label: string, inner: string, tokens: string[] = []): string {
  return demoCard(
    `${label} — states`,
    `<p class="small text-muted mb-3">Tab for focus · hover with pointer · active on press · disabled non-interactive</p>
     <div class="ds-state-row">${inner}</div>`,
    tokens,
  );
}

export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Copy-paste code specimen. Markup is HTML-escaped and rendered in a
 * <pre><code> block with a copy-to-clipboard button (bound in app.ts).
 */
export function codeBlock(markup: string, label = 'Markup'): string {
  const trimmed = markup.trim();
  return `
    <div class="ds-code-block" data-ds-code>
      <div class="ds-code-block__bar">
        <span class="ds-type-overline">${label}</span>
        <button type="button" class="ds-code-block__copy" data-ds-copy aria-label="Copy code to clipboard">Copy</button>
      </div>
      <pre class="ds-code-block__pre mb-0"><code>${escapeHtml(trimmed)}</code></pre>
    </div>`;
}

export type KeyboardRow = { keys: string; action: string };

/** Keyboard interaction table used on component spec pages. */
export function keyboardTable(rows: KeyboardRow[], caption = 'Keyboard interaction'): string {
  return `
    <div class="table-responsive mb-4">
      <table class="table table-sm ds-keyboard-table">
        <caption class="ds-type-overline text-start">${caption}</caption>
        <thead><tr><th style="width:14rem">Keys</th><th>Action</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td>${r.keys.split(' / ').map((k) => `<kbd>${k.trim()}</kbd>`).join(' / ')}</td><td class="small">${r.action}</td></tr>`).join('')}</tbody>
      </table>
    </div>`;
}

/** Tokens-consumed table for component spec pages. */
export function tokensTable(rows: Array<{ token: string; role: string }>): string {
  return `
    <div class="table-responsive mb-4">
      <table class="table table-sm ds-tokens-table">
        <caption class="ds-type-overline text-start">Tokens consumed</caption>
        <thead><tr><th style="width:18rem">Token</th><th>Role</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td><code>${r.token}</code></td><td class="small">${r.role}</td></tr>`).join('')}</tbody>
      </table>
    </div>`;
}

/** Rendered do/don't specimen pair for content and component guidelines. */
export function doDontSpecimen(doHtml: string, doNote: string, dontHtml: string, dontNote: string): string {
  return `
    <div class="row g-3 mb-4">
      <div class="col-md-6">
        <div class="ds-specimen ds-specimen--do">
          <div class="ds-specimen__tag">Do</div>
          <div class="ds-specimen__body">${doHtml}</div>
          <p class="small text-secondary mb-0 mt-2">${doNote}</p>
        </div>
      </div>
      <div class="col-md-6">
        <div class="ds-specimen ds-specimen--dont">
          <div class="ds-specimen__tag">Don't</div>
          <div class="ds-specimen__body">${dontHtml}</div>
          <p class="small text-secondary mb-0 mt-2">${dontNote}</p>
        </div>
      </div>
    </div>`;
}
