import { Component, computed, input } from '@angular/core';
import { AppStamp } from '../../components/app-stamp/app-stamp';
import { AppBanner } from '../../components/app-banner/app-banner';
import { AppButton } from '../../components/app-button/app-button';
import { AppDivider } from '../../components/app-divider/app-divider';
import { AppGrid } from '../../components/app-grid/app-grid';
import { AppContainer } from '../../components/app-container/app-container';
import { AppSection } from '../../components/app-section/app-section';
import { ClientBlock } from '../../components/client-block/client-block';
import { FilterChips } from '../../components/filter-chips/filter-chips';
import { PageHeader } from '../../components/page-header/page-header';
import { ProjectCard } from '../../components/project-card/project-card';
import { clients } from '../../data/clients';
import { categories, CategorySlug, projectCount, projects, projectsIn } from '../../data/projects';
import { fill, t } from '../../i18n/i18n';

const countOf = (value: number) => ({ value, label: projectCount(value) });

@Component({
  imports: [AppBanner, AppStamp, AppButton, AppDivider, AppGrid, AppContainer, AppSection, ClientBlock, FilterChips, PageHeader, ProjectCard],
  selector: 'app-projects-page',
  templateUrl: './projects-page.html',
})
export class ProjectsPage {
  protected readonly t = t;
  /** Llega desde la ruta (app.config.ts); sin categoría se muestran todos. */
  readonly category = input<CategorySlug>();

  protected readonly filters = [
    { label: t.projects.all, link: '/proyectos', count: countOf(projects.length) },
    ...categories.map(({ slug, label, icon }) => ({
      label,
      icon,
      link: `/proyectos/${slug}`,
      count: countOf(projectsIn(slug).length),
    })),
  ];
  /** Sin filtro, los proyectos de una misma entidad van juntos en su bloque. */
  protected readonly clients = clients;
  protected readonly others = projects.filter(
    ({ slug }) => !clients.some(({ projectSlugs }) => projectSlugs.includes(slug)),
  );
  protected readonly visible = computed(() => {
    const category = this.category();
    return category ? projectsIn(category) : projects;
  });
  protected readonly heading = computed(() => {
    const label = categories.find(({ slug }) => slug === this.category())?.label;
    return fill(t.projects.inCategory, { projects: projectCount(this.visible().length), category: label ?? '' });
  });
}
