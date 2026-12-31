import { Component, computed, DestroyRef, ElementRef, inject, input, linkedSignal, signal } from '@angular/core';

export interface Layer {
  title: string;
  text: string;
  /** La capa que resalta. Es la que se ve al inicio. */
  accent?: boolean;
}

let count = 0;

/**
 * Capas apiladas: al pasar el puntero, tocar o usar las flechas, cada una muestra su texto.
 * En celular es una lista con todos los textos a la vista.
 */
@Component({
  selector: 'app-layer-stack',
  template: `
    @if (mobile()) {
      <ol>
        @for (layer of layers(); track layer.title) {
          <li [class.accent]="layer.accent">
            <strong>{{ layer.title }}</strong>
            <p>{{ layer.text }}</p>
          </li>
        }
      </ol>
    } @else {
      <div class="stack">
        <div class="layers" role="tablist" aria-orientation="vertical" [attr.aria-label]="label()" (keydown)="move($event)">
          @for (layer of layers(); track layer.title; let i = $index) {
            <button
              type="button"
              role="tab"
              [id]="id + '-' + i"
              [class.accent]="layer.accent"
              [style.z-index]="layers().length - i"
              [attr.aria-selected]="i === active()"
              [attr.aria-controls]="id"
              [tabIndex]="i === active() ? 0 : -1"
              (click)="active.set(i)"
              (focus)="active.set(i)"
              (pointerenter)="active.set(i)"
            >
              <svg viewBox="0 0 240 112" aria-hidden="true">
                <path class="side" d="M4 52v8l116 48 116-48v-8" />
                <path class="top" d="M120 4 236 52 120 100 4 52Z" />
              </svg>
              {{ layer.title }}
            </button>
          }
        </div>
        <div class="text" role="tabpanel" tabindex="0" [id]="id" [attr.aria-labelledby]="id + '-' + active()">
          <strong>{{ current().title }}</strong>
          <p>{{ current().text }}</p>
        </div>
      </div>
    }
  `,
  styleUrl: './layer-stack.css',
})
export class LayerStack {
  readonly label = input.required<string>();
  /** De arriba hacia abajo. */
  readonly layers = input.required<Layer[]>();

  protected readonly id = `capas-${++count}`;
  protected readonly active = linkedSignal(() => Math.max(0, this.layers().findIndex(({ accent }) => accent)));
  protected readonly current = computed(() => this.layers()[this.active()]);
  protected readonly mobile = signal(false);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const query = matchMedia('(max-width: 700px)');
    const update = () => this.mobile.set(query.matches);
    update();
    query.addEventListener('change', update);
    inject(DestroyRef).onDestroy(() => query.removeEventListener('change', update));
  }

  /** Flechas, Inicio y Fin cambian de capa y mueven el foco. */
  protected move(event: KeyboardEvent) {
    const total = this.layers().length;
    const next = {
      ArrowDown: (this.active() + 1) % total,
      ArrowUp: (this.active() - 1 + total) % total,
      Home: 0,
      End: total - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    this.host.nativeElement.querySelectorAll<HTMLElement>('[role=tab]')[next].focus();
  }
}
