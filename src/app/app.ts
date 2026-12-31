import { ViewportScroller } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { NavigationStart, NavigationCancel, NavigationEnd, NavigationError, Router, RouterOutlet } from '@angular/router';
import { AppFooter } from './components/app-footer/app-footer';
import { AppHeader } from './components/app-header/app-header';
import { AppToaster } from './components/app-toast/app-toaster';
import { PageSkeleton } from './components/skeleton/page-skeleton';
import { isPrivate } from './data/drafts';
import { ViewSwitch } from './view-switch';
import { ThemeService } from './theme';

@Component({
  imports: [RouterOutlet, AppHeader, AppFooter, AppToaster, PageSkeleton, ViewSwitch],
  selector: 'app-root',
  styleUrl: './shared.css',
  templateUrl: './app.html',
})
export class App {
  constructor() {
    // Se crea aquí para que también escuche los cambios de tema dentro del iframe
    inject(ThemeService);
    // Al llegar a una sección por su enlace, queda debajo del menú fijo y con aire
    inject(ViewportScroller).setOffset(() => [0, (document.querySelector('app-header')?.clientHeight ?? 0) + 24]);

    // El esqueleto solo sale si la página tarda; si abre rápido, sería un parpadeo
    let timer = 0;
    inject(Router).events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        clearTimeout(timer);
        timer = window.setTimeout(() => this.loading.set(true), 300);
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        clearTimeout(timer);
        this.loading.set(false);
      }
    });
  }

  protected readonly loading = signal(false);
  protected readonly isPrivate = isPrivate;

  /** Dentro del iframe de una demo no van el encabezado ni el pie. */
  protected readonly embedded = location.pathname.startsWith('/ui-kit/vista/');
}
