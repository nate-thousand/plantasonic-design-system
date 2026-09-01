/**
 * Shared WCAG 2.1 contrast math — single implementation for tests and showcase.
 */

/** Parse #rrggbb, rgb(), or rgba() into {r,g,b,a} (0-255 channels, 0-1 alpha). */
export function parseColor(color) {
  if (typeof color !== 'string') return null;
  const rgba = color.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([0-9.]+))?\s*\)/);
  if (rgba) {
    return {
      r: Number(rgba[1]),
      g: Number(rgba[2]),
      b: Number(rgba[3]),
      a: rgba[4] === undefined ? 1 : Number(rgba[4]),
    };
  }
  const hex = color.match(/^#([0-9a-f]{6})$/i);
  if (hex) {
    const n = parseInt(hex[1], 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a: 1 };
  }
  return null;
}

/** Alpha-composite fg over an opaque bg. */
export function compositeOver(fg, bg) {
  const a = fg.a;
  return {
    r: Math.round(fg.r * a + bg.r * (1 - a)),
    g: Math.round(fg.g * a + bg.g * (1 - a)),
    b: Math.round(fg.b * a + bg.b * (1 - a)),
    a: 1,
  };
}

export function luminance({ r, g, b }) {
  const s = [r, g, b].map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * s[0] + 0.7152 * s[1] + 0.0722 * s[2];
}

/**
 * WCAG contrast ratio between two CSS colors. A translucent foreground is
 * composited over the background first; a translucent background returns null
 * (its effective color depends on what lies beneath it).
 */
export function contrastRatio(fg, bg) {
  let f = parseColor(fg);
  const b = parseColor(bg);
  if (!f || !b) return null;
  if (b.a < 1) return null;
  if (f.a < 1) f = compositeOver(f, b);
  const l1 = luminance(f);
  const l2 = luminance(b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function wcagLevel(ratio) {
  if (ratio === null) return '—';
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA Large';
  return 'Fail';
}
