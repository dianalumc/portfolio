import { afterNextRender, Component, input } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { AppButton } from '../components/app-button/app-button';
import { AppToast } from '../components/app-toast/app-toast';
import { TextField } from '../components/text-field/text-field';
import type { Handoff } from './rules';

const field = (value: string, state?: 'error' | 'disabled') => {
  const control = new FormControl({ value, disabled: state === 'disabled' }, { nonNullable: true, validators: [Validators.email] });
  if (state === 'error') control.markAsTouched();
  return control;
};

/**
 * Los estados de una pieza, uno al lado del otro. Son componentes reales: para mostrar
 * hover y foco sin mouse se copian sus propias reglas de CSS, así nunca quedan desactualizados.
 */
@Component({
  imports: [AppButton, AppToast, TextField],
  selector: 'app-state-samples',
  template: `
    <ul>
      @for (state of states(); track state.name) {
        <li>
          @if (state.id) {
            <div class="sample" inert [class.force-hover]="state.id === 'hover'" [class.force-focus]="state.id === 'focus'">
              @switch (componentId()) {
                @case ('button') {
                  <app-button
                    [label]="state.id === 'loading' ? 'Enviando…' : 'Enviar mensaje'"
                    icon="pi pi-send"
                    [disabled]="state.id === 'disabled'"
                    [loading]="state.id === 'loading'"
                  />
                }
                @case ('text-field') {
                  <app-text-field
                    [fieldId]="'estado-' + state.id"
                    label="Correo"
                    error="Usa el formato nombre&#64;correo.com."
                    [control]="state.id === 'error' ? withError : state.id === 'disabled' ? disabled : normal"
                  />
                }
                @case ('toast') {
                  <app-toast
                    [type]="state.id === 'error' ? 'error' : 'success'"
                    [heading]="state.id === 'error' ? 'No se pudo enviar' : '¡Mensaje enviado!'"
                    [message]="state.id === 'error' ? 'Inténtalo de nuevo.' : 'Te responderé pronto.'"
                    [duration]="0"
                  />
                }
              }
            </div>
          }
          <strong>{{ state.name }}</strong>
          <p>{{ state.text }}</p>
        </li>
      }
    </ul>
  `,
  styles: `
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 270px), 1fr));
      gap: var(--space-small);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      padding: var(--space-small);
      border: var(--border);
      border-radius: var(--radius-regular) 0 var(--radius-regular) 0;
    }
    .sample {
      display: grid;
      min-height: 130px;
      align-items: center;
      margin-bottom: var(--space-snug);
    }
    p {
      margin: 0;
      font-size: var(--size-note);
    }
  `,
})
export class StateSamples {
  readonly componentId = input.required<string>();
  readonly states = input.required<Handoff['states']>();

  protected readonly normal = field('nombre@correo.com');
  protected readonly withError = field('nombre@', 'error');
  protected readonly disabled = field('nombre@correo.com', 'disabled');

  constructor() {
    afterNextRender(() => forceStates());
  }
}

function forceStates() {
  const id = 'estados-forzados';
  document.getElementById(id)?.remove();
  const rules: string[] = [];
  for (const sheet of document.styleSheets) {
    try {
      for (const rule of sheet.cssRules) {
        if (!(rule instanceof CSSStyleRule)) continue;
        // Corta por comas, salvo las que están dentro de un paréntesis
        for (const selector of rule.selectorText.split(/,(?![^(]*\))/)) {
          const css = `{${rule.style.cssText}}`;
          if (selector.includes(':hover')) rules.push(`.force-hover ${selector.replaceAll(':hover', '').trim()} ${css}`);
          if (selector.trim() === ':focus-visible') rules.push(`.force-focus :is(app-button button, input, app-toast button) ${css}`);
        }
      }
    } catch {
      // Hoja de otro sitio, como la de las tipografías: no se puede leer ni hace falta
    }
  }
  const style = document.createElement('style');
  style.id = id;
  style.textContent = rules.join('\n');
  document.head.append(style);
}
