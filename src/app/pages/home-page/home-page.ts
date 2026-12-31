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
import { clients } from '../../data/clients';
import { idleScene, modes } from '../../data/modes';
import { showDrafts } from '../../data/drafts';
import { profile } from '../../data/profile';
import { categories, projects, projectsIn } from '../../data/projects';

@Component({
  imports: [AppAvatar, AppBanner, AppButton, AppDivider, AppGrid, AppHero, AppContainer, AppSection, AppStamp, AppTabs, ClientBlock, AppCard, NaniScene],
  selector: 'app-home-page',
  styleUrl: './home-page.css',
  templateUrl: './home-page.html',
})
export class HomePage {
  protected readonly profile = profile;
  protected readonly showDrafts = showDrafts;
  protected readonly clients = clients;
  protected readonly total = projects.length;
  // La cantidad se cuenta de data/projects.ts: nunca se escribe a mano
  protected readonly categories = categories.map((category) => {
    const count = projectsIn(category.slug).length;
    return { ...category, badge: `${count} ${count === 1 ? 'proyecto' : 'proyectos'}` };
  });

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
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) this.tour(0);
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
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  }
}
