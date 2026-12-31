import { Component, input, linkedSignal } from '@angular/core';
import { AppButton } from '../../components/app-button/app-button';
import { AppContainer } from '../../components/app-container/app-container';
import { PdfViewer } from '../../components/pdf-viewer/pdf-viewer';
import { TabPanel } from '../../components/tab-panel/tab-panel';
import { t } from '../../i18n/i18n';

@Component({
  imports: [AppButton, AppContainer, PdfViewer, TabPanel],
  selector: 'app-portfolios-page',
  templateUrl: './portfolios-page.html',
})
export class PortfoliosPage {
  protected readonly t = t;
  protected readonly files: Record<string, string> = {
    web: '/assets/Portafolio-Web.pdf',
    graphic: '/assets/Portafolio-DisenoGrafico.pdf',
  };
  protected readonly tabs = [
    { id: 'web', label: t.portfolios.web, icon: 'pi pi-desktop' },
    { id: 'graphic', label: t.portfolios.graphic, icon: 'pi pi-palette' },
  ];
  /** Llega desde la ruta (app.config.ts): con cuál empieza. */
  readonly portfolio = input<'web' | 'graphic'>();
  protected readonly active = linkedSignal<string>(() => this.portfolio() ?? 'web');
  /** El segundo visor se monta recién al elegirlo y luego queda oculto: así su PDF se descarga una sola vez. */
  protected readonly graphicMounted = linkedSignal<string, boolean>({
    source: this.active,
    computation: (id, previous) => previous?.value || id === 'graphic',
  });
}
