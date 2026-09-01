import { psComponent, psSection } from '../../lib/plantasonic-ui';

export function renderPsInstrument(): string {
  return psSection(
    'Displays & Meters',
    'Timing readouts and level metering — visual reference only, values come from the application.',
    [tempoDisplay(), timeDisplay(), levelMeter(), stereoMeter(), cpuMeter()].join(''),
    'Components · Instrument',
  );
}

function tempoDisplay(): string {
  return psComponent({
    name: 'Tempo Display',
    purpose: 'Show the current BPM where the performer glances, not stares.',
    description: 'Monospace tempo readout on an input surface, tabular numerals.',
    usage: 'Place in the transport bar or dock. Update text from application state.',
    tokens: ['--ds-font-family-mono', '--ds-color-surface-input'],
    a11y: ['aria-live="polite" in apps when tempo changes discretely', 'label the unit (BPM) in the text itself'],
    dos: [
      'Keep the BPM unit inside the display text so the number is never ambiguous',
      'Use one decimal at most — 128.0, not 128.0421',
    ],
    donts: [
      'Animate tempo changes with easing — the readout snaps to the new value',
      'Style as a button — if tempo is editable, pair the display with a numeric input or tap control',
    ],
  }, `<span class="ps-tempo-display">128.0 BPM</span>`);
}

function timeDisplay(): string {
  return psComponent({
    name: 'Time Display',
    purpose: 'Show transport position as a stable timecode.',
    description: 'Monospace timecode; fixed field widths prevent jitter while running.',
    usage: 'Place beside the tempo display in the transport. Update from the audio clock.',
    tokens: ['--ds-font-family-mono', '--ds-color-surface-input'],
    a11y: ['aria-live="off" while running — announce only on pause or seek'],
    dos: [
      'Zero-pad every field (01:04.8, not 1:4.8) so width never changes during playback',
      'Pick one time format per application (min:sec.tenths or bars.beats) and keep it',
    ],
    donts: [
      'Feed a running timecode through aria-live — it floods screen readers',
      'Truncate to fit — if space is short, drop precision, not digits mid-field',
    ],
  }, `<span class="ps-time-display">00:42.016</span>`);
}

function levelMeter(): string {
  return psComponent({
    name: 'Level Meter',
    purpose: 'Single-channel level visualization — instant, peripheral, non-interactive.',
    description: 'Horizontal meter bar; the fill width tracks the level.',
    usage: 'Set the width on ps-meter__bar inline or via a CSS variable from the audio engine.',
    tokens: ['--ds-color-primary', '--ds-color-surface-sunken', '--ds-transition-fast'],
    a11y: ['role="meter" with aria-valuenow/min/max', 'aria-label naming the channel'],
    dos: [
      'Use the fast transition token so the meter feels live without smearing',
      'Keep meters in the primary green — level is signal, not status',
    ],
    donts: [
      'Make a meter clickable — metering is read-only; gain is a slider next to it',
      'Add warning color zones ad hoc — if clipping matters, use the status tokens deliberately',
    ],
  }, `<div class="ps-meter" role="meter" aria-valuenow="65" aria-valuemin="0" aria-valuemax="100" aria-label="Output level"><div class="ps-meter__bar" style="width:65%"></div></div>`);
}

function stereoMeter(): string {
  return psComponent({
    name: 'Stereo Meter',
    purpose: 'Dual-channel level pair for stereo outputs.',
    description: 'L/R meter rows in a tight grid.',
    usage: 'Use ps-meter--stereo wrapping two meters; label channels L and R.',
    tokens: ['--ds-color-primary', '--ds-color-surface-sunken'],
    a11y: ['one labeled role="meter" per channel, or a single labeled group with aria-valuetext'],
    dos: [
      'Keep the two bars the same length and adjacent — imbalance must be readable instantly',
      'Label the channels once (L/R) outside the bars',
    ],
    donts: [
      'Sum stereo into one bar and call it stereo — mono metering is a different component',
    ],
  }, `<div class="ps-meter ps-meter--stereo"><div class="ps-meter" aria-hidden="true"><div class="ps-meter__bar" style="width:80%"></div></div><div class="ps-meter" aria-hidden="true"><div class="ps-meter__bar" style="width:55%"></div></div></div>`);
}

function cpuMeter(): string {
  return psComponent({
    name: 'CPU Meter',
    purpose: 'Performance headroom indicator — warns before audio glitches do.',
    description: 'Warning-colored meter variant with a percentage readout.',
    usage: 'Place in the dock status area; update at a low rate (2–4 Hz).',
    tokens: ['--ds-color-warning', '--ds-color-surface-sunken'],
    a11y: ['aria-label="CPU usage"', 'adjacent text percentage — never color alone'],
    dos: [
      'Pair the bar with a mono percentage so the value survives color-blind viewing',
      'Update slowly — a CPU meter refreshing at 60fps is itself a CPU cost',
    ],
    donts: [
      'Use the error color for normal headroom display — warning is the ceiling here',
      'Hide the meter in performance mode if the app can glitch — headroom is performance-critical information',
    ],
  }, `<div class="d-flex align-items-center gap-2"><div class="ps-meter ps-meter--cpu" style="max-width:12rem;flex:1"><div class="ps-meter__bar" style="width:38%"></div></div><span class="small text-muted font-monospace">38%</span></div>`);
}
