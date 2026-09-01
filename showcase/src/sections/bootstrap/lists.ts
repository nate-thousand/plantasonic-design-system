import { bsSection } from '../../lib/bootstrap-ui';
import { demoCard } from '../../lib/ui';

export function renderBsLists(): string {
  return bsSection(
    'Lists',
    'List groups — default, flush, and interactive.',
    {
      purpose: 'Vertical stacks of uniform rows — device lists, queue entries, settings indexes.',
      usage: 'Bootstrap list-group markup (getbootstrap.com/docs/5.0/components/list-group). Rows sit on raised surface with subtle borders; the active row uses the same tokens as nav selection.',
      dos: [
        'Use list-group-item-action for rows that navigate or select — it brings hover and focus states',
        'Use the flush variant inside cards and panels so borders do not double up',
        'Mark the active row with aria-current or aria-selected, not color alone',
      ],
      donts: [
        'Use lists for tabular data — three or more aligned columns is a table',
        'Make some rows interactive and others static in one group — split the group instead',
      ],
    },
    `${renderListGroup()}${renderFlush()}${renderInteractive()}`,
  );
}

function renderListGroup(): string {
  return demoCard(
    'List group',
    `<ul class="list-group" style="max-width:20rem">
      <li class="list-group-item">First item</li>
      <li class="list-group-item active" aria-current="true">Active item</li>
      <li class="list-group-item">Third item</li>
      <li class="list-group-item disabled" aria-disabled="true">Disabled</li>
    </ul>`,
    ['--ds-color-surface-raised'],
  );
}

function renderFlush(): string {
  return demoCard(
    'Flush list',
    `<ul class="list-group list-group-flush" style="max-width:20rem">
      <li class="list-group-item">Flush A</li>
      <li class="list-group-item">Flush B</li>
      <li class="list-group-item">Flush C</li>
    </ul>`,
  );
}

function renderInteractive(): string {
  return demoCard(
    'Interactive list',
    `<div class="list-group" style="max-width:20rem">
      <a href="#" class="list-group-item list-group-item-action active">Active action</a>
      <a href="#" class="list-group-item list-group-item-action">Action item</a>
      <button type="button" class="list-group-item list-group-item-action">Button item</button>
    </div>`,
    ['--ds-color-surface-overlay'],
  );
}
