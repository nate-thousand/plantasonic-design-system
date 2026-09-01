import { BOOTSTRAP_CATEGORIES, CSS_VAR_MAP, NAV, NAV_FRAMEWORK_PRIMITIVES, PLANTASONIC_M3_COMPONENTS, SHELL_MODULES } from '../data/catalog';

export type SearchResult = {
  id: string;
  label: string;
  type: 'section' | 'token' | 'component' | 'bootstrap';
  href: string;
};

function buildIndex(): SearchResult[] {
  const items: SearchResult[] = [];

  for (const item of NAV) {
    items.push({
      id: item.id,
      label: item.label,
      type: 'section',
      href: `#${item.id}`,
    });
    for (const kw of item.keywords ?? []) {
      items.push({ id: `${item.id}-${kw}`, label: `${item.label} — ${kw}`, type: 'section', href: `#${item.id}` });
    }
  }

  for (const [path, cssVar] of Object.entries(CSS_VAR_MAP)) {
    items.push({ id: path, label: `${path} (${cssVar})`, type: 'token', href: '#tokens' });
    items.push({ id: cssVar, label: cssVar, type: 'token', href: '#colors' });
  }

  for (const name of BOOTSTRAP_CATEGORIES) {
    items.push({ id: name.id, label: name.label, type: 'bootstrap', href: `#${name.id}` });
  }

  const PS_COMPONENT_ROUTES: Record<string, string> = {
    Knob: '#ps-knob',
    Slider: '#ps-slider',
    'Transport Bar': '#ps-transport',
    Dock: '#nav-dock',
    'Preset Card': '#ps-presets',
    'Preset Browser': '#ps-presets',
    'Parameter Group': '#ps-controls',
    'MIDI Status': '#ps-midi',
    'Piano Keyboard': '#ps-musical',
    'Visualizer Frame': '#ps-presets',
    Notification: '#ps-feedback',
    Overlay: '#ps-feedback',
    'Empty State': '#ps-feedback',
    'Error State': '#ps-feedback',
    'Loading State': '#ps-feedback',
  };
  for (const name of PLANTASONIC_M3_COMPONENTS) {
    items.push({ id: `ps-${name}`, label: name, type: 'component', href: PS_COMPONENT_ROUTES[name] ?? '#ps-controls' });
  }

  for (const name of NAV_FRAMEWORK_PRIMITIVES) {
    items.push({ id: `nav-${name}`, label: name, type: 'component', href: '#nav-overview' });
  }

  for (const name of SHELL_MODULES) {
    items.push({ id: `shell-${name}`, label: name, type: 'component', href: '#shell-overview' });
  }

  const classes = ['btn-primary', 'form-control', 'navbar', 'modal', 'card', 'alert', 'badge', 'nav-tabs'];
  for (const cls of classes) {
    items.push({ id: cls, label: `.${cls}`, type: 'bootstrap', href: '#bootstrap' });
  }

  return items;
}

const INDEX = buildIndex();

export function search(query: string, limit = 12): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return INDEX.filter((item) => item.label.toLowerCase().includes(q) || item.id.toLowerCase().includes(q)).slice(
    0,
    limit,
  );
}
