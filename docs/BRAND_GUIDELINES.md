# Brand Guidelines

Plantasonic is a generative audiovisual instrument. The design system reflects that identity: light, editorial, and quiet — a well-typeset catalogue page with a few pieces of hardware on it, not a dashboard and not a synth panel. Dark is a supported theme for the stage, not the default.

Read [VISION_AND_SCOPE.md](./VISION_AND_SCOPE.md) for the full vision, inspiration sources, and scope boundaries.

---

## Brand Essence

| Attribute | Expression |
| --------- | ---------- |
| Instrument | UI chrome recedes; the stage is the hero |
| Editorial | Strong type hierarchy, generous whitespace, hairline rules |
| Technical | Monospace for status and values; precise spacing |
| Performable | Large touch targets, keyboard-first, low latency |
| Quiet confidence | Calm, intentional, handcrafted — not visual spectacle |

---

## Inspiration

The visual language draws from three places:

- **Independent retail sites** (Dyke & Dean): products floating on the page with no card chrome, uppercase tracked labels, a headline figure in a soft green, pale mint bands and footers, a hamburger and a centred circular logotype, thin-outline circle buttons, a full-width khaki call to action, `+` accordions.
- **Small hardware** (Teenage Engineering TP-7, Braun): three flat black transport keys, a mono readout, square edges, nothing rounded except circles.
- **Pattern studies** (Bauhaus dot and line exercises): generated dot / ring / line tiles stand in for photography and double as the visual engine's reference.

The color palette is pulled directly from the sleeve of *Mother Earth's Plantasia* (Mort Garson, 1976) — the album this project takes its name from: grass green and rust orange on warm cream paper.

The goal is quiet confidence — not corporate SaaS aesthetics or decorative excess.

---

## Color Identity

**Cream paper** (`#F0E6CC`) is the page. **Near-black ink** (`#17160F`) is the text. Both come from the sleeve.

**Primary green** (`#4B9B3B`) marks *state* — active, focus, progress, a switch that is on, the instrument's "alive" signal. Pulled from the *Plantasia* logotype and leaf illustration. It is not a button fill.

**Sage** (`--ds-color-sage`, green mixed toward the paper) carries the large things: page titles, the BPM "price", the logo badge.

**Khaki** (`--ds-color-khaki`, olive mixed toward the ink) carries emphasis and action: eyebrows, accordion labels, and the primary call to action. Its hover is `--ds-color-khaki-hover`; text on it is `--ds-color-on-khaki` (the paper).

**Mint** (`--ds-color-mint`, a little green over the paper) is the field colour: marquee bands, the menu sheet, the footer. `--ds-color-mint-strong` fills selected pills.

**Secondary rust** (`#C1622E`) handles secondary emphasis — pulled from the album's tagline text and plant pot. Used sparingly; it also seeds the olive that khaki is mixed from.

**Stage black** (`#0D0D0B`) is reserved for hardware: the transport keys and readout, and the visualizer stage. In the dark theme it becomes the page.

Do not use primary green for body text at large sizes, and do not fill buttons with it.

---

## Typography Voice

| Role | Font | Tone |
| ---- | ---- | ---- |
| UI chrome | Helvetica | Clear, neutral, readable |
| Status / tempo / values | DM Mono | Technical, precise |
| Headings | Helvetica Regular (400) | Quiet; emphasis from tracking and colour |
| Labels, buttons, eyebrows | Helvetica, uppercase, `0.14em` tracking | Catalogue voice |

Uppercase is the label voice — buttons, tile names, eyebrows, band text, tab filters — always with `--ds-letter-spacing-caps` (`0.14em`). Body copy is never uppercase.

---

## Shape

Square. Every radius token except `pill` is `0`: tiles, buttons, inputs, cards, keys. The only round things are perfect circles — the logo badge, circle buttons, dots, status rings, swatches, round category tiles. No drop shadows on page chrome; floating overlays (dropdown, popover, toast) keep a soft shadow because they are genuinely above the page.

---

## Visual Hierarchy

1. **Product** — the tile, the pattern, the stage: the thing itself, floating on the page
2. **Headline figure** — the sage title or price
3. **Action** — the khaki CTA, the black transport keys
4. **Labels** — uppercase tracked, secondary ink
5. **Fields** — mint bands, menu, footer frame the page without competing

---

## Logo & Wordmark

The logotype is a circular outlined badge — PLANTA / & / SONIC — in sage on the paper (`.ps-logo-badge`). Sizes: 64px in the top bar, 120px in the footer, 168px frosted over the hero.

---

## Do / Don't

**Do**
- Use semantic tokens (`--ds-color-*`) for all visual values
- Keep chrome opacity subtle in performance mode
- Maintain WCAG AA contrast for readable text

**Don't**
- Hardcode hex values in application code
- Use status colors (error, warning) for decoration
- Add decorative gradients to control surfaces
- Compete with the stage for visual attention

---

## Related

- [VISION_AND_SCOPE.md](./VISION_AND_SCOPE.md)
- [DESIGN_PRINCIPLES.md](./DESIGN_PRINCIPLES.md)
- [TOKEN_ARCHITECTURE.md](./TOKEN_ARCHITECTURE.md)
