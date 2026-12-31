import { Injectable, signal } from '@angular/core';

/** Lo que cada persona puede ajustar. styles.css y variables.css lo aplican con [data-a11y~='…']. */
export type A11yOption = 'text' | 'contrast' | 'cursor' | 'links' | 'motion';

const KEY = 'accesibilidad';
const read = (value?: string | null) => new Set((value ?? '').split(' ').filter(Boolean) as A11yOption[]);

/** Pide menos movimiento el equipo o la persona. */
export const lessMotion = () =>
  matchMedia('(prefers-reduced-motion: reduce)').matches || read(document.documentElement.dataset['a11y']).has('motion');

/** Ajustes de accesibilidad. index.html aplica los guardados antes de pintar la página. */
@Injectable({ providedIn: 'root' })
export class AccessibilityService {
  readonly active = signal(read(document.documentElement.dataset['a11y']));

  constructor() {
    // Otra pestaña, o la vista previa de un componente, cambió un ajuste
    addEventListener('storage', ({ key, newValue }) => {
      if (key === KEY) this.apply(read(newValue));
    });
  }

  set(option: A11yOption, on: boolean) {
    const next = new Set(this.active());
    if (on) next.add(option);
    else next.delete(option);
    this.save(next);
  }

  reset() {
    this.save(new Set());
  }

  private save(options: Set<A11yOption>) {
    this.apply(options);
    try {
      localStorage.setItem(KEY, [...options].join(' '));
    } catch {
      // Sin permiso para guardar: el ajuste dura hasta recargar
    }
  }

  private apply(options: Set<A11yOption>) {
    document.documentElement.dataset['a11y'] = [...options].join(' ');
    this.active.set(options);
  }
}
