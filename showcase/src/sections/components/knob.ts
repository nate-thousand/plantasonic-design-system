import { psComponent, psSection, stateCell } from '../../lib/plantasonic-ui';

function knobDemo(value: number, cls = '', attrs = '', label = 'Cutoff'): string {
  return `<div><div class="ps-knob ps--comfortable ${cls}" role="slider" tabindex="0" aria-label="${label}"
    aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}" ${attrs} style="--ps-knob-value:${value}">
    <div class="ps-knob__ring"></div><div class="ps-knob__indicator"></div><div class="ps-knob__cap"></div>
  </div><span class="ps-knob__label">${label}</span></div>`;
}

const ANATOMY_SVG = `
<svg viewBox="0 0 420 200" role="img" aria-label="Knob anatomy diagram: ring, value indicator, cap, label, value readout" style="max-width:26rem;width:100%">
  <style>.an-t{font-family:var(--ds-font-family-mono);font-size:11px;fill:var(--ds-color-text-secondary)}.an-n{font-family:var(--ds-font-family-mono);font-size:10px;fill:var(--ds-color-text-on-primary)}.an-l{stroke:var(--ds-color-border-strong);stroke-width:1;stroke-dasharray:3 3}.an-c{fill:var(--ds-color-primary)}</style>
  <!-- knob body -->
  <circle cx="120" cy="86" r="52" fill="var(--ds-color-surface-input)" stroke="var(--ds-color-border-default)" stroke-width="2"/>
  <!-- ring -->
  <circle cx="120" cy="86" r="42" fill="none" stroke="var(--ds-color-border-subtle)" stroke-width="2"/>
  <!-- value arc (indicator) -->
  <path d="M 120 138 A 52 52 0 1 1 172 86" fill="none" stroke="var(--ds-color-primary)" stroke-width="4"/>
  <!-- cap -->
  <rect x="117.5" y="42" width="5" height="18" rx="2.5" fill="var(--ds-color-primary)" transform="rotate(54 120 86)"/>
  <!-- label -->
  <text x="120" y="164" text-anchor="middle" class="an-t" letter-spacing="1">CUTOFF</text>
  <!-- value readout -->
  <rect x="88" y="176" width="64" height="20" rx="4" fill="var(--ds-color-surface-input)" stroke="var(--ds-color-border-subtle)"/>
  <text x="120" y="190" text-anchor="middle" class="an-t">65</text>
  <!-- callouts -->
  <line x1="120" y1="34" x2="230" y2="24" class="an-l"/><circle cx="238" cy="24" r="9" class="an-c"/><text x="238" y="27.5" text-anchor="middle" class="an-n">1</text><text x="252" y="27.5" class="an-t">cap — current position</text>
  <line x1="166" y1="60" x2="230" y2="56" class="an-l"/><circle cx="238" cy="56" r="9" class="an-c"/><text x="238" y="59.5" text-anchor="middle" class="an-n">2</text><text x="252" y="59.5" class="an-t">value arc (conic fill)</text>
  <line x1="158" y1="112" x2="230" y2="88" class="an-l"/><circle cx="238" cy="88" r="9" class="an-c"/><text x="238" y="91.5" text-anchor="middle" class="an-n">3</text><text x="252" y="91.5" class="an-t">ring</text>
  <line x1="150" y1="160" x2="230" y2="120" class="an-l"/><circle cx="238" cy="120" r="9" class="an-c"/><text x="238" y="123.5" text-anchor="middle" class="an-n">4</text><text x="252" y="123.5" class="an-t">label (mono, uppercase)</text>
  <line x1="156" y1="186" x2="230" y2="152" class="an-l"/><circle cx="238" cy="152" r="9" class="an-c"/><text x="238" y="155.5" text-anchor="middle" class="an-n">5</text><text x="252" y="155.5" class="an-t">value readout (optional)</text>
</svg>`;

export function renderPsKnob(): string {
  return psSection(
    'Knob',
    'The primary tactile control for continuous parameters — token-driven, CSS-only reference.',
    psComponent(
      {
        name: 'Rotary Knob',
        purpose: 'Continuous parameter control with the ergonomics of hardware — one gesture, fine resolution, visible value at a glance.',
        description: 'CSS-only rotary reference with conic value arc and indicator cap. Set --ps-knob-value 0–100; applications wire drag and keyboard handling.',
        usage: 'Use for continuous parameters the performer adjusts by feel: cutoff, resonance, detune, send levels. Wrap in application logic for pointer-drag and the keyboard contract below.',
        variants: ['ps--compact', 'ps--comfortable (default)', 'ps--expanded'],
        states: ['default', 'hover', 'focus', 'active', 'disabled'],
        tokens: ['--ps-touch-target', '--ds-color-primary', '--ds-color-surface-input', '--ds-color-border-default', '--ds-color-border-interactive', '--ds-shadow-focus'],
        bootstrap: ['d-flex', 'flex-column', 'align-items-center'],
        a11y: ['role="slider"', 'aria-valuemin/max/now (add aria-valuetext for units)', 'tabindex="0"', 'aria-label or visible label'],
        dos: [
          'Use a knob for continuous parameters, especially bipolar ones (detune, pan) where the cap position reads instantly',
          'Show the numeric value on focus or drag — the arc alone is not precise enough for fine work',
          'Size with the ps--comfortable variant by default; ps--compact only in dense inspector clusters',
        ],
        donts: [
          "Use a knob for on/off — that's a toggle; or for a handful of discrete modes — that's a segmented control",
          'Shrink below --ps-touch-target — the knob is a primary touch control',
          'Recolor the value arc per-parameter — the single phosphor-green accent is the system voice',
        ],
        anatomy: ANATOMY_SVG,
        statesDemo: [
          stateCell('default', knobDemo(65)),
          stateCell('hover', knobDemo(65, 'ds-sim-hover')),
          stateCell('focus', knobDemo(65, 'ds-sim-focus')),
          stateCell('active', knobDemo(80, 'ds-sim-active')),
          stateCell('disabled', knobDemo(30, 'ps-is-disabled', 'aria-disabled="true"', 'Disabled')),
        ].join(''),
        keyboard: [
          { keys: '↑ / ↓', action: 'Increase / decrease by one step' },
          { keys: 'Shift+↑ / Shift+↓', action: 'Fine step (one tenth of a step)' },
          { keys: 'Home / End', action: 'Jump to minimum / maximum' },
          { keys: 'PageUp / PageDown', action: 'Large step (ten steps)' },
        ],
        code: `<div class="ps-knob ps--comfortable" role="slider" tabindex="0"
     aria-label="Filter cutoff"
     aria-valuemin="0" aria-valuemax="100" aria-valuenow="65"
     style="--ps-knob-value: 65">
  <div class="ps-knob__ring"></div>
  <div class="ps-knob__indicator"></div>
  <div class="ps-knob__cap"></div>
</div>
<span class="ps-knob__label">Cutoff</span>`,
      },
      `<div class="d-flex flex-wrap gap-4 align-items-end">
        <div><div class="ps-knob ps--compact" role="slider" tabindex="0" aria-label="Compact knob" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40" style="--ps-knob-value:40"><div class="ps-knob__ring"></div><div class="ps-knob__indicator"></div><div class="ps-knob__cap"></div></div><span class="ps-knob__label">Compact</span></div>
        <div><div class="ps-knob ps--comfortable" role="slider" tabindex="0" aria-label="Comfortable knob" aria-valuemin="0" aria-valuemax="100" aria-valuenow="65" style="--ps-knob-value:65"><div class="ps-knob__ring"></div><div class="ps-knob__indicator"></div><div class="ps-knob__cap"></div></div><span class="ps-knob__label">Comfortable</span></div>
        <div><div class="ps-knob ps--expanded" role="slider" tabindex="0" aria-label="Expanded knob" aria-valuemin="0" aria-valuemax="100" aria-valuenow="85" style="--ps-knob-value:85"><div class="ps-knob__ring"></div><div class="ps-knob__indicator"></div><div class="ps-knob__cap"></div></div><span class="ps-knob__label">Expanded</span></div>
      </div>`,
    ),
    'Components · Inputs',
  );
}
