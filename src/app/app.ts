import { ViewportScroller } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { NavigationStart, NavigationCancel, NavigationEnd, NavigationError, Router, RouterOutlet } from '@angular/router';
import { AccessibilityMenu } from './components/accessibility-menu/accessibility-menu';
import { AppFab } from './components/app-fab/app-fab';
import { AppFooter } from './components/app-footer/app-footer';
import { AppHeader } from './components/app-header/app-header';
import { AppToaster } from './components/app-toast/app-toaster';
import { PageSkeleton } from './components/skeleton/page-skeleton';
import { AccessibilityService } from './accessibility';
import { isPrivate } from './data/drafts';
import { profile } from './data/profile';
import { ViewSwitch } from './view-switch';
import { ThemeService } from './theme';
import { t } from './i18n/i18n';

@Component({
  imports: [RouterOutlet, AccessibilityMenu, AppFab, AppHeader, AppFooter, AppToaster, PageSkeleton, ViewSwitch],
  selector: 'app-root',
  styleUrl: './shared.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly t = t;
  constructor() {
    // Se crean aquí para que también escuchen los cambios dentro del iframe
    inject(ThemeService);
    inject(AccessibilityService);
    // Al llegar a una sección por su enlace, queda debajo del menú fijo y con aire
    inject(ViewportScroller).setOffset(() => [0, (document.querySelector('app-header')?.clientHeight ?? 0) + 24]);

    // El esqueleto solo sale si la página tarda; si abre rápido, sería un parpadeo
    let timer = 0;
    let page = '';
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
      if (event instanceof NavigationEnd) {
        const next = event.urlAfterRedirects.split(/[?#]/)[0];
        if (page && page !== next) this.focusContent();
        page = next;
      }
    });
  }

  /** Al cambiar de página, Tab sigue desde el inicio del contenido. Un filtro o una sección no mueven el foco. */
  private focusContent() {
    setTimeout(() => {
      const start = document.querySelector<HTMLElement>('main [data-page-start]') ?? document.querySelector('main');
      start?.focus({ preventScroll: true });
    });
  }

  protected readonly loading = signal(false);
  protected readonly isPrivate = isPrivate;
  protected readonly whatsapp = profile.whatsappHref;

  /** Dentro del iframe de una demo no van el encabezado ni el pie. */
  protected readonly embedded = location.pathname.startsWith('/ui-kit/vista/');
}
