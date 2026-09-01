import { psComponent, psSection } from '../../lib/plantasonic-ui';

export function renderPsControls(): string {
  return psSection(
    'Controls',
    'Tactile instrument controls — toggles, segmented modes, steppers, and parameter inputs. Knob and Slider have dedicated spec pages.',
    [toggle(), segmented(), buttonGroup(), stepper(), numericInput(), paramChip(), valueDisplay()].join(''),
    'Components · Inputs',
  );
}

function toggle(): string {
  return psComponent({
    name: 'Toggle',
    purpose: 'Binary on/off control with instrument feel — one flick, immediate state.',
    description: 'Custom toggle distinct from the Bootstrap switch; the track fills with the primary green when on.',
    usage: 'Use for persistent on/off settings the performer flips mid-session: sync, loop, bypass. Add ps-toggle--on (or aria-pressed) for the on state.',
    states: ['off', 'on', 'disabled'],
    tokens: ['--ds-color-primary', '--ds-color-surface-input', '--ps-touch-target'],
    a11y: ['role="switch"', 'aria-checked', 'Space toggles', 'visible text label'],
    dos: [
      'Use a toggle for state that stays set (sync on, loop on) — the track color reports the state at a glance',
      'Keep the label outside the track; the control never carries text inside it',
      'Meet --ps-touch-target height even though the visual track is small',
    ],
    donts: [
      'Use a toggle to trigger an action — actions are buttons',
      'Pair with a Bootstrap form-switch in the same view — one switch idiom per surface',
      'Communicate the on state by color alone — the thumb position is the redundant channel',
    ],
  }, `<div class="d-flex gap-3"><div class="ps-toggle ps-toggle--on" role="switch" aria-checked="true" tabindex="0"><div class="ps-toggle__track"><div class="ps-toggle__thumb"></div></div><span class="ps-toggle__label">Sync</span></div>
    <div class="ps-toggle ps-is-disabled" role="switch" aria-checked="false"><div class="ps-toggle__track"><div class="ps-toggle__thumb"></div></div><span class="ps-toggle__label">Off</span></div></div>`);
}

function segmented(): string {
  return psComponent({
    name: 'Segmented Control',
    purpose: 'Mutually exclusive mode selection where all options stay visible.',
    description: 'Inline segmented button group; exactly one ps-segmented__item--selected at a time.',
    usage: 'Use for two to five short, stable modes (waveform, quantize division). More options than five — use a select.',
    states: ['default', 'selected', 'focus'],
    tokens: ['--ds-color-surface-overlay', '--ds-shadow-sm', '--ds-radius-sm'],
    a11y: ['role="radiogroup" with aria-label', 'roving tabindex on items', 'arrow keys move selection'],
    dos: [
      'Keep every option label to one short word — the row must scan as a unit',
      'Show the selected segment with surface + shadow, not just a text color change',
      'Use for modes that change behavior immediately, with no confirm step',
    ],
    donts: [
      'Use for on/off — a two-segment On|Off row is a toggle wearing a costume',
      'Let segments wrap to a second line — shorten labels or switch to a select',
      'Mix icons and text across segments — all text or all icons',
    ],
  }, `<div class="ps-segmented" role="radiogroup" aria-label="Waveform"><button type="button" class="ps-segmented__item ps-segmented__item--selected">Sine</button><button type="button" class="ps-segmented__item">Saw</button><button type="button" class="ps-segmented__item">Square</button></div>`);
}

function buttonGroup(): string {
  return psComponent({
    name: 'Button Group',
    purpose: 'Grouped related actions with shared chrome — a compact action cluster.',
    description: 'Bootstrap btn-group composing ps-transport-btn for instrument actions.',
    usage: 'Use when several sibling actions belong together spatially (quantize divisions, zoom presets).',
    tokens: ['--ds-color-surface-raised', '--ps-touch-target'],
    bootstrap: ['btn-group'],
    a11y: ['role="group" with aria-label', 'each button individually labeled'],
    dos: [
      'Group only actions that operate on the same subject — proximity implies relation',
      'Mark the engaged option with ps-transport-btn--active when the group is exclusive',
    ],
    donts: [
      'Group more than five buttons — use a segmented control or menu instead',
      'Mix primary and raised buttons inside one group — the group shares one visual weight',
    ],
  }, `<div class="btn-group" role="group" aria-label="Quantize"><button type="button" class="ps-transport-btn ps-transport-btn--active">1/4</button><button type="button" class="ps-transport-btn">1/8</button><button type="button" class="ps-transport-btn">1/16</button></div>`);
}

function stepper(): string {
  return psComponent({
    name: 'Stepper',
    purpose: 'Increment/decrement for small discrete ranges where precision beats speed.',
    description: 'Compact −/+ control with a centered tabular value.',
    usage: 'Use for small integer ranges (octave, voice count, bar length). Wire click and key handlers in the application layer.',
    tokens: ['--ps-touch-target', '--ds-color-surface-raised', '--ds-font-family-mono'],
    a11y: ['aria-label on the − and + buttons', 'aria-live="polite" on the value', 'buttons disabled at range ends'],
    dos: [
      'Use when the range is roughly ±12 steps or fewer — beyond that a slider or numeric input is faster',
      'Disable the − button at minimum and + at maximum so the boundary is visible',
      'Show the value in mono with tabular-nums',
    ],
    donts: [
      'Use for continuous parameters — that is a knob or slider',
      'Hide the current value between the buttons — the readout is the point',
    ],
  }, `<div class="ps-stepper"><button type="button" class="ps-stepper__btn" aria-label="Decrease">−</button><span class="ps-stepper__value">4</span><button type="button" class="ps-stepper__btn" aria-label="Increase">+</button></div>`);
}

function numericInput(): string {
  return psComponent({
    name: 'Numeric Input',
    purpose: 'Direct numeric entry when the performer knows the exact value.',
    description: 'Bootstrap form-control with mono tabular numerals.',
    usage: 'Use for typed precision (BPM, sample rate). Use inputmode="decimal" for mobile keypads.',
    tokens: ['--ds-color-surface-input', '--ds-font-family-mono'],
    bootstrap: ['form-control'],
    a11y: ['associated <label>', 'input type="number" with min/max', 'aria-describedby for units'],
    dos: [
      'Set min/max so typed values clamp to the parameter range',
      'Keep the field just wide enough for the longest legal value',
    ],
    donts: [
      'Use as the only path to a performance parameter — typing mid-set is a last resort, pair with a knob or slider',
      'Accept unitless ambiguity — show the unit adjacent to the field',
    ],
  }, `<label class="form-label" for="ps-num">BPM</label><input id="ps-num" type="number" class="form-control font-monospace" value="120" min="40" max="240" style="max-width:6rem" />`);
}

function paramChip(): string {
  return psComponent({
    name: 'Parameter Chip',
    purpose: 'Compact label + value pair for dense parameter rows.',
    description: 'Inline chip showing a parameter name and its current value; clicking focuses the associated control.',
    usage: 'Use in inspector summaries and HUD readouts where full controls would not fit.',
    tokens: ['--ds-color-text-accent', '--ds-color-surface-overlay'],
    a11y: ['render as a button with an aria-label naming parameter and value', 'focus moves to the real control on activation'],
    dos: [
      'Keep the value in the accent color and the name in muted text — the value is the payload',
      'Use as a shortcut to the real control, never as the only editing surface',
    ],
    donts: [
      'Stack more than one value inside a chip — one parameter, one chip',
      'Use chips for status (connected, playing) — that is a status dot with text',
    ],
  }, `<button type="button" class="ps-param-chip"><span>Detune</span><span class="ps-param-chip__value">+7¢</span></button>`);
}

function valueDisplay(): string {
  return psComponent({
    name: 'Value Display',
    purpose: 'Read-only numeric or text readout for live values.',
    description: 'Monospace tabular display in compact, default, and expanded sizes.',
    usage: 'Update the text from application state; the component carries no logic. Use aria-live="polite" when changes matter to a screen reader.',
    variants: ['compact', 'default', 'expanded'],
    tokens: ['--ds-font-family-mono', '--ds-color-text-primary'],
    a11y: ['aria-live="polite" when the value changes meaningfully', 'aria-live="off" for continuously streaming values'],
    dos: [
      'Use tabular-nums mono so streaming values do not jitter horizontally',
      'Pick one size per context and keep it — mixed display sizes read as hierarchy',
    ],
    donts: [
      'Make a display interactive — if the value is editable, it is a numeric input',
      'Announce continuously streaming values via aria-live — that floods screen readers',
    ],
  }, `<div class="d-flex gap-4 align-items-baseline"><span class="ps-value-display ps-value-display--compact">0.72</span><span class="ps-value-display">120.00</span><span class="ps-value-display ps-value-display--expanded">440</span></div>`);
}
