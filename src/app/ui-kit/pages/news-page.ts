import { Component } from '@angular/core';
import { AppHeading } from '../../components/app-heading/app-heading';
import { RouterLink } from '@angular/router';
import { changelog, findRule } from '../rules';

@Component({
  imports: [AppHeading, RouterLink],
  selector: 'app-news-page',
  styleUrl: './page.css',
  styles: `
    .versions {
      margin-top: 48px;
      padding: 0;
      list-style: none;
    }
    .versions > li {
      position: relative;
      padding: 0 0 40px 32px;
      border-left: 2px solid var(--line);
    }
    .versions > li::before {
      position: absolute;
      top: 10px;
      left: -8px;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: var(--strong);
      content: '';
    }
    .versions > li:first-child::before {
      background: var(--brand);
      box-shadow: 0 0 0 4px var(--strong);
    }
    .date {
      margin: 0;
      color: var(--text-soft);
    }
    h3 {
      margin-top: var(--space-regular);
    }
    .versions ul {
      display: grid;
      gap: 8px;
      margin-top: 12px;
      padding: 0;
      list-style: none;
    }
    .type {
      display: inline-block;
      margin-right: 8px;
      padding: 0 12px;
      border-radius: var(--radius-pill);
      background: var(--brand);
      color: var(--on-brand);
      font-size: 14px;
    }
  `,
  template: `
    <h1 app-heading size="title">Novedades</h1>
    <p class="lead">Qué cambió en componentes, UX writing y variables. Hay una versión por cada publicación.</p>
    <ol class="versions">
      @for (release of changelog; track release.version) {
        <li>
          <h2 app-heading>v{{ release.version }}</h2>
          <p class="date">{{ release.date }}</p>
          @for (area of release.areas; track area.name) {
            <h3 app-heading size="small">{{ area.name }}</h3>
            <ul>
              @for (item of area.items; track item.text) {
                <li>
                  <span class="type">{{ item.type }}</span>{{ item.text }}
                  @for (rule of item.components; track rule.id) {
                    <a class="link" [routerLink]="['/ui-kit/componentes', rule.id]">{{ rule.name }}</a>{{ $last ? '.' : ', ' }}
                  }
                </li>
              }
            </ul>
          }
        </li>
      }
    </ol>
  `,
})
export class NewsPage {
  protected readonly changelog = changelog.map((release) => ({
    ...release,
    areas: release.areas.map((area) => ({
      ...area,
      items: area.items.map((item) => ({ ...item, components: item.components?.flatMap((id) => findRule(id) ?? []) })),
    })),
  }));
}
