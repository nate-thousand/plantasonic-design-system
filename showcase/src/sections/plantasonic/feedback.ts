import { icon } from '../../lib/icons';
import { psComponent, psSection } from '../../lib/plantasonic-ui';

export function renderPsFeedback(): string {
  return psSection(
    'Status & Notifications',
    'Ambient status, notifications, banners, loading skeletons, and empty states.',
    [statusDot(), notification(), banner(), skeleton(), emptyState()].join(''),
    'Components · Feedback',
  );
}

function statusDot(): string {
  return psComponent({
    name: 'Status Dot',
    purpose: 'Smallest possible status signal — system state in eight pixels.',
    description: 'Colored dot with modifiers for active (success), warning, and error; active glows softly.',
    usage: 'Always pair with adjacent text. Use in the dock status area, device cards, and list rows.',
    states: ['neutral', 'active', 'warning', 'error'],
    tokens: ['--ds-color-success', '--ds-color-warning', '--ds-color-error', '--ds-color-text-muted'],
    a11y: ['text label required — color is never the only channel', 'the dot itself is aria-hidden'],
    dos: [
      'Use status tokens strictly by meaning: success = running/connected, warning = degraded, error = failed',
      'Keep the dot at its token size — a bigger dot is not a more important status',
    ],
    donts: [
      'Use dots decoratively or as bullets — a dot always asserts a state',
      'Blink the dot for attention — escalate to a notification instead',
    ],
  }, `<div class="d-flex gap-4 align-items-center flex-wrap">
      <span class="d-inline-flex align-items-center gap-2"><span class="ps-status-dot ps-status-dot--active"></span><span class="small">Running</span></span>
      <span class="d-inline-flex align-items-center gap-2"><span class="ps-status-dot ps-status-dot--warning"></span><span class="small">CPU high</span></span>
      <span class="d-inline-flex align-items-center gap-2"><span class="ps-status-dot ps-status-dot--error"></span><span class="small">Engine stopped</span></span>
      <span class="d-inline-flex align-items-center gap-2"><span class="ps-status-dot"></span><span class="small">Idle</span></span>
    </div>`);
}

function notification(): string {
  return psComponent({
    name: 'Notification',
    purpose: 'Report a completed or required action without stealing the stage.',
    description: 'Raised surface with a primary-accent left rule and an optional dismiss control.',
    usage: 'Applications queue and dismiss; the design system provides the stateless surface. Content cap: two lines, verb-first (see Content).',
    tokens: ['--ds-color-surface-raised', '--ds-color-primary', '--ds-color-border-default'],
    a11y: ['role="status" for passive, role="alert" for urgent', 'dismiss button labeled "Dismiss notification"'],
    dos: [
      'Lead with the verb ("Saved…", "Reconnected…") — the first word is the message',
      'Auto-dismiss passive notifications; keep ones that require action until acted on',
      'Stack newest on top with token gaps, never overlapping the dock',
    ],
    donts: [
      'Exceed two lines — if it needs more, it is a dialog or a banner',
      'Use notifications for validation errors — those belong inline at the field',
    ],
  }, `<div class="d-flex flex-column gap-2" style="max-width:24rem">
      <div class="ps-notification small">Saved "Warm Dusk" to your presets.<button type="button" class="ps-notification__dismiss" aria-label="Dismiss notification">${icon('x', 'sm')}</button></div>
      <div class="ps-notification small">MIDI device reconnected.</div>
    </div>`);
}

function banner(): string {
  return psComponent({
    name: 'Banner',
    purpose: 'Persistent contextual message bound to a region, not a moment.',
    description: 'Quiet scrim surface with status-colored border variants.',
    usage: 'Place at the top of the affected region. Variants: default, --success, --warning, --error.',
    tokens: ['--ds-color-overlay-scrim-light', '--ds-color-warning', '--ds-color-error', '--ds-color-error-surface'],
    a11y: ['role="status"; error banners use role="alert"', 'include the next action as text or a link'],
    dos: [
      'Use a banner when the condition persists (offline, demo mode) — notifications are for events',
      'Follow the error formula: what happened + next action',
    ],
    donts: [
      'Stack multiple banners in one region — merge or prioritize',
      'Use the error variant for warnings to "make sure people see it" — severity inflation numbs',
    ],
  }, `<div class="d-flex flex-column gap-2">
      <div class="ps-banner small">Demo mode — changes are not saved.</div>
      <div class="ps-banner ps-banner--warning small">CPU above 80%. Close unused panels to free headroom.</div>
      <div class="ps-banner ps-banner--error small">Audio engine stopped. Restart it from the dock.</div>
    </div>`);
}

function skeleton(): string {
  return psComponent({
    name: 'Skeleton',
    purpose: 'Show the shape of loading content so layout never jumps.',
    description: 'Shimmering placeholder bars; shimmer stops under reduced motion.',
    usage: 'Mirror the final layout with --short/--medium width variants while data loads.',
    tokens: ['--ds-color-surface-input', '--ds-color-surface-overlay', '--ds-ease-in-out'],
    a11y: ['container gets aria-busy="true"', 'skeletons themselves are aria-hidden'],
    dos: [
      'Match skeleton dimensions to the real content — the point is zero layout shift',
      'Use for loads longer than ~300ms; flashing skeletons on instant loads adds noise',
    ],
    donts: [
      'Skeleton the whole page for a partial refresh — scope to the loading region',
      'Keep shimmering forever — after a timeout, resolve to an error banner with a next action',
    ],
  }, `<div style="max-width:20rem" aria-busy="true">
      <div class="ps-skeleton mb-2"></div>
      <div class="ps-skeleton ps-skeleton--medium mb-2"></div>
      <div class="ps-skeleton ps-skeleton--short"></div>
    </div>`);
}

function emptyState(): string {
  return psComponent({
    name: 'Empty State',
    purpose: 'Turn "nothing here" into a next step.',
    description: 'Centered muted block: title, one sentence, one primary action (see Content formula).',
    usage: 'Use wherever a list or grid can be empty: presets, devices, workspaces.',
    tokens: ['--ds-color-text-muted', '--ds-color-text-secondary', '--ds-space-48'],
    a11y: ['title is a real heading in the page outline', 'the action is a normal focusable button'],
    dos: [
      'Name what is missing plainly ("No presets yet") and offer exactly one primary action',
      'Keep it quiet — muted text on the existing surface, no illustration noise',
    ],
    donts: [
      'Offer three competing actions — one primary, everything else lives elsewhere',
      'Use humor or apology copy — see the Content page formulas',
    ],
  }, `<div class="ps-empty-state" style="max-width:22rem;margin:0 auto">
      <div class="ps-empty-state__title">No presets yet</div>
      <p class="small mb-3">Saved presets appear here.</p>
      <button type="button" class="btn btn-primary btn-sm">Save preset</button>
    </div>`);
}
