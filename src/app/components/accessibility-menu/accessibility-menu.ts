import { Component, inject } from '@angular/core';
import { A11yOption, AccessibilityService } from '../../accessibility';
import { AppButton } from '../app-button/app-button';
import { AppDrawer } from '../app-drawer/app-drawer';
import { AppFab } from '../app-fab/app-fab';
import { AppHeading } from '../app-heading/app-heading';
import { Checkbox } from '../checkbox/checkbox';
import { language, t } from '../../i18n/i18n';

/** Botón flotante y panel para adaptar el sitio. Cada cambio se aplica al instante y se recuerda. */
@Component({
  imports: [AppButton, AppDrawer, AppFab, AppHeading, Checkbox],
  selector: 'app-accessibility-menu',
  template: `
    <app-fab [label]="t.accessibility.title" [opensPanel]="true" (pressed)="drawer.open()">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="4.5" r="2" />
        <path d="M4.5 8.5 12 10l7.5-1.5M12 10v4.5M8.5 21 12 14.5 15.5 21" />
      </svg>
    </app-fab>

    <app-drawer #drawer [label]="t.accessibility.title" [closeLabel]="t.accessibility.close">
      <div class="intro">
        <h2 app-heading size="small">{{ t.accessibility.heading }}</h2>
        <p>{{ t.accessibility.saved }}</p>
      </div>
      <ul>
        @for (option of options; track option.id) {
          <li>
            <app-checkbox
              variant="switch"
              [fieldId]="'a11y-' + option.id"
              [label]="option.label"
              [checked]="service.active().has(option.id) || fromSystem(option.id)"
              [disabled]="fromSystem(option.id)"
              (checkedChange)="service.set(option.id, $event)"
            />
            <p>{{ fromSystem(option.id) ? t.accessibility.fromSystem : option.text }}</p>
          </li>
        }
      </ul>
      <app-button [label]="t.accessibility.reset" icon="pi pi-refresh" variant="outline-button" (pressed)="service.reset()" />
    </app-drawer>
  `,
  styleUrl: './accessibility-menu.css',
  host: { '[attr.lang]': 'language' },
})
export class AccessibilityMenu {
  protected readonly language = language;
  protected readonly t = t;
  protected readonly service = inject(AccessibilityService);
  protected readonly options: { id: A11yOption; label: string; text: string }[] = [
    { id: 'text', ...t.accessibility.options.text },
    { id: 'contrast', ...t.accessibility.options.contrast },
    { id: 'cursor', ...t.accessibility.options.cursor },
    { id: 'links', ...t.accessibility.options.links },
    { id: 'motion', ...t.accessibility.options.motion },
  ];
  private readonly system: Partial<Record<A11yOption, MediaQueryList>> = {
    contrast: matchMedia('(prefers-contrast: more)'),
    motion: matchMedia('(prefers-reduced-motion: reduce)'),
  };

  /** Lo que el equipo ya pide se respeta siempre: aquí no se puede apagar. */
  protected fromSystem(option: A11yOption) {
    return this.system[option]?.matches ?? false;
  }
}
