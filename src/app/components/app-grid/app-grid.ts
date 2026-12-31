import { Component, input } from '@angular/core';

/** Cuadrícula de tarjetas. Va sobre una lista: <ul app-grid>. Baja de columnas sola si no entran. */
@Component({
  selector: 'ul[app-grid], div[app-grid]',
  template: '<ng-content />',
  styleUrl: './app-grid.css',
  host: { '[style.--columns]': 'columns()', '[class.four]': 'columns() === 4' },
})
export class AppGrid {
  /** Máximo de columnas. */
  readonly columns = input<1 | 2 | 3 | 4>(3);
}
