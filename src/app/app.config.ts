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
import { fill, t } from './i18n/i18n';
import { PageTitleStrategy } from './page-title-strategy';
import { HomePage } from './pages/home-page/home-page';

const loadProjects = () =>
  import('./pages/projects-page/projects-page').then((m) => m.ProjectsPage);
const projectOf = (route: ActivatedRouteSnapshot) => findProject(route.paramMap.get('slug'));

const routes: Routes = [
  {
    path: '',
    component: HomePage,
    title: t.seo.homeTitle,
    data: { description: t.seo.homeText },
  },
  {
    path: 'proyectos',
    loadComponent: loadProjects,
    title: t.seo.projectsTitle,
    data: { description: t.seo.projectsText },
  },
  // Una URL propia por filtro: /proyectos/ux-ui, /proyectos/frontend
  ...categories.map(({ slug, label, description }) => ({
    path: `proyectos/${slug}`,
    loadComponent: loadProjects,
    title: fill(t.seo.categoryTitle, { category: label }),
    data: { category: slug, description: fill(t.seo.categoryText, { category: label, text: description }) },
  })),
  {
    path: 'proyectos/:slug',
    canMatch: [(_route: unknown, segments: { path: string }[]) => !!findProject(segments[1]?.path)],
    loadComponent: () =>
      import('./pages/project-detail/project-detail').then((m) => m.ProjectDetail),
    title: (route) => projectOf(route)?.title ?? '',
    resolve: {
      description: (route: ActivatedRouteSnapshot) => {
        const project = projectOf(route);
        return fill(t.seo.caseText, { title: project?.title ?? '', summary: project?.summary ?? '' });
      },
    },
  },
  {
    path: 'portafolios',
    loadComponent: () =>
      import('./pages/portfolios-page/portfolios-page').then((m) => m.PortfoliosPage),
    title: t.seo.portfoliosTitle,
    data: { description: t.seo.portfoliosText },
  },
  {
    path: 'portafolios/diseno-grafico',
    loadComponent: () =>
      import('./pages/portfolios-page/portfolios-page').then((m) => m.PortfoliosPage),
    title: t.seo.portfoliosTitle,
    data: { description: t.seo.portfoliosText, portfolio: 'graphic' },
  },
  {
    path: 'ui-kit',
    loadChildren: () => import('./ui-kit/ui-kit.routes').then((m) => m.uiKitRoutes),
  },
  {
    path: 'contacto',
    loadComponent: () => import('./pages/contact-page/contact-page').then((m) => m.ContactPage),
    title: t.seo.contactTitle,
    data: { description: t.seo.contactText },
  },
  // Sin proyectos publicados: lo gráfico se ve en su portafolio
  { path: 'proyectos/diseno-grafico', redirectTo: 'portafolios/diseno-grafico' },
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
