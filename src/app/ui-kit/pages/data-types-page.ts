import { Component } from '@angular/core';
import { AppHeading } from '../../components/app-heading/app-heading';
import { DoDont } from '../../components/do-dont/do-dont';
import { dataTypes } from '../rules';

@Component({
  imports: [AppHeading, DoDont],
  selector: 'app-data-types-page',
  styleUrl: './page.css',
  styles: `
    .format {
      font-family: var(--font-display);
      font-size: 24px;
      overflow-wrap: anywhere;
    }
    .list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 380px), 1fr));
      gap: var(--space-small);
    }
    article p {
      margin: var(--space-xsmall) 0 0;
    }
  `,
  template: `
    <h1 app-heading size="title">Tipos de dato</h1>
    <p class="lead">El mismo dato se pide y se muestra siempre igual, en cualquier página.</p>
    @for (group of groups; track group.title) {
      <section>
        <h2 app-heading>{{ group.title }}</h2>
        <div class="list">
          @for (type of group.types; track type.name) {
            <article class="panel">
              <h3 app-heading size="small">{{ type.name }}</h3>
              <p class="format">{{ type.format }}</p>
              <p>{{ type.rule }}</p>
              @if (type.message) {
                <p><strong>Mensaje:</strong> {{ type.message }}</p>
              }
              <app-do-dont doLabel="Correcto" [dont]="[type.no]" [do]="[type.yes]" [level]="4" />
            </article>
          }
        </div>
      </section>
    }
  `,
})
export class DataTypesPage {
  protected readonly groups = [
    { title: 'Para ingresar', use: 'Ingreso' },
    { title: 'Para mostrar', use: 'Lectura' },
  ].map(({ title, use }) => ({ title, types: dataTypes.filter((type) => type.use === use) }));
}
