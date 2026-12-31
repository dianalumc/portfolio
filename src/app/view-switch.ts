import { Component } from '@angular/core';
import { AppButton } from './components/app-button/app-button';
import { showDrafts, switchView } from './data/drafts';

/** Botón que solo existe en tu computadora: alterna entre tu vista y la que verá el público. */
@Component({
  imports: [AppButton],
  selector: 'app-view-switch',
  template: `
    <app-button variant="outline-button" [icon]="showDrafts ? 'pi pi-lock' : 'pi pi-globe'" [label]="showDrafts ? 'Solo yo: ver como público' : 'Vista pública: volver a la mía'" (pressed)="switchView()" />
  `,
  styles: `
    :host {
      position: fixed;
      z-index: 15;
      bottom: var(--space-small);
      left: var(--space-small);
    }
  `,
})
export class ViewSwitch {
  protected readonly showDrafts = showDrafts;
  protected readonly switchView = switchView;
}
