import { Component, ElementRef, inject, input } from '@angular/core';
import { AppHeading } from '../app-heading/app-heading';

let count = 0;

/** Parte de una página: título, una frase, un botón [action] y su contenido. */
@Component({
  imports: [AppHeading],
  selector: 'app-section',
  template: `
    <section [attr.aria-labelledby]="headingId()" [class.reveal]="reveal()">
      <div class="head" [class.sr-only]="hiddenHeading()">
        <h2 app-heading [plain]="!!icon()" [id]="headingId()">@if (icon()) {<i [class]="icon()" aria-hidden="true"></i>}{{ heading() }}</h2>
        <ng-content select="[action]" />
      </div>
      @if (text()) {
        <p>{{ text() }}</p>
      }
      <div class="body"><ng-content /></div>
    </section>
  `,
  styleUrl: './app-section.css',
})
export class AppSection {
  readonly heading = input.required<string>();
  readonly headingId = input(`seccion-${++count}`);
  readonly text = input('');
  readonly icon = input('');
  /** Solo para lectores de pantalla, si a la vista el título sobra. */
  readonly hiddenHeading = input(false);
  /** El contenido sube a su lugar al bajar por la página. */
  readonly reveal = input(false);

  readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
