import { Component, input, model } from '@angular/core';
import { AppHeading } from '../app-heading/app-heading';
import { AppTabs, TabItem } from '../app-tabs/app-tabs';

/** Panel oscuro con las pestañas en una esquina recortada. Dentro va el contenido de la pestaña activa. */
@Component({
  imports: [AppHeading, AppTabs],
  selector: 'app-tab-panel',
  template: `
    <section [attr.aria-labelledby]="panelId() + '-titulo'">
      <h1 app-heading size="title" [id]="panelId() + '-titulo'">{{ heading() }}</h1>
      <app-tabs class="corner" variant="raised" [label]="label()" [panelId]="panelId()" [tabs]="tabs()" [(value)]="value" />
      <div role="tabpanel" [id]="panelId()" [attr.aria-labelledby]="panelId() + '-' + value()">
        <ng-content />
      </div>
    </section>
  `,
  styleUrl: './tab-panel.css',
})
export class TabPanel {
  readonly heading = input.required<string>();
  /** Nombre del grupo de pestañas para lectores de pantalla. */
  readonly label = input.required<string>();
  readonly tabs = input.required<TabItem[]>();
  readonly panelId = input.required<string>();
  readonly value = model.required<string>();
}
