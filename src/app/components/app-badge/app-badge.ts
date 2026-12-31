import { Component, input } from '@angular/core';

/** Contador: cuántos elementos hay detrás de un filtro, una pestaña o un enlace. */
@Component({
  selector: 'app-badge',
  template: `<span aria-hidden="true">{{ value() }}</span><span class="sr-only">{{ label() }}</span>`,
  styleUrl: './app-badge.css',
})
export class AppBadge {
  readonly value = input.required<number>();
  /** Lo que oye un lector de pantalla: “9 proyectos”. */
  readonly label = input.required<string>();
}
