import { Component, inject } from '@angular/core';
import { ToastService } from '../../toast';
import { AppHeading } from '../../components/app-heading/app-heading';
import iconGroups from '../rules/icons.json';

@Component({
  imports: [AppHeading],
  selector: 'app-icons-page',
  styleUrl: './page.css',
  styles: `
    .icons {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: var(--space-snug);
      padding: 0;
      list-style: none;
    }
    .icons button {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: var(--space-tiny);
      width: 100%;
      height: 100%;
      padding: var(--space-small);
      border: var(--border);
      border-radius: var(--radius-medium) 0 var(--radius-medium) 0;
      background: var(--surface);
      color: var(--text);
      cursor: pointer;
      text-align: left;
      transition: background 0.2s ease;
    }
    .icons button:hover {
      background: var(--surface-soft);
    }
    .icons i {
      margin-bottom: var(--space-xsmall);
      font-size: 24px;
    }
    .icons code {
      font-size: 13px;
      overflow-wrap: anywhere;
    }
  `,
  template: `
    <h1 app-heading size="title">Íconos</h1>
    <p class="lead">
      Un ícono, un solo significado. Este es el set estándar: algunos ya se usan en el sitio y los
      demás quedan definidos para cuando hagan falta. Son de PrimeIcons 7, con licencia libre (MIT).
    </p>
    <p>Presiona un ícono para copiar su clase.</p>
    @for (group of groups; track group.title) {
      <section>
        <h2 app-heading>{{ group.title }}</h2>
        <ul class="icons">
          @for (icon of group.icons; track icon.name) {
            <li>
              <button type="button" (click)="copy(icon.name)">
                <i [class]="'pi pi-' + icon.name" aria-hidden="true"></i>
                <strong>{{ icon.use }}</strong>
                <code>pi-{{ icon.name }}</code>
              </button>
            </li>
          }
        </ul>
      </section>
    }
    <section>
      <h2 app-heading>Reglas de uso</h2>
      <ul>
        <li>El ícono acompaña al texto. Va solo únicamente si la acción es muy conocida, como cerrar.</li>
        <li>Si va solo, el botón necesita un nombre para lectores de pantalla.</li>
        <li>Junto a un texto es decorativo y se oculta con aria-hidden.</li>
        <li>Un aviso nunca depende solo del ícono o del color: también lo dice el texto.</li>
      </ul>
    </section>
  `,
})
export class IconsPage {
  protected readonly groups = iconGroups;
  private readonly toast = inject(ToastService);

  protected async copy(name: string) {
    const value = `pi pi-${name}`;
    try {
      await navigator.clipboard.writeText(value);
      this.toast.show({ type: 'success', title: 'Clase copiada', message: value });
    } catch {
      this.toast.show({ type: 'error', title: 'No se pudo copiar', message: `La clase es ${value}` });
    }
  }
}
