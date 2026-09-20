# Theme System

Plantasonic uses **semantic design tokens** resolved into CSS custom properties.

## Themes

- **Light** (default) — the editorial site language: cream paper, ink, mint / sage / khaki tones
- **Dark** — instrument stage, low-light environments

## Runtime switching

Set `data-theme` on the document root:

```html
<html data-theme="light">
```

```typescript
document.documentElement.setAttribute('data-theme', 'dark');
```

Generated CSS provides:

- `:root` — light defaults
- `[data-theme="light"]` — explicit light (for a light island inside a dark region)
- `[data-theme="dark"]` — dark overrides (only the values that differ)

## Token layers

1. **Foundation** — raw scales (space, radius, font sizes)
2. **Semantic** — `color.surface.app`, `color.text.primary`, etc.
3. **CSS output** — `--ds-color-surface-app`, etc.

## Bootstrap bridge

`scss/css-theme-bridge.scss` maps Bootstrap component classes to `--ds-*` variables so Bootstrap re-themes when `data-theme` changes without recompiling SCSS.

See [Bootstrap Integration](./BOOTSTRAP.md).
