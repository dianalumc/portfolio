import { Component, input } from '@angular/core';

export interface Metric {
  /** Texto chico antes de la cifra: de dónde partió. */
  before?: string;
  value: string;
  label: string;
}

/** Cifras destacadas. "cards" para casos; "inline" dentro de un bloque. */
@Component({
  selector: 'app-stats',
  template: `
    <ul [class]="variant()">
      @for (metric of metrics(); track metric.label) {
        <li>{{ metric.before }} <strong>{{ metric.value }}</strong> {{ metric.label }}</li>
      }
    </ul>
    @if (note()) {
      <p>{{ note() }}</p>
    }
  `,
  styleUrl: './stats.css',
})
export class Stats {
  readonly metrics = input.required<Metric[]>();
  /** De qué son las cifras y de qué fecha. */
  readonly note = input('');
  readonly variant = input<'cards' | 'inline'>('cards');
}
