# Changelog

All notable changes to the Plantasonic Design System will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

> Draft `[1.3.0]` and `[1.4.0]` sections (never tagged; `package.json` is 1.2.2) previously appeared in this file. They described platform layers that were never merged into this repository, so their content has been moved to [ROADMAP.md](./ROADMAP.md) instead of being carried here as shipped work.

### Added

- **Demo implementer contract** — Vision/Scope + `demo/README.md` define audience (copy-paste), showcase-as-source-of-truth, subset boundary, and Bootstrap gate rules.
- **Demo Floating UI** — static dropdown / tooltip / popover markup (12th Bootstrap category); live positioning stays in apps/showcase.
- **Demo Copy buttons** — per-sample clipboard of `[data-demo-sample]` HTML (demo-only floating chrome stripped).
- **Vanilla HTML component demo** — `demo/` directory with sidebar navigation, theme switching, foundations, platform components, and all Bootstrap categories. Run `npm run demo:dev` (port 5173 when showcase is not running; use `cd demo && npm run dev` directly).
- **Figma token import** — `npm run tokens:import-figma` reads `tokens/figma-source/` exports and regenerates foundation + theme token files. Synced from Plantasonic Figma file (Helvetica/DM Mono, semantic Theme 1/2).
- **New foundation color steps** — `color.green.deep` (`#00cc46`, pressed states) and `color.green.canopy` (`#045f28`, AA-compliant accent on green surfaces).

### Added — Spec program phase 1 (Material-class documentation pass)

- **New foundation tokens** — `breakpoint.sm/md/lg/xl/xxl` (576/768/992/1200/1400px; emitted as literal `$ds-breakpoint-*` SCSS variables since CSS custom properties cannot appear in `@media`), `icon.size.sm/md/lg` (16/20/24px), `icon.stroke` (1.5px), and `color.green.moss` (`#2ee96f`) — now backing light-theme `primary.hover` and `surface.raised-hover` so hover no longer disappears against light surfaces.
- **Iconography** — 23 Phosphor icons (MIT) vendored at `assets/icons/` with license; new `.ps-icon` component sized by icon tokens; all Unicode glyph "icons" in the showcase replaced with SVGs (gaining aria-labels).
- **Component states** — `.ps-slider` gained hover/focus-visible/active states (it previously had none); `.ps-notification__dismiss` and `.ps-dock__action` added as focusable affordances; ARIA-first selectors added alongside every state modifier class (15 mappings: `[aria-pressed]`, `[aria-selected]`, `[aria-current="page"]`, `[aria-expanded]`) so correct markup produces correct visuals; reduced-motion coverage extended to all three component files via consolidated `prefers-reduced-motion` blocks and the `ps-interactive` mixin.
- **Showcase → spec site** — Material-shaped IA (Foundations / Styles / role-grouped Components / Application Shell / Develop); the orphaned Plantasonic instrument sections wired in; `psComponent`/`bsSection` now THROW on missing do/don'ts (shared boilerplate constants deleted; all 12 Bootstrap pages and every component page have bespoke prose); three Tier-1 exemplar pages (Knob, Slider, Transport) with anatomy diagrams, live state rows, keyboard tables, token tables, and copyable code blocks; new Icons, Layout & Breakpoints, Motion (normative role→duration+easing pairing matrix), Principles, Interaction, and Content (microcopy) pages; showcase chrome fully tokenized for spacing/breakpoints; developer panel now parses the real CSS variable count.
- **CI floor** — `tests/component-states.test.mjs` (21 assertions): focus-visibility, ARIA-coupling counts, reduced-motion presence, zero hardcoded media-query breakpoints, icon set presence.

### Fixed — Spec program phase 1

- `.btn-outline-primary` was ~1.6:1 against light-theme surfaces (border/text derived from raw primary); now uses `border.interactive`/`text.accent` (AA in both themes).
- Showcase main viewport could not scroll (grid item missing `min-height: 0`); `renderNavWorkspace` runtime crash; Spacing page demoed nonexistent token names; easing demo animated with a hardcoded `1s` instead of its own tokens.
- One `min-width: 1600px` media query normalized to `$ds-breakpoint-xxl` (1400px) — deliberate change.

### Changed — BREAKING

Pending **v2.0.0** token rename. Migration list (old name → new name; CSS variables follow the same pattern, e.g. `--ds-color-green-500` → `--ds-color-green-bright`):

- **Green scale renamed** from numeric steps to descriptive names:
  - `color.green.500` → `color.green.bright` (`#00ff57`)
  - `color.green.700` → `color.green.soft` (`#4dff89`)
  - `color.green.900` → `color.green.ink` (`#070f0a`)
- **Spacing scale unified to px-value names** (the index-named steps are removed):
  - `space.1` → `space.4` (4px)
  - `space.2` → `space.8` (8px)
  - `space.3` → `space.16` (16px)
  - `space.4` → `space.24` (24px)
  - `space.5` → `space.32` (32px)
  - `space.6` → `space.48` (48px)
  - `space.8` → `space.64` (64px)
  - px-named steps 12–72 are unchanged; the scale is now `space.0` plus every 4px step from `space.4` to `space.72`
  - `space.999` deleted — use `radius.pill` for pill shapes
- **Type scale** — `font.size.display` and `font.size.h1` values swapped so `display` (3rem) is the largest step; `h1` is 2.5rem.
- **`radius.pill`** is now a literal `999px`.
- **Foundation aliases** — `color.status.success` → `{color.green.bright}`, `color.status.info` → `{color.green.soft}`, and `color.decorative.favorite` → `{color.status.warning}` are now aliases instead of duplicated raw values.

### Fixed

- **Application shell showcase** — shell demos no longer hijack showcase theme or global keyboard shortcuts on every route; added `SHOWCASE_SHELL` config (single workspace, no persisted state); improved shell surface contrast and nav active states.
- **Demo SCSS imports** — removed nonexistent `@ds/scss/primitives` and `@ds/scss/components` imports so `demo:dev` compiles.
- **Light theme contrast (WCAG AA)** — semantic overrides corrected for the light (green-surface) theme:
  - `color.text.accent` → `{color.green.canopy}` (readable accent on green surfaces)
  - `color.text.secondary` → `{color.neutral.800}`
  - `color.border.strong` → `{color.neutral.black}`
  - `color.border.interactive` → `{color.green.canopy}`
  - `color.border.subtle` → `rgba(7, 15, 10, 0.35)`
  - `color.surface.raised-hover` → `#2ee96f`
  - `color.primary.disabled` → `#6e8a79` (light) / `{color.neutral.700}` (dark)
  - Light theme now overrides all four status colors with AA-compliant dark variants: `status.success` → `{color.green.canopy}` (`#045f28`), `status.warning` → `#7a5200`, `status.error` → `#a61b1b`, `status.info` → `#0d3b52`.
- **Previously-unmapped tokens now emitted as CSS variables** — `--ds-transition-instant`, `--ds-transition-slower`, `--ds-ease-standard` / `--ds-ease-emphasized` / `--ds-ease-spring`, the semantic `--ds-motion-duration-*` and `--ds-motion-easing-*` groups, `--ds-shadow-none`, every px-named `--ds-space-*` step, and the product tokens `--ps-touch-target-large`, `--ps-instrument-gutter`, `--ps-floating-panel-min`, `--ps-hud-opacity`.
- **Shared WCAG contrast module** — `scripts/lib/contrast.mjs` is now the single implementation used by both `tests/accessibility.test.mjs` (full sanctioned text/surface matrix, both themes, enforced in CI) and the showcase contrast table (`showcase/src/lib/a11y.ts`).
- **CI** — now installs showcase dependencies (previously `showcase:build` ran without them) and runs `npm run quality`.

### Removed

- **Orphaned generated artifacts** — `generated/ai/`, `generated/ecosystem/`, `generated/studio/`, `generated/api-surface.json`, and `src/ai/tokens.generated.ts` (~14K lines) had no generator scripts in the repo and nothing consumed them; recoverable from git history if a generator ever materializes.
- **Figma import is gated** — `tokens/*.tokens.json` are now code-canonical; `scripts/import-figma-tokens.mjs` still emits the pre-v2 token shape and refuses to run without `--force` until it is updated.

## [1.2.2] — 2026-06-28

### Fixed

- **Shell layout modifiers** — `regions.inspector: false` and `regions.dock: false` now apply both `inspector-hidden` and `no-dock` classes (previously only the first modifier was used)
- **Shell render** — omit inspector column, dock footer, and inspector toggle when regions are disabled

## [1.2.1] — 2026-06-28

Patch release — shell TypeScript compatibility for strict consumers and Plantasonic app integration complete.

### Fixed

- **Shell TypeScript strictness** — `exactOptionalPropertyTypes` compatibility in `src/shell/` (config merge, routes clone, panel states, theme cycle, render options)

### Changed

- **Phase 6 complete** — [Plantasonic app](https://github.com/nate-thousand/plantasonic) is the first consumer of the public Application Shell API

### Deployment

- **Showcase (production):** https://plantasonic-design-system.vercel.app
- **Build:** `npm run build && npm run showcase:build` → `showcase/dist`
- **Vercel:** `vercel.json` at repo root

### Known issues

- Bootstrap SCSS deprecation warnings during build (Bootstrap 5.0.2 + Dart Sass 3)
- No npm registry publish yet — consume via GitHub or `file:` dependency
- CI/GitHub Actions pipeline not yet configured (Phase 5)

## [1.2.0] — 2026-06-28

Developer platform release — public Application Shell API, CLI, starter templates, navigation framework, and Bootstrap styling layer.

### Added

- **Application Shell (public API)** — `plantasonic-design-system/shell` exports `renderApplicationShell()`, `bindApplicationShell()`, theme provider, command registry, window state persistence; internal navigation in `src/shell/internal/`; [APPLICATION_SHELL.md](./docs/platform/APPLICATION_SHELL.md)
- **Starter templates** — all four CLI templates (`react-vite`, `react-bootstrap`, `nextjs`, `electron`) consume the public shell API; no copied layouts; `npm run validate:templates`
- **Navigation & Workspace Framework** — sidebar, rail, top bar, dock, inspector, panels, command palette (⌘K), fuzzy search; `scss/navigation-framework.scss`; showcase section; [NAVIGATION_FRAMEWORK.md](./docs/platform/NAVIGATION_FRAMEWORK.md)
- **Bootstrap Styling Layer** — three-layer SCSS (`bootstrap-theme`, `bootstrap-components`, `bootstrap-utilities`); generated compile manifest; full interaction states; [BOOTSTRAP_STYLING_AUDIT.md](./docs/platform/BOOTSTRAP_STYLING_AUDIT.md)
- **Developer Platform** — CLI (`npx plantasonic create`), code generation pipeline, platform docs, quality gates, automated tests (32 tests), repo standards (AGENTS.md, SECURITY.md, CODE_OF_CONDUCT.md)
- **Build commands** — `tokens:build-bootstrap`, `generate`, `docs`, `quality`, `test`, `release`, `validate:templates`, `audit:bootstrap`
- **Generated artifacts** — TypeScript CSS var types, SCSS token aliases, token/component documentation
- **Vision and Scope** — canonical `docs/VISION_AND_SCOPE.md`; foundation reference docs (`COLORS.md`, `TYPOGRAPHY.md`, `SPACING.md`, `PATTERNS.md`)
- **Showcase Milestone 2 — Bootstrap Reference** — 12 Bootstrap category pages; Application Shell section (11 pages); Navigation section (15 pages); developer panel; WCAG contrast audit

### Fixed

- **Text color semantics** — `color.text.primary` is neutral readable text, not brand green
- **Runtime theme bridge** — `scss/css-theme-bridge.scss` so Bootstrap follows CSS custom properties when switching themes
- **Shell hardening** — routes wired to nav + command palette; `CommandRegistry.execute()` on palette click; full `persistState` restore

## [1.1.0] — 2026-06-28

### Added

- **Design System Showcase** — standalone Vite app in `showcase/`
- Interactive token browser, Bootstrap component catalog, Plantasonic reference components
- Theme switcher (dark/light), token inspector, search, responsive viewport preview
- Developer panel with version, build timestamp, token counts
- npm scripts: `showcase:dev`, `showcase:build`, `showcase:preview`
- Design validation workflow in README

## [1.0.0] — 2026-06-29

Initial public release of the Plantasonic Design System. (This file previously carried two `[1.0.0]` sections with different dates; they are merged here. The `v1.0.0` git tag contains the token package below — tokens, generated CSS, Bootstrap theme, build pipeline, and docs.)

### Added

- W3C Design Tokens JSON — `foundation.tokens.json`, `theme.dark.tokens.json`, `theme.light.tokens.json`
- Generated `css/variables.css` — 122 CSS custom properties with `:root`, `[data-theme="dark"]`, and `[data-theme="light"]` blocks
- `scss/bootstrap-theme.scss` — Bootstrap 5.0.2 variable overrides
- Token build pipeline — `scripts/lib/tokens.mjs`, `scripts/validate-tokens.mjs`, `scripts/build-css.mjs`
- npm scripts: `tokens:validate`, `tokens:build-css`, `build`
- Documentation — brand guidelines, design principles, token architecture, component mapping
- AI application prompt — `prompts/APPLY_DESIGN_SYSTEM.md`
- MIT license, contributing guidelines, release workflow

### Notes

- Dark theme is the default (`:root`)
- Light theme provides 38 semantic overrides via `[data-theme="light"]`
- Product apps should consume this package — do not duplicate token definitions

## [1.0.0-rc.1] — 2026-06-29

Release-candidate stabilization draft ahead of 1.0.0 (never tagged).

> **Historical note:** the original draft of this entry described a large "platform" surface — public API freeze with a 163-test verification, seven reference examples under `examples/`, a platform audit, and Phase 13–16 layers (AI-native platform, prototype platform, unified creative ecosystem, autonomous creative studio under `src/ai/`, `src/prototype/`, `src/platform/`, `src/studio/`). None of that code was ever merged into this repository, so those claims have been removed from release history. The aspirational direction now lives in [ROADMAP.md](./ROADMAP.md).
