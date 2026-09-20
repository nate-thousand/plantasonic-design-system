# Color Rules

Semantic color roles for the Plantasonic light editorial theme (default) and dark variant.

**Source of truth:** `tokens/foundation.tokens.json`, `tokens/theme.dark.tokens.json`, `tokens/theme.light.tokens.json`  
**Runtime:** `css/variables.css` (`--ds-color-*`, `--ps-*`)

---

## Brand Palette (Foundation)

Pulled from the sleeve of *Mother Earth's Plantasia* (Mort Garson, 1976).

| Name | Token | Value | Usage |
| ---- | ----- | ----- | ----- |
| Primary green | `color.green.500` | `#4B9B3B` | Primary actions, play, CTA |
| Accent green | `color.green.700` | `#6BB558` | Secondary emphasis, active borders, links |
| Deep green | `color.green.900` | `#35722A` | Pressed / active states |
| Secondary rust | `color.rust.500` | `#C1622E` | Secondary accent, used sparingly |
| Accent rust | `color.rust.700` | `#D47D4C` | Secondary accent, lighter |
| Deep rust | `color.rust.900` | `#A83A28` | Secondary accent, pressed / on light surfaces |

Do not use primary or accent green for body text at large sizes, and do not fill buttons with it. Green is for state — active, focus, progress — and the instrument's "alive" signal.

---

## Tints and Tones

Mixed from the palette per theme (the light values below; dark values are in `tokens/theme.dark.tokens.json`). These carry the editorial page language.

| Name | Token | CSS variable | Light value | Usage |
| ---- | ----- | ------------ | ----------- | ----- |
| Mint | `color.tint.mint` | `--ds-color-mint` | `#CCD6AC` | Bands, menu sheet, footer |
| Mint strong | `color.tint.mint-strong` | `--ds-color-mint-strong` | `#B8CD9B` | Selected pills, active fills |
| Sage | `color.tone.sage` | `--ds-color-sage` | `#7DB267` | Page titles, prices, logo badge |
| Olive | `color.tone.olive` | `--ds-color-olive` | `#7A6B32` | Midpoint of rust and green; source of khaki |
| Khaki | `color.tone.khaki` | `--ds-color-khaki` | `#5E5328` | Eyebrows, accordion labels, `.btn-primary` |
| Khaki hover | `color.tone.khaki-hover` | `--ds-color-khaki-hover` | `#534A24` | CTA hover / pressed |
| On khaki | `color.tone.on-khaki` | `--ds-color-on-khaki` | `= surface.app` | Text on khaki |

Utilities: `.bg-mint`, `.bg-khaki`, `.text-sage`, `.text-khaki`.

---

## Semantic Roles (Light Theme, default)

| Role | Token | CSS variable | Light value |
| ---- | ----- | ------------ | ----------- |
| Primary (state) | `color.primary.default` | `--ds-color-primary` | `#4B9B3B` |
| Primary hover | `color.primary.hover` | `--ds-color-primary-hover` | `#6BB558` |
| Secondary | `color.secondary` | `--ds-color-secondary` | `#A83A28` |
| Accent / highlight | `color.accent` | `--ds-color-accent` | `#35722A` |
| App surface (paper) | `color.surface.app` | `--ds-color-surface-app` | `#F0E6CC` |
| Stage (hardware black) | `color.surface.stage` | `--ds-color-surface-stage` | `#0D0D0B` |
| Nav / dock | `color.surface.nav` | `--ds-color-surface-nav` | `#F0E6CC` |
| Raised (tile, card) | `color.surface.raised` | `--ds-color-surface-raised` | `#FAF6EA` |
| Input surface | `color.surface.input` | `--ds-color-surface-input` | `#FAF6EA` |
| Primary text (ink) | `color.text.primary` | `--ds-color-text-primary` | `#17160F` |
| Secondary text | `color.text.secondary` | `--ds-color-text-secondary` | neutral 700 |
| Muted text | `color.text.muted` | `--ds-color-text-muted` | neutral 500 |
| Inverse text (cream, always) | `color.text.inverse` | `--ds-color-text-inverse` | `#F0E6CC` |
| Accent text | `color.text.accent` | `--ds-color-text-accent` | `#35722A` |
| Link | `color.text.link` | `--ds-color-text-link` | `#35722A` |
| Default border (hairline) | `color.border.default` | `--ds-color-border-default` | `#C4BDA9` |
| Subtle border | `color.border.subtle` | `--ds-color-border-subtle` | `#D8D1BD` |
| Focus border | `color.border.focus` | `--ds-color-border-focus` | `#35722A` |
| Backdrop | `color.overlay.backdrop` | `--ds-color-overlay-backdrop` | `rgba(13,13,11,0.45)` |

Dark values live in `tokens/theme.dark.tokens.json` and the `[data-theme="dark"]` block in `css/variables.css` (only the values that differ).

---

## Status Colors

| Role | Token | Value |
| ---- | ----- | ----- |
| Success | `color.status.success` | `#4F9B85` |
| Warning | `color.status.warning` | `#D4B65A` |
| Error | `color.status.error` | `#B23B2A` |
| Info | `color.status.info` | `#7B93A8` |

Status colors are deliberately distinct from both brand accents (green reads as "primary action," rust as "secondary emphasis," neither as a status signal). They map to Bootstrap `$success`, `$warning`, `$danger`, `$info`. Do not use status colors for non-status decoration.

---

## Rules

- Meet WCAG 2.1 AA contrast for text on surfaces
- Reference semantic tokens — never hardcode hex in application code
- Body text uses `text.primary` (ink), not brand green
- Green is for state (active, focus, progress, switches) and links; khaki is the action fill; sage carries titles and figures; mint is the field colour; rust is secondary emphasis, used sparingly

---

## Bootstrap Bridge

| Design token | Bootstrap variable |
| ------------ | ------------------ |
| `color.primary.default` | `$primary` |
| `color.surface.default` | `$body-bg` |
| `color.text.primary` | `$body-color` |
| `color.border.default` | `$border-color` |
| `color.text.link` | `$link-color` |

For runtime theme switching, import `scss/css-theme-bridge.scss` after Bootstrap.

---

## Related

- [BRAND_GUIDELINES.md](./BRAND_GUIDELINES.md)
- [TOKEN_ARCHITECTURE.md](./TOKEN_ARCHITECTURE.md)
