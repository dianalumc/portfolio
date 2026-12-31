import { afterNextRender, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { AppAvatar } from '../../components/app-avatar/app-avatar';
import { AppGrid } from '../../components/app-grid/app-grid';
import { AppHero } from '../../components/app-hero/app-hero';
import { AppContainer } from '../../components/app-container/app-container';
import { AppSection } from '../../components/app-section/app-section';
import { NaniScene } from '../../components/nani-scene/nani-scene';
import { AppBanner } from '../../components/app-banner/app-banner';
import { AppButton } from '../../components/app-button/app-button';
import { AppDivider } from '../../components/app-divider/app-divider';
import { AppStamp } from '../../components/app-stamp/app-stamp';
import { AppTabs } from '../../components/app-tabs/app-tabs';
import { ClientBlock } from '../../components/client-block/client-block';
import { AppCard } from '../../components/app-card/app-card';
import { lessMotion } from '../../accessibility';
import { clients } from '../../data/clients';
import { idleScene, modes } from '../../data/modes';
import { showDrafts } from '../../data/drafts';
import { profile } from '../../data/profile';
import { categories, projectCount, projects, projectsIn } from '../../data/projects';
import { fill, t } from '../../i18n/i18n';

@Component({
  imports: [AppAvatar, AppBanner, AppButton, AppDivider, AppGrid, AppHero, AppContainer, AppSection, AppStamp, AppTabs, ClientBlock, AppCard, NaniScene],
  selector: 'app-home-page',
  styleUrl: './home-page.css',
  templateUrl: './home-page.html',
})
export class HomePage {
  protected readonly t = t;
  protected readonly profile = profile;
  protected readonly showDrafts = showDrafts;
  protected readonly clients = clients;
  protected readonly seeAll = fill(t.home.seeAll, { count: projects.length });
  protected readonly categories = [
    ...categories.map((category) => ({
      ...category,
      link: `/proyectos/${category.slug}`,
      badge: projectCount(projectsIn(category.slug).length),
    })),
    // Lo gráfico todavía no tiene casos publicados: lleva a su portafolio en PDF
    ...(projectsIn('diseno-grafico').length
      ? []
      : [{ slug: 'diseno-grafico', icon: 'pi pi-palette', ...t.categories['diseno-grafico'], link: '/portafolios/diseno-grafico', badge: t.home.graphicBadge }]),
  ];

  protected readonly modes = modes;
  /** Vacío al entrar: NaniLu aparece recostada. */
  protected readonly modeId = signal('');
  protected readonly scene = computed(
    () => modes.find(({ id }) => id === this.modeId()) ?? idleScene,
  );
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.stopTour());
    afterNextRender(() => {
      // Los otros dibujos se piden al inicio, para que el cambio sea inmediato
      modes.forEach(({ illustration }) => (new Image().src = illustration));
      if (!lessMotion()) this.tour(0);
    });
  }

  /** Muestra cada faceta una vez y se queda en la última. */
  private tour(index: number) {
    if (index === modes.length) return;
    this.timer = setTimeout(() => {
      this.modeId.set(modes[index].id);
      this.tour(index + 1);
    }, 5000);
  }

  /** La persona tomó el control: ya nada cambia solo. */
  protected stopTour() {
    clearTimeout(this.timer);
  }

  protected goTo(section: HTMLElement) {
    section.scrollIntoView({ behavior: lessMotion() ? 'auto' : 'smooth' });
  }
}
