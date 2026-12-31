import { Component, input, model } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

/** Opción de un menú lateral. Si se despliega, el nombre abre su página y la flecha muestra lo que va dentro. */
@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-nav-item',
  template: `
    <div class="row" [class.group]="expandable() && link()">
      @if (link()) {
      <a
        [class.small]="size() === 'small'"
        [class.private]="note()"
        [routerLink]="link()"
        routerLinkActive="active"
        ariaCurrentWhenActive="page"
        [routerLinkActiveOptions]="{ exact: expandable() }"
      >
        {{ label() }}
        @if (note()) {
          <span><i class="pi pi-lock" aria-hidden="true"></i>{{ note() }}</span>
        }
      </a>
      } @else {
        <!-- Sin página propia: todo el nombre despliega -->
        <button type="button" class="title small" [attr.aria-expanded]="open()" (click)="$event.stopPropagation(); open.set(!open())">
          {{ label() }}<i class="pi pi-chevron-down" aria-hidden="true"></i>
        </button>
      }
      @if (expandable() && link()) {
        <button
          type="button"
          [attr.aria-label]="(open() ? 'Ocultar ' : 'Mostrar ') + label()"
          [attr.aria-expanded]="open()"
          (click)="$event.stopPropagation(); open.set(!open())"
        >
          <i class="pi pi-chevron-down" aria-hidden="true"></i>
        </button>
      }
    </div>
    @if (expandable() && open()) {
      <div class="inside"><ng-content /></div>
    }
  `,
  styleUrl: './app-nav-item.css',
})
export class AppNavItem {
  readonly label = input.required<string>();
  /** Vacío si solo agrupa a otras: entonces el nombre completo la despliega. */
  readonly link = input('');
  /** "small" para lo que va dentro de otra opción. */
  readonly size = input<'medium' | 'small'>('medium');
  readonly expandable = input(false);
  readonly open = model(false);
  /** Aclaración con candado, para una opción privada. */
  readonly note = input('');
}
