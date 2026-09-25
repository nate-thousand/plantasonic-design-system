import { docBlock, demoCard, sectionHeader, type DocMeta } from './ui';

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
  dos?: string[];
  donts?: string[];
  notes?: string[];
};

export const PS_M3_DOC: DocMeta = {
  purpose: 'The instrument layer: the tactile parts a played or generative instrument is built from, on top of the editorial page language.',
  usage: 'Import scss/plantasonic-components.scss after bootstrap-components. Copy the markup; wire behaviour (drag, keys, MIDI) in the app. Plantasonic 2.0 is the reference consumer.',
  bestPractices: [
    'Every control is a min 44px touch target (--ps-touch-target); phones first',
    'Values live in CSS custom properties (--ps-slider-value, --ps-knob-value) so the app owns state',
    'Green marks state (active, playing, focus); khaki is the call to action; hardware black for keys',
  ],
  dos: [
    'Reuse ps-* components from the design system',
    'Compose with Bootstrap grid and the editorial layer',
    'Keep audio, MIDI and rendering logic in the app, not here',
  ],
  donts: [
    'Import from the Plantasonic app or the engines',
    'Hardcode colors, spacing or radius',
    'Round anything that is not a circle',
  ],
  implementationNotes: [
    'Styles: scss/plantasonic-components.scss (+ scss/instrument.scss for the shell regions)',
    'All components use CSS custom properties for theme switching',
  ],
};

export function psSection(title: string, subtitle: string, body: string): string {
  return `${sectionHeader(title, subtitle)}${docBlock(PS_M3_DOC)}${body}`;
}

export function stateLabels(): string {
  return `<p class="small text-muted mb-3">States shown: default · hover · focus · active · selected · disabled · loading. Tab for focus, hover with the pointer, switch themes in the header.</p>`;
}

export function variantRow(variants: string[]): string {
  return `<div class="d-flex flex-wrap gap-1 mb-3">${variants.map((v) => `<span class="badge bg-secondary">${v}</span>`).join('')}</div>`;
}

export function psComponent(meta: PsComponentMeta, html: string): string {
  const doc: DocMeta = {
    purpose: meta.purpose,
    usage: meta.usage,
    dos: meta.dos ?? PS_M3_DOC.dos,
    donts: meta.donts ?? PS_M3_DOC.donts,
    implementationNotes: [
      meta.description,
      ...(meta.variants?.length ? [`Variants: ${meta.variants.join(', ')}`] : []),
      ...(meta.states?.length ? [`States: ${meta.states.join(', ')}`] : []),
      ...(meta.bootstrap?.length ? [`Bootstrap: ${meta.bootstrap.join(', ')}`] : []),
      `Accessibility: ${meta.a11y.join('; ')}`,
      ...(meta.notes ?? []),
    ],
  };

  return `
    <article class="ps-component-doc mb-4" id="ps-${meta.name.toLowerCase().replace(/\s+/g, '-')}">
      <div class="card card-outline" data-ds-tokens="${meta.tokens.join(',')}">
        <div class="card-header d-flex flex-wrap align-items-baseline justify-content-between gap-2">
          <span>${meta.name}</span>
          <code class="small text-muted text-lowercase" style="letter-spacing:0">${meta.tokens.slice(0, 3).join(', ')}${meta.tokens.length > 3 ? '…' : ''}</code>
        </div>
        <div class="card-body">
          ${docBlock(doc)}
          ${meta.variants?.length ? variantRow(meta.variants) : ''}
          ${stateLabels()}
          <div class="ps-component-demo" data-ds-inspect>${html}</div>
        </div>
      </div>
    </article>`;
}

export function psDemoGrid(items: string): string {
  return `<div class="row g-3">${items}</div>`;
}

export function psDemoCol(content: string, cols = 'col-md-6 col-xl-4'): string {
  return `<div class="${cols}">${content}</div>`;
}
