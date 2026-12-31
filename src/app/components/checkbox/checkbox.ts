import { Component, input, model } from '@angular/core';

/** Casilla para aceptar o elegir varias cosas; interruptor para un ajuste que se aplica al instante. */
@Component({
  selector: 'app-checkbox',
  template: `
    <label>
      <input
        #check
        type="checkbox"
        [class]="variant()"
        [attr.role]="variant() === 'switch' ? 'switch' : null"
        [checked]="checked()"
        [disabled]="disabled()"
        [required]="required()"
        [attr.aria-invalid]="error() ? true : null"
        [attr.aria-describedby]="error() ? fieldId() + '-error' : null"
        (change)="checked.set(check.checked)"
      />
      <span>{{ label() }}@if (required()) {<b aria-hidden="true"> *</b>}</span>
    </label>
    @if (error()) {
      <p [id]="fieldId() + '-error'">{{ error() }}</p>
    }
  `,
  styleUrl: './checkbox.css',
})
export class Checkbox {
  readonly fieldId = input.required<string>();
  readonly label = input.required<string>();
  readonly checked = model(false);
  readonly variant = input<'checkbox' | 'switch'>('checkbox');
  readonly required = input(false);
  readonly disabled = input(false);
  /** Si tiene texto, la casilla se muestra con error. */
  readonly error = input('');
}
