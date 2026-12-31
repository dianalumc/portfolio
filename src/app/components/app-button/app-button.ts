import { NgTemplateOutlet } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [NgTemplateOutlet, RouterLink],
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
  /** Muestra que la acción sigue en curso. Conserva el foco, pero no deja repetirla. */
  @Input() loading = false;
  @Input() variant: 'solid-button' | 'outline-button' | 'icon-button' = 'solid-button';
  /** Ruta interna. Se llama "link" para no activar también la directiva RouterLink. */
  @Input() link: string | null = null;
  /** Enlace a otro sitio; se abre en otra pestaña. */
  @Input() href: string | null = null;
  /** Archivo para descargar. */
  @Input() download: string | null = null;
  /** Si muestra u oculta algo, dice si está abierto. */
  @Input() expanded: boolean | null = null;
  /** Avisa que abre un panel. */
  @Input() opensPanel = false;
  @Output() pressed = new EventEmitter<void>();

  protected press(event: Event) {
    if (this.loading) event.preventDefault();
    else this.pressed.emit();
  }
}
