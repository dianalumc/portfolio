import { Component } from '@angular/core';
import { AppButton } from '../../components/app-button/app-button';
import { AppGrid } from '../../components/app-grid/app-grid';
import { AppHero } from '../../components/app-hero/app-hero';
import { AppSection } from '../../components/app-section/app-section';
import { AppCard } from '../../components/app-card/app-card';
import { KitBento } from '../kit-bento';
import { changelog, counts } from '../rules';
import { Tag } from '../../components/tag/tag';
import { t } from '../../i18n/i18n';
import stack from '../rules/stack.json';

/** Portada del UI kit, sin menú lateral: el menú aparece al entrar a los componentes. */
@Component({
  imports: [AppButton, AppGrid, AppHero, AppSection, AppCard, KitBento, Tag],
  selector: 'app-intro-page',
  templateUrl: './intro-page.html',
  host: { lang: 'es' },
})
export class IntroPage {
  protected readonly notice = t.common.uiKitLanguage;
  protected readonly version = changelog[0].version;
  protected readonly stack: { badge: string; title: string; text: string; mark?: string; logo?: string }[] = stack;
  protected readonly sections = [
    { link: '/ui-kit/fundamentos', icon: 'pi pi-palette', title: 'Fundamentos', text: 'Color, letra, espacios e íconos: la base de todas las piezas.', count: `${counts.icons} íconos` },
    { link: '/ui-kit/componentes', icon: 'pi pi-th-large', title: 'Componentes', text: 'Cada pieza con sus reglas: cuándo usarla y qué evitar.', count: `${counts.components} componentes` },
    { link: '/ui-kit/componentes/hero', icon: 'pi pi-sliders-h', title: 'Playground', text: 'Cambia una opción y mira cómo se adapta a cada pantalla.', count: 'Responsive' },
    { link: '/ui-kit/accesibilidad', icon: 'pi pi-eye', title: 'Accesibilidad', text: 'Se lee bien y permite el uso con teclado.', count: 'Contraste AA' },
  ];
}
