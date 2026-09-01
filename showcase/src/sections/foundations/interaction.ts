import { getComputedVar } from '../../lib/tokens';
import { demoCard, docBlock, keyboardTable, sectionHeader } from '../../lib/ui';

const GLOBAL_SHORTCUTS = [
  { keys: '⌘K / Ctrl+K', action: 'Open command palette' },
  { keys: '/', action: 'Focus search' },
  { keys: 'Escape', action: 'Close palette / dismiss overlay / blur search' },
  { keys: '↑ / ↓', action: 'Navigate search and palette results' },
  { keys: 'Tab / Shift+Tab', action: 'Move focus through shell regions in document order' },
];

const COMPONENT_KEYS: Array<[component: string, keys: string, notes: string]> = [
  ['Knob', '<kbd>↑</kbd>/<kbd>↓</kbd> ±1 step · <kbd>Shift</kbd>+arrow fine step · <kbd>Home</kbd>/<kbd>End</kbd> min/max · <kbd>PgUp</kbd>/<kbd>PgDn</kbd> large step', 'role="slider" with aria-valuenow/min/max'],
  ['Slider', '<kbd>↑</kbd>/<kbd>↓</kbd> or <kbd>←</kbd>/<kbd>→</kbd> ±1 step · <kbd>Shift</kbd>+arrow fine step · <kbd>Home</kbd>/<kbd>End</kbd> min/max · <kbd>PgUp</kbd>/<kbd>PgDn</kbd> large step', 'role="slider"; vertical sliders use ↑/↓ only'],
  ['Transport', '<kbd>Space</kbd> play/pause · <kbd>Enter</kbd> activate focused button · <kbd>←</kbd>/<kbd>→</kbd> move between buttons', 'role="toolbar"; toggles expose aria-pressed'],
  ['Toggle', '<kbd>Space</kbd> toggle', 'role="switch" with aria-checked'],
  ['Segmented control', '<kbd>←</kbd>/<kbd>→</kbd> move selection (roving tabindex) · <kbd>Space</kbd>/<kbd>Enter</kbd> select', 'role="radiogroup"'],
  ['Stepper', '<kbd>Tab</kbd> between −/+ buttons · <kbd>Enter</kbd>/<kbd>Space</kbd> activate', 'aria-label on each button, aria-live on value'],
  ['Piano keyboard', '<kbd>←</kbd>/<kbd>→</kbd> move between keys (roving tabindex) · <kbd>Enter</kbd>/<kbd>Space</kbd> play note', 'each key is a button with a note-name aria-label'],
  ['Command palette', '<kbd>↑</kbd>/<kbd>↓</kbd> results · <kbd>Enter</kbd> run · <kbd>Escape</kbd> close', 'role="dialog" aria-modal'],
  ['Panels', '<kbd>Enter</kbd>/<kbd>Space</kbd> on header collapses/expands', 'header is a focusable control'],
  ['Dialogs', '<kbd>Escape</kbd> close · focus trapped inside · focus returns to trigger on close', 'Bootstrap modal behavior'],
];

export function renderInteraction(): string {
  const touchTarget = getComputedVar('--ps-touch-target');
  const touchLarge = getComputedVar('--ps-touch-target-large');

  return `
    ${sectionHeader('Interaction', 'Keyboard behavior, focus rules, and touch-target requirements for every interactive component.', 'Foundations')}
    ${docBlock({
      purpose: 'Guarantee that every control is operable by keyboard and comfortable by touch — before any visual polish.',
      usage: 'Implement the global map in the shell and the per-component contracts in application logic. The design system provides the visual states; apps provide the event handling.',
      dos: [
        'Give every interactive element a visible :focus-visible ring (--ds-shadow-focus)',
        'Meet the 44px minimum touch target on every control, 52px for primary touch controls',
        'Return focus to the triggering element when an overlay closes',
      ],
      donts: [
        'Bind global shortcuts inside components — the shell owns the global map',
        'Trap focus anywhere except modal dialogs and the command palette',
        'Rely on hover as the only path to an action',
      ],
      implementationNotes: ['Global shortcuts: bindGlobalNavigationShortcuts() in app bootstrap'],
    })}
    ${keyboardTable(GLOBAL_SHORTCUTS, 'Global keyboard map')}
    ${demoCard(
      'Per-component keyboard summary',
      `<div class="table-responsive"><table class="table table-sm mb-0">
        <thead><tr><th style="width:11rem">Component</th><th>Keys</th><th style="width:18rem">ARIA contract</th></tr></thead>
        <tbody>${COMPONENT_KEYS.map(([c, k, n]) => `<tr><td class="fw-semibold small">${c}</td><td class="small">${k}</td><td class="small text-muted"><code>${n}</code></td></tr>`).join('')}</tbody>
      </table></div>`,
    )}
    ${demoCard(
      'Touch targets',
      `<div class="row g-3 align-items-end">
        <div class="col-auto text-center">
          <div class="ds-touch-demo" style="width:var(--ps-touch-target);height:var(--ps-touch-target)"></div>
          <div class="ds-type-overline mt-2">Minimum</div>
          <code class="small">--ps-touch-target · ${touchTarget} (44px)</code>
        </div>
        <div class="col-auto text-center">
          <div class="ds-touch-demo ds-touch-demo--large" style="width:var(--ps-touch-target-large);height:var(--ps-touch-target-large)"></div>
          <div class="ds-type-overline mt-2">Primary touch controls</div>
          <code class="small">--ps-touch-target-large · ${touchLarge} (52px)</code>
        </div>
      </div>
      <ul class="small text-secondary mt-3 mb-0">
        <li>Every tappable control meets the 44px minimum — including icon-only buttons whose glyph is smaller.</li>
        <li>Transport buttons, knobs, and other primary performance controls use the 52px large target.</li>
        <li>On mobile, dock controls may use <code>btn-sm</code> visuals but the hit area keeps the minimum target.</li>
      </ul>`,
      ['--ps-touch-target', '--ps-touch-target-large'],
    )}
    ${demoCard(
      'Try it',
      `<p class="small text-muted mb-2">Tab through — every control shows a visible focus ring.</p>
       <button type="button" class="btn btn-primary btn-sm me-2">Button</button>
       <input class="form-control form-control-sm d-inline-block w-auto me-2" placeholder="Input" aria-label="Focus demo input" />
       <div class="ps-toggle ps-toggle--on d-inline-flex" role="switch" aria-checked="true" tabindex="0"><div class="ps-toggle__track"><div class="ps-toggle__thumb"></div></div><span class="ps-toggle__label">Toggle</span></div>`,
      ['--ds-shadow-focus', '--ds-color-border-focus'],
    )}`;
}
