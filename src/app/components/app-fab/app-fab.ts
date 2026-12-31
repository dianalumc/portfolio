import { Component, computed, input, output, signal } from '@angular/core';
import { AppButton } from '../app-button/app-button';
import { fill, t } from '../../i18n/i18n';

/** Botón flotante: una acción que conviene tener siempre a mano. Es un Button de solo ícono que muestra su nombre. */
@Component({
  imports: [AppButton],
  selector: 'app-fab',
  template: `
    <app-button
      variant="icon-button"
      [icon]="icon()"
      [ariaLabel]="name()"
      [href]="href() || null"
      [opensPanel]="opensPanel()"
      (pressed)="pressed.emit()"
    >
      <ng-content />
    </app-button>
    <span aria-hidden="true">{{ label() }}</span>
  `,
  styleUrl: './app-fab.css',
  host: {
    '[class.dismissed]': 'dismissed()',
    '(document:keydown.escape)': 'dismissed.set(true)',
    '(pointerenter)': 'dismissed.set(false)',
    '(focusin)': 'dismissed.set(false)',
  },
})
export class AppFab {
  /** Nombre del botón: se ve al pasar el puntero y lo lee el lector de pantalla. */
  readonly label = input.required<string>();
  /** Clase de PrimeIcons. Un ícono propio va como contenido. */
  readonly icon = input('');
  readonly href = input('');
  readonly opensPanel = input(false);
  readonly pressed = output();
  /** Esc oculta el nombre hasta volver a entrar. */
  protected readonly dismissed = signal(false);
  /** Si sale del sitio, avisa que abre otra pestaña. */
  protected readonly name = computed(() => (this.href() ? fill(t.common.newTab, { label: this.label() }) : this.label()));
}
