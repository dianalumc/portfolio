import { Component, input } from '@angular/core';

/** Cuerpo de una página: ancho, márgenes y la misma separación entre sus partes. */
@Component({
  selector: 'app-container',
  template: '<ng-content />',
  styleUrl: './app-container.css',
  host: { class: 'shell', '[class.narrow]': "width() === 'text'" },
})
export class AppContainer {
  /** "text" para una sola columna de lectura o un formulario. */
  readonly width = input<'wide' | 'text'>('wide');
}
