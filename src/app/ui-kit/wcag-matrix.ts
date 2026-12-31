import { Component, computed, signal } from '@angular/core';
import { AppButton } from '../components/app-button/app-button';
import { AppHeading } from '../components/app-heading/app-heading';
import { AppNote } from '../components/app-note/app-note';
import { DataTable, TableRow } from '../components/data-table/data-table';
import { Select } from '../components/select/select';
import { Tag, TagVariant } from '../components/tag/tag';
import { Area, areas, Criterion, criteria, lastReview, Status, statuses } from './rules/accessibility-matrix';

const looks: Record<Status, { variant: TagVariant; icon: string; text: string }> = {
  Cumple: { variant: 'glow', icon: 'pi pi-check-circle', text: 'Se probó y pasa.' },
  'No cumple': { variant: 'brand', icon: 'pi pi-times-circle', text: 'Se probó y falta corregir algo.' },
  'Por probar': { variant: 'dashed', icon: 'pi pi-clock', text: 'Falta una prueba, casi siempre con lector de pantalla.' },
  'No aplica': { variant: 'line', icon: 'pi pi-minus-circle', text: 'El sitio no tiene ese contenido.' },
};
const duties: Record<Area, string> = {
  Diseño: 'Colores, tamaños, orden y estados.',
  Desarrollo: 'Código, teclado y lectores de pantalla.',
  Contenido: 'Textos, títulos y descripciones.',
};
const options = (all: string, values: readonly string[]) => [
  { value: '', label: all },
  ...values.map((value) => ({ value, label: value })),
];

/** Lo que se encontró al probar: evidencia, falla, motivo o lo que queda pendiente. */
function finding(item: Criterion) {
  if (item.status === 'No cumple') return `${item.tested} Falta: ${item.missing.map(({ text }) => text).join(' ')}`;
  if (item.status === 'No aplica') return item.reason;
  if (item.status === 'Por probar') return [item.tested, `Falta: ${item.pending}`].filter(Boolean).join(' ');
  return item.tested;
}

/** Matriz WCAG 2.2: la tabla sale de rules/accessibility-matrix.ts. */
@Component({
  imports: [AppButton, AppHeading, AppNote, DataTable, Select, Tag],
  selector: 'app-wcag-matrix',
  templateUrl: './wcag-matrix.html',
  styleUrl: './wcag-matrix.css',
})
export class WcagMatrix {
  protected readonly statusLegend = statuses.map((name) => ({ name, ...looks[name] }));
  protected readonly areaLegend = areas.map((name) => ({ name, text: duties[name] }));
  protected readonly note = `Pruebas hechas en Chrome. Última revisión: ${lastReview}`;

  protected readonly levels = options('Todos', ['A', 'AA']);
  protected readonly areaOptions = options('Todos', areas);
  protected readonly statusOptions = options('Todos', statuses);
  protected readonly level = signal('');
  protected readonly area = signal('');
  protected readonly status = signal('');

  protected readonly columns = [
    { key: 'name', label: 'Criterio' },
    { key: 'meaning', label: 'Qué significa' },
    { key: 'areas', label: 'Responsable' },
    { key: 'solution', label: 'Cómo lo resolvemos' },
    { key: 'tested', label: 'Cómo se probó' },
    { key: 'status', label: 'Estado' },
  ];
  protected readonly rows = computed<TableRow[]>(() =>
    criteria
      .filter(
        (item) =>
          (!this.level() || item.level === this.level()) &&
          (!this.area() || item.areas.includes(this.area() as Area)) &&
          (!this.status() || item.status === this.status()),
      )
      .map((item) => ({
        name: `${item.id} ${item.name} (${item.level})`,
        meaning: item.meaning,
        areas: item.areas,
        solution: item.solution,
        tested: finding(item),
        status: { text: item.status, tag: looks[item.status] },
      })),
  );
  protected readonly summary = computed(() => {
    const total = this.rows().length;
    if (!total) return 'Ningún criterio coincide. Prueba con otros filtros.';
    return total === 1 ? '1 criterio' : `${total} criterios`;
  });
  protected readonly filtered = computed(() => !!(this.level() || this.area() || this.status()));

  protected clear() {
    this.level.set('');
    this.area.set('');
    this.status.set('');
  }
}
