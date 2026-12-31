import { NgTemplateOutlet } from '@angular/common';
import { AppSpark } from '../app-spark/app-spark';
import { Component, computed, DestroyRef, inject, input, signal, viewChild } from '@angular/core';
import { IsActiveMatchOptions, RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../theme';
import { AppButton } from '../app-button/app-button';
import { AppDrawer } from '../app-drawer/app-drawer';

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
})
export class AppHeader {
  /** Nombre del menú para lectores de pantalla. */
  readonly label = input('Principal');

  /** Inicio no está: se llega con el logo. */
  protected readonly links = [
    { label: 'Proyectos', link: '/proyectos', match },
    { label: 'UI kit', link: '/ui-kit', match },
    { label: 'Contacto', link: '/contacto', match },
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
