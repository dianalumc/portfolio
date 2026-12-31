import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

/** Aplica el título y la meta descripción que cada ruta define en app.config.ts. */
@Injectable()
export class PageTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  override updateTitle(state: RouterStateSnapshot) {
    const title = this.buildTitle(state);
    if (title) this.title.setTitle(`${title} | Diana Lu`);

    let route: ActivatedRouteSnapshot = state.root;
    while (route.firstChild) route = route.firstChild;
    const description = route.data['description'];
    if (description) this.meta.updateTag({ name: 'description', content: description });
  }
}
