/**
 * Vendored Phosphor icon set (MIT) — assets/icons/*.svg at repo root.
 * Every SVG uses fill="currentColor", so icons inherit text color.
 */
const modules = import.meta.glob('@ds/assets/icons/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

export const ICONS: Record<string, string> = {};
for (const [path, svg] of Object.entries(modules)) {
  const name = path.split('/').pop()!.replace(/\.svg$/, '');
  ICONS[name] = svg;
}

export const ICON_NAMES = Object.keys(ICONS).sort();
export const ICON_COUNT = ICON_NAMES.length;

export type IconSize = 'sm' | 'md' | 'lg';

/**
 * Render a vendored icon inside a .ps-icon box.
 * Decorative by default (aria-hidden) — pass a label when the icon stands alone.
 */
export function icon(name: string, size: IconSize = 'md', label?: string): string {
  const svg = ICONS[name];
  if (!svg) throw new Error(`Unknown icon "${name}". Available: ${ICON_NAMES.join(', ')}`);
  const sizeClass = size === 'md' ? '' : ` ps-icon--${size}`;
  const aria = label ? ` role="img" aria-label="${label}"` : ' aria-hidden="true"';
  return `<span class="ps-icon${sizeClass}"${aria}>${svg}</span>`;
}
