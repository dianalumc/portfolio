import { Component } from '@angular/core';
import { AppGrid } from '../app-grid/app-grid';
import { language, t } from '../../i18n/i18n';

/** Lo que se ve si una página tarda en abrir. */
@Component({
  imports: [AppGrid],
  selector: 'app-page-skeleton',
  template: `
    <p [attr.lang]="language" class="sr-only" role="status">{{ t.common.loading }}</p>
    <div class="shell" aria-hidden="true">
      <span class="skeleton-box title"></span>
      <span class="skeleton-box text"></span>
      <div app-grid>
        @for (card of [1, 2, 3]; track card) {
          <span class="skeleton-box card"></span>
        }
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
      min-height: 80vh;
      padding-block: var(--space-large);
    }
    span {
      display: block;
    }
    .title {
      width: min(360px, 70%);
      height: var(--size-page);
    }
    .text {
      width: min(560px, 100%);
      height: var(--space-regular);
      margin: var(--space-small) 0 var(--space-large);
    }
    .card {
      height: 340px;
      border-radius: var(--radius-large) 0 var(--radius-large) 0;
    }
  `,
})
export class PageSkeleton {
  protected readonly language = language;
  protected readonly t = t;
}
