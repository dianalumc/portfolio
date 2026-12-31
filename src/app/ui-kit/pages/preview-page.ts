import { Component, DestroyRef, ElementRef, inject, input, signal } from '@angular/core';
import { DemoStage } from '../demo-stage';
import { DemoState } from '../demos';

/** Página que carga el iframe de una demo: solo el componente, sin encabezado ni pie. */
@Component({
  imports: [DemoStage],
  selector: 'app-preview-page',
  template: `
    @if (state(); as current) {
      <app-demo-stage [componentId]="id()" [state]="current" />
    }
  `,
  styles: ':host { display: block; }',
})
export class PreviewPage {
  readonly id = input.required<string>();
  protected readonly state = signal<DemoState | null>(null);

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const send = (data: object) => parent.postMessage(data, location.origin);
    const onMessage = ({ source, origin, data }: MessageEvent) => {
      if (origin === location.origin && source === parent && data?.type === 'estado')
        this.state.set(data.state);
    };
    // Los enlaces de la demo no deben sacar a la persona de la vista previa
    const onClick = (event: Event) => {
      if ((event.target as Element).closest('a')) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    addEventListener('message', onMessage);
    element.addEventListener('click', onClick, true);
    const observer = new ResizeObserver(() => {
      if (element.offsetHeight) send({ type: 'alto', height: element.offsetHeight });
    });
    observer.observe(element);
    send({ type: 'listo' });
    inject(DestroyRef).onDestroy(() => {
      removeEventListener('message', onMessage);
      observer.disconnect();
    });
  }
}
