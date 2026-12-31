import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { categoryLabels, Project } from '../../data/projects';
import { Tag } from '../tag/tag';
import { SkeletonImage } from '../skeleton/skeleton';
import { language, t } from '../../i18n/i18n';

@Component({
  imports: [Tag, RouterLink, SkeletonImage],
  selector: 'app-project-card',
  styleUrl: './project-card.css',
  templateUrl: './project-card.html',
})
export class ProjectCard {
  protected readonly language = language;
  protected readonly t = t;
  readonly project = input.required<Project>();
  /** Versión chica, para ir dentro del bloque de una entidad. */
  readonly compact = input(false);
  protected readonly categories = computed(() => categoryLabels(this.project()).split(' · '));

  protected trackPointer(event: PointerEvent) {
    const card = event.currentTarget as HTMLElement;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
    card.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
  }
}
