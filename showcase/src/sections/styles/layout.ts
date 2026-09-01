import { getBreakpointTokens } from '../../lib/tokens';
import { codeBlock, demoCard, docBlock, sectionHeader } from '../../lib/ui';

const RESPONSIVE_ROWS: Array<[range: string, tier: string, behavior: string]> = [
  ['≥ 1400px (xxl)', 'Large displays / installations', 'Full shell. Spacing may scale up; identity is preserved.'],
  ['1200–1399px (xl)', 'Desktop', 'Full shell — sidebar + stage + dock grid, inspector visible.'],
  ['992–1199px (lg)', 'Desktop (narrow)', 'Full shell; inspector may hide on constrained widths.'],
  ['768–991px (md)', 'Tablet', 'Sidebar collapses to overlay; stage goes full-width; dock persists. Preset browser stacks to a single column.'],
  ['576–767px (sm)', 'Mobile (large)', 'Offcanvas sidebar; compact top bar actions; dock controls use btn-sm visuals with touch targets preserved.'],
  ['< 576px (xs)', 'Mobile', 'Single-column layout. Chrome is minimal; the stage owns the screen; dock persists.'],
];

export function renderLayoutBreakpoints(): string {
  const bps = getBreakpointTokens();

  return `
    ${sectionHeader('Layout & Breakpoints', 'Five breakpoint tokens and the responsive contract every Plantasonic shell follows.', 'Styles')}
    ${docBlock({
      purpose: 'One set of breakpoints for every application — layout adapts, navigation identity never changes.',
      usage: 'Use $ds-breakpoint-* SCSS variables in @media queries (CSS custom properties cannot appear in media conditions). The CSS variables --ds-breakpoint-* exist for runtime inspection.',
      dos: [
        'Import scss/_tokens.generated.scss and write @media (max-width: $ds-breakpoint-md)',
        'Keep the stage full-bleed at every width',
        'Preserve touch targets when controls shrink visually',
      ],
      donts: [
        'Invent per-app breakpoints — 1200px and 768px hardcoded in component CSS is a defect',
        'Hide the dock on mobile — transport persists at every tier',
        'Change navigation structure between tiers — only its presentation collapses',
      ],
      implementationNotes: ['Shell CSS collapses at $ds-breakpoint-lg (992px) and $ds-breakpoint-sm (576px)'],
    })}
    ${demoCard(
      'Breakpoint tokens',
      `<div class="table-responsive"><table class="table table-sm mb-0">
        <thead><tr><th>CSS variable</th><th>SCSS variable</th><th>Value</th></tr></thead>
        <tbody>${bps.map((b) => `<tr data-ds-tokens="${b.name}"><td><code>${b.name}</code></td><td><code>$${b.name.slice(2)}</code></td><td class="font-monospace">${b.value}</td></tr>`).join('')}</tbody>
      </table></div>`,
      bps.map((b) => b.name),
    )}
    ${demoCard(
      'Responsive behavior',
      `<div class="table-responsive"><table class="table table-sm mb-0">
        <thead><tr><th style="width:11rem">Width</th><th style="width:14rem">Tier</th><th>What collapses</th></tr></thead>
        <tbody>${RESPONSIVE_ROWS.map(([r, t, b]) => `<tr><td class="font-monospace small">${r}</td><td class="small fw-semibold">${t}</td><td class="small text-secondary">${b}</td></tr>`).join('')}</tbody>
      </table></div>
      <p class="small text-muted mt-2 mb-0">Use the viewport controls in the header to watch the live shell demos collapse (Application Shell pages).</p>`,
    )}
    ${demoCard(
      'Structural layout tokens',
      `<dl class="row small mb-0">
        <dt class="col-5"><code>--ps-nav-height</code></dt><dd class="col-7">Top navigation height</dd>
        <dt class="col-5"><code>--ps-dock-height</code></dt><dd class="col-7">Bottom transport dock height</dd>
        <dt class="col-5"><code>--ps-sidebar-width</code></dt><dd class="col-7">Expanded sidebar width</dd>
        <dt class="col-5"><code>--ps-touch-target</code> / <code>--ps-touch-target-large</code></dt><dd class="col-7">Minimum / primary control hit areas</dd>
      </dl>`,
      ['--ps-nav-height', '--ps-dock-height', '--ps-sidebar-width'],
    )}
    ${codeBlock(
      `@import '@ds/scss/tokens.generated';

.my-panel {
  padding: var(--ds-space-16);

  @media (max-width: $ds-breakpoint-md) {
    // Tablet: sidebar overlays, panel goes full width
    width: 100%;
  }

  @media (max-width: $ds-breakpoint-sm) {
    // Mobile: single column
    padding: var(--ds-space-8);
  }
}`,
      'SCSS',
    )}`;
}
