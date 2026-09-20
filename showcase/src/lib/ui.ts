export type DocMeta = {
  purpose: string;
  usage: string;
  bestPractices?: string[];
  dos: string[];
  donts: string[];
  implementationNotes?: string[];
};

let docBlockId = 0;

/** Usage guidelines behind a single flush accordion item (the design-system accordion). */
export function docBlock(meta: DocMeta): string {
  const id = `ds-doc-${++docBlockId}`;
  const list = (title: string, items?: string[], cols = 'col-md-6'): string =>
    items?.length
      ? `<div class="${cols}">
          <div class="ps-eyebrow ps-eyebrow--inline mb-2">${title}</div>
          <ul class="small text-secondary mb-0 ps-3">${items.map((d) => `<li>${d}</li>`).join('')}</ul>
        </div>`
      : '';

  return `
    <div class="accordion accordion-flush mb-4">
      <div class="accordion-item">
        <h2 class="accordion-header" id="${id}-h">
          <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#${id}" aria-expanded="false" aria-controls="${id}">Usage guidelines</button>
        </h2>
        <div id="${id}" class="accordion-collapse collapse" aria-labelledby="${id}-h">
          <div class="accordion-body">
            <div class="row g-4">
              <div class="col-md-6">
                <div class="ps-eyebrow ps-eyebrow--inline mb-2">Purpose</div>
                <p class="small text-secondary mb-0">${meta.purpose}</p>
              </div>
              <div class="col-md-6">
                <div class="ps-eyebrow ps-eyebrow--inline mb-2">Usage</div>
                <p class="small text-secondary mb-0">${meta.usage}</p>
              </div>
              ${list('Best practices', meta.bestPractices)}
              ${list('Do', meta.dos)}
              ${list("Don't", meta.donts)}
              ${list('Implementation notes', meta.implementationNotes, 'col-12')}
            </div>
          </div>
        </div>
      </div>
    </div>`;
}

export function sectionHeader(title: string, subtitle?: string): string {
  return `
    <header class="mb-4">
      <h1 class="ps-title mb-3">${title}</h1>
      ${subtitle ? `<p class="ps-intro" style="max-width:62ch">${subtitle}</p>` : ''}
    </header>`;
}

/** A demo frame: an outline card with an uppercase caption header. */
export function demoCard(title: string, body: string, tokens: string[] = []): string {
  const tokenAttr = tokens.length ? ` data-ds-tokens="${tokens.join(',')}"` : '';
  return `
    <div class="card card-outline mb-5"${tokenAttr}>
      <div class="card-header d-flex flex-wrap align-items-baseline justify-content-between gap-2">
        <span>${title}</span>
        ${tokens.length ? `<code class="text-lowercase" style="letter-spacing:0">${tokens.join(', ')}</code>` : ''}
      </div>
      <div class="card-body p-4">${body}</div>
    </div>`;
}

/** Interactive state reference row for Bootstrap components */
export function stateDemoRow(label: string, inner: string, tokens: string[] = []): string {
  return demoCard(
    `${label} — states`,
    `<p class="small text-muted mb-3">Tab for focus · hover with pointer · active on press · disabled non-interactive</p>
     <div class="d-flex flex-wrap gap-2 align-items-center">${inner}</div>`,
    tokens,
  );
}

export function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
