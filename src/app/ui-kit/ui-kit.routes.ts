import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { AccessibilityPage } from './pages/accessibility-page';
import { BrandPage } from './pages/brand-page';
import { ComponentPage } from './pages/component-page';
import { ComponentsPage } from './pages/components-page';
import { DataTypesPage } from './pages/data-types-page';
import { FoundationsPage } from './pages/foundations-page';
import { IconsPage } from './pages/icons-page';
import { IntroPage } from './pages/intro-page';
import { NewsPage } from './pages/news-page';
import { PatternsPage } from './pages/patterns-page';
import { PreviewPage } from './pages/preview-page';
import { TermsPage } from './pages/terms-page';
import { WritingPage } from './pages/writing-page';
import { findRule } from './rules';
import { UiKitLayout } from './ui-kit-layout';

const ruleOf = (route: ActivatedRouteSnapshot) => findRule(route.paramMap.get('id'));

/** Angular la reemplaza por false al publicar, y así esta ruta no entra en el sitio. */
declare const ngDevMode: boolean;

const privateRoutes: Routes = ngDevMode
  ? [
      {
        path: 'estado',
        loadComponent: () => import('./pages/status-page').then((m) => m.StatusPage),
        title: 'Estado del UI kit',
        data: { description: 'Avance y pendientes del UI kit.' },
      },
    ]
  : [];

const isKnown = (_: unknown, segments: { path: string }[]) => !!findRule(segments[1]?.path);

export const uiKitRoutes: Routes = [
  // La carga el iframe de cada demo
  { path: 'vista/:id', canMatch: [isKnown], component: PreviewPage, title: 'Vista previa' },
  // La portada va sola; el resto, con el menú lateral
  {
    path: '',
    pathMatch: 'full',
    component: IntroPage,
    title: 'UI kit de este portafolio',
    data: { description: 'Fundamentos, componentes, patrones y reglas del portafolio de Diana Lu.' },
  },
  {
    path: '',
    component: UiKitLayout,
    children: [
      {
        path: 'novedades',
        component: NewsPage,
        title: 'Novedades del UI kit',
        data: { description: 'Qué cambió en cada versión del UI kit.' },
      },
      {
        path: 'iconos',
        component: IconsPage,
        title: 'Íconos del UI kit',
        data: { description: 'Set estándar de íconos: cada uno con un solo significado.' },
      },
      {
        path: 'marca',
        component: BrandPage,
        title: 'Branding: Diana Lu y NaniLu',
        data: { description: 'La marca Diana Lu: logo, color, letra, voz y NaniLu, su mascota.' },
      },
      {
        path: 'accesibilidad',
        component: AccessibilityPage,
        title: 'Accesibilidad del UI kit',
        data: { description: 'Qué cumple el sitio, cómo se usa con teclado y un comprobador de contraste.' },
      },
      {
        path: 'fundamentos',
        component: FoundationsPage,
        title: 'Fundamentos del UI kit',
        data: { description: 'Colores, contraste, tipografía, espacios y forma del UI kit.' },
      },
      {
        path: 'componentes',
        component: ComponentsPage,
        title: 'Componentes del UI kit',
        data: { description: 'Los componentes del UI kit, de la pieza más simple a la más completa.' },
      },
      {
        path: 'componentes/:id',
        canMatch: [isKnown],
        component: ComponentPage,
        title: (route) => `${ruleOf(route)?.name} · UI kit`,
        resolve: {
          description: (route: ActivatedRouteSnapshot) =>
            `${ruleOf(route)?.name}: ${ruleOf(route)?.summary} Playground, reglas, accesibilidad y código.`,
        },
      },
      {
        path: 'patrones',
        component: PatternsPage,
        title: 'Patrones y flujos del UI kit',
        data: { description: 'Cómo se combinan los componentes para resolver una tarea completa.' },
      },
      {
        path: 'ux-writing',
        component: WritingPage,
        title: 'UX writing del UI kit',
        data: { description: 'Reglas para escribir botones, errores y confirmaciones.' },
      },
      {
        path: 'terminos',
        component: TermsPage,
        title: 'Términos frecuentes del UI kit',
        data: { description: 'Eliminar no es quitar: qué significa cada palabra y cuándo usarla.' },
      },
      {
        path: 'tipos-de-dato',
        component: DataTypesPage,
        title: 'Tipos de dato del UI kit',
        data: { description: 'Cómo se ingresa y se muestra cada tipo de dato.' },
      },
      ...privateRoutes,
    ],
  },
];
