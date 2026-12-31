import { Component, input } from '@angular/core';
import { language, t } from '../../i18n/i18n';

/** Ficha de un proyecto: sus datos y quién hizo qué. */
@Component({
  selector: 'app-project-summary',
  template: `
    <h2 [attr.lang]="language">{{ t.case.sheet }}</h2>
    <dl>
      @for (fact of facts(); track fact.label) {
        <div>
          <dt>{{ fact.label }}</dt>
          <dd>{{ fact.value }}</dd>
        </div>
      }
    </dl>
    <hr />
    <h3 [attr.lang]="language">{{ t.case.mine }}</h3>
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
  protected readonly language = language;
  protected readonly t = t;
  readonly facts = input.required<{ label: string; value: string }[]>();
  readonly mine = input.required<string[]>();
  readonly team = input.required<string[]>();
  readonly teamLabel = input(t.case.teamWork);
}
