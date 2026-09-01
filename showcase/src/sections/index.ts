import {
  renderBootstrap,
  renderBsButtons,
  renderBsCards,
  renderBsDialogs,
  renderBsDisclosure,
  renderBsFeedback,
  renderBsFloating,
  renderBsForms,
  renderBsLists,
  renderBsNavigation,
  renderBsSelection,
  renderBsTables,
  renderBsUtilities,
} from './bootstrap/index';
import {
  renderColors,
  renderMotion,
  renderRadius,
  renderShadows,
  renderSpacing,
  renderTypography,
} from './foundations';
import { renderPrinciples } from './foundations/principles';
import { renderInteraction } from './foundations/interaction';
import { renderContentGuidelines } from './foundations/content';
import { renderIcons } from './styles/icons';
import { renderLayoutBreakpoints } from './styles/layout';
import { renderPsKnob } from './components/knob';
import { renderPsSlider } from './components/slider';
import { renderPsTransport } from './components/transport';
import { renderPsControls } from './plantasonic/controls';
import { renderPsInstrument } from './plantasonic/instrument';
import { renderPsMusical } from './plantasonic/musical';
import { renderPsMidi } from './plantasonic/midi';
import { renderPsPresets } from './plantasonic/presets';
import { renderPsFeedback } from './plantasonic/feedback';
import { renderOverview, renderTokens } from './overview';
import { renderDeveloper } from './developer';
import {
  renderAccessibility,
  renderChangelog,
  renderThemes,
} from './reference';
import {
  renderNavAppShell,
  renderNavBreadcrumbs,
  renderNavCommandPalette,
  renderNavDock,
  renderNavInspector,
  renderNavOverview,
  renderNavPanels,
  renderNavRail,
  renderNavSearch,
  renderNavSidebar,
  renderNavTopbar,
  renderNavWorkspace,
} from './navigation';
import {
  renderShellAppFrame,
  renderShellDocks,
  renderShellKeyboard,
  renderShellNotifications,
  renderShellOverlays,
  renderShellOverview,
  renderShellPanels,
  renderShellResponsive,
  renderShellTheme,
  renderShellWindowState,
  renderShellWorkspace,
} from './application-shell';

export type SectionRenderer = () => string;

export const SECTIONS: Record<string, SectionRenderer> = {
  overview: renderOverview,

  // Foundations
  principles: renderPrinciples,
  accessibility: renderAccessibility,
  interaction: renderInteraction,
  content: renderContentGuidelines,

  // Styles
  tokens: renderTokens,
  colors: renderColors,
  typography: renderTypography,
  spacing: renderSpacing,
  radius: renderRadius,
  shadows: renderShadows,
  motion: renderMotion,
  icons: renderIcons,
  layout: renderLayoutBreakpoints,

  // Components — Actions
  'bs-buttons': renderBsButtons,
  'ps-transport': renderPsTransport,

  // Components — Inputs
  'bs-forms': renderBsForms,
  'bs-selection': renderBsSelection,
  'ps-knob': renderPsKnob,
  'ps-slider': renderPsSlider,
  'ps-controls': renderPsControls,

  // Components — Instrument
  'ps-instrument': renderPsInstrument,
  'ps-musical': renderPsMusical,
  'ps-midi': renderPsMidi,
  'ps-presets': renderPsPresets,

  // Components — Navigation
  'nav-sidebar': renderNavSidebar,
  'nav-rail': renderNavRail,
  'nav-topbar': renderNavTopbar,
  'nav-dock': renderNavDock,
  'nav-breadcrumbs': renderNavBreadcrumbs,
  'nav-command-palette': renderNavCommandPalette,
  'nav-search': renderNavSearch,
  'bs-navigation': renderBsNavigation,

  // Components — Containment
  'bs-cards': renderBsCards,
  'bs-lists': renderBsLists,
  'bs-tables': renderBsTables,
  'nav-panels': renderNavPanels,
  'nav-inspector': renderNavInspector,
  'bs-dialogs': renderBsDialogs,
  'bs-disclosure': renderBsDisclosure,
  'bs-floating': renderBsFloating,

  // Components — Feedback
  'bs-feedback': renderBsFeedback,
  'ps-feedback': renderPsFeedback,

  // Application Shell
  'shell-overview': renderShellOverview,
  'shell-app-frame': renderShellAppFrame,
  'shell-workspace': renderShellWorkspace,
  'shell-docks': renderShellDocks,
  'shell-panels': renderShellPanels,
  'shell-overlays': renderShellOverlays,
  'shell-notifications': renderShellNotifications,
  'shell-theme': renderShellTheme,
  'shell-keyboard': renderShellKeyboard,
  'shell-responsive': renderShellResponsive,
  'shell-window-state': renderShellWindowState,
  'nav-overview': renderNavOverview,
  'nav-app-shell': renderNavAppShell,
  'nav-workspace': renderNavWorkspace,

  // Develop
  developer: renderDeveloper,
  themes: renderThemes,
  bootstrap: renderBootstrap,
  'bs-utilities': renderBsUtilities,
  changelog: renderChangelog,

  // Legacy route aliases — content re-homed, deep links keep working
  'nav-keyboard': renderInteraction,
  'nav-responsive': renderLayoutBreakpoints,
  'nav-motion': renderMotion,
};

export function renderSection(id: string): string {
  const fn = SECTIONS[id] ?? SECTIONS.overview;
  return fn();
}

export { renderSection as default };
