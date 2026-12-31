import { Component, inject } from '@angular/core';
import { ToastService } from '../../toast';
import { AppToast } from './app-toast';

/** Lugar fijo de los avisos. Sus dos zonas existen siempre: si no, el lector de pantalla no los anuncia. */
@Component({
  imports: [AppToast],
  selector: 'app-toaster',
  template: `
    @for (zone of zones; track zone.type) {
      <div [attr.role]="zone.role">
        @if (service.current(); as toast) {
          @if (toast.type === zone.type) {
            @for (id of [toast.id]; track id) {
              <app-toast
                [type]="toast.type"
                [heading]="toast.title"
                [message]="toast.message"
                [link]="toast.link"
                [duration]="toast.duration ?? 4500"
                (closed)="service.close()"
              />
            }
          }
        }
      </div>
    }
  `,
  styles: `
    :host {
      position: fixed;
      right: var(--space-regular);
      bottom: var(--space-regular);
      z-index: 30;
      width: min(380px, calc(100vw - var(--space-medium)));
    }
    @media (max-width: 700px) {
      :host {
        right: var(--space-small);
        bottom: var(--space-small);
      }
    }
  `,
})
export class AppToaster {
  protected readonly service = inject(ToastService);
  protected readonly zones = [
    { type: 'success', role: 'status' },
    { type: 'error', role: 'alert' },
  ];
}
