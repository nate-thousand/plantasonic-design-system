import { BOOTSTRAP_VERSION, BUILD_TIME, CSS_VAR_MAP } from '../data/catalog';
import { countTokens, getTokenValue } from '../lib/tokens';
import { docBlock, sectionHeader } from '../lib/ui';

const PALETTE: Array<{ label: string; paths: string[] }> = [
  { label: 'Green', paths: ['color.green.500', 'color.green.700', 'color.green.900'] },
  { label: 'Rust', paths: ['color.rust.500', 'color.rust.700', 'color.rust.900'] },
  { label: 'Tones', paths: ['color.tint.mint', 'color.tone.sage', 'color.tone.khaki'] },
  { label: 'Neutral', paths: ['color.neutral.white', 'color.neutral.400', 'color.neutral.800', 'color.neutral.black'] },
];

const START_HERE: Array<{ id: string; title: string; blurb: string }> = [
  { id: 'colors', title: 'Colors', blurb: 'Foundation, semantic, tone, and status tokens.' },
  { id: 'ed-overview', title: 'Editorial', blurb: 'The site language: tiles, bands, top bar, product page.' },
  { id: 'bs-buttons', title: 'Buttons', blurb: 'Every Bootstrap variant, themed.' },
  { id: 'shell-overview', title: 'App Shell', blurb: 'Navigation frame, panels, and the instrument variant.' },
];

function paletteStrip(): string {
  return PALETTE.map(
    (group) => `
      <div>
        <div class="ps-eyebrow ps-eyebrow--inline mb-3">${group.label}</div>
        <div class="d-flex gap-3">
          ${group.paths
            .map((path) => {
              const value = getTokenValue(path);
              const stop = path.split('.').pop();
              return `
              <div class="text-center" style="width:4rem">
                <div class="ps-swatch mx-auto" style="background:${value}"></div>
                <div class="ds-type-caption mt-2">${stop}</div>
                <code class="ds-type-caption text-muted">${value}</code>
              </div>`;
            })
            .join('')}
        </div>
      </div>`,
  ).join('');
}

export function renderOverview(): string {
  const tokenCount = countTokens();
  const built = new Date(BUILD_TIME).toLocaleDateString();

  return `
    ${sectionHeader('Overview', 'The visual language of the Plantasonic instrument.')}

    <p class="ds-type-body mb-5" style="max-width: 62ch">
      Light, airy and editorial: cream paper, near-black ink, and a palette pulled from the sleeve of
      <em>Mother Earth's Plantasia</em> — grass green, rust, and the mint / sage / khaki tones mixed from them.
      Square edges, hairline rules, uppercase tracked labels, products that float on the page. Dark is a supported
      theme, not the default. Built on Bootstrap 5 and W3C design tokens; product apps consume the tokens from
      here and never copy a hex value.
    </p>

    <h2 class="ps-eyebrow mb-3">Palette</h2>
    <div class="d-flex flex-wrap gap-5 mb-5">${paletteStrip()}</div>

    <h2 class="ps-eyebrow mb-3">Type</h2>
    <div class="mb-5">
      <div class="ps-title mb-3">Sound worlds | Species | Instrument</div>
      <div class="ps-eyebrow mb-2">Featured worlds</div>
      <p class="ds-type-body mb-2" style="max-width: 62ch">
        Helvetica carries the interface at regular weight. Titles in sage, eyebrows in khaki, figures in mono.
      </p>
      <code class="ds-type-caption text-muted">DM Mono · 01 — SOUND WORLDS · 02:14</code>
    </div>

    <h2 class="ps-eyebrow mb-3">Start here</h2>
    <div class="row g-3 mb-5">
      ${START_HERE.map(
        (s) => `
        <div class="col-sm-6 col-lg-3">
          <a href="#${s.id}" class="card card-outline h-100" data-route="${s.id}">
            <div class="card-body">
              <div class="ps-eyebrow mb-2">${s.title}</div>
              <div class="small text-secondary">${s.blurb}</div>
            </div>
          </a>
        </div>`,
      ).join('')}
    </div>

    <p class="ds-type-caption text-muted font-monospace mb-0">
      Bootstrap ${BOOTSTRAP_VERSION} · ${tokenCount} CSS variables · built ${built}
    </p>`;
}

export function renderTokens(): string {
  const rows = Object.entries(CSS_VAR_MAP)
    .map(([path, cssVar]) => {
      const value = getTokenValue(path);
      return `
      <tr data-ds-inspect data-ds-tokens="${cssVar}" data-search="${path} ${cssVar}">
        <td><code>${path}</code></td>
        <td><code>${cssVar}</code></td>
        <td><code>${value}</code></td>
      </tr>`;
    })
    .join('');

  return `
    ${sectionHeader('Design Tokens', 'Complete mapping from token paths to CSS custom properties.')}
    ${docBlock({
      purpose: 'Single catalog of semantic token names and runtime values.',
      usage: 'Reference token paths in code. Values resolve from css/variables.css at runtime.',
      bestPractices: ['Prefer semantic tokens over foundation primitives in UI code'],
      dos: ['Use --ds-* and --ps-* variables', 'Edit tokens/*.json then npm run build'],
      donts: ['Hardcode resolved hex values', 'Edit variables.css manually'],
      implementationNotes: ['Sources: foundation.tokens.json + theme.dark/light.tokens.json'],
    })}
    <div class="table-responsive">
      <table class="table table-sm table-hover" id="token-table">
        <thead><tr><th>Token path</th><th>CSS variable</th><th>Resolved value</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>`;
}
