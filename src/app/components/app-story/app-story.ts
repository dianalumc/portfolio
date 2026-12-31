import { Component, input } from '@angular/core';
import { AppHeading } from '../app-heading/app-heading';
import type { CaseItem } from '../../data/projects';
import { AppSection } from '../app-section/app-section';

/** Parte de un caso: un título y sus párrafos, que pueden llevar subtítulo. Sin párrafos, no se muestra. */
@Component({
  imports: [AppHeading, AppSection],
  selector: 'app-story',
  template: `
    @if (items().length) {
      <app-section [heading]="heading()">
        @for (item of items(); track $index) {
          @if (titleOf(item); as title) {
            <h3 app-heading size="small">{{ title }}</h3>
          }
          <p>{{ textOf(item) }}</p>
        }
        <div class="extra"><ng-content /></div>
      </app-section>
    }
  `,
  styleUrl: './app-story.css',
  host: { '[hidden]': '!items().length' },
})
export class AppStory {
  readonly heading = input.required<string>();
  readonly items = input.required<CaseItem[]>();

  protected titleOf(item: CaseItem) {
    return typeof item === 'string' ? null : item.title;
  }

  protected textOf(item: CaseItem) {
    return typeof item === 'string' ? item : item.text;
  }
}
