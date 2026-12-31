import { Component, input } from '@angular/core';

/** Contenido a la izquierda y un panel [aside] que acompaña al bajar. En pantallas chicas va debajo. */
@Component({
  selector: 'app-sidebar',
  template: `
    <div class="main"><ng-content /></div>
    <aside [attr.aria-label]="label()"><ng-content select="[aside]" /></aside>
  `,
  styleUrl: './app-sidebar.css',
})
export class AppSidebar {
  /** Nombre del panel para lectores de pantalla. */
  readonly label = input.required<string>();
}
