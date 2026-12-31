import { Component, computed, input } from '@angular/core';
import { AppSidebar } from '../../components/app-sidebar/app-sidebar';
import { AppBanner } from '../../components/app-banner/app-banner';
import { AppButton } from '../../components/app-button/app-button';
import { AppGallery } from '../../components/app-gallery/app-gallery';
import { AppHero } from '../../components/app-hero/app-hero';
import { AppGrid } from '../../components/app-grid/app-grid';
import { AppContainer } from '../../components/app-container/app-container';
import { AppSection } from '../../components/app-section/app-section';
import { AppStory } from '../../components/app-story/app-story';
import { DataTable } from '../../components/data-table/data-table';
import { HighlightBlock } from '../../components/highlight-block/highlight-block';
import { AppCard } from '../../components/app-card/app-card';
import { Stats } from '../../components/stats/stats';
import { ProjectSummary } from '../../components/project-summary/project-summary';
import { Stepper } from '../../components/stepper/stepper';
import { categoryLabels, findProject, projects } from '../../data/projects';

/** Plantilla única de caso de estudio: todo el contenido sale de la carpeta data. */
@Component({
  imports: [AppSidebar, AppBanner, AppButton, AppCard, AppGallery, AppGrid, AppHero, AppContainer, AppSection, AppStory, DataTable, HighlightBlock, Stats, ProjectSummary, Stepper],
  selector: 'app-project-detail',
  templateUrl: './project-detail.html',
})
export class ProjectDetail {
  /** Llega desde la URL. La ruta solo coincide si el proyecto existe. */
  readonly slug = input.required<string>();

  protected readonly project = computed(() => findProject(this.slug())!);
  /** El nombre del proyecto lleva la franjita; el resto del título, no. */
  protected readonly heading = computed(() => {
    const { title, headline = title, headlineEnd = '' } = this.project();
    const start = `${title}:`;
    return headline.startsWith(start)
      ? { start, text: headline.slice(start.length).trim(), end: headlineEnd }
      : { start: '', text: headline, end: headlineEnd };
  });
  protected readonly category = computed(() => categoryLabels(this.project()));
  protected readonly study = computed(() => this.project().caseStudy);
  protected readonly next = computed(
    () => projects[(projects.indexOf(this.project()) + 1) % projects.length],
  );
  protected readonly facts = computed(() => {
    const study = this.study();
    return [
      { label: 'Cliente', value: study.client },
      { label: /\d{4}.+\d{4}/.test(study.year) ? 'Periodo' : 'Año', value: study.year },
      { label: 'Rol', value: study.role },
      { label: 'Equipo', value: study.team },
      ...(study.facts ?? []),
      { label: 'Herramientas', value: study.tools },
    ].filter(({ value }) => value);
  });

  protected readonly crumbs = computed(() => [
    { label: 'Inicio', link: '/' },
    { label: 'Proyectos', link: '/proyectos' },
    { label: this.project().title },
  ]);

  protected readonly needColumns = computed(() => [
    { key: 'need', label: this.study().needs?.need ?? '' },
    { key: 'proposal', label: this.study().needs?.proposal ?? '' },
  ]);

  protected readonly comparison = [
    { key: 'before', label: 'Antes' },
    { key: 'proposal', label: 'Propuesta' },
    { key: 'reason', label: 'Por qué' },
  ];
}
