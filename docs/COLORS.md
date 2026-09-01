# Color Rules

Semantic color roles for the Plantasonic dark instrument theme (default) and light variant.

**Source of truth:** `tokens/foundation.tokens.json`, `tokens/theme.dark.tokens.json`, `tokens/theme.light.tokens.json`  
**Runtime:** `css/variables.css` (`--ds-color-*`, `--ps-*`)

---

## Brand Palette (Foundation)

The green scale uses descriptive names (renamed from numeric `500/700/900` steps in the pending v2.0.0):

| Name | Token | Value | Usage |
| ---- | ----- | ----- | ----- |
| Phosphor green | `color.green.bright` | `#00FF57` | Primary actions, play, CTA — the single intense accent |
| Soft green | `color.green.soft` | `#4DFF89` | Secondary emphasis, active borders, links; light-theme surface |
| Deep green | `color.green.deep` | `#00CC46` | Pressed states (`color.primary.pressed`) |
| Canopy green | `color.green.canopy` | `#045F28` | AA-compliant accent on green surfaces — light-theme accent text, interactive borders, status success |
| Green ink | `color.green.ink` | `#070F0A` | Near-black green app ground (dark theme) |

`green.canopy` exists specifically for contrast: bright and soft green fail WCAG AA as text on the light theme's green surfaces, so the light theme substitutes canopy wherever green must be readable. Do not use primary or accent green for body text. Green is for interactive emphasis and the instrument's "alive" signal.

---

## Semantic Roles (Dark Theme)

| Role | Token | CSS variable | Dark value |
| ---- | ----- | ------------ | ---------- |
| Primary action | `color.primary.default` | `--ds-color-primary` | `#00FF57` |
| Primary hover | `color.primary.hover` | `--ds-color-primary-hover` | `#4DFF89` |
| Primary pressed | `color.primary.pressed` | `--ds-color-primary-pressed` | `#00CC46` |
| Primary disabled | `color.primary.disabled` | `--ds-color-primary-disabled` | `#4D4D4D` |
| Secondary action | `color.secondary` | `--ds-color-secondary` | `#4DFF89` |
| Accent / highlight | `color.accent` | `--ds-color-accent` | `#4DFF89` |
| App surface | `color.surface.app` | `--ds-color-surface-app` | `#070F0A` |
| Stage / sunken | `color.surface.stage` | `--ds-color-surface-stage` | `#000000` |
| Nav / dock | `color.surface.nav` | `--ds-color-surface-nav` | `#070F0A` |
| Raised panel | `color.surface.raised` | `--ds-color-surface-raised` | `#1A1A1A` |
| Input surface | `color.surface.input` | `--ds-color-surface-input` | `#333333` |
| Primary text | `color.text.primary` | `--ds-color-text-primary` | `#E5E5E5` |
| Secondary text | `color.text.secondary` | `--ds-color-text-secondary` | `#999999` |
| Muted text | `color.text.muted` | `--ds-color-text-muted` | `#808080` |
| Accent text | `color.text.accent` | `--ds-color-text-accent` | `#4DFF89` |
| Link | `color.text.link` | `--ds-color-text-link` | `#4DFF89` |
| Default border | `color.border.default` | `--ds-color-border-default` | `rgba(255,255,255,0.14)` |
| Focus border | `color.border.focus` | `--ds-color-border-focus` | `#4DFF89` |
| Backdrop | `color.overlay.backdrop` | `--ds-color-overlay-backdrop` | `rgba(0,0,0,0.65)` |

Light theme overrides live in `tokens/theme.light.tokens.json` and the `[data-theme="light"]` block in `css/variables.css`. The light theme sits on a green ground (`surface.app` = `green.soft` `#4DFF89`), so several roles substitute darker values to hold WCAG AA:

| Role | Token | Light value | Rationale |
| ---- | ----- | ----------- | --------- |
| Accent text | `color.text.accent` | `{color.green.canopy}` `#045F28` | Bright/soft green is unreadable as text on green |
| Secondary text | `color.text.secondary` | `{color.neutral.800}` `#333333` | AA on `green.soft` |
| Strong border | `color.border.strong` | `{color.neutral.black}` `#000000` | Maximum edge contrast |
| Interactive border | `color.border.interactive` | `{color.green.canopy}` `#045F28` | AA non-text contrast on green |
| Subtle border | `color.border.subtle` | `rgba(7, 15, 10, 0.35)` | Ink-based hairline |
| Raised hover | `color.surface.raised-hover` | `#2EE96F` | Distinct hover step on green surfaces |
| Primary disabled | `color.primary.disabled` | `#6E8A79` | Muted green-gray, clearly inactive |

---

## Status Colors

Foundation values (used as-is by the dark theme). `status.success` and `status.info` are aliases into the green scale, and `decorative.favorite` aliases `status.warning`:

| Role | Token | Value (dark / foundation) |
| ---- | ----- | ------------------------- |
| Success | `color.status.success` | `{color.green.bright}` → `#00FF57` |
| Warning | `color.status.warning` | `#F5C542` |
| Error | `color.status.error` | `#FF5C5C` |
| Info | `color.status.info` | `{color.green.soft}` → `#4DFF89` |
| Favorite | `color.decorative.favorite` | `{color.status.warning}` → `#F5C542` |

The foundation values are bright signals designed for the dark ground and fail WCAG AA on the light theme's green surfaces, so the light theme overrides all four with AA-compliant dark variants:

| Role | Light value | Rationale |
| ---- | ----------- | --------- |
| Success | `{color.green.canopy}` → `#045F28` | Canopy is the AA accent on green surfaces |
| Warning | `#7A5200` | Dark amber, AA on `green.soft` |
| Error | `#A61B1B` | Dark red, AA on `green.soft` |
| Info | `#0D3B52` | Dark blue-teal, AA on `green.soft` |

Contrast is machine-verified by `tests/accessibility.test.mjs` (runs in CI). Status colors map to Bootstrap `$success`, `$warning`, `$danger`, `$info`. Do not use status colors for non-status decoration.

---

## Rules

- Meet WCAG 2.1 AA contrast for text on surfaces
- Reference semantic tokens — never hardcode hex in application code
- Body text uses `text.primary` (neutral), not brand green
- Green accent is for actions, links, active states, and emphasis labels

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
