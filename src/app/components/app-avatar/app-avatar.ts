import { Component, input } from '@angular/core';

/** Retrato redondo con un texto corto debajo. */
@Component({
  selector: 'app-avatar',
  template: `
    <img [src]="src()" alt="" width="144" height="144" />
    <p>{{ caption() }}</p>
  `,
  styleUrl: './app-avatar.css',
})
export class AppAvatar {
  readonly src = input.required<string>();
  readonly caption = input.required<string>();
}
