import { patternSvg } from '../../lib/pattern';
import { psComponent, psSection } from '../../lib/plantasonic-ui';

export function renderPsVisual(): string {
  return psSection(
    'Stage & overlays',
    'The black stage the visual engine draws on, and the thin mono overlays that sit on it.',
    [visualizerFrame(), stageContainer(), hudOverlay(), debugOverlay(), performanceOverlay()].join(''),
  );
}

const stage = (inner: string, cls = 'ps-visualizer-frame'): string => `<div class="${cls}" style="min-height:14rem;max-width:32rem">${patternSvg('dots', 3, { className: 'w-100 h-100 position-absolute top-0 start-0' })}${inner}</div>`;

function visualizerFrame(): string {
  return psComponent({ name: 'Visualizer Frame', purpose: 'The canvas the ASCII engine renders into.', description: 'Stage-black, a stage-border hairline, the stage inset shadow; the only place a shadow is allowed on chrome.', usage: 'ps-visualizer-frame around a canvas that fills it. Mount with plantasonic-design-system/instrument mountCanvas().', tokens: ['--ds-color-surface-stage', '--ps-stage-border', '--ds-shadow-stage-inset'], a11y: ['canvas has an aria-label or role="img"', 'never the only place information appears'] },
    stage(''));
}

function stageContainer(): string {
  return psComponent({ name: 'Stage Container', purpose: 'The same frame as a layout region.', description: 'Alias of the visualizer frame for ps-region--stage; fills its grid cell.', usage: 'ps-stage-container (or ps-region ps-region--stage ps-stage in the instrument shell)', tokens: ['--ds-color-surface-stage'], a11y: ['role="region" aria-label="Stage"'] },
    stage('', 'ps-stage-container'));
}

function hudOverlay(): string {
  return psComponent({ name: 'HUD Overlay', purpose: 'Live readouts over the stage.', description: 'Absolute, mono, caption-size, no pointer events, at HUD opacity.', usage: 'ps-hud-overlay inside the frame', tokens: ['--ds-font-family-mono', '--ps-performance-chrome-opacity'], a11y: ['aria-live="off"; the app exposes the same values elsewhere'] },
    stage(`<div class="ps-hud-overlay">SEED · 72 BPM · 8 voices<br>bass 0.42 · onset</div>`));
}

function debugOverlay(): string {
  return psComponent({ name: 'Debug Overlay', purpose: 'Engine internals while developing.', description: 'Same as the HUD in the warning colour.', usage: 'ps-debug-overlay, behind a dev flag', tokens: ['--ds-color-warning'], a11y: ['aria-hidden'] },
    stage(`<div class="ps-debug-overlay" aria-hidden="true">state running · routes 1 · poly 6/8<br>audio 0.07 ms/frame</div>`));
}

function performanceOverlay(): string {
  return psComponent({ name: 'Performance Overlay', purpose: 'Frame rate and load, bottom right.', description: 'Bottom-anchored, right-aligned HUD.', usage: 'ps-performance-overlay', tokens: ['--ps-performance-chrome-opacity'], a11y: ['aria-hidden'] },
    stage(`<div class="ps-performance-overlay" aria-hidden="true">60 fps · 3.3 ms</div>`));
}
