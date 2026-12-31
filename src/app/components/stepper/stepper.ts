import { Component, input } from '@angular/core';

/** Proceso en orden: horizontal hasta cuatro pasos; vertical para más pasos o textos largos. */
@Component({
  selector: 'app-stepper',
  template: `
    <ol [class]="orientation()">
      @for (step of steps(); track step.title) {
        <li
          [class.done]="$index + 1 < current()"
          [class.current]="$index + 1 === current()"
          [class.next]="current() > 0 && $index + 1 > current()"
          [attr.aria-current]="$index + 1 === current() ? 'step' : null"
        >
          <strong>
            {{ step.title }}
            @if ($index + 1 < current()) {
              <span class="sr-only">(completado)</span>
            }
          </strong>
          <span>{{ step.text }}</span>
        </li>
      }
    </ol>
  `,
  styleUrl: './stepper.css',
})
export class Stepper {
  readonly steps = input.required<{ title: string; text: string }[]>();
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  /** Número del paso actual, desde 1. Con 0 la lista solo explica, sin marcar avance. */
  readonly current = input(0);
}
