import { Component, input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

/** Etiqueta, campo y mensaje de error, siempre juntos. */
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-text-field',
  templateUrl: './text-field.html',
  styleUrl: './text-field.css',
})
export class TextField {
  readonly control = input.required<FormControl<string>>();
  readonly fieldId = input.required<string>();
  readonly label = input.required<string>();
  /** Dice qué hacer, no solo que hay un error. */
  readonly error = input.required<string>();
  /** Muestra el asterisco y exige el dato. */
  readonly required = input(true);
  readonly type = input<'text' | 'email'>('text');
  readonly autocomplete = input('off');
  readonly multiline = input(false);

  protected get invalid() {
    return this.control().touched && this.control().invalid;
  }
}
