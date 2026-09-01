# AGENTS.md

Guidance for AI coding assistants working in this repository.

## Purpose

This repo is the **Plantasonic Design System** — tokens, Bootstrap theme, showcase, CLI, and starter templates. It is **not** a product application.

## Do

- Implement design system features, tokens, showcase sections, CLI, templates, docs, and build scripts here
- Treat `tokens/*.tokens.json` as the **canonical source of truth** for design tokens — Figma is a mirror synced from code, and `npm run tokens:import-figma` is a legacy mirror-sync that must not overwrite code-canonical values
- Run `npm run tokens:validate` and `npm run test` after token or theme changes
- Implement new UI in the **showcase** before suggesting product app changes
- Follow [Vision and Scope](./docs/VISION_AND_SCOPE.md) as the decision filter
- Use existing patterns: `scripts/lib/tokens.mjs`, `@ds` alias, `data-theme` switching

## Version

**1.2.2** (`package.json`). A breaking **v2.0.0** token rename (color/spacing/type scale) is staged in the working tree — see `CHANGELOG.md` → `[Unreleased]`.

## Do not

- Modify Plantasonic product applications unless explicitly requested
- Add application features (audio, presets, MIDI, etc.)
- Duplicate tokens in templates — templates consume this package
- Edit `css/variables.css` manually — run `npm run tokens:build-css`
- Upgrade Bootstrap without updating bridge + showcase coverage

## Key commands

```bash
npm run build              # tokens:build-css + generate + tokens:validate
npm run generate           # types, scss, token/component docs
npm run docs               # documentation index
npm run quality            # validation gate
npm run test               # node:test suite
npm run audit:bootstrap    # CSS var resolution + hardcoded value scan
npm run validate:templates # starter template builds
npm run showcase:dev       # visual reference at :5173
npm run demo:dev           # vanilla HTML copy-paste demo
npm run tokens:import-figma # LEGACY mirror-sync from tokens/figma-source/ — code is canonical; do not use it to overwrite tokens/*.tokens.json
node cli/index.mjs create my-app --template react-vite --no-install
node cli/index.mjs list
```

The CLI supports only `create` and `list` (see `cli/index.mjs`).

## Architecture

```
tokens → scripts/lib/tokens.mjs → css/variables.css + scss/
                                 → showcase + templates + CLI
```

## File ownership

| Area | Path |
| --- | --- |
| Token source (canonical) | `tokens/*.tokens.json` |
| Build logic | `scripts/` |
| CLI | `cli/` |
| Starters | `templates/` |
| Application Shell | `src/shell/` |
| Visual reference | `showcase/` |
| Copy-paste demo | `demo/` |
| Generated artifacts | `generated/css-vars.d.ts` (CSS variable name types) |
| Platform docs | `docs/platform/` |

There is no `src/prototype/`, `src/platform/`, or `src/studio/` — platform layers beyond the shell are aspirational (see `ROADMAP.md`).

## Commit style

Concise imperative messages. Update `CHANGELOG.md` under `[Unreleased]` for user-visible changes.
