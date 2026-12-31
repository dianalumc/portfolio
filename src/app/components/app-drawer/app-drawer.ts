import { Component, ElementRef, input, viewChild } from '@angular/core';
import { AppButton } from '../app-button/app-button';
import { t } from '../../i18n/i18n';

/** Panel que entra desde la derecha y tapa la página. Se abre con open() y se cierra con Esc, la X o al presionar fuera. */
@Component({
  imports: [AppButton],
  selector: 'app-drawer',
  template: `
    <!-- <dialog> ya mantiene el foco dentro, cierra con Esc y lo devuelve al botón -->
    <dialog #dialog [attr.aria-label]="label()" (click)="closeOutside($event)">
      <div class="panel">
        <app-button class="close" variant="icon-button" icon="pi pi-times" [ariaLabel]="closeLabel()" (pressed)="close()" />
        <ng-content />
      </div>
    </dialog>
  `,
  styleUrl: './app-drawer.css',
})
export class AppDrawer {
  readonly label = input.required<string>();
  readonly closeLabel = input(t.common.closePanel);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  open() {
    this.dialog().nativeElement.showModal();
  }

  // Un método, y no una condición en la plantilla: si diera false, Angular anularía el clic de una casilla
  protected closeOutside(event: Event) {
    if (event.target === this.dialog().nativeElement) this.close();
  }

  close() {
    this.dialog().nativeElement.close();
  }
}
