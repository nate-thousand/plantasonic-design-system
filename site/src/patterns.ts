import type { World } from './data';

// Deterministic pseudo-random so the same world always draws the same tile.
function lcg(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const W = 400;
const H = 300;

function dotsGrid(spacing: number, r: number, jitter = 0, seed = 1): string {
  const rnd = lcg(seed);
  const out: string[] = [];
  for (let y = spacing; y < H; y += spacing) {
    for (let x = spacing; x < W; x += spacing) {
      const dx = jitter ? (rnd() - 0.5) * jitter : 0;
      const dy = jitter ? (rnd() - 0.5) * jitter : 0;
      out.push(`<circle cx="${(x + dx).toFixed(1)}" cy="${(y + dy).toFixed(1)}" r="${r}"/>`);
    }
  }
  return out.join('');
}

function rings(cx: number, cy: number, count: number, step: number, r: number): string {
  const out: string[] = [`<circle cx="${cx}" cy="${cy}" r="${r + 1}"/>`];
  for (let i = 1; i <= count; i++) {
    const radius = i * step;
    const n = Math.max(6, Math.round(radius / 3.2));
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2;
      out.push(`<circle cx="${(cx + Math.cos(a) * radius).toFixed(1)}" cy="${(cy + Math.sin(a) * radius).toFixed(1)}" r="${r}"/>`);
    }
  }
  return out.join('');
}

function diagonals(spacing: number, width: number, flip = false): string {
  const out: string[] = [];
  for (let i = -H; i < W + H; i += spacing) {
    const x1 = i;
    const x2 = flip ? i - H : i + H;
    out.push(`<line x1="${x1}" y1="0" x2="${x2}" y2="${H}" stroke-width="${width}"/>`);
  }
  return out.join('');
}

function waves(rows: number, amp: number, period: number, width: number): string {
  const out: string[] = [];
  const gap = H / (rows + 1);
  for (let r = 1; r <= rows; r++) {
    const y = gap * r;
    let d = `M 0 ${y}`;
    for (let x = 0; x <= W; x += 4) {
      d += ` L ${x} ${(y + Math.sin((x / period) * Math.PI * 2 + r) * amp).toFixed(1)}`;
    }
    out.push(`<path d="${d}" fill="none" stroke-width="${width}"/>`);
  }
  return out.join('');
}

function dashes(rows: number, seed: number): string {
  const rnd = lcg(seed);
  const out: string[] = [];
  const gap = H / (rows + 1);
  for (let r = 1; r <= rows; r++) {
    const y = gap * r;
    let x = 10 + rnd() * 30;
    while (x < W - 10) {
      const len = 10 + rnd() * 60;
      out.push(`<rect x="${x.toFixed(1)}" y="${(y - 3).toFixed(1)}" width="${Math.min(len, W - 10 - x).toFixed(1)}" height="6"/>`);
      x += len + 14 + rnd() * 30;
    }
  }
  return out.join('');
}

function scatter(count: number, seed: number): string {
  const rnd = lcg(seed);
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const cx = 20 + rnd() * (W - 40);
    const cy = 20 + rnd() * (H - 40);
    const r = 1.5 + rnd() * 4;
    out.push(`<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}"/>`);
  }
  return out.join('');
}

function ink(world: World): string {
  switch (world.id) {
    case 'seed':
      return dotsGrid(40, 3);
    case 'bloom':
      return rings(W / 2, H / 2, 6, 20, 3);
    case 'fern':
      return diagonals(16, 2);
    case 'vine':
      return waves(6, 12, 120, 2);
    case 'mycelium':
      return dotsGrid(12, 2, 3, 7);
    case 'mutation':
      return dashes(11, 3);
    case 'coral':
      return scatter(160, 11);
    case 'crystal':
      return diagonals(18, 2) + diagonals(18, 2, true);
    default:
      return dotsGrid(24, 2.5);
  }
}

export function accentFor(world: World): string {
  return world.species === 'Mold' || world.species === 'Bacteria'
    ? 'var(--ds-color-secondary)'
    : 'var(--ds-color-primary)';
}

/** Braun-poster style tile: ink pattern on the tile surface with one accent mark. */
export function patternTile(world: World, key: string, opts: { accent?: boolean; square?: boolean } = {}): string {
  const accent = opts.accent ?? true;
  const vb = opts.square ? `0 0 ${W} ${W}` : `0 0 ${W} ${H}`;
  const h = opts.square ? W : H;
  const rnd = lcg(world.tempo);
  const ax = 40 + rnd() * (W - 80);
  const ay = 40 + rnd() * (h - 80);
  return `
    <svg class="ps-tile__svg" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${world.name} pattern" data-key="${key}">
      <g fill="var(--ds-color-text-primary)" stroke="var(--ds-color-text-primary)" stroke-linecap="round">${ink(world)}</g>
      ${accent ? `<circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="14" fill="${accentFor(world)}"/>` : ''}
    </svg>`;
}

/** Full-bleed hero field: a soft dot matrix with a few accent marks. */
export function heroField(): string {
  const rnd = lcg(42);
  const accents: string[] = [];
  for (let i = 0; i < 5; i++) {
    accents.push(
      `<circle cx="${(60 + rnd() * 1080).toFixed(0)}" cy="${(40 + rnd() * 320).toFixed(0)}" r="${(6 + rnd() * 10).toFixed(0)}" fill="${i % 2 ? 'var(--ds-color-secondary)' : 'var(--ds-color-primary)'}"/>`,
    );
  }
  const dots: string[] = [];
  for (let y = 24; y < 400; y += 24) {
    for (let x = 24; x < 1200; x += 24) {
      const d = Math.hypot(x - 600, y - 200) / 600;
      const r = Math.max(0.6, 3.2 - d * 3);
      dots.push(`<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}"/>`);
    }
  }
  return `
    <svg class="ps-hero__svg" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="var(--ds-color-text-primary)" opacity="0.85">${dots.join('')}</g>
      ${accents.join('')}
    </svg>`;
}
