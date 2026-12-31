import { Component, input } from '@angular/core';

/**
 * Sello ilustrado "Aprobado por Diana Lu", de línea y sin fondo. Es decorativo: los lectores de pantalla lo omiten.
 * Es una imagen, así que sus colores no cambian con los tokens.
 */
@Component({
  selector: 'app-stamp',
  template: `<img src="/assets/sello-diana-lu.webp" alt="" width="560" height="560" />`,
  styleUrl: './app-stamp.css',
  host: { 'aria-hidden': 'true', '[class.large]': "size() === 'large'" },
})
export class AppStamp {
  readonly size = input<'medium' | 'large'>('medium');
}
