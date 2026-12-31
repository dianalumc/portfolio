import { ApplicationRef, inject, Injectable, signal } from '@angular/core';
import { lessMotion } from './accessibility';

export type Theme = 'light' | 'dark';
const KEY = 'tema';
const systemDark = matchMedia('(prefers-color-scheme: dark)');

/** Tema claro u oscuro: el que se eligió o el del equipo. index.html lo aplica antes de pintar, para evitar un parpadeo. */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<Theme>(
    document.documentElement.dataset['theme'] === 'dark' ? 'dark' : 'light',
  );

  private readonly app = inject(ApplicationRef);

  constructor() {
    // Otra pestaña, o la vista previa de un componente, cambió el tema
    addEventListener('storage', ({ key, newValue }) => {
      if (key === KEY) this.apply(newValue === 'light' || newValue === 'dark' ? newValue : this.system());
    });
    // Si no eligió un tema, acompaña los cambios de su equipo
    systemDark.addEventListener('change', () => {
      if (!this.saved()) this.apply(this.system());
    });
  }

  /**
   * Cambia el tema desde el botón que se presionó: el día se abre como el sol
   * y la noche se cierra sobre la luna. Sin animación si la persona pide menos movimiento.
   */
  toggle(button: HTMLElement) {
    const theme = this.theme() === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || lessMotion()) {
      this.apply(theme);
    } else {
      const { left, top, width, height } = button.getBoundingClientRect();
      const [x, y] = [left + width / 2, top + height / 2];
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      const circle = (size: number) => `circle(${size}px at ${x}px ${y}px)`;
      const day = theme === 'light';
      document
        .startViewTransition(() => {
          this.apply(theme);
          this.app.tick();
        })
        .ready.then(() =>
          document.documentElement.animate(
            { clipPath: day ? [circle(0), circle(radius)] : [circle(radius), circle(0)] },
            {
              duration: 700,
              easing: 'cubic-bezier(0.65, 0, 0.35, 1)',
              fill: 'forwards',
              pseudoElement: day ? '::view-transition-new(root)' : '::view-transition-old(root)',
            },
          ),
        )
        .catch(() => undefined); // si el navegador la omite, el tema ya cambió
    }
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      // Sin permiso para guardar: el cambio dura hasta recargar
    }
  }

  private system(): Theme {
    return systemDark.matches ? 'dark' : 'light';
  }

  private saved() {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null;
    }
  }

  private apply(theme: Theme) {
    document.documentElement.dataset['theme'] = theme;
    this.theme.set(theme);
  }
}
