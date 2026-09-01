import { docBlock, demoCard, sectionHeader, type DocMeta } from './ui';

/**
 * Bootstrap category page wrapper. Every page supplies its own DocMeta —
 * there is no shared boilerplate doc block.
 */
export function bsSection(title: string, subtitle: string, doc: DocMeta, body: string): string {
  if (!doc.dos?.length || !doc.donts?.length) {
    throw new Error(`bsSection("${title}"): dos and donts are required and must be non-empty.`);
  }
  return `${sectionHeader(title, subtitle, 'Components · Bootstrap Layer')}${docBlock(doc)}${body}`;
}

export function stateHint(): string {
  return `<p class="small text-muted mb-3"><strong>States:</strong>
    <span class="bs-state-label">default</span>
    <span class="bs-state-label">hover</span>
    <span class="bs-state-label">focus</span>
    <span class="bs-state-label">active</span>
    <span class="bs-state-label">selected</span>
    <span class="bs-state-label">disabled</span>
    <span class="text-muted ms-1">— Tab to inspect focus; switch themes in header</span></p>`;
}

export function bsDemo(title: string, body: string, tokens: string[] = []): string {
  return demoCard(title, `${stateHint()}${body}`, tokens);
}
