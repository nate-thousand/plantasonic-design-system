import { sectionHeader } from '../../lib/ui';

type Principle = {
  n: number;
  title: string;
  body: string;
  points?: string[];
};

const PRINCIPLES: Principle[] = [
  {
    n: 1,
    title: 'Interface Disappears Behind the Experience',
    body: 'The user focuses on sound, visuals, and exploration — not the software. The primary content area (stage, canvas, main viewport) owns visual priority; chrome supports interaction without competing for attention.',
    points: ['In performance mode, chrome further recedes via reduced opacity and minimal controls.'],
  },
  {
    n: 2,
    title: 'Calm, Intentional, Expressive',
    body: 'Organic, tactile, minimal, quietly sophisticated — never generic SaaS, never visual clutter. Every element has a clear purpose; nothing exists purely for decoration.',
    points: ['Avoid excessive gradients, trend-driven styling, and decorative effects without purpose.'],
  },
  {
    n: 3,
    title: 'Token-Driven',
    body: 'Every color, spacing value, radius, shadow, and duration references a documented token. Semantic tokens describe intent (text.primary, surface.card, border.focus) — never implementation details.',
    points: [
      '<code>--ds-*</code> — design system semantic tokens (preferred)',
      '<code>--ps-*</code> — product layout tokens (nav height, dock, touch targets)',
      '<code>$ds-*</code> — SCSS compile-time equivalents (breakpoints in media queries)',
      'Never introduce raw hex, pixel, or millisecond values in component code.',
    ],
  },
  {
    n: 4,
    title: 'Bootstrap as Implementation',
    body: 'Bootstrap 5.0.2 provides component behavior and accessibility primitives; Plantasonic tokens provide identity. The pipeline: tokens/*.json → css/variables.css → scss/bootstrap-theme.scss → Bootstrap SCSS.',
    points: [
      'Import <code>bootstrap-theme.scss</code> before Bootstrap variable definitions.',
      'Import <code>css-theme-bridge.scss</code> after Bootstrap when runtime theme switching is required.',
      'Never edit files in <code>node_modules/bootstrap/</code>.',
      'App-specific layout classes use the <code>ps-</code> prefix.',
    ],
  },
  {
    n: 5,
    title: 'Motion Communicates State',
    body: 'Animation never exists solely for decoration. Movement is smooth, natural, subtle, responsive, and purposeful.',
    points: [
      'Avoid flashy transitions, unnecessary bounce, excessive duration, and distracting effects.',
      'Respect <code>prefers-reduced-motion: reduce</code> — see the Motion page for the pairing matrix.',
    ],
  },
  {
    n: 6,
    title: 'Tactile Interaction',
    body: 'Every interaction feels immediate, predictable, forgiving, and expressive. Hover, focus, press, drag, and transition states must communicate intention clearly.',
    points: ['Every interaction should encourage exploration.'],
  },
  {
    n: 7,
    title: 'Accessible by Default',
    body: 'Accessibility is a core requirement — never an afterthought.',
    points: [
      'Keyboard navigation for all interactive elements.',
      'Visible focus rings via <code>--ds-shadow-focus</code>.',
      'Minimum touch target <code>--ps-touch-target</code> (2.75rem / 44px); primary touch controls use <code>--ps-touch-target-large</code> (3.25rem / 52px).',
      'Semantic HTML landmarks; WCAG 2.1 AA contrast; scalable typography.',
    ],
  },
  {
    n: 8,
    title: 'Theme-Aware',
    body: 'Dark theme is the default — optimized for long performance sessions. Light theme switches at runtime via data-theme="light" on the root element; every semantic token resolves per theme.',
    points: ['Theme sources: <code>tokens/theme.dark.tokens.json</code> and <code>tokens/theme.light.tokens.json</code>.'],
  },
  {
    n: 9,
    title: 'Reuse Over Reinvention',
    body: 'Every reusable component exists only once — in this system. Applications consume components and tokens from this package; they do not redefine them or maintain parallel component systems.',
  },
];

export function renderPrinciples(): string {
  const cards = PRINCIPLES.map(
    (p) => `
    <article class="ds-principle mb-4" id="principle-${p.n}">
      <div class="ds-principle__num ds-type-overline">${String(p.n).padStart(2, '0')}</div>
      <div class="ds-principle__body">
        <h2 class="h5 mb-2">${p.title}</h2>
        <p class="ds-type-body text-secondary mb-2">${p.body}</p>
        ${p.points?.length ? `<ul class="small text-secondary mb-0">${p.points.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}
      </div>
    </article>`,
  ).join('');

  return `
    ${sectionHeader('Principles', 'Nine implementation rules that govern every addition to the system. Full text in docs/DESIGN_PRINCIPLES.md.', 'Foundations')}
    <div class="ds-prose">${cards}</div>
    <div class="card"><div class="card-body small text-secondary">
      <strong class="ds-type-overline d-block mb-2">Decision filter</strong>
      Before adding anything, ask: does it improve clarity, strengthen consistency, reduce duplication,
      support accessibility, make future Plantasonic applications easier to build, feel unmistakably
      Plantasonic, reuse across applications, and simplify rather than complicate the system?
      If any answer is "no," reconsider. Full filter in <code>docs/VISION_AND_SCOPE.md</code>.
    </div></div>`;
}
