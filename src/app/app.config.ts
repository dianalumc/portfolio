import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  provideRouter,
  Routes,
  TitleStrategy,
  withComponentInputBinding,
  withInMemoryScrolling,
} from '@angular/router';
import { categories, findProject } from './data/projects';
import { PageTitleStrategy } from './page-title-strategy';
import { HomePage } from './pages/home-page/home-page';

const loadProjects = () =>
  import('./pages/projects-page/projects-page').then((m) => m.ProjectsPage);
const projectOf = (route: ActivatedRouteSnapshot) => findProject(route.paramMap.get('slug'));

const routes: Routes = [
  {
    path: '',
    component: HomePage,
    title: 'Diseño UX/UI y Front-end',
    data: {
      description: 'Portafolio de Diana Lu: diseño UX/UI, desarrollo front-end y diseño gráfico.',
    },
  },
  {
    path: 'proyectos',
    loadComponent: loadProjects,
    title: 'Proyectos',
    data: { description: 'Proyectos de Diana Lu en UX/UI, frontend y diseño gráfico.' },
  },
  // Una URL propia por filtro: /proyectos/ux-ui, /proyectos/frontend, /proyectos/diseno-grafico
  ...categories.map(({ slug, label, description }) => ({
    path: `proyectos/${slug}`,
    loadComponent: loadProjects,
    title: `Proyectos de ${label}`,
    data: { category: slug, description: `Proyectos de ${label} de Diana Lu. ${description}` },
  })),
  {
    path: 'proyectos/:slug',
    canMatch: [(_route: unknown, segments: { path: string }[]) => !!findProject(segments[1]?.path)],
    loadComponent: () =>
      import('./pages/project-detail/project-detail').then((m) => m.ProjectDetail),
    title: (route) => projectOf(route)?.title ?? 'Proyecto',
    resolve: {
      description: (route: ActivatedRouteSnapshot) => {
        const project = projectOf(route);
        return `${project?.title}: ${project?.summary} Caso de estudio de Diana Lu.`;
      },
    },
  },
  {
    path: 'portafolios',
    loadComponent: () =>
      import('./pages/portfolios-page/portfolios-page').then((m) => m.PortfoliosPage),
    title: 'Portafolios en PDF',
    data: { description: 'Portafolios de Diana Lu en PDF: diseño web y diseño gráfico.' },
  },
  {
    path: 'ui-kit',
    loadChildren: () => import('./ui-kit/ui-kit.routes').then((m) => m.uiKitRoutes),
  },
  {
    path: 'contacto',
    loadComponent: () => import('./pages/contact-page/contact-page').then((m) => m.ContactPage),
    title: 'Contacto',
    data: { description: 'Escríbele a Diana Lu para hablar de tu proyecto de diseño o frontend.' },
  },
  { path: '**', redirectTo: '' },
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
    ),
    { provide: TitleStrategy, useClass: PageTitleStrategy },
  ],
};
