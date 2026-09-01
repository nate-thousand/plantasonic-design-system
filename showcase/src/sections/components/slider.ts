import { psComponent, psSection, stateCell } from '../../lib/plantasonic-ui';

function sliderDemo(value: number, cls = '', attrs = '', label = 'Gain'): string {
  return `<div class="ps-slider ps--comfortable ${cls}" role="slider" tabindex="0" aria-label="${label}"
    aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}" ${attrs} style="--ps-slider-value:${value};min-width:11rem">
    <span class="small text-muted">${label}</span>
    <div class="ps-slider__track"><div class="ps-slider__fill"></div><div class="ps-slider__thumb"></div></div>
    <span class="ps-slider__label">${value}%</span>
  </div>`;
}

const ANATOMY_SVG = `
<svg viewBox="0 0 420 150" role="img" aria-label="Slider anatomy diagram: label, track, fill, thumb, value readout" style="max-width:26rem;width:100%">
  <style>.an-t{font-family:var(--ds-font-family-mono);font-size:11px;fill:var(--ds-color-text-secondary)}.an-n{font-family:var(--ds-font-family-mono);font-size:10px;fill:var(--ds-color-text-on-primary)}.an-l{stroke:var(--ds-color-border-strong);stroke-width:1;stroke-dasharray:3 3}.an-c{fill:var(--ds-color-primary)}</style>
  <!-- label -->
  <text x="16" y="52" class="an-t">GAIN</text>
  <!-- track -->
  <rect x="60" y="42" width="280" height="12" rx="6" fill="var(--ds-color-surface-sunken)" stroke="var(--ds-color-border-subtle)"/>
  <!-- fill -->
  <rect x="60" y="42" width="182" height="12" rx="6" fill="var(--ds-color-primary)"/>
  <!-- thumb -->
  <circle cx="242" cy="48" r="12" fill="var(--ds-color-primary)" stroke="var(--ds-color-surface-app)" stroke-width="2"/>
  <!-- value -->
  <text x="360" y="52" class="an-t">65%</text>
  <!-- callouts -->
  <line x1="26" y1="58" x2="40" y2="100" class="an-l"/><circle cx="40" cy="110" r="9" class="an-c"/><text x="40" y="113.5" text-anchor="middle" class="an-n">1</text><text x="54" y="113.5" class="an-t">label</text>
  <line x1="120" y1="56" x2="120" y2="100" class="an-l"/><circle cx="120" cy="110" r="9" class="an-c"/><text x="120" y="113.5" text-anchor="middle" class="an-n">2</text><text x="134" y="113.5" class="an-t">track</text>
  <line x1="200" y1="56" x2="200" y2="76" class="an-l"/><circle cx="200" cy="86" r="9" class="an-c"/><text x="200" y="89.5" text-anchor="middle" class="an-n">3</text><text x="214" y="89.5" class="an-t">fill (value)</text>
  <line x1="242" y1="62" x2="280" y2="100" class="an-l"/><circle cx="284" cy="110" r="9" class="an-c"/><text x="284" y="113.5" text-anchor="middle" class="an-n">4</text><text x="298" y="113.5" class="an-t">thumb</text>
  <line x1="368" y1="58" x2="368" y2="76" class="an-l"/><circle cx="368" cy="86" r="9" class="an-c"/><text x="368" y="89.5" text-anchor="middle" class="an-n">5</text><text x="382" y="89.5" class="an-t">value</text>
</svg>`;

export function renderPsSlider(): string {
  return psSection(
    'Slider',
    'Linear continuous value control — horizontal for parameters, vertical for mixer-style layouts.',
    psComponent(
      {
        name: 'Slider',
        purpose: 'Continuous value control where range position matters more than rotation — levels, sends, crossfades.',
        description: 'Track + fill + thumb driven by --ps-slider-value (0–100) and the product slider tokens. Vertical variant via ps-slider--vertical.',
        usage: 'Use horizontal sliders for parameters read left-to-right (gain, mix); vertical sliders in channel-strip and dock layouts. Pair with a label and a tabular-nums readout.',
        variants: ['ps--compact', 'ps--comfortable (default)', 'ps-slider--vertical'],
        states: ['default', 'hover', 'focus', 'active', 'disabled'],
        tokens: ['--ps-slider-track', '--ps-slider-thumb', '--ps-touch-target', '--ds-color-border-interactive', '--ds-shadow-focus', '--ds-transition-fast'],
        a11y: ['role="slider"', 'aria-valuemin/max/now', 'tabindex="0"', 'visible label or aria-label', 'thumb hit area meets --ps-touch-target'],
        dos: [
          'Use a slider when relative position across the range carries meaning — a fader at 80% reads instantly',
          'Keep the numeric readout in DM Mono with tabular-nums so values do not jitter while dragging',
          'Use the vertical variant for level faders so the metaphor matches the meter beside it',
        ],
        donts: [
          'Use a slider for discrete choices — that is a segmented control or stepper',
          'Hide the thumb to look minimal — the thumb is the grab affordance and the focus anchor',
          'Shrink the track hit area below --ps-touch-target height, even when the visual track is thin',
        ],
        anatomy: ANATOMY_SVG,
        statesDemo: [
          stateCell('default', sliderDemo(65)),
          stateCell('hover', sliderDemo(65, 'ds-sim-hover')),
          stateCell('focus', sliderDemo(65, 'ds-sim-focus')),
          stateCell('active', sliderDemo(72, 'ds-sim-active')),
          stateCell('disabled', sliderDemo(30, 'ps-is-disabled', 'aria-disabled="true"')),
        ].join(''),
        keyboard: [
          { keys: '→ / ↑', action: 'Increase by one step' },
          { keys: '← / ↓', action: 'Decrease by one step' },
          { keys: 'Shift+Arrow', action: 'Fine step (one tenth of a step)' },
          { keys: 'Home / End', action: 'Jump to minimum / maximum' },
          { keys: 'PageUp / PageDown', action: 'Large step (ten steps)' },
        ],
        code: `<div class="ps-slider ps--comfortable" role="slider" tabindex="0"
     aria-label="Gain"
     aria-valuemin="0" aria-valuemax="100" aria-valuenow="65"
     style="--ps-slider-value: 65">
  <span class="small text-muted">Gain</span>
  <div class="ps-slider__track">
    <div class="ps-slider__fill"></div>
    <div class="ps-slider__thumb"></div>
  </div>
  <span class="ps-slider__label">65%</span>
</div>

<!-- Vertical (mixer) variant -->
<div class="ps-slider ps-slider--vertical" role="slider" tabindex="0"
     aria-label="Channel 1 level" aria-orientation="vertical"
     aria-valuemin="0" aria-valuemax="100" aria-valuenow="72"
     style="--ps-slider-value: 72">
  <div class="ps-slider__track">
    <div class="ps-slider__fill"></div>
    <div class="ps-slider__thumb"></div>
  </div>
</div>`,
      },
      `<div class="d-flex flex-wrap gap-4 align-items-end">
        <div style="flex:1;min-width:14rem">${sliderDemo(65)}</div>
        <div class="ps-slider ps-slider--vertical" role="slider" tabindex="0" aria-label="Channel level" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-valuenow="72" style="--ps-slider-value:72"><div class="ps-slider__track"><div class="ps-slider__fill"></div><div class="ps-slider__thumb"></div></div></div>
      </div>`,
    ),
    'Components · Inputs',
  );
}
