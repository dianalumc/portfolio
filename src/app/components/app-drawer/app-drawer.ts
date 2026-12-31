import { Component, ElementRef, input, viewChild } from '@angular/core';

/** Panel que entra desde la derecha y tapa la página. Se abre con open() y se cierra con Esc, la X o al presionar fuera. */
@Component({
  selector: 'app-drawer',
  template: `
    <!-- <dialog> ya mantiene el foco dentro, cierra con Esc y lo devuelve al botón -->
    <dialog #dialog [attr.aria-label]="label()" (click)="$event.target === dialog && close()">
      <div class="panel">
        <button type="button" [attr.aria-label]="closeLabel()" (click)="close()">
          <i class="pi pi-times" aria-hidden="true"></i>
        </button>
        <ng-content />
      </div>
    </dialog>
  `,
  styleUrl: './app-drawer.css',
})
export class AppDrawer {
  readonly label = input.required<string>();
  readonly closeLabel = input('Cerrar el panel');
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  open() {
    this.dialog().nativeElement.showModal();
  }

  close() {
    this.dialog().nativeElement.close();
  }
}
