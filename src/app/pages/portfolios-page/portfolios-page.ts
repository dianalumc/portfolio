import { Component, linkedSignal, signal } from '@angular/core';
import { AppButton } from '../../components/app-button/app-button';
import { AppContainer } from '../../components/app-container/app-container';
import { PdfViewer } from '../../components/pdf-viewer/pdf-viewer';
import { TabPanel } from '../../components/tab-panel/tab-panel';

@Component({
  imports: [AppButton, AppContainer, PdfViewer, TabPanel],
  selector: 'app-portfolios-page',
  templateUrl: './portfolios-page.html',
})
export class PortfoliosPage {
  protected readonly files: Record<string, string> = {
    web: '/assets/Portafolio-Web.pdf',
    graphic: '/assets/Portafolio-Dise%C3%B1oGrafico.pdf',
  };
  protected readonly tabs = [
    { id: 'web', label: 'Web', icon: 'pi pi-desktop' },
    { id: 'graphic', label: 'Diseño gráfico', icon: 'pi pi-palette' },
  ];
  protected readonly active = signal('web');
  /** El segundo visor se monta recién al elegirlo y luego queda oculto: así su PDF se descarga una sola vez. */
  protected readonly graphicMounted = linkedSignal<string, boolean>({
    source: this.active,
    computation: (id, previous) => previous?.value || id === 'graphic',
  });
}
