import { Component, computed, DestroyRef, effect, inject, input, output, signal } from '@angular/core';
import { lessMotion } from '../../accessibility';
import { AppButton } from '../app-button/app-button';
import { ToastMessage, ToastType } from '../../toast';
import { language, t } from '../../i18n/i18n';

const shapes = {
  star: 'M0-10C1-2 2-1 10 0 2 1 1 2 0 10-1 2-2 1-10 0-2-1-1-2 0-10Z',
  ray: 'M0-10V10',
  spark: 'M0-10V-5M0 10V5M-10 0H-5M10 0H5M-7-7-4-4M7 7 4 4M-7 7-4 4M7-7 4-4',
  ring: 'M5 0A5 5 0 1 1-5 0 5 5 0 1 1 5 0',
  curl: 'M-8 4q3-8 7-3t8-5',
  dot: 'M0 0h.01',
};

/** Chispas del "plop": figura, posición en % de la tarjeta, tamaño en px y si va en lila. */
const burst: [keyof typeof shapes, number, number, number, boolean?][] = [
  ['ray', 12, 14, 22], ['ray', 30, -28, 24], ['ray', 54, -20, 20, true], ['ray', 73, -30, 24], ['ray', 88, 22, 20],
  ['ray', 90, 84, 22], ['ray', 64, 128, 24, true], ['ray', 32, 126, 22], ['ray', 12, 80, 20],
  ['spark', 16, -20, 26], ['spark', 45, 124, 24], ['star', 27, -8, 18], ['star', 6, 50, 18], ['star', 66, 24, 16],
  ['star', 52, 146, 14], ['star', 101, 60, 14, true], ['ring', 63, -38, 18], ['ring', 73, 112, 18],
  ['curl', 80, -8, 24], ['curl', 23, 112, 20, true], ['dot', -3, 34, 16], ['dot', 42, -14, 14], ['dot', 97, 6, 14, true],
];

/** Aviso corto que se va solo. La línea muestra cuánto falta y se detiene con el puntero o el foco. */
@Component({
  imports: [AppButton],
  selector: 'app-toast',
  template: `
    <div class="card">
      <div class="body">
        <span class="sign" aria-hidden="true">
          <i [class]="type() === 'success' ? 'pi pi-check-circle' : 'pi pi-exclamation-circle'"></i>
        </span>
        <div class="copy">
          <strong>{{ heading() }}</strong>
          <p>
            {{ message() }}
            @if (link(); as link) {
              <a [href]="link.href">{{ link.label }}</a>
            }
          </p>
        </div>
        <app-button [attr.lang]="language" class="close" variant="icon-button" icon="pi pi-times" [ariaLabel]="t.common.closeToast" (pressed)="closed.emit()" />
      </div>
      @if (duration()) {
        <div class="time" aria-hidden="true"><span></span></div>
      }
    </div>
    @if (popping()) {
      <span class="ring" aria-hidden="true"></span>
      @for (bit of bits; track $index) {
        <svg
          viewBox="-12 -12 24 24"
          aria-hidden="true"
          [class.lilac]="bit.lilac"
          [style.left.%]="bit.x"
          [style.top.%]="bit.y"
          [style.width.px]="bit.size"
          [style.--from-x.px]="bit.fromX"
          [style.--from-y.px]="bit.fromY"
        >
          <path [class.full]="bit.full" [attr.d]="bit.path" [attr.transform]="'rotate(' + bit.angle + ')'" />
        </svg>
      }
    }
  `,
  styleUrl: './app-toast.css',
  host: {
    '[class.error]': "type() === 'error'",
    '[class.paused]': 'paused()',
    '[class.pop]': 'popping()',
    '[style.--duration.ms]': 'duration()',
    '(pointerenter)': 'hovered.set(true)',
    '(pointerleave)': 'hovered.set(false)',
    '(focusin)': 'focused.set(true)',
    '(focusout)': 'focused.set(false)',
    '(document:keydown.escape)': 'closed.emit()',
  },
})
export class AppToast {
  protected readonly language = language;
  protected readonly t = t;
  readonly type = input.required<ToastType>();
  readonly heading = input.required<string>();
  readonly message = input.required<string>();
  readonly link = input<ToastMessage['link']>();
  /** Milisegundos a la vista. Con 0 no se va solo. */
  readonly duration = input(4500);
  readonly closed = output();

  protected readonly hovered = signal(false);
  protected readonly focused = signal(false);
  protected readonly paused = computed(() => this.hovered() || this.focused());
  protected readonly popping = signal(false);
  private elapsed = 0;
  private popTimer = 0;

  protected readonly bits = burst.map(([shape, x, y, size, lilac]) => {
    // Sale desde el centro: cada chispa empieza a medio camino y las líneas apuntan hacia afuera
    const dx = (x - 50) * 3.8;
    const dy = (y - 50) * 1.2;
    return {
      x, y, size, lilac,
      path: shapes[shape],
      full: shape === 'star',
      angle: shape === 'ray' ? (Math.atan2(dy, dx) * 180) / Math.PI + 90 : 0,
      fromX: -dx * 0.6,
      fromY: -dy * 0.6,
    };
  });

  constructor() {
    effect((onCleanup) => {
      if (!this.duration() || this.paused() || this.popping()) return;
      const start = performance.now();
      const timer = setTimeout(() => this.pop(), Math.max(0, this.duration() - this.elapsed));
      onCleanup(() => {
        clearTimeout(timer);
        this.elapsed += performance.now() - start;
      });
    });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.popTimer));
  }

  private pop() {
    // Con menos movimiento no hay "plop": solo se va
    if (lessMotion()) return this.closed.emit();
    this.popping.set(true);
    this.popTimer = window.setTimeout(() => this.closed.emit(), 650);
  }
}
