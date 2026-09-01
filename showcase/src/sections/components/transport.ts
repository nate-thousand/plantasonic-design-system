import { icon } from '../../lib/icons';
import { psComponent, psSection, stateCell } from '../../lib/plantasonic-ui';

function tbtn(name: string, label: string, cls = '', attrs = ''): string {
  return `<button type="button" class="ps-transport-btn ${cls}" aria-label="${label}" ${attrs}>${icon(name)}</button>`;
}

const ANATOMY_SVG = `
<svg viewBox="0 0 440 170" role="img" aria-label="Transport bar anatomy: container, primary play, toggle buttons, record, tempo display, time display" style="max-width:28rem;width:100%">
  <style>.an-t{font-family:var(--ds-font-family-mono);font-size:11px;fill:var(--ds-color-text-secondary)}.an-n{font-family:var(--ds-font-family-mono);font-size:10px;fill:var(--ds-color-text-on-primary)}.an-l{stroke:var(--ds-color-border-strong);stroke-width:1;stroke-dasharray:3 3}.an-c{fill:var(--ds-color-primary)}</style>
  <!-- container -->
  <rect x="12" y="30" width="416" height="56" rx="8" fill="var(--ds-color-surface-dock)" stroke="var(--ds-color-border-default)"/>
  <!-- play (primary) -->
  <rect x="24" y="40" width="36" height="36" rx="6" fill="var(--ds-color-primary)"/>
  <path d="M 38 50 L 52 58 L 38 66 Z" fill="var(--ds-color-text-on-primary)"/>
  <!-- pause -->
  <rect x="66" y="40" width="36" height="36" rx="6" fill="var(--ds-color-surface-raised)" stroke="var(--ds-color-border-default)"/>
  <rect x="78" y="50" width="4" height="16" fill="var(--ds-color-text-primary)"/><rect x="86" y="50" width="4" height="16" fill="var(--ds-color-text-primary)"/>
  <!-- stop -->
  <rect x="108" y="40" width="36" height="36" rx="6" fill="var(--ds-color-surface-raised)" stroke="var(--ds-color-border-default)"/>
  <rect x="119" y="51" width="14" height="14" fill="var(--ds-color-text-primary)"/>
  <!-- record -->
  <rect x="150" y="40" width="36" height="36" rx="6" fill="var(--ds-color-surface-raised)" stroke="var(--ds-color-error)"/>
  <circle cx="168" cy="58" r="7" fill="var(--ds-color-error)"/>
  <!-- tempo -->
  <rect x="206" y="44" width="94" height="28" rx="4" fill="var(--ds-color-surface-input)" stroke="var(--ds-color-border-subtle)"/>
  <text x="253" y="62" text-anchor="middle" class="an-t">120 BPM</text>
  <!-- time -->
  <rect x="310" y="44" width="104" height="28" rx="4" fill="var(--ds-color-surface-input)" stroke="var(--ds-color-border-subtle)"/>
  <text x="362" y="62" text-anchor="middle" class="an-t">01:24.8</text>
  <!-- callouts -->
  <line x1="42" y1="86" x2="42" y2="108" class="an-l"/><circle cx="42" cy="118" r="9" class="an-c"/><text x="42" y="121.5" text-anchor="middle" class="an-n">1</text><text x="56" y="121.5" class="an-t">primary action (play)</text>
  <line x1="126" y1="86" x2="200" y2="140" class="an-l"/><circle cx="208" cy="146" r="9" class="an-c"/><text x="208" y="149.5" text-anchor="middle" class="an-n">2</text><text x="222" y="149.5" class="an-t">secondary transport buttons</text>
  <line x1="168" y1="40" x2="168" y2="16" class="an-l"/><circle cx="168" cy="12" r="9" class="an-c"/><text x="168" y="15.5" text-anchor="middle" class="an-n">3</text><text x="182" y="15.5" class="an-t">record (error accent)</text>
  <line x1="253" y1="72" x2="290" y2="108" class="an-l"/><circle cx="296" cy="114" r="9" class="an-c"/><text x="296" y="117.5" text-anchor="middle" class="an-n">4</text><text x="310" y="117.5" class="an-t">tempo display</text>
  <line x1="362" y1="40" x2="362" y2="16" class="an-l"/><circle cx="362" cy="12" r="9" class="an-c"/><text x="376" y="15.5" class="an-t">time display</text><text x="362" y="15.5" text-anchor="middle" class="an-n">5</text>
</svg>`;

export function renderPsTransport(): string {
  return psSection(
    'Transport',
    'The playback control strip — play, pause, stop, record, and the mono displays that anchor the dock.',
    psComponent(
      {
        name: 'Transport Bar',
        purpose: 'One canonical place to control playback. The transport lives in the dock and persists at every breakpoint.',
        description: 'Dock-height toolbar composing ps-transport-btn buttons with tempo and time displays. Toggling buttons (play/pause, record) expose aria-pressed.',
        usage: 'Compose ps-transport-btn and the display components inside ps-transport. Applications own the playback state machine; the design system owns the visuals and states.',
        states: ['default', 'hover', 'focus', 'active (aria-pressed)', 'disabled'],
        tokens: ['--ps-dock-height', '--ds-color-surface-dock', '--ds-color-primary', '--ds-color-error', '--ps-touch-target', '--ds-shadow-glow-accent'],
        a11y: ['role="toolbar" with aria-label on the bar', 'aria-label on every icon-only button', 'aria-pressed on play/pause/record toggles', 'arrow-key roving focus inside the toolbar'],
        dos: [
          'Keep exactly one primary (green) action — play. Everything else stays on raised surfaces',
          'Reserve the error accent for record and only record — red means "capturing"',
          'Keep the transport visible at every breakpoint; shrink visuals, never the hit areas',
        ],
        donts: [
          'Add non-transport actions (save, settings) into the transport bar — it is a playback surface',
          'Show glow (--ds-shadow-glow-accent) on more than the currently engaged toggle',
          'Replace the icons with Unicode glyphs — use the vendored Phosphor set',
        ],
        anatomy: ANATOMY_SVG,
        statesDemo: [
          stateCell('default', tbtn('play', 'Play', '', 'aria-pressed="false"')),
          stateCell('hover', tbtn('play', 'Play', 'ds-sim-hover', 'aria-pressed="false"')),
          stateCell('focus', tbtn('play', 'Play', 'ds-sim-focus', 'aria-pressed="false"')),
          stateCell('engaged', tbtn('play', 'Play', 'ps-transport-btn--primary', 'aria-pressed="true"')),
          stateCell('record armed', tbtn('record', 'Record', 'ps-transport-btn--record ps-transport-btn--active', 'aria-pressed="true"')),
          stateCell('disabled', tbtn('stop', 'Stop', '', 'disabled')),
        ].join(''),
        keyboard: [
          { keys: 'Space', action: 'Play / pause (global, when focus is not in a text input)' },
          { keys: 'Enter', action: 'Activate the focused transport button' },
          { keys: '← / →', action: 'Move focus between transport buttons (roving tabindex)' },
        ],
        code: `<div class="ps-transport" role="toolbar" aria-label="Transport">
  <button type="button" class="ps-transport-btn ps-transport-btn--primary"
          aria-label="Play" aria-pressed="true">
    <span class="ps-icon"><svg …></svg></span>
  </button>
  <button type="button" class="ps-transport-btn" aria-label="Pause" aria-pressed="false">
    <span class="ps-icon"><svg …></svg></span>
  </button>
  <button type="button" class="ps-transport-btn" aria-label="Stop">
    <span class="ps-icon"><svg …></svg></span>
  </button>
  <button type="button" class="ps-transport-btn ps-transport-btn--record"
          aria-label="Record" aria-pressed="false">
    <span class="ps-icon"><svg …></svg></span>
  </button>
  <span class="ps-tempo-display">120 BPM</span>
  <span class="ps-time-display">01:24.8</span>
</div>`,
      },
      `<div class="ps-transport" role="toolbar" aria-label="Transport demo">
        ${tbtn('skip-back', 'Skip back')}
        ${tbtn('play', 'Play', 'ps-transport-btn--primary', 'aria-pressed="true"')}
        ${tbtn('pause', 'Pause', '', 'aria-pressed="false"')}
        ${tbtn('stop', 'Stop')}
        ${tbtn('record', 'Record', 'ps-transport-btn--record', 'aria-pressed="false"')}
        ${tbtn('skip-forward', 'Skip forward')}
        <span class="ps-tempo-display">120 BPM</span>
        <span class="ps-time-display">01:24.8</span>
      </div>`,
    ),
    'Components · Actions',
  );
}
