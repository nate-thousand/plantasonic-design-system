import { BOOTSTRAP_CATEGORIES, BOOTSTRAP_VERSION } from '../../data/catalog';
import { icon } from '../../lib/icons';
import { docBlock, sectionHeader } from '../../lib/ui';
import { renderBsButtons } from './buttons';
import { renderBsCards } from './cards';
import { renderBsDialogs } from './dialogs';
import { renderBsDisclosure } from './disclosure';
import { renderBsFeedback } from './feedback';
import { renderBsFloating } from './floating';
import { renderBsForms } from './forms';
import { renderBsLists } from './lists';
import { renderBsNavigation } from './navigation';
import { renderBsSelection } from './selection';
import { renderBsTables } from './tables';
import { renderBsUtilities } from './utilities';

export function renderBootstrap(): string {
  const complete = BOOTSTRAP_CATEGORIES.filter((c) => c.complete).length;
  const total = BOOTSTRAP_CATEGORIES.length;

  return `
    ${sectionHeader('Bootstrap Coverage', `Milestone 2B — complete Bootstrap ${BOOTSTRAP_VERSION} styling layer for Plantasonic.`, 'Develop')}
    ${docBlock({
      purpose: 'Canonical Bootstrap reference — every component fully restyled with Plantasonic tokens. No default Bootstrap appearance.',
      usage: 'Reference before building any product UI. Category pages now live under the role-based Components groups in the sidebar.',
      bestPractices: [
        'Switch dark and light themes to verify token resolution',
        'Use the token inspector on any component during development',
        'Tab through interactive demos to verify focus visibility',
      ],
      dos: [
        'Use Bootstrap classes with Plantasonic theme imports',
        'Override appearance via tokens and css-theme-bridge only',
      ],
      donts: [
        'Hardcode colors, spacing, or radius in component code',
        'Edit Bootstrap source in node_modules',
        'Import styles from the Plantasonic application',
      ],
      implementationNotes: [
        'Coverage: ' + `${complete}/${total} categories complete`,
        'SCSS layer: bootstrap-theme → bootstrap → bootstrap-components → bootstrap-utilities',
        'Theme switch (header) validates dark and light without reload',
      ],
    })}
    <div class="alert alert-success mb-4"><strong>Milestone 2B</strong> — Bootstrap styling layer complete. Every component uses Plantasonic tokens only.</div>
    <div class="card mb-4"><div class="card-header">Coverage checklist</div><div class="card-body">
      <div class="row g-2">${BOOTSTRAP_CATEGORIES.map((c) => `
        <div class="col-md-6 col-lg-4">
          <a href="#${c.id}" class="btn btn-outline-secondary btn-sm w-100 text-start ds-nav-link" data-route="${c.id}">
            <span class="d-inline-flex align-items-center gap-2">${icon(c.complete ? 'check-circle' : 'info', 'sm')}${c.label}</span>
          </a>
        </div>`).join('')}
      </div>
    </div></div>
    <div class="card mb-4"><div class="card-header">Validation</div><ul class="small mb-0 card-body">
      <li>All components consume foundation + semantic tokens via CSS variables</li>
      <li>Dark and light themes switch instantly (header theme selector)</li>
      <li>Token inspector (right panel) shows classes, variables, computed styles</li>
      <li>Test responsive layout with viewport controls in header</li>
      <li>Remaining for Milestone 3: Plantasonic instrument components (knob, dock, stage, etc.)</li>
    </ul></div>`;
}

export {
  renderBsButtons,
  renderBsForms,
  renderBsSelection,
  renderBsNavigation,
  renderBsCards,
  renderBsLists,
  renderBsTables,
  renderBsFeedback,
  renderBsDisclosure,
  renderBsFloating,
  renderBsDialogs,
  renderBsUtilities,
};
