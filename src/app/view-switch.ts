import { Component } from '@angular/core';
import { showDrafts, switchView } from './data/drafts';

/** Botón que solo existe en tu computadora: alterna entre tu vista y la que verá el público. */
@Component({
  selector: 'app-view-switch',
  template: `
    <button type="button" (click)="switchView()">
      <i [class]="showDrafts ? 'pi pi-lock' : 'pi pi-globe'" aria-hidden="true"></i>
      {{ showDrafts ? 'Solo yo: ver como público' : 'Vista pública: volver a la mía' }}
    </button>
  `,
  styles: `
    button {
      position: fixed;
      z-index: 15;
      bottom: var(--space-small);
      left: var(--space-small);
      display: inline-flex;
      align-items: center;
      gap: var(--space-xsmall);
      padding: var(--space-xsmall) var(--space-small);
      border: 1px dashed var(--line-control);
      border-radius: var(--radius-pill);
      background: var(--surface);
      box-shadow: var(--shadow-soft);
      color: var(--text);
      cursor: pointer;
      font-size: var(--size-note);
    }
  `,
})
export class ViewSwitch {
  protected readonly showDrafts = showDrafts;
  protected readonly switchView = switchView;
}
