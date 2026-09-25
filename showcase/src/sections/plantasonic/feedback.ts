import { psComponent, psSection } from '../../lib/plantasonic-ui';

export function renderPsFeedback(): string {
  return psSection(
    'Feedback',
    'What the instrument says back: notifications, banners, empty and loading states.',
    [notification(), banner(), emptyState(), loadingOverlay(), skeleton(), progressOverlay()].join(''),
  );
}

function notification(): string {
  return psComponent({ name: 'Notification', purpose: 'A short message that arrived just now.', description: 'Raised surface, hairline, a green left edge.', usage: 'ps-notification; stack them in a ps-region--notifications', tokens: ['--ds-color-primary', '--ds-color-surface-raised'], a11y: ['role="status" (polite) or "alert" (assertive)'] },
    `<div class="ps-notification" role="status" style="max-width:24rem"><span class="ps-status-dot ps-status-dot--active mt-2"></span><div><div class="ps-eyebrow ps-eyebrow--inline mb-1">MIDI</div><div class="small">Arturia KeyLab 61 connected. CC1 drives the wheel.</div></div></div>`);
}

function banner(): string {
  return psComponent({ name: 'Banner', purpose: 'A persistent line above the content.', description: 'Scrim background with a coloured edge per kind.', usage: 'ps-banner + --warning / --error / --success', tokens: ['--ds-color-warning', '--ds-color-error', '--ds-color-success'], a11y: ['role="status"; errors role="alert"'] },
    `<div class="d-grid gap-2" style="max-width:32rem"><div class="ps-banner">Audio starts on your first touch.</div><div class="ps-banner ps-banner--warning">CPU high. Lower polyphony in the menu.</div><div class="ps-banner ps-banner--error" role="alert">Audio did not start. Touch again.</div><div class="ps-banner ps-banner--success">Patch saved.</div></div>`);
}

function emptyState(): string {
  return psComponent({ name: 'Empty State', purpose: 'Nothing here yet, and what to do about it.', description: 'Centred, muted, with a title and one action.', usage: 'ps-empty-state > __title + text + a button', tokens: ['--ds-color-text-muted', '--ds-space-6'], a11y: ['Title is a heading', 'the action is a real button'] },
    `<div class="ps-empty-state" style="max-width:28rem"><h3 class="ps-empty-state__title h6">No patches yet</h3><p class="small mb-3">The record key saves the current species, sliders and wheel route as one patch.</p><button type="button" class="btn btn-primary btn-sm">Save a patch</button></div>`);
}

function loadingOverlay(): string {
  return psComponent({ name: 'Loading Overlay', purpose: 'Cover a region while something loads.', description: 'Backdrop-coloured block with centred content.', usage: 'ps-loading-overlay positioned over the region', tokens: ['--ds-color-overlay-backdrop'], a11y: ['aria-busy="true" on the region', 'text, not only a spinner'] },
    `<div class="ps-loading-overlay" style="max-width:24rem"><span class="spinner-border spinner-border-sm text-primary me-2" role="status" aria-hidden="true"></span><span class="small">Loading Flowers</span></div>`);
}

function skeleton(): string {
  return psComponent({ name: 'Skeleton', purpose: 'Placeholders for text that has not arrived.', description: 'Shimmering bars; --short and --medium widths.', usage: 'ps-skeleton lines inside the layout they stand in for', tokens: ['--ds-color-surface-input', '--ds-color-surface-overlay'], a11y: ['aria-hidden; announce loading on the container'] },
    `<div class="d-grid gap-2" style="max-width:20rem" aria-hidden="true"><div class="ps-skeleton"></div><div class="ps-skeleton ps-skeleton--medium"></div><div class="ps-skeleton ps-skeleton--short"></div></div>`);
}

function progressOverlay(): string {
  return psComponent({ name: 'Progress Overlay', purpose: 'A longer job with a visible bar.', description: 'Raised block with a Bootstrap progress bar inside.', usage: 'ps-progress-overlay > label + .progress', tokens: ['--ds-color-surface-raised', '--ds-color-primary'], a11y: ['progressbar role with aria-valuenow'] },
    `<div class="ps-progress-overlay" style="max-width:24rem"><div class="ps-eyebrow ps-eyebrow--inline mb-2">Exporting</div><div class="progress" role="progressbar" aria-valuenow="62" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="width:62%"></div></div><div class="small text-muted mt-2">00:38 of 01:00</div></div>`);
}
