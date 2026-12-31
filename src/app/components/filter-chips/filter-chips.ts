import { Component, input } from '@angular/core';
import { AppBadge } from '../app-badge/app-badge';
import { RouterLink, RouterLinkActive } from '@angular/router';

export interface FilterItem {
  label: string;
  link: string;
  icon?: string;
  /** Cuántos resultados tiene, y cómo se lee: “9 proyectos”. */
  count?: { value: number; label: string };
}

/** Filtros que son enlaces: cada uno tiene su dirección y se puede compartir. */
@Component({
  imports: [AppBadge, RouterLink, RouterLinkActive],
  selector: 'app-filter-chips',
  template: `
    <nav [attr.aria-label]="label()">
      @for (item of items(); track item.link) {
        <a
          [routerLink]="item.link"
          routerLinkActive="active"
          [routerLinkActiveOptions]="{ exact: true }"
          ariaCurrentWhenActive="page"
        >
          @if (item.icon) {
            <i [class]="item.icon" aria-hidden="true"></i>
          }
          {{ item.label }}
          @if (item.count; as count) {
            <app-badge [value]="count.value" [label]="count.label" />
          }
        </a>
      }
    </nav>
  `,
  styleUrl: './filter-chips.css',
})
export class FilterChips {
  readonly label = input.required<string>();
  readonly items = input.required<FilterItem[]>();
}
