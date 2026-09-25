import { psComponent, psSection } from '../../lib/plantasonic-ui';

export function renderPsTransport(): string {
  return psSection(
    'Transport & metering',
    'TP-7 keys and a mono readout, the compact bar for instrument shells, tempo and time displays, status dots, meters.',
    [transport(), transportBar(), readout(), tempoDisplay(), timeDisplay(), statusDot(), levelMeter(), stereoMeter(), cpuMeter()].join(''),
  );
}

const keys = (active = 'stop'): string => `
  <button type="button" class="ps-transport-btn${active === 'record' ? ' ps-transport-btn--record' : ''}" aria-label="Record" aria-pressed="${active === 'record'}"><span class="ps-transport-btn__rec"></span></button>
  <button type="button" class="ps-transport-btn${active === 'play' ? ' ps-transport-btn--active' : ''}" aria-label="Play" aria-pressed="${active === 'play'}"><span class="ps-transport-btn__play"></span></button>
  <button type="button" class="ps-transport-btn" aria-label="Pause"><span class="ps-transport-btn__pause"></span></button>
  <button type="button" class="ps-transport-btn${active === 'stop' ? ' ps-transport-btn--active' : ''}" aria-label="Stop" aria-pressed="${active === 'stop'}"><span class="ps-transport-btn__stop"></span></button>`;

function transport(): string {
  return psComponent({
    name: 'Transport',
    purpose: 'The play surface: flat black keys with cream glyphs, 4px apart.',
    description: 'A grid of equal keys; each key is 84px tall. Glyphs are CSS so they take the key colour.',
    usage: 'ps-transport > ps-transport-btn with a __rec / __play / __pause / __stop glyph. --active colours the glyph green, --record rust.',
    states: ['default', 'hover', 'active', 'record', 'disabled'],
    tokens: ['--ds-color-surface-stage', '--ds-color-text-inverse', '--ds-color-primary', '--ds-color-error'],
    a11y: ['aria-label per key', 'aria-pressed for the running state', 'keys are real buttons'],
  }, `<div class="ps-transport" role="group" aria-label="Transport" style="max-width:26rem">${keys('play')}</div>`);
}

function transportBar(): string {
  return psComponent({
    name: 'Transport Bar',
    purpose: 'The same keys at touch-target size for an instrument shell or a phone panel.',
    description: 'A flex row; displays are pushed to the right by ps-transport__displays.',
    usage: 'ps-transport ps-transport--bar (or data-ps-transport-bar from plantasonic-design-system/instrument). Add __displays for tempo / time.',
    tokens: ['--ps-touch-target', '--ds-color-surface-stage'],
    a11y: ['role="group" with aria-label', 'displays are aria-live="polite" in apps'],
  }, `<div class="ps-transport ps-transport--bar" role="group" aria-label="Transport" style="max-width:32rem">${keys('play')}<div class="ps-transport__displays"><div class="ps-tempo-display">120 BPM</div><div class="ps-time-display">00:14.2</div></div></div>`);
}

function readout(): string {
  return psComponent({
    name: 'Transport Readout',
    purpose: 'A small black mono readout beside the keys: what is loaded and what it is doing.',
    description: 'Two lines of DM Mono, uppercase, on the same black as the keys.',
    usage: 'ps-transport__readout as the last cell of a ps-transport. The site hides it below 992px; instruments override that.',
    tokens: ['--ds-font-family-mono', '--ds-color-surface-stage'],
    a11y: ['Plain text; aria-live="polite" when the mode changes'],
  }, `<div class="ps-transport" role="group" aria-label="Transport" style="max-width:28rem">${keys('stop')}<div class="ps-transport__readout"><span>Flowers</span><span>0.02.084</span></div></div>`);
}

function tempoDisplay(): string {
  return psComponent({ name: 'Tempo Display', purpose: 'Show current BPM.', description: 'Monospace tempo readout on the input surface.', usage: 'ps-tempo-display', tokens: ['--ds-font-family-mono', '--ds-color-surface-input'], a11y: ['aria-live="polite" in apps'] },
    `<span class="ps-tempo-display">128.0 BPM</span>`);
}

function timeDisplay(): string {
  return psComponent({ name: 'Time Display', purpose: 'Show transport position.', description: 'Monospace timecode.', usage: 'ps-time-display', tokens: ['--ds-font-family-mono'], a11y: ['aria-live="off" unless actively changing'] },
    `<span class="ps-time-display">00:42.016</span>`);
}

function statusDot(): string {
  return psComponent({ name: 'Status Dot', purpose: 'Show system or connection state at a glance.', description: 'A 0.5rem dot; the editorial .ps-status ring is the larger labelled form.', usage: 'ps-status-dot + --active / --warning / --error, always beside text.', tokens: ['--ds-color-success', '--ds-color-warning', '--ds-color-error'], a11y: ['Never colour alone; the adjacent text carries the meaning'] },
    `<div class="d-flex gap-4 align-items-center flex-wrap">
      <span class="d-inline-flex align-items-center gap-2"><span class="ps-status-dot ps-status-dot--active"></span><span class="small">Running</span></span>
      <span class="d-inline-flex align-items-center gap-2"><span class="ps-status-dot ps-status-dot--warning"></span><span class="small">CPU high</span></span>
      <span class="d-inline-flex align-items-center gap-2"><span class="ps-status-dot ps-status-dot--error"></span><span class="small">No MIDI</span></span>
      <span class="ps-status ps-status--live"><span class="ps-status__dot"></span>Ready</span>
    </div>`);
}

function levelMeter(): string {
  return psComponent({ name: 'Level Meter', purpose: 'Single-channel level visualization.', description: 'Horizontal meter bar.', usage: 'Set width on ps-meter__bar from the engine\'s getLevel() each frame.', tokens: ['--ds-color-primary', '--ds-color-surface-sunken'], a11y: ['role="meter"', 'aria-valuenow/min/max'] },
    `<div class="ps-meter" role="meter" aria-valuenow="65" aria-valuemin="0" aria-valuemax="100" aria-label="Output level"><div class="ps-meter__bar" style="width:65%"></div></div>`);
}

function stereoMeter(): string {
  return psComponent({ name: 'Stereo Meter', purpose: 'Dual-channel level visualization.', description: 'L/R meter pair.', usage: 'ps-meter--stereo', tokens: ['--ds-color-primary'], a11y: ['Label L/R channels'] },
    `<div class="ps-meter ps-meter--stereo"><div class="ps-meter" aria-hidden="true"><div class="ps-meter__bar" style="width:80%"></div></div><div class="ps-meter" aria-hidden="true"><div class="ps-meter__bar" style="width:55%"></div></div></div>`);
}

function cpuMeter(): string {
  return psComponent({ name: 'CPU Meter', purpose: 'Performance load indicator.', description: 'Warning-coloured bar; pair with the engine\'s setPolyphony as the phone CPU knob.', usage: 'ps-meter--cpu', tokens: ['--ds-color-warning'], a11y: ['aria-label="CPU usage"'] },
    `<div class="d-flex align-items-center"><div class="ps-meter ps-meter--cpu" style="width:12rem"><div class="ps-meter__bar" style="width:38%"></div></div><span class="small text-muted ms-2">38%</span></div>`);
}
