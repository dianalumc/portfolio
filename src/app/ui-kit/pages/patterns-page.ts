import { Component } from '@angular/core';
import { Tag } from '../../components/tag/tag';
import { AppHeading } from '../../components/app-heading/app-heading';
import { RouterLink } from '@angular/router';
import { AppCard } from '../../components/app-card/app-card';
import { Stepper } from '../../components/stepper/stepper';
import { findRule, patterns } from '../rules';

@Component({
  imports: [AppHeading, Tag, RouterLink, AppCard, Stepper],
  selector: 'app-patterns-page',
  styleUrl: './page.css',
  styles: `
    section {
      padding-top: var(--space-medium);
      border-top: var(--border);
    }
    section > p:first-child {
      margin: 0 0 var(--space-snug);
    }
    h3 {
      margin-top: 28px;
    }
    .grid h3 {
      margin: 0;
    }
    .uses a {
      margin-right: var(--space-small);
    }
  `,
  template: `
    <h1 app-heading size="title">Patrones y flujos</h1>
    <p class="lead">
      Un patrón resuelve algo que se repite. Un flujo sigue a la persona de inicio a fin, también
      cuando algo sale mal.
    </p>
    @for (pattern of patterns; track pattern.code) {
      <section>
        <p><app-tag variant="brand" [label]="pattern.code" /> {{ pattern.kind }}</p>
        <h2 app-heading>{{ pattern.name }}</h2>
        <p>{{ pattern.when }}</p>
        <h3 app-heading size="small">Cómo funciona</h3>
        <app-stepper [steps]="pattern.steps" [orientation]="pattern.kind === 'Flujo' ? 'vertical' : 'horizontal'" />
        <h3 app-heading size="small">Casos que contempla</h3>
        <ul class="grid">
          @for (item of pattern.cases; track item.title) {
            <li><app-card [heading]="item.title" [text]="item.text" /></li>
          }
        </ul>
        <h3 app-heading size="small">Componentes</h3>
        <p class="uses">
          @for (item of pattern.components; track item.id) {
            <a class="link" [routerLink]="['/ui-kit/componentes', item.id]">{{ item.name }}</a>
          }
        </p>
        <p>
          En uso: <a class="link" [routerLink]="pattern.screen.link">{{ pattern.screen.label }}</a>.
        </p>
      </section>
    }
  `,
})
export class PatternsPage {
  protected readonly patterns = patterns.map((pattern) => ({
    ...pattern,
    components: pattern.components.flatMap((id) => findRule(id) ?? []),
  }));
}
