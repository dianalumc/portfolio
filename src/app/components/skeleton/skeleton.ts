import { afterNextRender, booleanAttribute, Directive, ElementRef, inject, input, signal } from '@angular/core';

/**
 * Muestra cualquier componente como esqueleto: mismas medidas, con barras lila en vez del contenido.
 * Los estilos están en styles.css, porque tienen que llegar dentro de cada componente.
 */
@Directive({
  selector: '[appSkeleton]',
  host: {
    '[class.skeleton]': 'loading()',
    '[attr.aria-busy]': 'loading() || null',
    '[inert]': 'loading()',
  },
})
export class Skeleton {
  readonly loading = input.required({ alias: 'appSkeleton', transform: booleanAttribute });
}

/** Fondo lila mientras la imagen se descarga. */
@Directive({
  selector: 'img[appSkeletonImage]',
  host: {
    '[class.skeleton-box]': '!ready()',
    '(load)': 'ready.set(true)',
    '(error)': 'ready.set(true)',
  },
})
export class SkeletonImage {
  protected readonly ready = signal(false);

  constructor() {
    const image = inject<ElementRef<HTMLImageElement>>(ElementRef).nativeElement;
    // Si ya estaba guardada en el navegador, no hay nada que esperar
    afterNextRender(() => image.complete && this.ready.set(true));
  }
}
