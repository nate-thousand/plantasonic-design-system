import { psComponent, psSection } from '../../lib/plantasonic-ui';

export function renderPsMidi(): string {
  return psSection(
    'MIDI',
    'MIDI status and activity UI — visual reference only, no Web MIDI implementation.',
    [midiStatus(), deviceCard(), learnIndicator(), activityIndicator(), velocityMeter(), aftertouchIndicator()].join(''),
    'Components · Instrument',
  );
}

function midiStatus(): string {
  return psComponent({
    name: 'MIDI Status',
    purpose: 'Report MIDI connection state at a glance without demanding attention.',
    description: 'Status dot + text label pattern.',
    usage: 'Combine ps-status-dot with adjacent text in the dock status area.',
    tokens: ['--ds-color-success', '--ds-color-text-secondary'],
    a11y: ['text label is required — the dot color is never the only channel'],
    dos: [
      'State the device count in the label ("2 devices") so reconnects are verifiable',
      'Use success green for connected, muted for none — reserve error red for failures',
    ],
    donts: [
      'Pulse the dot while everything is fine — animation implies change',
      'Truncate the label to just the dot on mobile — shorten the text instead',
    ],
  }, `<div class="d-flex align-items-center gap-2"><span class="ps-status-dot ps-status-dot--active"></span><span class="small">MIDI connected · 2 devices</span></div>`);
}

function deviceCard(): string {
  return psComponent({
    name: 'MIDI Device Card',
    purpose: 'Represent one connected MIDI device as a selectable target.',
    description: 'Selectable card with device name and port metadata; ps-is-selected marks the active device.',
    usage: 'List one card per port in settings or the MIDI panel.',
    tokens: ['--ds-color-surface-card', '--ds-color-border-focus', '--ds-shadow-glow-accent'],
    a11y: ['button or option role', 'aria-selected on the active device', 'device name as the accessible name'],
    dos: [
      'Show the port direction and channel in the meta line — same-named devices are common',
      'Mark selection with the focus border + glow, consistent with preset cards',
    ],
    donts: [
      'Auto-select a device without reflecting it here — the card is the source of truth for routing',
      'Hide disconnected devices instantly — show them dimmed briefly so unplugs are diagnosable',
    ],
  }, `<div class="ps-midi-card ps-is-selected" tabindex="0"><div class="ps-midi-card__name">Arturia KeyLab 61</div><div class="ps-midi-card__meta">Input · Channel 1</div></div>`);
}

function learnIndicator(): string {
  return psComponent({
    name: 'MIDI Learn Indicator',
    purpose: 'Make MIDI-learn mode unmistakable while it is armed.',
    description: 'Pulsing dashed-border badge; the animation stops under reduced motion.',
    usage: 'Show while learn mode waits for input; dismiss on capture or Escape.',
    tokens: ['--ds-color-border-focus', '--ds-color-text-accent'],
    a11y: ['aria-live="assertive" when learn starts', 'Escape cancels learn mode'],
    dos: [
      'Tell the performer what to do next ("move a control") — learn mode is a waiting state',
      'Clear the indicator the moment a control is captured, and confirm what was mapped',
    ],
    donts: [
      'Leave learn armed silently in the background — it captures whatever moves next',
      'Reuse this treatment for anything that is not an armed capture state',
    ],
  }, `<span class="ps-midi-learn">MIDI Learn — move a control</span>`);
}

function activityIndicator(): string {
  return psComponent({
    name: 'MIDI Activity Indicator',
    purpose: 'Show that MIDI traffic is flowing — a heartbeat, not a value.',
    description: 'Animated bar cluster; purely decorative signal presence.',
    usage: 'Place beside the MIDI status text. Hide or freeze under reduced motion.',
    tokens: ['--ds-color-primary'],
    a11y: ['aria-hidden="true" — pair with the text status for screen readers'],
    dos: [
      'Keep it small and peripheral — activity is ambient information',
      'Freeze the animation under prefers-reduced-motion; the static bars still read as "present"',
    ],
    donts: [
      'Encode note or channel data in the bars — this indicator only means "traffic"',
      'Show activity animation when no device is connected',
    ],
  }, `<div class="ps-midi-activity" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>`);
}

function velocityMeter(): string {
  return psComponent({
    name: 'Velocity Meter',
    purpose: 'Show the intensity of the most recent note.',
    description: 'Narrow vertical meter with a mono velocity readout.',
    usage: 'Use a ps-meter in a narrow column; update per note-on.',
    tokens: ['--ds-color-primary', '--ds-color-surface-sunken'],
    a11y: ['aria-valuetext with the velocity number', 'adjacent mono text mirrors the value'],
    dos: [
      'Pair the bar with the numeric value — velocity differences of 10 are invisible in a 4rem bar',
      'Let the bar decay smoothly but snap the number instantly',
    ],
    donts: [
      'Use for aftertouch — pressure is continuous and gets the chip pattern below',
    ],
  }, `<div class="d-flex align-items-end gap-2"><div class="ps-meter" style="width:1.5rem;height:4rem"><div class="ps-meter__bar" style="width:100%;height:82%"></div></div><span class="small font-monospace">vel 104</span></div>`);
}

function aftertouchIndicator(): string {
  return psComponent({
    name: 'Aftertouch Indicator',
    purpose: 'Show poly/channel pressure as a labeled live value.',
    description: 'Parameter-chip style pressure readout.',
    usage: 'Use the ps-param-chip pattern with a normalized 0–1 value.',
    tokens: ['--ds-color-text-accent', '--ds-color-surface-overlay'],
    a11y: ['visible "Aftertouch" label', 'aria-live="off" — pressure streams continuously'],
    dos: [
      'Normalize to 0–1 with two decimals so the chip width stays fixed',
      'Show 0.00 rather than hiding the chip when idle — presence teaches the feature exists',
    ],
    donts: [
      'Announce streaming pressure via aria-live',
      'Promote to a meter bar — pressure is a value the performer reads, not level to monitor',
    ],
  }, `<span class="ps-param-chip"><span>Aftertouch</span><span class="ps-param-chip__value">0.64</span></span>`);
}
