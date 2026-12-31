import { Component, input } from '@angular/core';
import { AppSpark } from '../app-spark/app-spark';
import { RouterLink } from '@angular/router';
import { t } from '../../i18n/i18n';

export interface Crumb {
  label: string;
  /** La página actual va al final y sin enlace. */
  link?: string;
}

/** El inicio se muestra con la estrellita. Dice dónde está la persona y la deja volver a cualquier nivel. */
@Component({
  imports: [AppSpark, RouterLink],
  selector: 'app-breadcrumbs',
  template: `
    <nav [attr.aria-label]="label()">
      <ol>
        @for (item of items(); track item.label) {
          <li>
            @if (item.link) {
              <a [routerLink]="item.link" [class.home]="item.link === '/'">
                @if (item.link === '/') {
                  <app-spark /><span class="sr-only">{{ item.label }}</span>
                } @else {
                  {{ item.label }}
                }
              </a>
              <i class="pi pi-angle-right" aria-hidden="true"></i>
            } @else {
              <span aria-current="page">{{ item.label }}</span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
  styleUrl: './app-breadcrumbs.css',
})
export class AppBreadcrumbs {
  readonly items = input.required<Crumb[]>();
  /** Nombre para lectores de pantalla. */
  readonly label = input(t.common.breadcrumbs);
}
