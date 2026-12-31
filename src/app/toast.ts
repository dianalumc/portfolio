import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error';

export interface ToastMessage {
  type: ToastType;
  title: string;
  message: string;
  /** Otra forma de resolverlo, si algo falló. */
  link?: { label: string; href: string };
  /** Milisegundos a la vista. Con 0 se queda hasta que la persona lo cierra: así van los errores. */
  duration?: number;
}

/** Muestra un aviso desde cualquier página. Lo dibuja <app-toaster />, que está en app.html. */
@Injectable({ providedIn: 'root' })
export class ToastService {
  private lastId = 0;
  readonly current = signal<(ToastMessage & { id: number }) | null>(null);

  /** Hay un solo aviso a la vez: el nuevo reemplaza al anterior. */
  show(toast: ToastMessage) {
    this.current.set({ ...toast, id: ++this.lastId });
  }

  close() {
    this.current.set(null);
  }
}
