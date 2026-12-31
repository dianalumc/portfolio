import { Component, input, model } from '@angular/core';
import { FieldOption } from '../select/select';

/** Para elegir una sola opción cuando son pocas y conviene verlas todas. */
@Component({
  selector: 'app-radio-group',
  template: `
    <fieldset
      [disabled]="disabled()"
      role="radiogroup"
      [attr.aria-required]="required() || null"
      [attr.aria-describedby]="error() ? fieldId() + '-error' : null"
    >
      <legend>{{ label() }}@if (required()) {<b aria-hidden="true"> *</b>}</legend>
      @for (option of options(); track option.value) {
        <label>
          <input
            type="radio"
            [name]="fieldId()"
            [value]="option.value"
            [checked]="option.value === value()"
            (change)="value.set(option.value)"
          />
          {{ option.label }}
        </label>
      }
      @if (error()) {
        <p [id]="fieldId() + '-error'">{{ error() }}</p>
      }
    </fieldset>
  `,
  styleUrl: './radio-group.css',
})
export class RadioGroup {
  readonly fieldId = input.required<string>();
  readonly label = input.required<string>();
  readonly options = input.required<FieldOption[]>();
  readonly value = model('');
  readonly required = input(false);
  readonly disabled = input(false);
  /** Si tiene texto, el grupo se muestra con error. */
  readonly error = input('');
}
