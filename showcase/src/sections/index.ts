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
import { renderOverview, renderTokens } from './overview';
import { renderPsOverview } from './plantasonic';
import { renderPsControls } from './plantasonic/controls';
import { renderPsTransport } from './plantasonic/instrument';
import { renderPsMidi } from './plantasonic/midi';
import { renderPsMusical } from './plantasonic/musical';
import { renderPsPresets } from './plantasonic/presets';
import { renderPsLayout } from './plantasonic/layout';
import { renderPsFeedback } from './plantasonic/feedback';
import { renderPsVisual } from './plantasonic/visual';
import {
  renderEdFooter,
  renderEdOverview,
  renderEdProduct,
  renderEdTiles,
  renderEdTopbar,
  renderEdType,
} from './editorial';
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
  renderNavKeyboard,
  renderNavMotion,
  renderNavOverview,
  renderNavPanels,
  renderNavRail,
  renderNavResponsive,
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
  tokens: renderTokens,
  colors: renderColors,
  typography: renderTypography,
  spacing: renderSpacing,
  radius: renderRadius,
  shadows: renderShadows,
  motion: renderMotion,
  bootstrap: renderBootstrap,
  'bs-buttons': renderBsButtons,
  'bs-forms': renderBsForms,
  'bs-selection': renderBsSelection,
  'bs-navigation': renderBsNavigation,
  'bs-cards': renderBsCards,
  'bs-lists': renderBsLists,
  'bs-tables': renderBsTables,
  'bs-feedback': renderBsFeedback,
  'bs-disclosure': renderBsDisclosure,
  'bs-floating': renderBsFloating,
  'bs-dialogs': renderBsDialogs,
  'bs-utilities': renderBsUtilities,
  'ed-overview': renderEdOverview,
  'ed-type': renderEdType,
  'ed-topbar': renderEdTopbar,
  'ed-tiles': renderEdTiles,
  'ed-product': renderEdProduct,
  'ed-footer': renderEdFooter,
  'ps-overview': renderPsOverview,
  'ps-controls': renderPsControls,
  'ps-transport': renderPsTransport,
  'ps-musical': renderPsMusical,
  'ps-midi': renderPsMidi,
  'ps-presets': renderPsPresets,
  'ps-layout': renderPsLayout,
  'ps-feedback': renderPsFeedback,
  'ps-visual': renderPsVisual,
  'nav-overview': renderNavOverview,
  'nav-app-shell': renderNavAppShell,
  'nav-sidebar': renderNavSidebar,
  'nav-rail': renderNavRail,
  'nav-topbar': renderNavTopbar,
  'nav-dock': renderNavDock,
  'nav-inspector': renderNavInspector,
  'nav-workspace': renderNavWorkspace,
  'nav-panels': renderNavPanels,
  'nav-command-palette': renderNavCommandPalette,
  'nav-search': renderNavSearch,
  'nav-breadcrumbs': renderNavBreadcrumbs,
  'nav-responsive': renderNavResponsive,
  'nav-keyboard': renderNavKeyboard,
  'nav-motion': renderNavMotion,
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
  accessibility: renderAccessibility,
  themes: renderThemes,
  developer: renderDeveloper,
  changelog: renderChangelog,
};

export function renderSection(id: string): string {
  const fn = SECTIONS[id] ?? SECTIONS.overview;
  return fn();
}

export { renderSection as default };
