import { Component, input, model } from '@angular/core';

export interface FieldOption {
  value: string;
  label: string;
}

/** Lista desplegable nativa: en celular abre el selector del propio equipo. */
@Component({
  selector: 'app-select',
  template: `
    <label [attr.for]="fieldId()">{{ label() }}@if (required()) {<span aria-hidden="true"> *</span>}</label>
    <div class="box">
      <select
        #select
        [id]="fieldId()"
        [required]="required()"
        [disabled]="disabled()"
        [attr.aria-invalid]="error() ? true : null"
        [attr.aria-describedby]="error() ? fieldId() + '-error' : null"
        (change)="value.set(select.value)"
      >
        @if (placeholder()) {
          <option value="" [selected]="!value()">{{ placeholder() }}</option>
        }
        @for (option of options(); track option.value) {
          <option [value]="option.value" [selected]="option.value === value()">{{ option.label }}</option>
        }
      </select>
      <i class="pi pi-chevron-down" aria-hidden="true"></i>
    </div>
    @if (error()) {
      <p [id]="fieldId() + '-error'">{{ error() }}</p>
    }
  `,
  styleUrl: './select.css',
})
export class Select {
  readonly fieldId = input.required<string>();
  readonly label = input.required<string>();
  readonly options = input.required<FieldOption[]>();
  readonly value = model('');
  /** Primera opción vacía, p. ej. "Elige una opción". */
  readonly placeholder = input('');
  readonly required = input(false);
  readonly disabled = input(false);
  /** Si tiene texto, el campo se muestra con error. */
  readonly error = input('');
}
