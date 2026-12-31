import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';

/** Lo que se evita y lo que se hace, lado a lado. Con un solo ejemplo es una frase; con varios, una lista. */
@Component({
  imports: [NgTemplateOutlet],
  selector: 'app-do-dont',
  template: `
    <div class="pair">
      <div class="dont">
        <p class="title" role="heading" [attr.aria-level]="level()"><i class="pi pi-times" aria-hidden="true"></i>{{ dontLabel() }}</p>
        <ng-container [ngTemplateOutlet]="list" [ngTemplateOutletContext]="{ $implicit: dont() }" />
      </div>
      <div class="do">
        <p class="title" role="heading" [attr.aria-level]="level()"><i class="pi pi-check" aria-hidden="true"></i>{{ doLabel() }}</p>
        <ng-container [ngTemplateOutlet]="list" [ngTemplateOutletContext]="{ $implicit: do() }" />
      </div>
    </div>
    <ng-template #list let-items>
      @if (items.length > 1) {
        <ul>
          @for (item of items; track item) {
            <li>{{ item }}</li>
          }
        </ul>
      } @else {
        <p>{{ items[0] }}</p>
      }
    </ng-template>
  `,
  styleUrl: './do-dont.css',
})
export class DoDont {
  readonly dont = input.required<string[]>();
  readonly do = input.required<string[]>();
  readonly dontLabel = input('Evita');
  readonly doLabel = input('Haz esto');
  /** Nivel de los títulos para lectores de pantalla. */
  readonly level = input(3);
}
