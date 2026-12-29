import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectCard } from '../../components/project-card/project-card';
import { AppDivider } from '../../components/app-divider/app-divider';
import { AppButton } from '../../components/app-button/app-button';
import { AppFooter } from '../../components/app-footer/app-footer';
import { PdfViewer } from '../../components/pdf-viewer/pdf-viewer';
import { projects } from '../../data/projects';

type PortfolioTab = 'web' | 'graphic';

@Component({
  imports: [RouterLink, ProjectCard, AppDivider, AppButton, AppFooter, PdfViewer],
  selector: 'app-home-page',
  styleUrl: './home-page.css',
  templateUrl: './home-page.html',
})
export class HomePage {
  protected readonly projects = projects;
  protected readonly activePortfolio = signal<PortfolioTab>('web');
  // El visor de diseño gráfico se monta recién al elegir esa pestaña (lazy),
  // y luego queda montado (oculto con [hidden]) para no reabrir el PDF cada vez.
  protected readonly graphicMounted = signal(false);

  protected selectPortfolio(portfolio: PortfolioTab) {
    this.activePortfolio.set(portfolio);
    if (portfolio === 'graphic') {
      this.graphicMounted.set(true);
    }
  }
}
