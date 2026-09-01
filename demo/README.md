# Component Demo

Vanilla HTML **copy-paste surface** for Plantasonic design tokens, platform components, and Bootstrap patterns. No TypeScript — plain HTML rendered by JavaScript modules, styled with the same SCSS layers as the full showcase.

## Contract

| Rule | Detail |
| --- | --- |
| **Audience** | Implementers copying markup into apps |
| **Source of truth** | Showcase wins — demo is a curated subset |
| **In scope** | Foundations, Platform, Bootstrap (all 12 categories) |
| **Out of scope** | Navigation framework, application shell, token inspector, instrument components |
| **Bootstrap gate** | Hard — when covered showcase Bootstrap patterns change, update demo in the same PR (CI follow-up) |
| **Parity** | Class + structure on interactive samples |
| **States** | Static-representable only (disabled, invalid, selected, checked) — not fake hover/focus markup |
| **Floating UI** | Static markup for copy; live Popper/positioning belongs in apps or showcase |
| **Foundations / Platform** | Soft PR expectation — update when practical; no CI fail |
| **Copy** | Per-sample **Copy** button → clipboard of sample HTML (demo chrome excluded) |

The demo is a curated implementer subset explicitly excluded from the design-system quality bar — the showcase is the only surface CI guarantees.

## Quick start

```bash
# From repository root (first time)
cd demo && npm install

# Development server → http://localhost:5173
npm run demo:dev

# Production build
npm run demo:build
npm run demo:preview
```

From the `demo/` directory: `npm run dev`, `npm run build`, `npm run preview`.

## What's included

| Section | Content |
| --- | --- |
| **Foundations** | Colors, typography, spacing, radius, shadows, motion |
| **Platform** | Button, icon button, toolbar, badge, status, card, panel |
| **Bootstrap** | Buttons, forms, selection, navigation, cards, lists, tables, feedback, disclosure, floating, dialogs, utilities |

## Full showcase

For navigation framework, application shell, token inspector, and creative instrument components, use the full interactive showcase (canonical visual reference):

```bash
npm run showcase:dev   # from repository root
```

## Stack

- Vanilla HTML + ES modules
- Bootstrap 5.0.2 (themed via Plantasonic tokens)
- Vite (SCSS compilation only)

Use each sample’s **Copy** button, or inspect the `[data-demo-sample]` node, then paste into your application.
