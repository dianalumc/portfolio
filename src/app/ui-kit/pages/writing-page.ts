import { Component } from '@angular/core';
import { AppHeading } from '../../components/app-heading/app-heading';
import { DoDont } from '../../components/do-dont/do-dont';
import { AppGrid } from '../../components/app-grid/app-grid';
import { AppCard } from '../../components/app-card/app-card';
import { writingRules } from '../rules';

@Component({
  imports: [AppHeading, DoDont, AppGrid, AppCard],
  selector: 'app-writing-page',
  styleUrl: './page.css',
  styles: `
    .note {
      display: flex;
      align-items: baseline;
      gap: 12px;
    }
  `,
  template: `
    <h1 app-heading size="title">UX writing</h1>
    <p class="lead">Las palabras también son parte del diseño. Los ejemplos salen de este sitio.</p>
    @for (rule of rules; track rule.topic) {
      <section>
        <h2 app-heading>{{ rule.topic }}</h2>
        <p>{{ rule.rule }}</p>
        @for (example of rule.examples; track example.yes) {
          <app-do-dont doLabel="Escribe" [dont]="[example.no]" [do]="[example.yes]" />
        }
        <p class="note"><i class="pi pi-info-circle" aria-hidden="true"></i>{{ rule.note }}</p>
      </section>
    }
    <section>
      <h2 app-heading>También es UX writing</h2>
      <ul app-grid [columns]="2">
        <li><app-card size="medium" heading="Términos frecuentes" text="Eliminar no es quitar: qué promete cada palabra." icon="pi pi-book" link="/ui-kit/terminos" /></li>
        <li><app-card size="medium" heading="Tipos de dato" text="Cómo se ingresa y se muestra cada dato." icon="pi pi-database" link="/ui-kit/tipos-de-dato" /></li>
      </ul>
    </section>
  `,
})
export class WritingPage {
  protected readonly rules = writingRules;
}
