/** Dónde vive cada pieza que puede aparecer en un ejemplo. La ruta parte de src/app. */
const pieces: Record<string, [name: string, path: string]> = {
  'app-accessibility-menu': ['AccessibilityMenu', './components/accessibility-menu/accessibility-menu'],
  'app-avatar': ['AppAvatar', './components/app-avatar/app-avatar'],
  'app-badge': ['AppBadge', './components/app-badge/app-badge'],
  'app-banner': ['AppBanner', './components/app-banner/app-banner'],
  'app-breadcrumbs': ['AppBreadcrumbs', './components/app-breadcrumbs/app-breadcrumbs'],
  'app-button': ['AppButton', './components/app-button/app-button'],
  'app-card': ['AppCard', './components/app-card/app-card'],
  'app-checkbox': ['Checkbox', './components/checkbox/checkbox'],
  'app-client-block': ['ClientBlock', './components/client-block/client-block'],
  'app-container': ['AppContainer', './components/app-container/app-container'],
  'app-data-table': ['DataTable', './components/data-table/data-table'],
  'app-note': ['AppNote', './components/app-note/app-note'],
  'app-divider': ['AppDivider', './components/app-divider/app-divider'],
  'app-do-dont': ['DoDont', './components/do-dont/do-dont'],
  'app-drawer': ['AppDrawer', './components/app-drawer/app-drawer'],
  'app-fab': ['AppFab', './components/app-fab/app-fab'],
  'app-filter-chips': ['FilterChips', './components/filter-chips/filter-chips'],
  'app-footer': ['AppFooter', './components/app-footer/app-footer'],
  'app-gallery': ['AppGallery', './components/app-gallery/app-gallery'],
  'app-grid': ['AppGrid', './components/app-grid/app-grid'],
  'app-header': ['AppHeader', './components/app-header/app-header'],
  'app-heading': ['AppHeading', './components/app-heading/app-heading'],
  'app-hero': ['AppHero', './components/app-hero/app-hero'],
  'app-layer-stack': ['LayerStack', './components/layer-stack/layer-stack'],
  'app-nani-scene': ['NaniScene', './components/nani-scene/nani-scene'],
  'app-nav-item': ['AppNavItem', './components/app-nav-item/app-nav-item'],
  'app-page-header': ['PageHeader', './components/page-header/page-header'],
  'app-pdf-viewer': ['PdfViewer', './components/pdf-viewer/pdf-viewer'],
  'app-project-card': ['ProjectCard', './components/project-card/project-card'],
  'app-project-summary': ['ProjectSummary', './components/project-summary/project-summary'],
  'app-radio-group': ['RadioGroup', './components/radio-group/radio-group'],
  'app-section': ['AppSection', './components/app-section/app-section'],
  'app-select': ['Select', './components/select/select'],
  'app-side-nav': ['AppSideNav', './components/app-side-nav/app-side-nav'],
  'app-sidebar': ['AppSidebar', './components/app-sidebar/app-sidebar'],
  'app-spark': ['AppSpark', './components/app-spark/app-spark'],
  'app-stamp': ['AppStamp', './components/app-stamp/app-stamp'],
  'app-stats': ['Stats', './components/stats/stats'],
  'app-stepper': ['Stepper', './components/stepper/stepper'],
  'app-tab-panel': ['TabPanel', './components/tab-panel/tab-panel'],
  'app-tabs': ['AppTabs', './components/app-tabs/app-tabs'],
  'app-tag': ['Tag', './components/tag/tag'],
  'app-text-field': ['TextField', './components/text-field/text-field'],
  'app-toaster': ['AppToaster', './components/app-toast/app-toaster'],
  appSkeleton: ['Skeleton', './components/skeleton/skeleton'],
};

/** Lo que puede usar la clase del ejemplo, además de las piezas. */
const helpers: Record<string, string> = {
  inject: '@angular/core',
  signal: '@angular/core',
  FormControl: '@angular/forms',
  Validators: '@angular/forms',
  SideNavItem: './components/app-side-nav/app-side-nav',
  TableColumn: './components/data-table/data-table',
  Client: './data/clients',
  idleScene: './data/modes',
  findProject: './data/projects',
  ToastService: './toast',
};

const indent = (text: string, spaces: number) => text.replace(/^(?=.)/gm, ' '.repeat(spaces));

/** Arma un componente que compila tal cual: importaciones, plantilla y datos. */
export function fullExample(template: string, members = '') {
  const used = Object.entries(pieces)
    .filter(([tag]) => new RegExp(`[<\\s[]${tag}(?![\\w-])`).test(template))
    .map(([, piece]) => piece);
  const imports = new Map<string, string[]>([['@angular/core', ['Component']]]);
  const add = (name: string, path: string) => imports.set(path, [...(imports.get(path) ?? []), name]);
  Object.entries(helpers)
    .filter(([name]) => new RegExp(`\\b${name}\\b`).test(members))
    .forEach(([name, path]) => add(name, path));
  used.forEach(([name, path]) => add(name, path));

  const lines = [...imports].map(([path, names]) => `import { ${names.join(', ')} } from '${path}';`);
  const safe = template.replace(/[\\`]|\$\{/g, '\\$&');
  return `${lines.join('\n')}

@Component({
  selector: 'app-example',
  imports: [${used.map(([name]) => name).join(', ')}],
  template: \`
${indent(safe, 4)}
  \`,
})
export class Example {${members ? `\n${indent(members, 2)}\n` : ''}}`;
}
