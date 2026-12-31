import { Component, computed, signal } from '@angular/core';
import { Tag } from '../../components/tag/tag';
import { FormControl } from '@angular/forms';
import { TextField } from '../../components/text-field/text-field';
import { AppHeading } from '../../components/app-heading/app-heading';
import { DataTable } from '../../components/data-table/data-table';
import terms from '../rules/terms.json';

/** Sin tildes ni mayúsculas, para que "pagina" encuentre "Página". */
const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

@Component({
  imports: [AppHeading, Tag, TextField, DataTable],
  selector: 'app-terms-page',
  styleUrls: ['./page.css', './terms-page.css'],
  template: `
    <h1 app-heading size="title">Términos frecuentes</h1>
    <p class="lead">
      Dos palabras parecidas pueden prometer cosas distintas. Aquí cada una tiene un solo significado.
    </p>

    <div class="search">
      <app-text-field fieldId="buscar-termino" type="search" label="Buscar un término" [required]="false" [control]="search" (input)="query.set(search.value)" />
      <p role="status">{{ summary() }}</p>
    </div>

    @if (pairs().length) {
      <section>
        <h2 app-heading>Verbos que se confunden</h2>
        <ul class="pairs">
          @for (pair of pairs(); track pair.a) {
            <li>
              <div>
                <h3 app-heading size="small">{{ pair.a }}</h3>
                <p>{{ pair.aText }}</p>
                <app-tag class="sample" variant="soft" [label]="pair.aExample" />
              </div>
              <app-tag class="vs" variant="brand" label="no es" />
              <div>
                <h3 app-heading size="small">{{ pair.b }}</h3>
                <p>{{ pair.bText }}</p>
                <app-tag class="sample" variant="soft" [label]="pair.bExample" />
              </div>
            </li>
          }
        </ul>
      </section>
    }
    @if (words().length) {
      <section>
        <h2 app-heading>Una palabra para cada cosa</h2>
        <app-data-table label="Palabras elegidas" [columns]="columns" [rows]="words()" />
      </section>
    }
  `,
})
export class TermsPage {
  protected readonly search = new FormControl('', { nonNullable: true });
  protected readonly query = signal('');
  protected readonly columns = [
    { key: 'use', label: 'Usa', kind: 'pill' as const },
    { key: 'avoid', label: 'Evita' },
    { key: 'why', label: 'Por qué' },
  ];
  protected readonly pairs = computed(() => this.find(terms.pairs));
  protected readonly words = computed(() => this.find(terms.words));
  protected readonly summary = computed(() => {
    if (!this.query().trim()) return '';
    const total = this.pairs().length + this.words().length;
    if (!total) return 'Ese término no está. Prueba con otra palabra.';
    return total === 1 ? '1 resultado' : `${total} resultados`;
  });

  private find<T extends object>(items: T[]) {
    const query = plain(this.query().trim());
    return items.filter((item) => plain(Object.values(item).join(' ')).includes(query));
  }
}
