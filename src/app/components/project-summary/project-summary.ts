import { Component, input } from '@angular/core';

/** Ficha de un proyecto: sus datos y quién hizo qué. */
@Component({
  selector: 'app-project-summary',
  template: `
    <h2>Ficha del proyecto</h2>
    <dl>
      @for (fact of facts(); track fact.label) {
        <div>
          <dt>{{ fact.label }}</dt>
          <dd>{{ fact.value }}</dd>
        </div>
      }
    </dl>
    <hr />
    <h3>Qué hice yo</h3>
    <ul>
      @for (item of mine(); track item) {
        <li>{{ item }}</li>
      }
    </ul>
    @if (team().length) {
      <h3>{{ teamLabel() }}</h3>
      <ul>
        @for (item of team(); track item) {
          <li>{{ item }}</li>
        }
      </ul>
    }
  `,
  styleUrl: './project-summary.css',
})
export class ProjectSummary {
  readonly facts = input.required<{ label: string; value: string }[]>();
  readonly mine = input.required<string[]>();
  readonly team = input.required<string[]>();
  readonly teamLabel = input('Qué hizo el equipo');
}
