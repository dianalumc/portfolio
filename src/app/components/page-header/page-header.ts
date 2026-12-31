import { Component, input } from '@angular/core';
import { AppHeading } from '../app-heading/app-heading';

/** Encabezado de una página, a todo el ancho: título y frase. Dentro van filtros o texto. */
@Component({
  imports: [AppHeading],
  selector: 'app-page-header',
  template: `
    <header>
      <div class="shell">
        <h1 app-heading size="title">{{ heading() }}</h1>
        @if (text()) {
          <p>{{ text() }}</p>
        }
        <div class="extra"><ng-content /></div>
      </div>
    </header>
  `,
  styleUrl: './page-header.css',
})
export class PageHeader {
  readonly heading = input.required<string>();
  readonly text = input('');
}
