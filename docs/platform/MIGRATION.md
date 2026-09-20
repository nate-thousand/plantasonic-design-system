# Migration Guides

## From inline tokens to design system package

1. Add dependency: `plantasonic-design-system`
2. Remove duplicated `--ds-*` / `--ps-*` definitions from app CSS
3. Import `@ds/css/variables.css` once at app entry
4. Replace SCSS palette with `@ds/scss/bootstrap-theme` + bridge
5. Run visual QA against showcase Bootstrap reference

## From ai-native-design-system (legacy)

That package is deprecated. Point all docs and imports at `plantasonic-design-system`. Token paths and CSS variable names are stable in this repo.

## Light default, square edges, khaki primary (v1.3)

- `:root` in `css/variables.css` now carries the **light** theme. Apps that relied on the bare `:root` being dark must set `data-theme="dark"` on `<html>` (the shell's `theme` config still wins when set; its fallback is now `'light'`).
- Every radius token except `radius.pill` resolves to `0`. Nothing to change if you reference tokens; hard-coded rounded corners will now look out of place.
- `.btn-primary` is the khaki CTA (`--ds-color-khaki` / `--ds-color-on-khaki`), not green. Green remains `--ds-color-primary` for state (active, focus, progress, switches). `.btn-secondary` is a hairline outline; `.btn-ghost` is a text filter with an underline when `.active`.
- `.card` has no border and sits on `surface.raised`; add `.card-outline` where an edge is needed. `$enable-shadows` is off; dropdown, popover and toast keep `--ds-shadow-lg`.
- `.accordion` is the flush editorial accordion (khaki labels, thin rules, `+`/`−`). `.offcanvas` is a mint sheet.
- `.ps-transport` / `.ps-transport-btn` are the TP-7 black keys; the instrument bar (`[data-ps-transport-bar]` or `.ps-transport--bar`) keeps touch-target sizing. `--primary` / `--record` / `--active` now colour the glyph rather than fill the key.
- New tokens: `color.tint.mint`, `color.tint.mint-strong`, `color.tone.sage`, `color.tone.olive`, `color.tone.khaki`, `color.tone.khaki-hover`, `color.tone.on-khaki`, `font.letter-spacing.caps`. New layer: `scss/editorial.scss`. New utilities: `.bg-mint`, `.bg-khaki`, `.text-sage`, `.text-khaki`, `.text-caps`, `.btn-circle`.

## Theme text color fix (v1.1+)

`color.text.primary` is neutral (`#f0e6cc` dark). Accent green is `color.text.accent`. Update any app code that assumed primary text was green.

## Upgrading Bootstrap

Plantasonic pins Bootstrap **5.0.2**. Do not upgrade Bootstrap in consuming apps without a design system release — variable names and bridge selectors may break.

## Template refresh

Re-scaffold is not required. Compare your `theme.ts` and SCSS imports with the latest template in `templates/react-vite/` when upgrading major versions.
