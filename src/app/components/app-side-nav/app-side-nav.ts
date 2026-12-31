import { NgTemplateOutlet } from '@angular/common';
import { Component, effect, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { Tag } from '../tag/tag';
import { AppButton } from '../app-button/app-button';
import { AppNavItem } from '../app-nav-item/app-nav-item';

export interface SideNavItem {
  label: string;
  link: string;
  /** Si tiene grupos, la opción se despliega. */
  groups?: { title: string; items: { label: string; link: string }[] }[];
  /** Aclaración con candado, para una opción privada. */
  note?: string;
}

/** Menú de una sección con muchas páginas. En desktop acompaña al bajar; en tablet y mobile se despliega. */
@Component({
  imports: [AppButton, NgTemplateOutlet, RouterLink, AppNavItem, Tag],
  selector: 'app-side-nav',
  templateUrl: './app-side-nav.html',
  styleUrl: './app-side-nav.css',
})
export class AppSideNav {
  readonly heading = input.required<string>();
  readonly headingLink = input.required<string>();
  readonly badge = input('');
  readonly items = input.required<SideNavItem[]>();

  /** Enlace de la opción desplegada, o vacío. */
  protected readonly expanded = signal('');
  /** Título del grupo desplegado dentro de esa opción, o vacío. */
  protected readonly expandedGroup = signal('');
  /** Solo en tablet y mobile: en desktop el menú siempre está a la vista. */
  protected readonly open = signal(false);

  constructor() {
    const router = inject(Router);
    const url = signal(router.url);
    router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (event instanceof NavigationEnd) url.set(event.urlAfterRedirects);
    });
    // Al entrar a una página, se despliega la opción que la contiene
    effect(() => {
      const path = url().split(/[?#]/)[0];
      const current = this.items().find(
        ({ link, groups }) =>
          groups && (link === path || groups.some(({ items }) => items.some((item) => item.link === path))),
      );
      if (!current) return;
      this.expanded.set(current.link);
      const group = current.groups?.find(({ items }) => items.some((item) => item.link === path));
      if (group) this.expandedGroup.set(group.title);
    });
  }
}
