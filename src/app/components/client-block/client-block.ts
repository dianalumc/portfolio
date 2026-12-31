import { Component, computed, input } from '@angular/core';
import { AppHeading } from '../app-heading/app-heading';
import { RouterLink } from '@angular/router';
import { Client } from '../../data/clients';
import { findProject } from '../../data/projects';
import { AppCard } from '../app-card/app-card';
import { Stats } from '../stats/stats';
import { ProjectCard } from '../project-card/project-card';
import { Tag } from '../tag/tag';
import { SkeletonImage } from '../skeleton/skeleton';
import { language, t } from '../../i18n/i18n';

/** Una entidad con sus proyectos dentro, o su resumen en una tarjeta (compact). */
@Component({
  imports: [AppHeading, RouterLink, AppCard, Stats, ProjectCard, Tag, SkeletonImage],
  selector: 'app-client-block',
  templateUrl: './client-block.html',
  styleUrl: './client-block.css',
})
export class ClientBlock {
  protected readonly language = language;
  protected readonly t = t;
  readonly client = input.required<Client>();
  readonly compact = input(false);
  protected readonly projects = computed(() =>
    this.client().projectSlugs.flatMap((slug) => findProject(slug) ?? []),
  );
}
