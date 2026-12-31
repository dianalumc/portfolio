import { NgTemplateOutlet } from '@angular/common';
import { AppSpark } from '../app-spark/app-spark';
import { Component, computed, DestroyRef, inject, input, signal, viewChild } from '@angular/core';
import { IsActiveMatchOptions, RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../theme';
import { AppButton } from '../app-button/app-button';
import { AppDrawer } from '../app-drawer/app-drawer';
import { language, switchLanguage, t } from '../../i18n/i18n';

const match: IsActiveMatchOptions = {
  paths: 'subset',
  fragment: 'ignored',
  queryParams: 'ignored',
  matrixParams: 'ignored',
};

/** Encabezado del sitio. En tablet y mobile el menú se guarda en un Drawer. */
@Component({
  imports: [AppSpark, NgTemplateOutlet, RouterLink, RouterLinkActive, AppButton, AppDrawer],
  selector: 'app-header',
  templateUrl: './app-header.html',
  styleUrl: './app-header.css',
  host: { '[attr.lang]': 'language' },
})
export class AppHeader {
  protected readonly language = language;
  protected readonly t = t;
  protected readonly switchLanguage = switchLanguage;
  protected readonly otherLanguage = language === 'es' ? 'en' : 'es';
  /** Nombre del menú para lectores de pantalla. */
  readonly label = input(t.header.menuLabel);

  /** Inicio no está: se llega con el logo. */
  protected readonly links = [
    { label: t.header.projects, link: '/proyectos', match },
    { label: 'UI kit', link: '/ui-kit', match },
    { label: t.header.contact, link: '/contacto', match },
  ];
  protected readonly themes = inject(ThemeService);
  /** El brillo solo aparece después de presionar, no al cargar la página. */
  protected readonly changed = signal(false);
  protected readonly dark = computed(() => this.themes.theme() === 'dark');

  private readonly drawer = viewChild.required(AppDrawer);

  constructor() {
    // Si la ventana crece con el panel abierto, se cierra: ahí ya se ve el menú completo
    const wide = matchMedia('(min-width: 1001px)');
    const close = () => this.drawer().close();
    wide.addEventListener('change', close);
    inject(DestroyRef).onDestroy(() => wide.removeEventListener('change', close));
  }
}
