import { Component, isDevMode } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppSideNav, SideNavItem } from '../components/app-side-nav/app-side-nav';
import { Tag } from '../components/tag/tag';
import { t } from '../i18n/i18n';
import { Level } from './level-tag';
import { changelog, ComponentRule, componentRules } from './rules';

const linksOf = (rules: ComponentRule[]) => rules.map(({ id, name }) => ({ label: name, link: `/ui-kit/componentes/${id}` }));

const piecesOf = (title: string, level: Level) => ({
  title,
  items: linksOf(componentRules.filter(({ atomic, brand }) => atomic === level && !brand)),
});

@Component({
  imports: [AppSideNav, Tag, RouterOutlet],
  selector: 'app-ui-kit-layout',
  templateUrl: './ui-kit-layout.html',
  styleUrl: './ui-kit-layout.css',
})
export class UiKitLayout {
  /** Aviso para quien llega desde la versión en inglés. */
  protected readonly notice = t.common.uiKitLanguage;
  protected readonly version = changelog[0].version;
  protected readonly menu: SideNavItem[] = [
    { label: 'Novedades', link: '/ui-kit/novedades' },
    {
      label: 'Branding · NaniLu',
      link: '/ui-kit/marca',
      groups: [{ title: '', items: linksOf(componentRules.filter(({ brand }) => brand)) }],
    },
    { label: 'Fundamentos', link: '/ui-kit/fundamentos' },
    { label: 'Accesibilidad', link: '/ui-kit/accesibilidad' },
    { label: 'Íconos', link: '/ui-kit/iconos' },
    {
      label: 'Componentes',
      link: '/ui-kit/componentes',
      groups: [
        piecesOf('Átomos', 'Átomo'),
        piecesOf('Moléculas', 'Molécula'),
        piecesOf('Organismos', 'Organismo'),
        piecesOf('Layouts', 'Layout'),
      ],
    },
    { label: 'Patrones y flujos', link: '/ui-kit/patrones' },
    {
      label: 'UX writing',
      link: '/ui-kit/ux-writing',
      groups: [
        {
          title: '',
          items: [
            { label: 'Términos frecuentes', link: '/ui-kit/terminos' },
            { label: 'Tipos de dato', link: '/ui-kit/tipos-de-dato' },
          ],
        },
      ],
    },
    // La página de Estado solo existe en desarrollo
    ...(isDevMode() ? [{ label: 'Estado', link: '/ui-kit/estado', note: 'Solo tú' }] : []),
  ];
}
