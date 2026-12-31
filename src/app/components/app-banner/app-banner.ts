import { Component, input } from '@angular/core';
import { AppHeading } from '../app-heading/app-heading';

/**
 * Franja con un título, un texto y sus botones.
 * Dentro van: [media] (opcional), el texto y los app-button.
 */
@Component({
  imports: [AppHeading],
  selector: 'app-banner',
  template: `
    <section [class.wide]="wide()" [attr.aria-labelledby]="headingId()">
      <div [class]="wide() ? 'inside shell' : 'inside'">
        <ng-content select="[media]" />
        <div class="body">
          <h2 app-heading [id]="headingId()">{{ heading() }}</h2>
          @if (text()) {
            <p>{{ text() }}</p>
          }
          <ng-content />
        </div>
        <div class="actions"><ng-content select="app-button" /></div>
      </div>
    </section>
  `,
  styleUrl: './app-banner.css',
})
export class AppBanner {
  readonly heading = input.required<string>();
  readonly headingId = input.required<string>();
  readonly text = input('');
  /** Sin recuadro y a todo el ancho, como la portada. Va fuera de app-container. */
  readonly wide = input(false);
}
