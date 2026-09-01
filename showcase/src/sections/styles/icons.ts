import { ICON_COUNT, ICON_NAMES, icon } from '../../lib/icons';
import { codeBlock, demoCard, docBlock, doDontSpecimen, sectionHeader } from '../../lib/ui';

export function renderIcons(): string {
  const grid = (size: 'sm' | 'md' | 'lg', px: string) => `
    <div class="mb-4">
      <div class="ds-type-overline mb-2">${size} · var(--ds-icon-size-${size}) · ${px}</div>
      <div class="ds-icon-grid">
        ${ICON_NAMES.map(
          (n) => `<div class="ds-icon-cell" data-search="icon ${n}" title="${n}">
            ${icon(n, size)}
            <span class="ds-icon-cell__name">${n}</span>
          </div>`,
        ).join('')}
      </div>
    </div>`;

  return `
    ${sectionHeader('Icons', `${ICON_COUNT} vendored Phosphor icons (MIT) — fill="currentColor", sized by icon tokens.`, 'Styles')}
    ${docBlock({
      purpose: 'One consistent icon language for every Plantasonic application — no Unicode glyphs, no per-app icon sets.',
      usage: 'Wrap the inline SVG in a .ps-icon box (or use the img + CSS-mask pattern). Icons inherit text color via currentColor and size via --ds-icon-size-sm/md/lg.',
      dos: [
        'Pair icons with a visible label, or give icon-only controls an aria-label',
        'Let icons inherit color from the surrounding text (currentColor)',
        'Pick the size token that matches the text scale (sm 16px, md 20px, lg 24px)',
      ],
      donts: [
        'Use Unicode glyphs (▶ ⏸ ■ ● ⚙) as icons — inconsistent weight and platform rendering',
        'Hardcode icon width/height in px — use the icon size tokens',
        'Recolor icons with fixed hexes — inherit or use a semantic text token',
      ],
      implementationNotes: [
        `Source: assets/icons/*.svg (${ICON_COUNT} files) — Phosphor Icons, MIT license (assets/icons/LICENSE)`,
        'Tokens: --ds-icon-size-sm (16px), --ds-icon-size-md (20px), --ds-icon-size-lg (24px), --ds-icon-stroke',
        'CSS component: .ps-icon in scss/plantasonic-components.scss',
      ],
    })}
    ${grid('sm', '16px')}
    ${grid('md', '20px')}
    ${grid('lg', '24px')}
    ${demoCard(
      'currentColor inheritance',
      `<div class="d-flex flex-wrap gap-4 align-items-center">
        <span class="d-inline-flex align-items-center gap-2">${icon('play')}<span class="small">text-primary</span></span>
        <span class="d-inline-flex align-items-center gap-2 text-muted">${icon('gear')}<span class="small">text-muted</span></span>
        <span class="d-inline-flex align-items-center gap-2" style="color:var(--ds-color-text-accent)">${icon('leaf')}<span class="small">text-accent</span></span>
        <span class="d-inline-flex align-items-center gap-2" style="color:var(--ds-color-error)">${icon('warning-circle')}<span class="small">status error</span></span>
      </div>`,
      ['--ds-icon-size-md', '--ds-color-text-accent'],
    )}
    ${doDontSpecimen(
      `<button type="button" class="btn btn-primary btn-sm d-inline-flex align-items-center gap-2">${icon('play', 'sm')}Play</button>
       <button type="button" class="btn btn-outline-secondary btn-sm ms-2" aria-label="Settings">${icon('gear', 'sm')}</button>`,
      'Icon with visible label — or aria-label when the icon stands alone.',
      `<button type="button" class="btn btn-primary btn-sm">▶</button>
       <button type="button" class="btn btn-outline-secondary btn-sm ms-2">⚙</button>`,
      'Unicode glyphs with no accessible name — weight and rendering vary per platform.',
    )}
    ${codeBlock(
      `<!-- Inline SVG in a .ps-icon box (preferred — inherits currentColor) -->
<span class="ps-icon">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="…"/></svg>
</span>

<!-- Size variants -->
<span class="ps-icon ps-icon--sm">…</span>
<span class="ps-icon ps-icon--lg">…</span>

<!-- img + CSS-mask pattern (when inlining is impractical) -->
<span class="ps-icon" style="background:currentColor;-webkit-mask:url(assets/icons/play.svg) center/contain no-repeat;mask:url(assets/icons/play.svg) center/contain no-repeat"></span>

<!-- Icon-only control: always name it -->
<button type="button" class="ps-transport-btn" aria-label="Play">
  <span class="ps-icon">…</span>
</button>`,
    )}
    <p class="small text-muted mt-3">Icons by <a href="https://phosphoricons.com" target="_blank" rel="noreferrer">Phosphor Icons</a>, vendored under the MIT license — see <code>assets/icons/LICENSE</code>.</p>`;
}
