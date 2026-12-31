import { Component, ElementRef, inject, isDevMode, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AppButton } from '../../components/app-button/app-button';
import { AppContainer } from '../../components/app-container/app-container';
import { TextField } from '../../components/text-field/text-field';
import { PageHeader } from '../../components/page-header/page-header';
import { profile } from '../../data/profile';
import { ToastService } from '../../toast';

@Component({
  imports: [ReactiveFormsModule, AppButton, AppContainer, TextField, PageHeader],
  selector: 'app-contact-page',
  templateUrl: './contact-page.html',
})
export class ContactPage {
  private readonly toast = inject(ToastService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly profile = profile;
  protected readonly sending = signal(false);
  // Los nombres deben coincidir con public/__forms.html
  protected readonly form = inject(NonNullableFormBuilder).group({
    nombre: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.pattern(/^\s*[^\s@]+@[^\s@]+\.[^\s@]+\s*$/)]],
    mensaje: ['', [Validators.required, Validators.pattern(/\S/)]],
    'bot-field': [''],
  });

  /** Envía a Netlify Forms. Solo funciona en el sitio publicado en Netlify. */
  protected async submit() {
    if (this.sending()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.host.nativeElement
        .querySelector<HTMLElement>('input.ng-invalid, textarea.ng-invalid')
        ?.focus();
      return;
    }

    this.sending.set(true);
    try {
      if (isDevMode()) throw new Error('El formulario solo envía desde el sitio en Netlify.');
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'contacto', ...this.form.getRawValue() }),
      });
      if (!response.ok) throw new Error(`Netlify respondió ${response.status}`);
      this.form.reset();
      this.toast.show({
        type: 'success',
        title: '¡Mensaje enviado!',
        message: 'Gracias por escribirme. Te responderé pronto.',
      });
    } catch (error) {
      console.error(error);
      this.toast.show({
        type: 'error',
        title: 'No se pudo enviar el mensaje',
        message: 'Tu texto sigue aquí: inténtalo de nuevo o escríbeme a',
        link: { label: profile.email, href: 'mailto:' + profile.email },
        // Más tiempo: hay más que leer y un enlace que usar
        duration: 9000,
      });
    } finally {
      this.sending.set(false);
    }
  }
}
