/**
 * Small deterministic SVG pattern tiles for editorial demos — the "product image"
 * stand-in used by the demo site. Same idea as site/src/patterns.ts, reduced.
 */

type Kind = 'dots' | 'rings' | 'lines' | 'grid';

function lcg(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function patternSvg(kind: Kind, seed = 1, opts: { square?: boolean; className?: string } = {}): string {
  const w = 400;
  const h = opts.square ? 400 : 300;
  const rnd = lcg(seed);
  const parts: string[] = [];

  if (kind === 'dots') {
    for (let y = 24; y < h; y += 24) {
      for (let x = 24; x < w; x += 24) {
        const r = 2 + rnd() * 4;
        parts.push(`<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}"/>`);
      }
    }
  } else if (kind === 'rings') {
    const cx = w / 2;
    const cy = h / 2;
    for (let i = 1; i <= 9; i++) parts.push(`<circle cx="${cx}" cy="${cy}" r="${i * 18}" fill="none" stroke="currentColor" stroke-width="${(1 + rnd() * 2).toFixed(1)}"/>`);
  } else if (kind === 'lines') {
    for (let x = 16; x < w; x += 16) {
      const dy = (rnd() - 0.5) * 60;
      parts.push(`<line x1="${x}" y1="0" x2="${x + dy}" y2="${h}" stroke="currentColor" stroke-width="1.5"/>`);
    }
  } else {
    for (let y = 20; y < h; y += 40) {
      for (let x = 20; x < w; x += 40) {
        const s = 6 + rnd() * 14;
        parts.push(`<rect x="${x}" y="${y}" width="${s.toFixed(0)}" height="${s.toFixed(0)}"/>`);
      }
    }
  }

  return `<svg class="${opts.className ?? ''}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="color:var(--ds-color-text-primary);fill:currentColor">${parts.join('')}</svg>`;
}
