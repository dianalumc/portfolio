import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-button',
  templateUrl: './app-button.html',
  styleUrl: './app-button.css',
})
export class AppButton {
  @Input() label = '';
  /** Obligatorio cuando el botón solo muestra un ícono. */
  @Input() ariaLabel: string | null = null;
  @Input() icon = '';
  @Input() type: 'button' | 'submit' = 'button';
  @Input() disabled = false;
  @Input() variant: 'solid-button' | 'outline-button' | 'nav-button' | 'zoom-button' =
    'solid-button';
  /** Ruta interna. Se llama "link" para no activar también la directiva RouterLink. */
  @Input() link: string | null = null;
  /** Archivo para descargar. */
  @Input() download: string | null = null;
  @Output() pressed = new EventEmitter<void>();
}
