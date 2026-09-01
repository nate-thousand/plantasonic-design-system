import { codeBlock, docBlock, keyboardTable, sectionHeader, tokensTable, type DocMeta, type KeyboardRow } from './ui';

export type PsComponentMeta = {
  name: string;
  purpose: string;
  description: string;
  usage: string;
  variants?: string[];
  states?: string[];
  tokens: string[];
  bootstrap?: string[];
  a11y: string[];
  /** Required — placeholder prose is impossible by design. */
  dos: string[];
  /** Required — placeholder prose is impossible by design. */
  donts: string[];
  notes?: string[];
  /** Inline SVG anatomy diagram HTML with numbered labels. */
  anatomy?: string;
  /** Keyboard interaction rows rendered as a table. */
  keyboard?: KeyboardRow[];
  /** Side-by-side rendered states row (each state labeled in mono). */
  statesDemo?: string;
  /** Copy-paste markup rendered via codeBlock with correct ARIA. */
  code?: string;
};

export function psSection(title: string, subtitle: string, body: string, overline = 'Components'): string {
  return `${sectionHeader(title, subtitle, overline)}${body}`;
}

export function stateLabels(): string {
  return `<p class="small text-muted mb-3"><strong>States:</strong>
    ${['default', 'hover', 'focus', 'active', 'selected', 'disabled', 'loading'].map((s) => `<span class="bs-state-label">${s}</span>`).join(' ')}
    <span class="text-muted ms-1">— Tab · pointer · theme toggle in header</span></p>`;
}

export function variantRow(variants: string[]): string {
  return `<div class="d-flex flex-wrap gap-1 mb-3">${variants.map((v) => `<span class="badge bg-secondary">${v}</span>`).join('')}</div>`;
}

/** Labeled state cell for statesDemo rows. */
export function stateCell(label: string, html: string): string {
  return `<div class="ds-state-cell"><div class="ds-state-cell__demo">${html}</div><div class="ds-state-cell__label ds-type-overline">${label}</div></div>`;
}

export function psComponent(meta: PsComponentMeta, html: string): string {
  if (!meta.dos?.length || !meta.donts?.length) {
    throw new Error(
      `psComponent("${meta.name}"): dos and donts are required and must be non-empty — write component-specific guidance, not boilerplate.`,
    );
  }

  const doc: DocMeta = {
    purpose: meta.purpose,
    usage: meta.usage,
    dos: meta.dos,
    donts: meta.donts,
    implementationNotes: [
      meta.description,
      ...(meta.variants?.length ? [`Variants: ${meta.variants.join(', ')}`] : []),
      ...(meta.states?.length ? [`States: ${meta.states.join(', ')}`] : []),
      ...(meta.bootstrap?.length ? [`Bootstrap: ${meta.bootstrap.join(', ')}`] : []),
      `Accessibility: ${meta.a11y.join('; ')}`,
      ...(meta.notes ?? []),
    ],
  };

  const anatomy = meta.anatomy
    ? `<h3 class="ds-type-overline mt-4 mb-2">Anatomy</h3><div class="ds-anatomy mb-4">${meta.anatomy}</div>`
    : '';
  const states = meta.statesDemo
    ? `<h3 class="ds-type-overline mt-4 mb-2">States</h3><div class="ds-states-row mb-4">${meta.statesDemo}</div>`
    : '';
  const keyboard = meta.keyboard?.length ? keyboardTable(meta.keyboard) : '';
  const code = meta.code ? codeBlock(meta.code) : '';

  return `
    <article class="ps-component-doc mb-4" id="ps-${meta.name.toLowerCase().replace(/\s+/g, '-')}">
      <div class="card ds-demo-card" data-ds-tokens="${meta.tokens.join(',')}">
        <div class="card-header py-2 d-flex flex-wrap align-items-center justify-content-between gap-2">
          <span class="small fw-semibold">${meta.name}</span>
          <code class="small text-muted">${meta.tokens.slice(0, 3).join(', ')}${meta.tokens.length > 3 ? '…' : ''}</code>
        </div>
        <div class="card-body">
          ${docBlock(doc)}
          ${meta.variants?.length ? variantRow(meta.variants) : ''}
          ${stateLabels()}
          <div class="ps-component-demo" data-ds-inspect>${html}</div>
          ${anatomy}
          ${states}
          ${keyboard}
          ${code}
        </div>
      </div>
    </article>`;
}

export { tokensTable };

export function psDemoGrid(items: string): string {
  return `<div class="row g-3">${items}</div>`;
}

export function psDemoCol(content: string, cols = 'col-md-6 col-xl-4'): string {
  return `<div class="${cols}">${content}</div>`;
}
