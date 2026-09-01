// WCAG math lives in the shared module so the showcase table and the CI
// contrast tests can never disagree.
// @ts-expect-error — plain-JS shared module without type declarations
import { contrastRatio, wcagLevel } from '@ds/scripts/lib/contrast.mjs';

export { contrastRatio, wcagLevel };

export function contrastRow(label: string, fgVar: string, bgVar: string, getVar: (v: string) => string): string {
  const fg = getVar(fgVar);
  const bg = getVar(bgVar);
  const ratio = contrastRatio(fg, bg);
  const level = wcagLevel(ratio);
  const pass = level !== 'Fail' && level !== '—';
  return `<tr data-ds-inspect data-ds-tokens="${fgVar},${bgVar}">
    <td>${label}</td>
    <td><code>${fgVar}</code></td>
    <td><code>${bgVar}</code></td>
    <td>${ratio?.toFixed(2) ?? '—'}:1</td>
    <td><span class="badge ${pass ? 'bg-success' : 'bg-danger'}">${level}</span></td>
    <td><div class="ds-contrast-swatch" style="color:var(${fgVar});background:var(${bgVar})">Aa</div></td>
  </tr>`;
}
