import { COLOR_GROUPS, CSS_VAR_MAP } from '../data/catalog';
import { getComputedVar, getTokenValue, pathToCssVar, resolvedTokens } from '../lib/tokens';
import { demoCard, docBlock, sectionHeader } from '../lib/ui';

const COLOR_USAGE: Record<string, string> = {
  'color.green.500': 'Primary actions, play, CTA',
  'color.green.700': 'Accent emphasis, active borders',
  'color.green.900': 'Deep accent — pressed, active states',
  'color.rust.500': 'Secondary emphasis',
  'color.rust.700': 'Secondary emphasis, lighter',
  'color.rust.900': 'Secondary emphasis, deep',
  'color.tint.mint': 'Bands, menu, footer fields',
  'color.tint.mint-strong': 'Selected pills, active fills',
  'color.tone.sage': 'Page titles, prices, logo badge',
  'color.tone.olive': 'Midpoint between rust and green',
  'color.tone.khaki': 'Eyebrows, accordion labels, primary CTA',
  'color.tone.khaki-hover': 'CTA hover / pressed',
  'color.tone.on-khaki': 'Text on khaki',
  'color.text.primary': 'Body text — neutral, not green',
  'color.text.accent': 'Emphasis labels and highlights',
  'color.surface.stage': 'Visualizer canvas — darkest',
  'color.surface.dock': 'Bottom transport region',
  'color.status.error': 'Runtime errors only',
};

function colorSwatch(path: string): string {
  const cssVar = CSS_VAR_MAP[path] ?? pathToCssVar(path);
  const value = CSS_VAR_MAP[path] ? getComputedVar(cssVar) : getTokenValue(path);
  const alias = path.replace(/\./g, '/');
  const usage = COLOR_USAGE[path] ?? (CSS_VAR_MAP[path] ? 'Semantic token' : 'Foundation primitive');
  return `
    <div class="col-sm-6 col-lg-4 col-xl-3">
      <div class="ps-tile" data-ds-inspect data-ds-tokens="${cssVar}" data-search="${path} ${cssVar}">
        <div class="ps-tile__img ps-tile__img--wide" style="background:var(${cssVar}, ${value});border:1px solid var(--ds-color-border-subtle)"></div>
        <div class="ps-tile__name">${path.split('.').slice(-2).join('.')}</div>
        <div class="ps-tile__meta">${value}</div>
        <code class="small d-block text-muted mt-1">${cssVar}</code>
        <div class="ds-type-caption text-muted mt-1">${alias}</div>
        <div class="ds-type-caption mt-1">${usage}</div>
      </div>
    </div>`;
}

export function renderColors(): string {
  const groups = Object.entries(COLOR_GROUPS)
    .map(
      ([name, paths]) => `
      <h2 class="ps-eyebrow mt-5 mb-3">${name}</h2>
      <div class="row g-4">${paths.map(colorSwatch).join('')}</div>`,
    )
    .join('');

  return `
    ${sectionHeader('Colors', 'Foundation, semantic, status, accent, and overlay tokens.')}
    ${docBlock({
      purpose: 'Define the Plantasonic editorial instrument palette, drawn from the Plantasia album sleeve.',
      usage: 'Use semantic tokens (--ds-color-surface-*, --ds-color-text-*) in UI.',
      bestPractices: ['Body text uses text.primary (neutral)', 'Green marks state (active, focus, progress); khaki is the CTA fill', 'Sage for titles and figures, mint for fields, rust for secondary emphasis'],
      dos: ['Meet WCAG AA for text on surfaces', 'Use status tokens only for status UI'],
      donts: ['Fill buttons with primary green', 'Decorate with error/warning colors'],
      implementationNotes: ['Grouped: green, rust, tints and tones, neutral, accent, surfaces, text, status, overlay'],
    })}
    ${groups}`;
}

export function renderTypography(): string {
  const samples = [
    { label: 'Display', cls: 'ds-type-display', tokens: ['--ds-font-size-display', '--ds-font-weight-headings'] },
    { label: 'H1', cls: 'ds-type-h1', tokens: ['--ds-font-size-h1'] },
    { label: 'H2', cls: 'ds-type-h2', tokens: ['--ds-font-size-h2'] },
    { label: 'H3', cls: 'ds-type-h3', tokens: ['--ds-font-size-h3'] },
    { label: 'Body', cls: 'ds-type-body', tokens: ['--ds-font-size-body', '--ds-line-height-relaxed'] },
    { label: 'Body SM', cls: 'ds-type-body-sm', tokens: ['--ds-font-size-body-sm'] },
    { label: 'Caption', cls: 'ds-type-caption', tokens: ['--ds-font-size-caption'] },
    { label: 'Label', cls: 'ds-type-label', tokens: ['--ds-font-size-label', '--ds-letter-spacing-label'] },
    { label: 'Overline', cls: 'ds-type-overline', tokens: ['--ds-font-size-overline', '--ds-letter-spacing-overline'] },
    { label: 'Caps (editorial)', cls: 'ps-caps', tokens: ['--ds-letter-spacing-caps'] },
    { label: 'Title (sage)', cls: 'ps-title', tokens: ['--ds-color-sage', '--ds-letter-spacing-caps'] },
    { label: 'Eyebrow (khaki)', cls: 'ps-eyebrow', tokens: ['--ds-color-khaki', '--ds-font-weight-label'] },
    { label: 'Monospace', cls: 'ds-type-mono font-monospace', tokens: ['--ds-font-family-mono', '--ds-font-weight-mono'] },
  ];

  return `
    ${sectionHeader('Typography', 'Helvetica for UI chrome, DM Mono for technical values.')}
    ${docBlock({
      purpose: 'Readable editorial UI with technical monospace accents.',
      usage: 'Apply type scale via CSS variables. Headings are regular weight (400); emphasis comes from uppercase tracking and colour, not boldness.',
      dos: ['Use relative rem units', 'Use mono for tempo, status, values', 'Use --ds-letter-spacing-caps for uppercase labels'],
      donts: ['Mix arbitrary font sizes', 'Uppercase body copy'],
    })}
    ${samples
      .map(
        (s) => demoCard(
          s.label,
          `<p class="${s.cls} mb-0" data-ds-tokens="${s.tokens.join(',')}">The quick brown fox — 120 BPM</p>
           <dl class="row small mt-2 mb-0">${s.tokens.map((t) => `<dt class="col-5">${t}</dt><dd class="col-7">${getComputedVar(t)}</dd>`).join('')}</dl>`,
          s.tokens,
        ),
      )
      .join('')}`;
}

export function renderSpacing(): string {
  const spaces = ['0', '1', '2', '3', '4', '5', '6', '8'];
  return `
    ${sectionHeader('Spacing', '4px-based spacing scale.')}
    ${docBlock({
      purpose: 'Consistent layout rhythm.',
      usage: 'Use --ds-space-* for padding, margin, and gaps.',
      dos: ['Align to the spacing scale', 'Use --ds-space-3 (1rem) as default gutter'],
      donts: ['Insert arbitrary pixel gaps'],
    })}
    ${demoCard(
      'Scale',
      spaces
        .map((s) => {
          const v = `--ds-space-${s}`;
          return `<div class="d-flex align-items-center gap-3 mb-3" data-ds-tokens="${v}">
              <code class="small" style="min-width:7rem">${v}</code>
              <div class="bg-khaki" style="width:var(${v});height:var(--ds-space-3)"></div>
              <span class="small text-muted">${getComputedVar(v)}</span>
            </div>`;
        })
        .join(''),
    )}
    <h2 class="ps-eyebrow mt-4 mb-3">Padding examples</h2>
    <div class="row g-3">
      ${['2', '3', '4']
        .map((s) => {
          const v = `--ds-space-${s}`;
          return `<div class="col-md-4"><div class="card card-outline" style="padding:var(${v})" data-ds-tokens="${v}">
            <div class="small mb-2">padding: ${v}</div>
            <div class="bg-mint" style="height:2rem"></div>
          </div></div>`;
        })
        .join('')}
    </div>`;
}

export function renderRadius(): string {
  const radii = ['xs', 'sm', 'default', 'lg', 'xl', 'pill'];
  const samples = radii
    .map((r) => {
      const v = `--ds-radius-${r}`;
      return `<div class="col-lg-6 mb-4">
        <div class="ps-eyebrow ps-eyebrow--inline mb-2"><code>${v}</code> — ${getComputedVar(v)}</div>
        <div class="d-flex flex-wrap gap-3 align-items-center" data-ds-tokens="${v}">
          <div class="card px-3 py-2" style="border-radius:var(${v})">Card</div>
          <button type="button" class="btn btn-secondary btn-sm" style="border-radius:var(${v})">Button</button>
          <input class="form-control form-control-sm" style="width:6rem;border-radius:var(${v})" placeholder="Input" />
          <span class="badge bg-mint" style="border-radius:var(${r === 'pill' ? v : '--ds-radius-default'})">Chip</span>
        </div>
      </div>`;
    })
    .join('');

  return `
    ${sectionHeader('Radius', 'Square edges throughout; only circles are round.')}
    ${docBlock({
      purpose: 'Hard-edged editorial chrome. Every radius token except pill resolves to 0.',
      usage: 'Keep referencing the tokens (a theme may soften them later); use 50% / pill for circle buttons, dots, badges and swatches.',
      bestPractices: ['Round things are perfect circles, never rounded rectangles'],
      dos: ['Use --ds-radius-pill or 50% for circular controls'],
      donts: ['Hardcode a non-zero radius on tiles, buttons, inputs or cards'],
      implementationNotes: ['All radii resolve from foundation.tokens.json'],
    })}
    <div class="row">${samples}</div>`;
}

export function renderShadows(): string {
  const shadows = ['sm', 'md', 'lg', 'focus', 'glow-accent', 'stage-inset'];
  return `
    ${sectionHeader('Shadows', 'Elevation and focus shadows.')}
    ${docBlock({
      purpose: 'Depth hierarchy and focus visibility.',
      usage: 'Overlays use lg. Focus rings use --ds-shadow-focus.',
      dos: ['Use glow-accent for active preset cards'],
      donts: ['Stack multiple heavy shadows on chrome'],
    })}
    <div class="row g-4">
      ${shadows
        .map((s) => {
          const v = `--ds-shadow-${s}`;
          return `<div class="col-md-4">
            <div class="card p-4" style="box-shadow:var(${v})" data-ds-tokens="${v}">
              <code>${v}</code>
              <div class="small text-muted mt-2">${getComputedVar(v) || 'none'}</div>
            </div>
          </div>`;
        })
        .join('')}
    </div>
    <p class="small text-muted mt-4 mb-0">Page chrome is flat (<code>$enable-shadows: false</code>). Only floating overlays — dropdown, popover, toast — use <code>--ds-shadow-lg</code>.</p>`;
}

export function renderMotion(): string {
  const anims: Array<[string, string]> = [
    ['fade-in', 'Fade in'],
    ['slide-up', 'Slide up'],
    ['slide-down', 'Slide down'],
    ['scale-in', 'Scale in'],
    ['pulse', 'Pulse'],
  ];
  return `
    ${sectionHeader('Motion', 'Durations, easing, and interaction feedback — scss/motion.scss utilities driven by the motion tokens.')}
    ${docBlock({
      purpose: 'Motion communicates state — never decoration alone.',
      usage: 'Add .ds-animate with a --fade-in / --slide-up / --scale-in / --pulse modifier; scale with --fast / --slow; pick a curve with .ds-ease--*. Use .ds-transition for hover/focus changes.',
      bestPractices: ['Test with reduced motion toggle in header'],
      dos: ['Use token durations and easing curves'],
      donts: ['Animate the visualizer stage from UI layer', 'Use bounce or flashy transitions'],
      implementationNotes: ['Set data-ds-reduced-motion on the document root to force reduced motion'],
    })}
    ${demoCard(
      'Entrances — click to replay',
      `<div class="d-flex flex-wrap gap-2">
        ${anims.map(([a, label]) => `<button type="button" class="btn btn-secondary btn-sm" data-ds-animate="${a}" data-ds-tokens="--ds-transition-base,--ds-ease-out">${label}</button>`).join('')}
      </div>`,
      ['--ds-transition-base', '--ds-ease-out'],
    )}
    ${demoCard(
      'Durations',
      `<div class="d-flex flex-wrap gap-2">
        ${['fast', 'base', 'slow']
          .map(
            (d) => `<button type="button" class="btn btn-primary btn-sm ds-animate--${d}" data-ds-animate="slide-up" data-ds-tokens="--ds-transition-${d}">
              ${d} · ${getComputedVar(`--ds-transition-${d}`)}
            </button>`,
          )
          .join('')}
      </div>`,
      ['--ds-transition-fast', '--ds-transition-base', '--ds-transition-slow'],
    )}
    ${demoCard(
      'Easing curves — hover the bar',
      `<div class="row g-3">
        ${['standard', 'emphasized', 'entrance', 'exit', 'spring']
          .map(
            (e) => `<div class="col-md-4">
              <div class="ps-eyebrow ps-eyebrow--inline mb-2">.ds-ease--${e}</div>
              <div class="progress ds-transition ds-ease--${e}" style="height:0.5rem;--w:30%" onmouseenter="this.firstElementChild.style.width='100%'" onmouseleave="this.firstElementChild.style.width='30%'">
                <div class="progress-bar ds-transition ds-ease--${e}" style="width:30%;transition-duration:1s"></div>
              </div>
            </div>`,
          )
          .join('')}
      </div>`,
      ['--ds-motion-easing-standard', '--ds-motion-easing-emphasized', '--ds-motion-easing-spring'],
    )}
    ${demoCard(
      'Collapse',
      `<button type="button" class="btn btn-secondary btn-sm" data-bs-toggle="collapse" data-bs-target="#motion-collapse">Toggle collapse</button>
       <div class="collapse mt-3" id="motion-collapse"><div class="card card-body small">Collapsible panel using Bootstrap + token transitions.</div></div>`,
    )}`;
}

export function renderFoundationTokenCount(): number {
  return resolvedTokens.size;
}
