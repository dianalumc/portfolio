import { Component, computed, effect, input, linkedSignal, signal } from '@angular/core';
import { AppNote } from '../components/app-note/app-note';
import { FormControl, Validators } from '@angular/forms';
import { AppSidebar } from '../components/app-sidebar/app-sidebar';
import { AppAvatar } from '../components/app-avatar/app-avatar';
import { AppCard } from '../components/app-card/app-card';
import { AccessibilityMenu } from '../components/accessibility-menu/accessibility-menu';
import { AppFab } from '../components/app-fab/app-fab';
import { LayerStack } from '../components/layer-stack/layer-stack';
import { AppBadge } from '../components/app-badge/app-badge';
import { AppSpark } from '../components/app-spark/app-spark';
import { AppBreadcrumbs } from '../components/app-breadcrumbs/app-breadcrumbs';
import { AppHeading } from '../components/app-heading/app-heading';
import { AppDivider } from '../components/app-divider/app-divider';
import { AppDrawer } from '../components/app-drawer/app-drawer';
import { AppNavItem } from '../components/app-nav-item/app-nav-item';
import { AppFooter } from '../components/app-footer/app-footer';
import { AppHeader } from '../components/app-header/app-header';
import { AppSideNav, SideNavItem } from '../components/app-side-nav/app-side-nav';
import { AppGallery } from '../components/app-gallery/app-gallery';
import { AppGrid } from '../components/app-grid/app-grid';
import { AppHero } from '../components/app-hero/app-hero';
import { AppToast } from '../components/app-toast/app-toast';
import { AppContainer } from '../components/app-container/app-container';
import { AppSection } from '../components/app-section/app-section';
import { NaniScene } from '../components/nani-scene/nani-scene';
import { ProjectSummary } from '../components/project-summary/project-summary';
import { AppBanner } from '../components/app-banner/app-banner';
import { AppButton } from '../components/app-button/app-button';
import { AppStamp } from '../components/app-stamp/app-stamp';
import { AppTabs } from '../components/app-tabs/app-tabs';
import { Checkbox } from '../components/checkbox/checkbox';
import { ClientBlock } from '../components/client-block/client-block';
import { DataTable, TableColumn } from '../components/data-table/data-table';
import { DoDont } from '../components/do-dont/do-dont';
import { FilterChips } from '../components/filter-chips/filter-chips';
import { TextField } from '../components/text-field/text-field';
import { Stats } from '../components/stats/stats';
import { PageHeader } from '../components/page-header/page-header';
import { ProjectCard } from '../components/project-card/project-card';
import { Tag } from '../components/tag/tag';
import { RadioGroup } from '../components/radio-group/radio-group';
import { Select } from '../components/select/select';
import { Skeleton } from '../components/skeleton/skeleton';
import { Stepper } from '../components/stepper/stepper';
import { PdfViewer } from '../components/pdf-viewer/pdf-viewer';
import { TabPanel } from '../components/tab-panel/tab-panel';
import { Client } from '../data/clients';
import { idleScene } from '../data/modes';
import { findProject } from '../data/projects';
import { componentRules } from './rules';
import { DemoState } from './demos';

/** El componente real de una demo, con el estado que eligen los controles. */
@Component({
  imports: [AppNote, AccessibilityMenu, AppFab, LayerStack, AppBadge, AppSpark, AppBreadcrumbs, AppHeading, DoDont, AppSidebar, AppDivider, AppDrawer, AppFooter, AppHeader, AppNavItem, AppSideNav, AppAvatar, AppCard, AppGallery, AppGrid, AppHero, AppToast, AppContainer, AppSection, NaniScene, ProjectSummary, AppBanner, AppButton, AppStamp, AppTabs, Checkbox, ClientBlock, DataTable, FilterChips, TextField, Stats, PageHeader, PdfViewer, ProjectCard, Tag, RadioGroup, Select, Skeleton, Stepper, TabPanel],
  selector: 'app-demo-stage',
  templateUrl: './demo-stage.html',
  styleUrl: './demo-stage.css',
})
export class DemoStage {
  readonly componentId = input.required<string>();
  readonly state = input.required<DemoState>();

  protected readonly email = new FormControl('', {
    nonNullable: true,
    validators: [Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)],
  });
  private readonly allTabs = [
    { id: 'uso', label: 'Uso', icon: 'pi pi-book', text: 'Cuándo conviene esta pieza.' },
    { id: 'codigo', label: 'Código', icon: 'pi pi-code', text: 'Cómo se escribe.' },
    { id: 'estilo', label: 'Estilo', icon: 'pi pi-palette', text: 'Qué colores usa.' },
  ];
  protected readonly tabs = computed(() => this.allTabs.slice(0, Number(this.state()['count'])));
  protected readonly tab = signal('uso');
  protected readonly tabText = computed(
    () => this.allTabs.find(({ id }) => id === this.tab())?.text,
  );
  // Al cambiar una opción, el toast vuelve a salir
  protected readonly toastOpen = linkedSignal({ source: () => this.state(), computation: () => true });
  protected readonly areas = [
    { value: 'ux', label: 'Diseño UX/UI' },
    { value: 'front', label: 'Frontend' },
    { value: 'grafico', label: 'Diseño gráfico' },
  ];
  protected readonly channels = [
    { value: 'correo', label: 'Correo' },
    { value: 'llamada', label: 'Llamada' },
  ];
  protected readonly metrics = [
    { value: String(componentRules.length), label: 'componentes' },
    { value: '3', label: 'colores principales' },
    { value: '2', label: 'tipografías' },
  ];
  private readonly allSteps = [
    { title: 'Inventario', text: 'Ver qué se repite.' },
    { title: 'Tokens', text: 'Nombrar la base.' },
    { title: 'Componentes', text: 'Crear cada pieza.' },
    { title: 'Reglas', text: 'Decir cuándo usarla.' },
  ];
  protected readonly steps = computed(() => this.allSteps.slice(0, Number(this.state()['count'])));
  private readonly allLongSteps = [
    { title: 'Revisa lo que hay', text: 'Junta las páginas y anota qué se repite.' },
    { title: 'Nombra la base', text: 'Pon nombre a colores, letras y espacios.' },
    { title: 'Crea los componentes', text: 'Haz cada pieza una vez, con todos sus estados.' },
    { title: 'Escribe las reglas', text: 'Explica cuándo usar cada pieza y cuándo no.' },
    { title: 'Prueba el resultado', text: 'Revisa tamaños, teclado y contraste.' },
    { title: 'Comparte los cambios', text: 'Anota la versión y avisa qué cambió.' },
  ];
  protected readonly longSteps = computed(() =>
    this.allLongSteps.slice(0, Number(this.state()['count'])),
  );
  protected readonly columns: TableColumn[] = [
    { key: 'name', label: 'Color' },
    { key: 'token', label: 'Token', kind: 'code' },
    { key: 'use', label: 'Uso' },
  ];
  private readonly allRows = [
    { name: 'Tinta', token: '--ink', use: 'Textos y botones' },
    { name: 'Lavanda', token: '--lavender', use: 'Fondos y bordes' },
    { name: 'Lima', token: '--lime', use: 'Detalles pequeños' },
    { name: 'Error', token: '--error', use: 'Mensajes de error' },
  ];
  protected readonly rows = computed(() => this.allRows.slice(0, Number(this.state()['count'])));
  protected readonly project = computed(
    () => findProject(this.text('project')) ?? findProject('planex')!,
  );
  // El primero apunta a esta ficha, para que se vea el filtro activo
  protected readonly filters = computed(() =>
    [
      { label: 'Activo', link: '/ui-kit/vista/filter-chips', icon: 'pi pi-check', count: { value: 9, label: '9 proyectos' } },
      { label: 'Frontend', link: '/proyectos/frontend', icon: 'pi pi-code', count: { value: 5, label: '5 proyectos' } },
      { label: 'Diseño gráfico', link: '/proyectos/diseno-grafico', icon: 'pi pi-palette', count: { value: 1, label: '1 proyecto' } },
    ].map((item) => ({
      ...item,
      icon: this.state()['icons'] === true ? item.icon : undefined,
      count: this.state()['count'] === true ? item.count : undefined,
    })),
  );
  protected readonly cardState = computed(() => {
    const kind = this.state()['kind'];
    return kind === 'pending' || kind === 'loading' ? kind : 'default';
  });
  protected readonly menu: SideNavItem[] = [
    { label: 'Fundamentos', link: '/ui-kit/fundamentos' },
    {
      label: 'Componentes',
      link: '/ui-kit/componentes',
      groups: [{ title: 'Átomos', items: [{ label: 'Button', link: '/ui-kit/componentes/button' }, { label: 'Tag', link: '/ui-kit/componentes/tag' }] }],
    },
    { label: 'Patrones y flujos', link: '/ui-kit/patrones' },
  ];
  protected readonly idleScene = idleScene;
  protected readonly crumbs = [{ label: 'Inicio', link: '/' }, { label: 'Proyectos', link: '/proyectos' }, { label: 'Nombre del proyecto' }];
  protected readonly layers = computed(() => [
    { title: 'Diseño', text: 'Cómo se ve la pieza.' },
    { title: 'Reglas', text: 'Cuándo usarla y cuándo no.' },
    { title: 'Código', text: 'La pieza lista para usar.', accent: this.state()['accent'] === true },
  ]);
  protected readonly six = [1, 2, 3, 4, 5, 6];
  protected readonly facts = [
    { label: 'Cliente', value: 'Nombre del cliente' },
    { label: 'Año', value: '2026' },
    { label: 'Rol', value: 'Mi rol' },
  ];
  protected readonly images = computed(() =>
    ['planex', 'plastimet'].flatMap((slug) => findProject(slug)?.images.slice(0, 1) ?? []),
  );
  protected readonly client = computed<Client>(() => ({
    slug: 'demo',
    name: 'Nombre de la entidad',
    period: 'Ene. 2026 – dic. 2026',
    headline: 'Una frase que resume el trabajo',
    text: 'Contexto en una sola línea.',
    role: 'Mi rol en la entidad',
    kind: 'Tipo de trabajo',
    highlight: '2 proyectos',
    metrics: this.state()['metrics'] === true ? this.metrics : undefined,
    projectSlugs: this.state()['empty'] === true ? [] : ['planex', 'claridad'],
  }));

  constructor() {
    effect(() => {
      const withError = this.state()['error'] === true;
      this.email.reset(withError ? 'nombre@' : 'nombre@correo.com');
      if (withError) this.email.markAsTouched();
    });
  }

  protected text(key: string) {
    return String(this.state()[key] ?? '');
  }
}
