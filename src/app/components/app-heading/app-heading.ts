import { Component, input } from '@angular/core';
import { AppSpark } from '../app-spark/app-spark';

/**
 * Título y dos niveles de subtítulo. Va sobre la etiqueta real: <h2 app-heading size="subtitle">.
 * El título principal lleva una franjita lila; el subtítulo, la estrellita; y el subtítulo chico, color.
 * La etiqueta da el orden para lectores de pantalla y size, cómo se ve.
 */
@Component({
  imports: [AppSpark],
  selector: 'h1[app-heading], h2[app-heading], h3[app-heading], h4[app-heading], legend[app-heading]',
  template: `
    @if (size() === 'subtitle' && !plain()) {<app-spark />}
    @if (start()) {<span class="mark accent">{{ start() }}</span>&ngsp;}<span [class.mark]="size() === 'title' && !start() && !end()"><ng-content /></span>@if (end()) {&ngsp;<span class="mark accent">{{ end() }}</span>}
  `,
  styleUrl: './app-heading.css',
  host: { '[class]': 'size()', '[class.plain]': 'plain()' },
})
export class AppHeading {
  /** "title" abre una página; "subtitle", una parte; "small", un grupo dentro de esa parte. */
  readonly size = input<'title' | 'subtitle' | 'small'>('subtitle');
  /** Subtítulo sin su estrellita: cuando ya lleva un ícono. */
  readonly plain = input(false);
  /** Un título principal puede tener tres textos: start, contenido y end. La franjita va solo en start y end. */
  readonly start = input('');
  readonly end = input('');
}
