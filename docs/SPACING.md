# Spacing Rules

Spacing scale and layout rhythm for Plantasonic UI.

**Source of truth:** `tokens/foundation.tokens.json`  
**Runtime:** `css/variables.css` (`--ds-space-*`)

---

## Scale (4px base grid)

Token names are the pixel value (`space.<px>`). The former index-named steps (`space.1`–`space.8`) were renamed in the pending v2.0.0 — e.g. `space.3` → `space.16` — and `space.999` was deleted (use `radius.pill` for pill shapes). The full scale is `space.0` plus every 4px step from 4 to 72:

| Token | CSS variable | Value | Bootstrap utility |
| ----- | ------------ | ----- | ----------------- |
| `space.0` | `--ds-space-0` | 0 | `*-0` |
| `space.4` | `--ds-space-4` | 0.25rem (4px) | `*-1` |
| `space.8` | `--ds-space-8` | 0.5rem (8px) | `*-2` |
| `space.12` | `--ds-space-12` | 0.75rem (12px) | — |
| `space.16` | `--ds-space-16` | 1rem (16px) | `*-3` |
| `space.20` | `--ds-space-20` | 1.25rem (20px) | — |
| `space.24` | `--ds-space-24` | 1.5rem (24px) | `*-4` |
| `space.28` | `--ds-space-28` | 1.75rem (28px) | — |
| `space.32` | `--ds-space-32` | 2rem (32px) | — |
| `space.36` | `--ds-space-36` | 2.25rem (36px) | — |
| `space.40` | `--ds-space-40` | 2.5rem (40px) | — |
| `space.44` | `--ds-space-44` | 2.75rem (44px) | — |
| `space.48` | `--ds-space-48` | 3rem (48px) | `*-5` |
| `space.52` | `--ds-space-52` | 3.25rem (52px) | — |
| `space.56` | `--ds-space-56` | 3.5rem (56px) | — |
| `space.60` | `--ds-space-60` | 3.75rem (60px) | — |
| `space.64` | `--ds-space-64` | 4rem (64px) | — |
| `space.68` | `--ds-space-68` | 4.25rem (68px) | — |
| `space.72` | `--ds-space-72` | 4.5rem (72px) | — |

Bootstrap `$spacer` maps to `space.16` (1rem); the stock `$spacers` map applies, so `*-4` = 1.5rem and `*-5` = 3rem.

---

## Product Layout Tokens

| Token | CSS variable | Value | Usage |
| ----- | ------------ | ----- | ----- |
| `product.nav-height` | `--ps-nav-height` | 3.5rem | Top navigation |
| `product.dock-height` | `--ps-dock-height` | 4.5rem | Control dock |
| `product.sidebar-width` | `--ps-sidebar-width` | 18rem | Collapsible menu |
| `product.touch-target` | `--ps-touch-target` | 2.75rem | Minimum interactive size |
| `product.touch-target-large` | `--ps-touch-target-large` | 3.25rem | Primary touch controls |
| `product.instrument-gutter` | `--ps-instrument-gutter` | `{space.16}` (1rem) | Instrument shell gutter |
| `product.floating-panel-min` | `--ps-floating-panel-min` | 12rem | Floating panel minimum width |
| `product.hud-opacity` | `--ps-hud-opacity` | 0.86 | HUD overlay opacity |

---

## Typical Usage (Plantasonic Shell)

| Context | Token |
| ------- | ----- |
| Dock section gap | `space.8` |
| Sidebar padding | `space.16` |
| Stage placeholder padding | `space.32` |
| Nav/dock horizontal padding | `space.24` |

Prefer Bootstrap utilities (`gap-2`, `p-3`, `px-4`) backed by this scale.

---

## Rules

- Use spacing tokens — avoid arbitrary pixel values
- Single-direction spacing in vertical stacks
- Reduce section spacing on mobile
- Instrument UI uses efficient density — not marketing spacing

---

## Related

- [TOKEN_ARCHITECTURE.md](./TOKEN_ARCHITECTURE.md)
- [PATTERNS.md](./PATTERNS.md)
