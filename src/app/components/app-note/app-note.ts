import { Component, input } from '@angular/core';

/** Aclaración breve y tranquila, en gris. No es un error ni un aviso que se va. */
@Component({
  selector: 'app-note',
  template: `
    @if (icon()) {
      <i [class]="icon()" aria-hidden="true"></i>
    }
    <span>{{ text() }}</span>
  `,
  styles: `
    :host {
      display: flex;
      align-items: baseline;
      gap: var(--space-snug);
      padding: var(--space-snug) var(--space-small);
      border-radius: var(--note-radius, var(--radius-tiny));
      background: var(--surface-muted);
      color: var(--text-soft);
      font-size: var(--size-note);
    }
  `,
})
export class AppNote {
  readonly text = input.required<string>();
  /** Clase de PrimeIcons, si ayuda a reconocerla. */
  readonly icon = input('');
}
