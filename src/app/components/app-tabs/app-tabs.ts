import { Component, ElementRef, inject, input, model } from '@angular/core';

export interface TabItem {
  id: string;
  label: string;
  icon?: string;
}

/**
 * Pestañas que cambian un solo panel. El panel lo pone la página:
 * role="tabpanel", id igual a panelId y aria-labelledby="<panelId>-<pestaña activa>".
 */
@Component({
  selector: 'app-tabs',
  template: `
    <div role="tablist" [class.raised]="variant() === 'raised'" [attr.aria-label]="label()" (keydown)="move($event)">
      @for (tab of tabs(); track tab.id) {
        <button
          type="button"
          role="tab"
          [id]="panelId() + '-' + tab.id"
          [attr.aria-selected]="tab.id === value()"
          [attr.aria-controls]="panelId()"
          [tabIndex]="tab.id === value() || (!value() && $first) ? 0 : -1"
          (click)="value.set(tab.id)"
        >
          @if (tab.icon) {<i [class]="tab.icon" aria-hidden="true"></i>}{{ tab.label }}
        </button>
      }
    </div>
  `,
  styleUrl: './app-tabs.css',
})
export class AppTabs {
  readonly label = input.required<string>();
  readonly tabs = input.required<TabItem[]>();
  /** "raised": botones con relieve, para el panel con pestañas. */
  readonly variant = input<'glass' | 'raised'>('glass');
  readonly panelId = input.required<string>();
  /** Vacío mientras no se elige ninguna. */
  readonly value = model.required<string>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Flechas, Inicio y Fin cambian de pestaña y mueven el foco. */
  protected move(event: KeyboardEvent) {
    const tabs = this.tabs();
    const current = tabs.findIndex(({ id }) => id === this.value());
    const next = {
      ArrowRight: (current + 1) % tabs.length,
      ArrowLeft: current > 0 ? current - 1 : tabs.length - 1,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    this.value.set(tabs[next].id);
    this.host.nativeElement.querySelectorAll<HTMLElement>('[role=tab]')[next].focus();
  }
}
